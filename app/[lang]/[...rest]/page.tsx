import { notFound } from "next/navigation";

/** Qualquer rota inexistente mostra a página "não encontrada" no idioma certo. */
export default function CatchAll() {
  notFound();
}
