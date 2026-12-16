"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Fica fixo (sticky) só no desktop (≥1024px) e só quando cabe inteiro no espaço visível abaixo do cabeçalho.
 * Se for mais alto do que esse espaço, comporta-se como um bloco normal (não fica preso com o fundo cortado).
 * `top` em px tem de corresponder à classe `lg:top-[…]` passada em `stickyClassName`.
 */
export function StickyIfFits({
  children,
  top,
  className,
  stickyClassName,
}: {
  children: ReactNode;
  top: number;
  className?: string;
  stickyClassName: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [fits, setFits] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => setFits(el.offsetHeight + top + 16 <= window.innerHeight);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    window.addEventListener("resize", check);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", check);
    };
  }, [top]);

  return (
    <div ref={ref} className={cn(className, fits && stickyClassName)}>
      {children}
    </div>
  );
}
