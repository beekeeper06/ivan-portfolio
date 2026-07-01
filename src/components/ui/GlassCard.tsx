import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

export default function GlassCard({
  children,
  className = "",
}: Props) {
  return (
    <div
      className={`
        glass
        rounded-3xl
        border
        border-cyan-400/20
        p-6
        transition-all
        duration-300
        hover:border-cyan-400
        hover:shadow-[0_0_30px_rgba(0,255,245,0.3)]
        ${className}
      `}
    >
      {children}
    </div>
  );
}