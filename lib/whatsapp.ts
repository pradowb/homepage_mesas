/**
 * WhatsApp: o único canal de contacto do site.
 * O número está só aqui. Todos os botões e links de WhatsApp usam `whatsappLink()`.
 * As mensagens pré-preenchidas (PT/EN) estão em `lib/i18n/dictionaries/{pt,en}.ts` → `whatsapp`.
 */

// Formato internacional, sem "+", espaços nem zeros iniciais (351 = Portugal).
// REVER (dono): confirmar que este é o número de WhatsApp do ateliê.
export const WHATSAPP_NUMBER = "351932034561";

/** Link wa.me com a mensagem codificada. Abrir sempre em nova janela (`target="_blank"`). */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Atributos para todos os links de WhatsApp: nova janela, sem acesso a `window.opener`. */
export const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" } as const;
