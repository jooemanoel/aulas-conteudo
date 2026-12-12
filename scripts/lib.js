// Funções comuns aos scripts: leitura dos concursos e geração dos catálogos.
//
// Estrutura de um concurso:
//   concursos/<concurso>/concurso.json        dados do concurso (escrito à mão)
//   concursos/<concurso>/conteudo.md          tópicos do edital ("# 1", "## 1.1", "### 1.1.1"), dão os títulos
//   concursos/<concurso>/aulas/<id>/aula.json   opcional: { titulo, itens } (aula que agrupa itens)
//   concursos/<concurso>/aulas/<id>/aula.md     aula em texto formatado (Markdown)
//   concursos/<concurso>/aulas/<id>/roteiro.txt roteiro para áudio (a aula tem um dos dois, ou os dois)
//   concursos/<concurso>/aulas/<id>/resumo.md   opcional
//   concursos/<concurso>/aulas/<id>/audio.mp3   fora do git: vai para a release "aulas-<concurso>" como <id>.mp3
//   concursos/<concurso>/catalogo.json          gerado
//
// O id da aula é o primeiro item do edital que ela cobre, com "-p<N>" quando a aula tem
// partes: "1.1.1", "1.4.1-p2". Uma aula pode agrupar itens parecidos (aula.json "itens").
// Nem toda aula tem áudio: o MP3 só existe para quem tem roteiro.txt.
//
// Aulas de revisão têm id "<módulo>.r<n>" ("1.r1": revisão 1 dos conhecimentos básicos). Não seguem
// um item do edital: ficam numa seção "<módulo>.R" no fim do módulo, e o aula.json "itens" lista os
// itens que a aula retoma (vão para "relacionados" no catálogo).
//
// Aulas de treino de discursiva têm id "<módulo>.d<n>" ("3.d2": discursiva 2 dos conhecimentos
// específicos). Cada uma traz uma questão discursiva com enunciado, plano de resolução e resposta.
// Ficam numa seção "<módulo>.D" ("Treino de discursiva"), antes da revisão, e o aula.json "itens"
// lista os itens que a questão cobra.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const RAIZ = resolve(fileURLToPath(import.meta.url), "../..");
export const PASTA_CONCURSOS = join(RAIZ, "concursos");
export const REPOSITORIO = "jooemanoel/aulas-conteudo";
export const URL_PAGES = "https://jooemanoel.github.io/aulas-conteudo/";

export const tagDoConcurso = (concurso) => `aulas-${concurso}`;
export const urlAudios = (concurso) => `https://github.com/${REPOSITORIO}/releases/download/${tagDoConcurso(concurso)}/`;

export const ID_AULA = /^(\d+\.\d+\.\d+)(?:-p(\d+))?$/;
export const ID_REVISAO = /^(\d+)\.r(\d+)$/;
export const ID_DISCURSIVA = /^(\d+)\.d(\d+)$/;

// Siglas que continuam em maiúsculas quando um título todo em maiúsculas é convertido.
const SIGLAS = ["CGU", "TCU", "SFC", "AFFC", "SQL", "LGPD", "SUS"];

/** "ESTADO, DEMOCRACIA E CIÊNCIA POLÍTICA:" → "Estado, democracia e ciência política" */
export function frase(texto) {
  // "CONHECIMENTOS ESPECÍFICOS - CARGO 4: ..." fica só com a parte antes do traço.
  const t = texto.split(/\s[-–]\s/)[0].trim().replace(/[:.]+$/, "").trim();
  let minusculo = t;
  if (t === t.toUpperCase()) {
    minusculo = t.toLocaleLowerCase("pt-BR");
    for (const s of SIGLAS) minusculo = minusculo.replace(new RegExp(`\\b${s.toLowerCase()}\\b`, "g"), s);
  }
  return minusculo.charAt(0).toLocaleUpperCase("pt-BR") + minusculo.slice(1);
}

/** Lê "# 1 ...", "## 1.1 ..." e "### 1.1.1 ..." do conteudo.md: { "1": "...", "1.1": "...", "1.1.1": "..." } */
export function lerTitulos(markdown) {
  const titulos = {};
  for (const linha of markdown.split(/\r?\n/)) {
    const m = /^#{1,3}\s+(\d+(?:\.\d+){0,2})\s+(.+)$/.exec(linha);
    if (m) titulos[m[1]] = frase(m[2]);
  }
  return titulos;
}

/** Título do primeiro "# " de uma aula em Markdown ("# 1.1.1 Leitura e texto" → "Leitura e texto"). */
export function tituloDoMarkdown(texto) {
  const m = /^#\s+(?:\d[\d.]*(?:(?:,\s*|\s+e\s+)\d[\d.]*)*\s+)?(.+)$/m.exec(texto);
  return m ? m[1].trim() : null;
}

/** Título da primeira linha do roteiro ("AULA. ITEM ... DO EDITAL: TEMA. PARTE ..."), se houver. */
export function tituloDoRoteiro(texto) {
  const m = /DO EDITAL:\s*(.+)/.exec(texto.split(/\r?\n/)[0] ?? "");
  return m ? frase(m[1].replace(/\.\s*PARTE .*$/i, "")) : null;
}

/**
 * "1.4.1-p2" → { item: "1.4.1", parte: 2 }; "1.r1" → { item: "Revisão 1", parte: null, modulo: "1", revisao: 1 };
 * "2.d1" → { item: "Discursiva 1", parte: null, modulo: "2", discursiva: 1 };
 * null se não for um id de aula.
 */
export function lerId(id) {
  const m = ID_AULA.exec(id);
  if (m) return { item: m[1], parte: m[2] ? Number(m[2]) : null };
  const r = ID_REVISAO.exec(id);
  if (r) return { item: `Revisão ${Number(r[2])}`, parte: null, modulo: r[1], revisao: Number(r[2]) };
  const d = ID_DISCURSIVA.exec(id);
  return d ? { item: `Discursiva ${Number(d[2])}`, parte: null, modulo: d[1], discursiva: Number(d[2]) } : null;
}

/** Chave de ordem [módulo, seção, item]; o treino de discursiva e a revisão vão para o fim do módulo, nessa ordem. */
const chave = (a) =>
  a.revisao
    ? [Number(a.modulo), Infinity, a.revisao]
    : a.discursiva
      ? [Number(a.modulo), Number.MAX_VALUE, a.discursiva]
      : a.item.split(".").map(Number);

/** Ordena "1.10.2" depois de "1.9.1", as partes em sequência e as revisões no fim do módulo. */
export function comparar(a, b) {
  const pa = chave(a);
  const pb = chave(b);
  for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pa[i] - pb[i];
  return (a.parte ?? 0) - (b.parte ?? 0);
}

/** sha256 do arquivo em hexadecimal. */
export function sha256(caminho) {
  return createHash("sha256").update(readFileSync(caminho)).digest("hex");
}

/** Hash curto usado para furar o cache do Pages (?v=...). */
const hashCurto = (caminho) => sha256(caminho).slice(0, 12);

const lerJSON = (caminho, padrao) => (existsSync(caminho) ? JSON.parse(readFileSync(caminho, "utf8")) : padrao);

/** Ids dos concursos (pastas com concurso.json), em ordem alfabética. */
export function listarConcursos(pasta = PASTA_CONCURSOS) {
  if (!existsSync(pasta)) return [];
  return readdirSync(pasta)
    .filter((nome) => existsSync(join(pasta, nome, "concurso.json")))
    .sort();
}

/**
 * Gera o catálogo de um concurso.
 * O MP3 fica fora do git: sem o arquivo local, mantém o que o catálogo anterior dizia
 * (assim um clone novo, sem os áudios, não apaga os áudios do catálogo).
 */
export function gerarCatalogo(pastaConcurso, { agora = new Date() } = {}) {
  const dados = lerJSON(join(pastaConcurso, "concurso.json"));
  const concurso = dados.id;
  const conteudo = join(pastaConcurso, "conteudo.md");
  const titulos = existsSync(conteudo) ? lerTitulos(readFileSync(conteudo, "utf8")) : {};
  const anterior = new Map((lerJSON(join(pastaConcurso, "catalogo.json"), { aulas: [] }).aulas ?? []).map((a) => [a.id, a]));

  const pastaAulas = join(pastaConcurso, "aulas");
  const aulas = [];
  for (const id of existsSync(pastaAulas) ? readdirSync(pastaAulas) : []) {
    const info = lerId(id);
    const roteiro = join(pastaAulas, id, "roteiro.txt");
    const texto = join(pastaAulas, id, "aula.md");
    const temRoteiro = existsSync(roteiro);
    const temTexto = existsSync(texto);
    if (!info || (!temRoteiro && !temTexto)) continue;
    const meta = lerJSON(join(pastaAulas, id, "aula.json"), {});
    const listados = Array.isArray(meta.itens) && meta.itens.length ? meta.itens.map(String) : null;
    // Na revisão e na discursiva, os itens do aula.json são os que ela retoma; o rótulo no app é "Revisão N"/"Discursiva N".
    const especial = info.revisao ? "revisao" : info.discursiva ? "discursiva" : null;
    const itens = especial ? [info.item] : (listados ?? [info.item]);
    if (itens[0] !== info.item) throw new Error(`${concurso}/${id}: o primeiro item de aula.json precisa ser ${info.item}`);
    const resumo = join(pastaAulas, id, "resumo.md");
    const mp3 = join(pastaAulas, id, "audio.mp3");
    const [modulo, secao] = especial
      ? [info.modulo, `${info.modulo}.${especial === "revisao" ? "R" : "D"}`]
      : [info.item.split(".")[0], info.item.split(".").slice(0, 2).join(".")];

    let audio = { mp3: null, mp3Bytes: 0, mp3Hash: null };
    if (temRoteiro && existsSync(mp3)) audio = { mp3: `${id}.mp3`, mp3Bytes: statSync(mp3).size, mp3Hash: hashCurto(mp3) };
    else if (temRoteiro && anterior.get(id)?.mp3) ({ mp3: audio.mp3, mp3Bytes: audio.mp3Bytes, mp3Hash: audio.mp3Hash } = anterior.get(id));

    aulas.push({
      id,
      item: info.item,
      parte: info.parte,
      titulo:
        meta.titulo ??
        (itens.length === 1 ? titulos[info.item] : null) ??
        (temTexto ? tituloDoMarkdown(readFileSync(texto, "utf8")) : null) ??
        (temRoteiro ? tituloDoRoteiro(readFileSync(roteiro, "utf8")) : null) ??
        `Item ${info.item}`,
      itens,
      ...(especial ? { tipo: especial, relacionados: listados ?? [] } : {}),
      modulo,
      secao,
      texto: temTexto ? `aulas/${id}/aula.md` : null,
      textoHash: temTexto ? hashCurto(texto) : null,
      roteiro: temRoteiro ? `aulas/${id}/roteiro.txt` : null,
      roteiroHash: temRoteiro ? hashCurto(roteiro) : null,
      resumo: existsSync(resumo) ? `aulas/${id}/resumo.md` : null,
      resumoHash: existsSync(resumo) ? hashCurto(resumo) : null,
      ...audio,
    });
  }
  aulas.sort(comparar);
  const usados = new Set(aulas.flatMap((a) => [a.modulo, a.secao]));
  // "1" < "1.1" < "1.2" < "1.10" < "2"
  const ordenar = (a, b) => a.localeCompare(b, "en", { numeric: true });
  const grupos = Object.fromEntries([...usados].sort(ordenar).map((k) => [k, titulos[k] ?? (k.endsWith(".R") ? "Revisão" : k.endsWith(".D") ? "Treino de discursiva" : `Item ${k}`)]));

  // Cursos sem edital (conhecimentos gerais, escola): os apps mostram "Aula 1", "Aula 2"... em cada disciplina.
  if (dados.numeracao && dados.numeracao !== "simples") throw new Error(`${concurso}/concurso.json: numeracao só aceita "simples"`);
  const numeracao = dados.numeracao ? { numeracao: dados.numeracao } : {};
  const catalogo = { concurso, versao: agora.toISOString(), audios: urlAudios(concurso), ...numeracao, grupos, aulas };
  // A versão só muda quando o conteúdo muda: o app compara versões para saber se há novidade.
  const antigo = lerJSON(join(pastaConcurso, "catalogo.json"), null);
  if (antigo && JSON.stringify({ ...antigo, versao: "" }) === JSON.stringify({ ...catalogo, versao: "" })) catalogo.versao = antigo.versao;
  return catalogo;
}

/** Lista de concursos publicada em concursos.json. */
export function gerarIndice(catalogos, { agora = new Date() } = {}) {
  const concursos = catalogos.map(({ dados, catalogo }) => ({
    ...dados,
    catalogo: `concursos/${dados.id}/catalogo.json`,
    versao: catalogo.versao,
    totalAulas: catalogo.aulas.length,
  }));
  const antigo = lerJSON(join(RAIZ, "concursos.json"), null);
  const versao = antigo && JSON.stringify(antigo.concursos) === JSON.stringify(concursos) ? antigo.versao : agora.toISOString();
  return { versao, concursos };
}
