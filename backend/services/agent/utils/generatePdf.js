import PDFDocument from "pdfkit";

const textValue = (value, fallback = "") =>
    typeof value === "string" ? value.trim() : fallback;

export const generatePdf = async (data = {}) => {
    const title = textValue(data.title, "Generated document");
    const subtitle = textValue(data.subtitle);
    const sections = Array.isArray(data.sections)
        ? data.sections
        : Array.isArray(data.section)
            ? data.section
            : [];

    return new Promise((resolve, reject) => {
        const doc = new PDFDocument({
            size: "A4",
            margin: 50,
            info: {
                Author: "Multi AI Agent",
                Title: title,
                Creator: "Multi AI Agent",
            },
        });

        const chunks = [];
        doc.on("data", (chunk) => chunks.push(chunk));
        doc.on("end", () => resolve(Buffer.concat(chunks)));
        doc.on("error", reject);

        doc
            .fillColor("#111827")
            .font("Helvetica-Bold")
            .fontSize(26)
            .text(title, { align: "center" });

        if (subtitle) {
            doc
                .moveDown(0.5)
                .fillColor("#6B7280")
                .font("Helvetica")
                .fontSize(12)
                .text(subtitle, { align: "center" });
        }

        doc.moveDown(2);

        sections.forEach((section) => {
            const heading = textValue(section?.heading);
            const points = Array.isArray(section?.points)
                ? section.points
                    .map((point) => textValue(point))
                    .filter(Boolean)
                : [];

            if (heading) {
                doc
                    .fillColor("#111827")
                    .font("Helvetica-Bold")
                    .fontSize(17)
                    .text(heading);
                doc.moveDown(0.5);
            }

            points.forEach((point) => {
                doc
                    .fillColor("#111827")
                    .font("Helvetica")
                    .fontSize(11)
                    .text(`- ${point}`, {
                        lineGap: 4,
                        indent: 12,
                    });
            });

            if (heading || points.length > 0) {
                doc.moveDown();
            }
        });

        doc.end();
    });
};
