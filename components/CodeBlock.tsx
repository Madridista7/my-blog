"use client";

import { useRef, useState } from "react";

/**
 * 代码块包装：渲染「复制」按钮，点击后复制整段代码。
 * 由 MDX 的 pre 覆盖组件调用，children 是 Shiki 高亮后的代码。
 */
export default function CodeBlock({
  children,
  ...props
}: React.ComponentProps<"pre">) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const text = preRef.current?.innerText ?? "";
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      } else {
        // 非安全上下文（如 http 站点）的降级方案
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 剪贴板不可用时静默失败
    }
  };

  return (
    <div className="group/code relative">
      <button
        type="button"
        onClick={copy}
        aria-label="复制代码"
        className="absolute right-3 top-3 z-10 rounded-md border border-neutral-200 bg-white/90 px-2 py-1 text-xs text-neutral-500 backdrop-blur transition hover:text-neutral-900 sm:opacity-0 sm:group-hover/code:opacity-100 dark:border-neutral-700 dark:bg-neutral-900/90 dark:text-neutral-400 dark:hover:text-neutral-100"
      >
        {copied ? "已复制" : "复制"}
      </button>
      <pre
        ref={preRef}
        {...props}
        className={`overflow-x-auto px-4 pb-4 pt-9 text-[13px] leading-relaxed ${props.className ?? ""}`}
      >
        {children}
      </pre>
    </div>
  );
}
