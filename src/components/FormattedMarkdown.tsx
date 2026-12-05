import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

interface FormattedMarkdownProps {
  content: string;
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  // Safe React-node inline formatting for **bold**, *italic*, and `code` (never raw HTML injection)
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-100 text-indigo-700 font-mono text-[0.875em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
      return (
        <strong key={idx} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length >= 2) {
      return (
        <em key={idx} className="italic text-slate-700">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="my-3 rounded-xl border border-slate-200 bg-slate-950 text-slate-100 overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-slate-800 bg-slate-900/80 text-xs text-slate-400">
        <span className="font-mono">{language || "code"}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="p-3.5 overflow-x-auto text-xs leading-relaxed font-mono">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function FormattedMarkdown({ content }: FormattedMarkdownProps) {
  const blocks = content.split(/```(\w*)\n([\s\S]*?)```/g);
  const elements: React.ReactNode[] = [];

  for (let i = 0; i < blocks.length; i += 3) {
    const textSegment = blocks[i];
    const lang = blocks[i + 1];
    const codeSegment = blocks[i + 2];

    if (textSegment && textSegment.trim().length > 0) {
      const lines = textSegment.split("\n");
      lines.forEach((line, lineIdx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          elements.push(<div key={`sp-${i}-${lineIdx}`} className="h-2" />);
        } else if (trimmed.startsWith("### ")) {
          elements.push(
            <h4
              key={`h3-${i}-${lineIdx}`}
              className="text-sm font-semibold text-slate-900 mt-2 mb-1"
            >
              {renderInlineFormatting(trimmed.slice(4))}
            </h4>
          );
        } else if (trimmed.startsWith("## ")) {
          elements.push(
            <h3
              key={`h2-${i}-${lineIdx}`}
              className="text-base font-semibold text-slate-900 mt-2.5 mb-1"
            >
              {renderInlineFormatting(trimmed.slice(3))}
            </h3>
          );
        } else if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
          elements.push(
            <div key={`ul-${i}-${lineIdx}`} className="flex items-start gap-2 text-sm text-slate-700 leading-relaxed pl-1">
              <span className="text-indigo-600 mt-0.5 select-none">•</span>
              <span>{renderInlineFormatting(trimmed.slice(2))}</span>
            </div>
          );
        } else if (/^\d+\.\s/.test(trimmed)) {
          const match = trimmed.match(/^(\d+\.)\s(.*)$/);
          elements.push(
            <div key={`ol-${i}-${lineIdx}`} className="flex items-start gap-2 text-sm text-slate-700 leading-relaxed pl-1">
              <span className="font-mono text-xs font-semibold text-indigo-600 mt-1 tabular-nums shrink-0">
                {match?.[1]}
              </span>
              <span>{renderInlineFormatting(match?.[2] ?? trimmed)}</span>
            </div>
          );
        } else {
          elements.push(
            <p key={`p-${i}-${lineIdx}`} className="text-sm text-slate-700 leading-relaxed">
              {renderInlineFormatting(trimmed)}
            </p>
          );
        }
      });
    }

    if (codeSegment !== undefined) {
      elements.push(
        <CodeBlock key={`code-${i}`} code={codeSegment.replace(/\n$/, "")} language={lang || "text"} />
      );
    }
  }

  return <div className="space-y-1">{elements}</div>;
}
