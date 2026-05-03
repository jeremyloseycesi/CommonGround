import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Props {
  children: string;
  className?: string;
}

// Move all component definitions outside the parent component
const H1Component = (props: any) => (
  <h1 className="mt-3 mb-2 text-base font-semibold text-zinc-50" {...props} />
);

const H2Component = (props: any) => (
  <h2 className="mt-3 mb-2 text-sm font-semibold uppercase tracking-wider text-cyan-300" {...props} />
);

const H3Component = (props: any) => (
  <h3 className="mt-2 mb-1 text-xs font-semibold uppercase tracking-wider text-zinc-300" {...props} />
);

const PComponent = (props: any) => (
  <p className="mb-2 last:mb-0 leading-relaxed" {...props} />
);

const UlComponent = (props: any) => (
  <ul className="mb-2 list-disc pl-5 space-y-0.5" {...props} />
);

const OlComponent = (props: any) => (
  <ol className="mb-2 list-decimal pl-5 space-y-0.5" {...props} />
);

const LiComponent = (props: any) => (
  <li className="leading-relaxed" {...props} />
);

const StrongComponent = (props: any) => (
  <strong className="font-semibold text-zinc-50" {...props} />
);

const EmComponent = (props: any) => (
  <em className="italic text-zinc-200" {...props} />
);

const CodeComponent = ({ className: c, children, ...rest }: any) => {
  const isBlock = (c ?? "").startsWith("language-");
  if (isBlock) {
    return (
      <code className="block whitespace-pre-wrap rounded bg-zinc-950/80 px-2 py-1.5 font-mono text-[12px] text-zinc-100" {...rest}>
        {children}
      </code>
    );
  }
  return (
    <code className="rounded bg-zinc-800/80 px-1 py-0.5 font-mono text-[12px] text-cyan-200" {...rest}>
      {children}
    </code>
  );
};

const PreComponent = (props: any) => (
  <pre className="mb-2 overflow-x-auto" {...props} />
);

const AComponent = (props: any) => (
  <a
    {...props}
    target="_blank"
    rel="noreferrer"
    className="text-cyan-300 underline hover:text-cyan-200"
  >
    {props.children || props.href}
  </a>
);

const BlockquoteComponent = (props: any) => (
  <blockquote className="mb-2 border-l-2 border-zinc-700 pl-3 italic text-zinc-300" {...props} />
);

const TableComponent = (props: any) => (
  <div className="mb-2 overflow-x-auto">
    <table className="w-full border-collapse text-xs" {...props} />
  </div>
);

const ThComponent = (props: any) => (
  <th className="border border-zinc-700 bg-zinc-800/60 px-2 py-1 text-left font-semibold" {...props} />
);

const TdComponent = (props: any) => (
  <td className="border border-zinc-700 px-2 py-1" {...props} />
);

const HrComponent = () => (
  <hr className="my-3 border-zinc-700/60" />
);

export default function Markdown({ children, className = "" }: Props) {
  return (
    <div className={`markdown ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: H1Component,
          h2: H2Component,
          h3: H3Component,
          p: PComponent,
          ul: UlComponent,
          ol: OlComponent,
          li: LiComponent,
          strong: StrongComponent,
          em: EmComponent,
          code: CodeComponent,
          pre: PreComponent,
          a: AComponent,
          blockquote: BlockquoteComponent,
          table: TableComponent,
          th: ThComponent,
          td: TdComponent,
          hr: HrComponent,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}