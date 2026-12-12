import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { comparar, frase, gerarCatalogo, lerId, lerTitulos, tituloDoRoteiro } from "../scripts/lib.js";
import { combina, criarPronuncia, dividir } from "../scripts/gerar-audios.js";

test("lerId entende item e parte", () => {
  assert.deepEqual(lerId("1.1.1"), { item: "1.1.1", parte: null });
  assert.deepEqual(lerId("1.4.1-p2"), { item: "1.4.1", parte: 2 });
  assert.equal(lerId("1.1"), null);
  assert.equal(lerId("aula_1.1.1_x"), null);
});

test("comparar ordena itens numericamente e partes em sequência", () => {
  const ids = ["1.10.1", "1.4.1-p2", "1.2.1", "1.4.1-p1"].map(lerId).sort(comparar);
  assert.deepEqual(ids.map((a) => [a.item, a.parte]), [["1.2.1", null], ["1.4.1", 1], ["1.4.1", 2], ["1.10.1", null]]);
});

test("frase, lerTitulos e tituloDoRoteiro", () => {
  assert.equal(frase("ESTADO, DEMOCRACIA E CIÊNCIA POLÍTICA:"), "Estado, democracia e ciência política");
  assert.equal(frase("CONHECIMENTOS ESPECÍFICOS - CARGO 4: AFFC"), "Conhecimentos específicos");
  const t = lerTitulos("# 1 CONHECIMENTOS BÁSICOS\n\n## 1.1 ESTADO:\n\n### 1.1.1 Estado e legitimidade.\n#### 1.1.1.1 ignorado");
  assert.deepEqual(t, { 1: "Conhecimentos básicos", "1.1": "Estado", "1.1.1": "Estado e legitimidade" });
  assert.equal(
    tituloDoRoteiro("AULA. ITEM UM PONTO QUATRO PONTO UM DO EDITAL: ORGANIZAÇÃO ADMINISTRATIVA. PARTE DOIS DE DUAS\n\nTexto"),
    "Organização administrativa"
  );
  assert.equal(tituloDoRoteiro("Sem cabeçalho"), null);
});

function criarConcurso(arquivos) {
  const pasta = mkdtempSync(join(tmpdir(), "aulas-"));
  writeFileSync(join(pasta, "concurso.json"), JSON.stringify({ id: "teste-2026", nome: "Teste" }));
  for (const [caminho, conteudo] of Object.entries(arquivos)) {
    mkdirSync(join(pasta, caminho, ".."), { recursive: true });
    writeFileSync(join(pasta, caminho), conteudo);
  }
  return pasta;
}

test("gerarCatalogo liga roteiro, resumo e áudio de cada aula", () => {
  const pasta = criarConcurso({
    "conteudo.md": "## 1.2 SOCIEDADE:\n### 1.2.1 Fundamentos.",
    "aulas/1.2.1/roteiro.txt": "abc",
    "aulas/1.2.1/audio.mp3": "mp3",
    "aulas/1.4.1-p1/roteiro.txt": "AULA. ITEM X DO EDITAL: ORGANIZAÇÃO. PARTE UM DE DUAS",
    "aulas/1.4.1-p1/resumo.md": "# r",
    "aulas/1.4.1-p2/roteiro.txt": "x",
    "aulas/sem-id/roteiro.txt": "ignorado",
    "aulas/1.9.9/so-resumo.md": "sem roteiro: ignorada",
  });
  try {
    const c = gerarCatalogo(pasta);
    assert.equal(c.concurso, "teste-2026");
    assert.equal(c.audios, "https://github.com/jooemanoel/aulas-conteudo/releases/download/aulas-teste-2026/");
    assert.deepEqual(c.aulas.map((a) => a.id), ["1.2.1", "1.4.1-p1", "1.4.1-p2"]);
    const [um, dois] = c.aulas;
    assert.equal(um.titulo, "Fundamentos");
    assert.equal(um.roteiro, "aulas/1.2.1/roteiro.txt");
    assert.equal(um.mp3, "1.2.1.mp3");
    assert.equal(um.mp3Bytes, 3);
    assert.match(um.mp3Hash, /^[0-9a-f]{12}$/);
    assert.equal(um.resumo, null);
    assert.equal(dois.titulo, "Organização");
    assert.equal(dois.parte, 1);
    assert.equal(dois.resumo, "aulas/1.4.1-p1/resumo.md");
    assert.equal(dois.mp3, null);
    assert.equal(c.grupos["1.2"], "Sociedade");
    assert.equal(c.grupos["1.4"], "Item 1.4");
  } finally {
    rmSync(pasta, { recursive: true, force: true });
  }
});

test("gerarCatalogo mantém o áudio do catálogo anterior quando o MP3 não está no clone", () => {
  const pasta = criarConcurso({ "aulas/1.1.1/roteiro.txt": "abc" });
  try {
    const anterior = { aulas: [{ id: "1.1.1", mp3: "1.1.1.mp3", mp3Bytes: 99, mp3Hash: "abcdef123456" }] };
    writeFileSync(join(pasta, "catalogo.json"), JSON.stringify(anterior));
    const [aula] = gerarCatalogo(pasta).aulas;
    assert.deepEqual([aula.mp3, aula.mp3Bytes, aula.mp3Hash], ["1.1.1.mp3", 99, "abcdef123456"]);
  } finally {
    rmSync(pasta, { recursive: true, force: true });
  }
});

test("gerarCatalogo só muda a versão quando o conteúdo muda", () => {
  const pasta = criarConcurso({ "aulas/1.1.1/roteiro.txt": "abc" });
  try {
    const primeiro = gerarCatalogo(pasta, { agora: new Date("2026-01-01") });
    writeFileSync(join(pasta, "catalogo.json"), JSON.stringify(primeiro));
    assert.equal(gerarCatalogo(pasta, { agora: new Date("2026-02-01") }).versao, primeiro.versao);
    writeFileSync(join(pasta, "aulas/1.1.1/roteiro.txt"), "mudou");
    assert.equal(gerarCatalogo(pasta, { agora: new Date("2026-02-01") }).versao, "2026-02-01T00:00:00.000Z");
  } finally {
    rmSync(pasta, { recursive: true, force: true });
  }
});

test("pronúncia troca termos só fora dos títulos", () => {
  const p = criarPronuncia({ STF: "ésse tê éfe", define: "x" });
  assert.equal(p("O STF decide.\nTÍTULO DO STF"), "O ésse tê éfe decide.\nTÍTULO DO STF");
  assert.equal(p("STFX fica"), "STFX fica");
});

test("dividir agrupa parágrafos e fecha títulos com ponto", () => {
  assert.deepEqual(dividir("TÍTULO\n\nTexto um.\n\nTexto dois."), ["TÍTULO.\n\nTexto um.\n\nTexto dois."]);
});

test("filtro do gerar-audios por concurso, concurso/prefixo ou id", () => {
  assert.equal(combina("cgu-2026", "cgu-2026", "1.1.1"), true);
  assert.equal(combina("cgu-2026/1.4", "cgu-2026", "1.4.1-p1"), true);
  assert.equal(combina("cgu-2026/1.4", "ms-2026", "1.4.1"), false);
  assert.equal(combina("1.4.4", "ms-2026", "1.4.4"), true);
  assert.equal(combina("1.4.4", "ms-2026", "1.4.5"), false);
});

test("aula em texto formatado, sem áudio, agrupando itens", () => {
  const pasta = criarConcurso({
    "conteudo.md": "## 1.1 LÍNGUA PORTUGUESA\n### 1.1.1 Compreensão\n### 1.1.2 Tipologia",
    "aulas/1.1.1/aula.md": "# 1.1.1, 1.1.2 e 1.1.14 Leitura e texto\n\nCorpo.",
    "aulas/1.1.1/aula.json": JSON.stringify({ titulo: "Leitura, tipologia e comunicação", itens: ["1.1.1", "1.1.2", "1.1.14"] }),
    "aulas/1.1.1/audio.mp3": "sobra: sem roteiro, não vale",
    "aulas/1.1.3/aula.md": "# 1.1.3 Semântica\n\nCorpo.",
  });
  try {
    const [a, b] = gerarCatalogo(pasta).aulas;
    assert.equal(a.titulo, "Leitura, tipologia e comunicação");
    assert.deepEqual(a.itens, ["1.1.1", "1.1.2", "1.1.14"]);
    assert.equal(a.texto, "aulas/1.1.1/aula.md");
    assert.match(a.textoHash, /^[0-9a-f]{12}$/);
    assert.equal(a.roteiro, null);
    assert.equal(a.mp3, null, "aula sem roteiro não tem áudio");
    assert.equal(b.titulo, "Semântica", "sem aula.json nem item no conteúdo: vem do # da aula");
    assert.deepEqual(b.itens, ["1.1.3"]);
  } finally {
    rmSync(pasta, { recursive: true, force: true });
  }
});

test("aula de revisão: id próprio, seção no fim do módulo e itens relacionados", () => {
  assert.deepEqual(lerId("1.r2"), { item: "Revisão 2", parte: null, modulo: "1", revisao: 2 });
  assert.equal(lerId("1.r"), null);
  const pasta = criarConcurso({
    "conteudo.md": "# 1 BÁSICOS\n## 1.1 ESTADO\n### 1.1.1 Estado.\n# 2 COMPLEMENTARES\n## 2.1 GOVERNANÇA\n### 2.1.1 Governança.",
    "aulas/1.1.1/aula.md": "# 1.1.1 Estado\n\nCorpo.",
    "aulas/2.1.1/aula.md": "# 2.1.1 Governança\n\nCorpo.",
    "aulas/1.r1/aula.md": "# Revisão 1 · Casos\n\nCorpo.",
    "aulas/1.r1/aula.json": JSON.stringify({ titulo: "Casos do primeiro ano", itens: ["1.1.1", "1.3.3"] }),
  });
  try {
    const c = gerarCatalogo(pasta);
    assert.deepEqual(c.aulas.map((a) => a.id), ["1.1.1", "1.r1", "2.1.1"]);
    const r = c.aulas[1];
    assert.equal(r.item, "Revisão 1");
    assert.deepEqual(r.itens, ["Revisão 1"]);
    assert.equal(r.tipo, "revisao");
    assert.deepEqual(r.relacionados, ["1.1.1", "1.3.3"]);
    assert.deepEqual([r.modulo, r.secao, r.titulo], ["1", "1.R", "Casos do primeiro ano"]);
    assert.equal(c.grupos["1.R"], "Revisão");
    assert.equal(c.aulas[0].tipo, undefined, "aula comum não ganha campos novos");
  } finally {
    rmSync(pasta, { recursive: true, force: true });
  }
});

test("treino de discursiva: id próprio, seção antes da revisão e itens relacionados", () => {
  assert.deepEqual(lerId("2.d3"), { item: "Discursiva 3", parte: null, modulo: "2", discursiva: 3 });
  assert.equal(lerId("2.d"), null);
  const pasta = criarConcurso({
    "conteudo.md": "# 2 COMPLEMENTARES\n## 2.1 GOVERNANÇA\n### 2.1.1 Governança.\n# 3 ESPECÍFICOS\n## 3.1 SOFTWARE\n### 3.1.1 Requisitos.",
    "aulas/2.1.1/aula.md": "# 2.1.1 Governança\n\nCorpo.",
    "aulas/3.1.1/aula.md": "# 3.1.1 Requisitos\n\nCorpo.",
    "aulas/2.r1/aula.md": "# Revisão 1 · Casos\n\nCorpo.",
    "aulas/2.d2/aula.md": "# Discursiva 2 · Outra\n\nCorpo.",
    "aulas/2.d1/aula.md": "# Discursiva 1 · Integridade\n\nCorpo.",
    "aulas/2.d1/aula.json": JSON.stringify({ titulo: "Programa de integridade", itens: ["2.1.3", "2.1.4"] }),
  });
  try {
    const c = gerarCatalogo(pasta);
    assert.deepEqual(c.aulas.map((a) => a.id), ["2.1.1", "2.d1", "2.d2", "2.r1", "3.1.1"]);
    const d = c.aulas[1];
    assert.equal(d.item, "Discursiva 1");
    assert.deepEqual(d.itens, ["Discursiva 1"]);
    assert.equal(d.tipo, "discursiva");
    assert.deepEqual(d.relacionados, ["2.1.3", "2.1.4"]);
    assert.deepEqual([d.modulo, d.secao, d.titulo], ["2", "2.D", "Programa de integridade"]);
    assert.equal(c.aulas[2].titulo, "Discursiva 2 · Outra");
    assert.deepEqual(c.aulas[2].relacionados, []);
    assert.equal(c.grupos["2.D"], "Treino de discursiva");
  } finally {
    rmSync(pasta, { recursive: true, force: true });
  }
});

test("numeração simples vai para o catálogo; sem ela, o catálogo não muda", () => {
  const aula = { "aulas/1.1.1/aula.md": "# 1.1.1 As vogais\n\nCorpo." };
  const comum = criarConcurso(aula);
  const simples = criarConcurso(aula);
  const invalida = criarConcurso(aula);
  const mudar = (pasta, numeracao) => {
    const arquivo = join(pasta, "concurso.json");
    writeFileSync(arquivo, JSON.stringify({ ...JSON.parse(readFileSync(arquivo, "utf8")), numeracao }));
  };
  try {
    mudar(simples, "simples");
    mudar(invalida, "romana");
    assert.equal("numeracao" in gerarCatalogo(comum), false);
    assert.equal(gerarCatalogo(simples).numeracao, "simples");
    assert.throws(() => gerarCatalogo(invalida), /numeracao/);
  } finally {
    for (const pasta of [comum, simples, invalida]) rmSync(pasta, { recursive: true, force: true });
  }
});

test("aula.json precisa começar pelo item da pasta", () => {
  const pasta = criarConcurso({ "aulas/1.1.1/aula.md": "# x", "aulas/1.1.1/aula.json": JSON.stringify({ itens: ["1.1.2"] }) });
  try {
    assert.throws(() => gerarCatalogo(pasta), /primeiro item/);
  } finally {
    rmSync(pasta, { recursive: true, force: true });
  }
});
