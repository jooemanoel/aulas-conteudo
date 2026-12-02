// Regrava concursos/<concurso>/catalogo.json de cada concurso e o concursos.json da raiz.
//
// Uso: npm run catalogo
// Normalmente roda dentro do npm run publicar; use sozinho para conferir o resultado.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gerarCatalogo, gerarIndice, listarConcursos, PASTA_CONCURSOS, RAIZ } from "./lib.js";

const gravar = (caminho, dados) => writeFileSync(caminho, JSON.stringify(dados, null, 2) + "\n");

/** Gera e grava todos os catálogos. Devolve [{ dados, catalogo }]. */
export function atualizarCatalogos() {
  const agora = new Date();
  const catalogos = listarConcursos().map((id) => {
    const pasta = join(PASTA_CONCURSOS, id);
    const dados = JSON.parse(readFileSync(join(pasta, "concurso.json"), "utf8"));
    if (dados.id !== id) throw new Error(`concursos/${id}/concurso.json tem id "${dados.id}"; precisa ser igual ao nome da pasta`);
    const catalogo = gerarCatalogo(pasta, { agora });
    gravar(join(pasta, "catalogo.json"), catalogo);
    return { dados, catalogo };
  });
  gravar(join(RAIZ, "concursos.json"), gerarIndice(catalogos, { agora }));
  return catalogos;
}

if (import.meta.main) {
  for (const { dados, catalogo } of atualizarCatalogos()) {
    const semAudio = catalogo.aulas.filter((a) => !a.mp3).length;
    console.log(`${dados.id}: ${catalogo.aulas.length} aulas${semAudio ? ` (${semAudio} sem áudio)` : ""}`);
  }
}
