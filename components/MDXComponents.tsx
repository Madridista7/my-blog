import CodeBlock from "./CodeBlock";

/**
 * MDX 组件覆盖：pre → 带复制按钮的代码块；a → 外链新窗口打开。
 */
export const mdxComponents = {
  pre: (props: React.ComponentProps<"pre">) => <CodeBlock {...props} />,
  a: ({ href, children, ...props }: React.ComponentProps<"a">) => {
    const external =
      typeof href === "string" && /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {children}
      </a>
    );
  },
};
