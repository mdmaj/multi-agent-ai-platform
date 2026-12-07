import fs from "fs/promises";
import { PDFParse } from "pdf-parse";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { vectorStore } from "../config/vectorDb.js";
import { getModel } from "../config/llmModels.js";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { deductCredits } from "../utils/deductCredits.js";
import { checkAgentLimit } from "../config/agentLimit.js";


export const pdfRag = async (state) => {
    let pdf;
    try {
        await checkAgentLimit(state.userId, "pdfRag")
        const buffer = await fs.readFile(state.file.path);
        pdf = new PDFParse({ data: buffer });

        const result = await pdf.getText();
        const text = result.text;


        const splitter = new RecursiveCharacterTextSplitter({ 
            chunkSize: 1000, 
            chunkOverlap: 200 
        });
        const docs = await splitter.createDocuments([text]);
        const collectionName = `pdf-${Date.now()}`;
        const store = await vectorStore(docs, collectionName);

        const relevantDocs = await store.similaritySearch(state.prompt, 5);

        const context = relevantDocs.map((document) => document.pageContent).join("\n\n");
        const llm = await getModel("pdf");
        const messages = [
            new SystemMessage(`
                You are Multi AI Agent PDF Assistant.
                Rules:
                - Answer ONLY from the uploaded PDF.
                - Never make up information.
                - If the answer in not present in the PDF, reply:
                "I couldn't find this information in the uploaded PDF."
                - Use Markdown formatting.
                `),

            new HumanMessage(`
                Context :${context},
                Question:${state.prompt}
                `)
        ];
        const response = await llm.invoke(messages);
        await deductCredits(state.userId, "pdf", state.sessionId);
        return {
            ...state,
            aiResponse:response.content
        }
    } catch (error) {
        if (error.status == 429) {
            return {
                ...state,
                aiResponse: error?.data?.message
            }
        }
        console.error("PDF RAG agent failed:", error);
        return{
            ...state,
            aiResponse :"Failed to Analyze PDF"
        }
    }finally{
        if (pdf) {
            try {
                await pdf.destroy();
            } catch (error) {
                console.error("Failed to release PDF parser resources:", error);
            }
        }
        if (state.file?.path) {
            try {
                await fs.unlink(state.file.path);
            } catch (error) {
                if (error.code !== "ENOENT") {
                    console.error("Failed to remove uploaded PDF:", error);
                }
            }
        }
    }
}