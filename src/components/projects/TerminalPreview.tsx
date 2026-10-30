import type { ProjectTerminal } from "@/types/project";

export default function TerminalPreview({ terminal, compact = false }: { terminal: ProjectTerminal; compact?: boolean }) {
  return (
    <div className="font-mono">
      <div className="flex h-8 items-center gap-1.5 border-b border-white/10 bg-[#202020] px-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="ml-3 truncate text-[10px] uppercase tracking-[0.16em] text-white/35">{terminal.title}</span>
      </div>
      <div className={`overflow-x-auto bg-[#131313] p-5 text-left text-[11px] leading-5 sm:text-xs sm:leading-6 ${compact ? "aspect-[16/9] overflow-y-hidden" : ""}`}>
        {terminal.lines.map((line, index) => {
          if (line.kind === "gap") return <div key={index} className="h-3" />;
          return (
            <p key={index} className={`whitespace-pre ${line.kind === "cmd" ? "text-white/80" : "text-[#7fd1b9]"}`}>
              {line.kind === "cmd" && !line.text.startsWith("  ") && <span className="mr-2 text-white/35">$</span>}
              {line.text}
            </p>
          );
        })}
      </div>
    </div>
  );
}
