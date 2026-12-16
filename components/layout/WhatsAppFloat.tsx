"use client";

import { useI18n } from "@/lib/i18n/provider";
import { useUI } from "@/lib/ui-store";
import { cn } from "@/lib/utils";
import { EXTERNAL, whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "../ui/Icons";

/**
 * WhatsApp fixo, só no mobile (no desktop o botão está no cabeçalho).
 * É uma barra de largura total colada ao fundo do ecrã, em vez de um botão a flutuar por cima do
 * conteúdo: nunca fica sobre texto ou botões a meio do ecrã. O fundo da página fica sempre visível
 * porque o rodapé reserva espaço por baixo (`pb-28`), e `scroll-padding-bottom` (globals.css) impede
 * que um elemento focado pelo teclado fique escondido por trás dela.
 * Esconde-se com o menu aberto (o menu tem o seu próprio botão de WhatsApp).
 */
export function WhatsAppFloat() {
  const { t } = useI18n();
  const menuOpen = useUI((s) => s.menuOpen);

  return (
    <a
      href={whatsappLink(t.whatsapp.general)}
      {...EXTERNAL}
      aria-hidden={menuOpen || undefined}
      tabIndex={menuOpen ? -1 : undefined}
      className={cn(
        "fixed inset-x-0 bottom-0 z-20 inline-flex h-[calc(3rem+env(safe-area-inset-bottom))] items-center justify-center gap-2 bg-ink pb-[env(safe-area-inset-bottom)] text-label uppercase text-bone",
        "transition-[opacity,background-color] duration-300 hover:bg-walnut md:hidden",
        menuOpen && "pointer-events-none opacity-0",
      )}
    >
      <WhatsAppIcon size={18} />
      {t.footer.whatsappFloat}
      <span className="sr-only"> ({t.a11y.newWindow})</span>
    </a>
  );
}
