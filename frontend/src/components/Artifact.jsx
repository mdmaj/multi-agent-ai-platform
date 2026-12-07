import { Code2, Copy, Eye, PanelRightClose, PanelRightOpen, X } from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";
import { easeInOut, motion } from "motion/react";
import Editor from '@monaco-editor/react';
const getExtension = (fileName = "") => fileName.split(".").pop()?.toLowerCase() || "";

const getFileContent = (file) => {
  if (typeof file?.content === "string") {
    return file.content;
  }

  return typeof file?.code === "string" ? file.code : "";
};

const injectIntoDocument = (html, styles, scripts) => {
  let document = html || "<!doctype html><html><head></head><body></body></html>";

  if (styles) {
    const styleTag = `<style>${styles}</style>`;
    document = document.replace("</head>", `${styleTag}</head>`);
  }

  if (scripts) {
    const scriptTag = `<script>${scripts}</script>`;
    document = document.replace("</body>", `${scriptTag}</body>`);
  }

  return document;
};

const Artifact = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [tab, setTab] = useState("code");
  const [activeFile, setActiveFile] = useState(0);
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false)
  const artifacts = useSelector((state) => state.message?.artifacts || []);
  const files = artifacts.flatMap((artifact) => (
    Array.isArray(artifact?.files) ? artifact.files : []
  ));

  if (artifacts.length === 0) {
    return null;
  }

  const title = artifacts[0]?.summary || artifacts[0]?.type || "Artifacts";
  const selectedFile = files[activeFile] || files[0];
  const fileContent = getFileContent(selectedFile);
  const previewContent = typeof selectedFile?.preview === "string"
    ? selectedFile.preview
    : typeof selectedFile?.preview?.html === "string"
      ? selectedFile.preview.html
      : fileContent;
  const previewUrl = typeof selectedFile?.previewUrl === "string"
    ? selectedFile.previewUrl
    : typeof selectedFile?.url === "string"
      ? selectedFile.url
      : "";
  const fileName = selectedFile?.name?.toLowerCase() || "";
  const htmlFile = files.find((file) => ["html", "htm", "xhtml"].includes(getExtension(file?.name)));
  const styles = files
    .filter((file) => getExtension(file?.name) === "css")
    .map(getFileContent)
    .filter(Boolean)
    .join("\n");
  const scripts = files
    .filter((file) => ["js", "mjs"].includes(getExtension(file?.name)))
    .map(getFileContent)
    .filter(Boolean)
    .join("\n");
  const isHtml = /\.(html?|xhtml)$/.test(fileName)
    || /<!doctype html|<html[\s>]|<body[\s>]/i.test(previewContent);
  const isImage = /\.(png|jpe?g|gif|svg|webp)$/.test(fileName);
  const hasWebPreview = Boolean(previewUrl || htmlFile || isHtml || styles || scripts);
  const previewDocument = injectIntoDocument(
    isHtml ? previewContent : getFileContent(htmlFile),
    styles,
    scripts
  );

  const copyFile = async () => {
    if (typeof fileContent !== "string" || !fileContent) {
      return;
    }

    try {
      await navigator.clipboard.writeText(fileContent);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Unable to copy artifact:", error);
    }
  };

  const PanelContent = () => (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center border-b border-white/[0.06] bg-white/[0.04] p-1">
        <button
          type="button"
          onClick={() => setTab("code")}
          className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 ${tab === "code" ? "bg-indigo-500 text-white" : "text-slate-500 hover:text-slate-200"}`}
        >
          <Code2 size={14} /> Code
        </button>
        <button
          type="button"
          onClick={() => setTab("preview")}
          className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 ${tab === "preview" ? "bg-indigo-500 text-white" : "text-slate-500 hover:text-slate-200"}`}
        >
          <Eye size={14} /> Preview
        </button>
      </div>

      <div className="flex shrink-0 overflow-x-auto border-b border-white/[0.06] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {files.map((file, index) => (
          <button
            key={`${file?.name || "file"}-${index}`}
            type="button"
            onClick={() => setActiveFile(index)}
            className={`relative cursor-pointer whitespace-nowrap border-r border-white/[0.05] bg-transparent px-4 py-2.5 text-[11px] font-medium transition-colors duration-150 ${activeFile === index ? "text-indigo-400" : "text-slate-500 hover:text-slate-300"}`}
          >
            {file?.name || "Unnamed file"}
            {activeFile === index && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-t-full bg-indigo-500" />
            )}
          </button>
        ))}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        {files.length === 0 ? (
          <p className="text-xs text-slate-600">No files generated.</p>
        ) : tab === "preview" ? (
          previewUrl && isImage ? (
            <img
              src={previewUrl}
              alt={`Preview of ${selectedFile?.name || "artifact"}`}
              className="h-auto max-w-full rounded-lg border border-white/[0.06]"
            />
          ) : previewUrl ? (
            <iframe
              title={`Preview of ${selectedFile?.name || "artifact"}`}
              src={previewUrl}
              sandbox="allow-scripts"
              className="h-[60vh] min-h-[360px] w-full rounded-lg border border-white/[0.06] bg-white lg:h-full lg:min-h-[420px]"
            />
          ) : hasWebPreview ? (
            <iframe
              title={`Preview of ${selectedFile?.name || "artifact"}`}
              srcDoc={previewDocument}
              sandbox="allow-scripts"
              className="h-[60vh] min-h-[360px] w-full rounded-lg border border-white/[0.06] bg-white lg:h-full lg:min-h-[420px]"
            />
          ) : (
            <div className="rounded-lg border border-white/[0.06] bg-white/[0.03] p-3">
              <p className="mb-2 text-xs text-slate-500">
                This file does not have a visual preview.
              </p>
              <pre className="whitespace-pre-wrap break-words text-xs leading-relaxed text-slate-300">
                {previewContent || "No preview available."}
              </pre>
            </div>
          )
        ) : (
          <pre className="whitespace-pre-wrap break-words rounded-lg border border-white/[0.06] bg-white/[0.03] p-3 text-xs leading-relaxed text-slate-300">
            {fileContent || "No code available."}
          </pre>
        )}
      </div>
    </div>
  );

  return (
    <>
    {!mobileOpen && (
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open artifacts"
        className="lg:hidden fixed bottom-24 right-4 z-40 flex h-11 items-center gap-2 rounded-xl border border-indigo-400/20 bg-indigo-600 px-3.5 text-[12px] font-medium text-white shadow-lg shadow-indigo-950/40 cursor-pointer transition-colors duration-150 hover:bg-indigo-500"
      >
        <Code2 size={16} />
        <span>Artifact</span>
      </button>
    )}

    {mobileOpen && (
      <button
        type="button"
        onClick={() => setMobileOpen(false)}
        aria-label="Close artifact"
        className="fixed inset-0 z-[55] bg-black/60 lg:hidden"
      />
    )}
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: mobileOpen ? 0 : "100%" }}
      transition={{ duration: 0.22, ease: easeInOut }}
      className="fixed inset-y-0 right-0 z-[60] h-dvh w-[calc(100%-24px)] max-w-[380px] border-l border-white/[0.06] bg-[#0d0f14] lg:hidden"
      aria-hidden={!mobileOpen}
    >
      <div className="flex h-full min-h-0 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-2 border-b border-white/[0.06] px-3">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-indigo-500/20 bg-indigo-500/10">
            <Code2 className="text-indigo-400" size={12} />
          </div>
          <div className="min-w-0 flex-1 truncate text-[13px] font-medium text-slate-200" title={title}>
            {title}
          </div>
          <button
            type="button"
            aria-label="Copy selected artifact"
            onClick={copyFile}
            disabled={!fileContent}
            className="flex h-8 shrink-0 items-center gap-1.5 rounded-lg border-none bg-transparent px-2 text-[11px] font-medium text-slate-400 transition-colors duration-150 hover:bg-white/[0.05] hover:text-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Copy size={14} />
            {copied ? "Copied" : "Copy"}
          </button>
          <button
            type="button"
            aria-label="Close artifacts"
            onClick={() => setMobileOpen(false)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-none bg-transparent text-slate-400 transition-colors hover:bg-white/[0.05] hover:text-slate-200"
          >
            <X size={17} />
          </button>
        </div>
        <PanelContent />
      </div>
    </motion.div>

    <motion.div
      initial={{ width: 250 }}
      animate={{ width: collapsed ? 48 : 250 }}
      transition={{ duration: 0.25, ease: easeInOut }}
      className="hidden h-screen shrink-0 overflow-hidden border border-white/[0.06] lg:flex"
    >
      <div className="flex h-full w-full flex-col bg-[#0d0f14]">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-white/[0.06] px-3">
          <button
            type="button"
            aria-label={collapsed ? "Expand artifacts" : "Collapse artifacts"}
            onClick={() => setCollapsed((value) => !value)}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-none bg-transparent text-slate-500 transition-colors hover:bg-white/[0.05] hover:text-slate-200"
          >
            {collapsed ? <PanelRightOpen size={14} /> : <PanelRightClose size={14} />}
          </button>

          {!collapsed && (
            <>
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-indigo-500/20 bg-indigo-500/10">
                <Code2 className="text-indigo-400" size={12} />
              </div>
              <div className="truncate text-[13px] font-medium text-slate-200" title={title}>
                {title}
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  aria-label="Copy selected artifact"
                  onClick={copyFile}
                  disabled={!fileContent}
                  className="flex items-center gap-1.5 rounded-lg border-none bg-transparent px-2.5 py-1.5 text-[11px] font-medium text-slate-400 transition-colors duration-150 hover:bg-white/[0.05] hover:text-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Copy size={15} />
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </>
          )}
        </div>
        {!collapsed && <PanelContent />}
      </div>
    </motion.div>
    </>
  );
};

export default Artifact;
