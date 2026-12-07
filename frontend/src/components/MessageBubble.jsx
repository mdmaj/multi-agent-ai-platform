import { Check, Copy, X } from "lucide-react";
import { useState } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const MessageBubble = ({ role, content, images = [] }) => {
  const isUser = role === "user";
  const visibleImages = Array.isArray(images)
    ? images.filter((image) => typeof image === "string")
    : [];
  const [lightBox, setLightBox] = useState(null);
  const [copiedCode, setCopiedCode] = useState("");

  const copyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);

      setTimeout(() => {
        setCopiedCode("");
      }, 5000);
    } catch (error) {
      console.error("Unable to copy code:", error);
    }
  };

  const markdownComponents = {
    table: ({ children }) => (
      <div className="my-3 max-w-full overflow-x-auto rounded-lg border border-white/10">
        <table className="w-full min-w-[520px] border-collapse text-left text-xs">
          {children}
        </table>
      </div>
    ),
    thead: ({ children }) => (
      <thead className="bg-white/[0.08] text-slate-100">{children}</thead>
    ),
    th: ({ children }) => (
      <th className="border-b border-white/10 px-3 py-2 font-semibold">{children}</th>
    ),
    td: ({ children }) => (
      <td className="border-b border-white/[0.06] px-3 py-2 align-top text-slate-300">
        {children}
      </td>
    ),
    a: ({ href, children }) => (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className="break-all text-indigo-300 underline decoration-indigo-300/50 underline-offset-2 hover:text-indigo-200"
      >
        {children}
      </a>
    ),
    img: ({ src, alt }) => {
      if (!src) return null;

      return (
        <img
          src={src}
          alt={alt || "Generated image"}
          onClick={() => setLightBox(src)}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
          className="my-3 h-auto max-h-96 w-full max-w-full cursor-pointer rounded-xl border border-white/10 object-contain transition hover:opacity-90"
        />
      );
    },
    code: ({ children, className }) => {
      const value = String(children).replace(/\n$/, "");

      if (!className) {
        return (
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-pink-400">
            {value}
          </code>
        );
      }

      const language = className.replace("language-", "");

      return (
        <div className="my-4 overflow-hidden rounded-xl border border-white/10 bg-[#111318]">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#1b1d24] px-4 py-2">
            <span className="uppercase text-xs text-slate-400">
              {language || "code"}
            </span>
            <button
              type="button"
              onClick={() => copyCode(value)}
              className="flex items-center gap-1 text-xs"
            >
              {copiedCode === value ? (
                <>
                  <Check size={14} />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={14} />
                  Copy
                </>
              )}
            </button>
          </div>
          <SyntaxHighlighter
            language={language}
            style={oneDark}
            wrapLongLines
            showLineNumbers
            customStyle={{
              margin: 0,
              padding: "10px",
              background: "#0d1117",
              fontSize: "13px",
            }}
          >
            {value}
          </SyntaxHighlighter>

        </div>
      );
    },
  };

  return (
    <div className={` flex ${isUser ? "justify-end " : "justify-start"}`}>
      <div
        className={`max-w-[72%] min-w-0 overflow-hidden px-4 py-2.5 rounded-2xl text-[13.5px] leading-relaxed 
        ${
          isUser
            ? "bg-linear-to-br from-indigo-500 to-violet-700 text-white rounded-tr-sm "
            : "bg-white/[0.04] border border-white/[0.07] text-slate-200 rounded-tl-sm "
        }`}
      >
        <Markdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {content || ""}
        </Markdown>
        {visibleImages.length > 0 && (
          <div className="mt-4 grid max-w-full grid-cols-1 gap-3 sm:grid-cols-2">
            {visibleImages.map((image, index) => (
              <div key={`${image}-${index}`} className="min-w-0">
                <img
                  src={image}
                  alt={`Generated image ${index + 1}`}
                  loading="lazy"
                  onClick={()=>{setLightBox(image)}}
                  className="h-32 w-full max-w-full rounded-xl border border-white/10 object-cover cursor-pointer transition hover:opacity-90"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
                <a
                  href={image}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-2 block break-all text-xs text-indigo-300 underline decoration-indigo-300/50 underline-offset-2 hover:text-indigo-200"
                >
                  Download image
                </a>
              </div>
            ))}
          </div>
        )}
      </div>

      {lightBox &&
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6">
          <button
            type="button"
            aria-label="Close image preview"
            onClick={()=>setLightBox(null)}
            className="absolute top-5 right-5 text-white/80 hover:text-white bg-white/10 rounded-full p-2">
            < X/>
          </button>
          <img
          src={lightBox}
          alt="Expanded search result"
          className="max-h-[85vh] max-w-[calc(100vw-2rem)] rounded-2xl border border-white/10 object-contain shadow-2xl sm:max-w-[min(90vw,1000px)]"/>
        </div>
      }
    </div>
  );
};

export default MessageBubble;
