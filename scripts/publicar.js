// Publica as aulas:
//   1. regrava os catálogos (npm run catalogo);
//   2. envia à release "aulas-<concurso>" os MP3 novos ou alterados (compara o sha256);
//   3. lembra de fazer commit e push, que publica roteiros, resumos e catálogos no GitHub Pages.
//
// A ordem importa: o catálogo só chega aos apps pelo push, depois que os MP3 já estão na release.
//
// Uso: npm run publicar [-- <concurso>]
// Requer o GitHub CLI (gh) autenticado.
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { atualizarCatalogos } from "./catalogo.js";
import { PASTA_CONCURSOS, REPOSITORIO, sha256, tagDoConcurso, URL_PAGES } from "./lib.js";

function gh(args, opcoes = {}) {
  return execFileSync("gh", args, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"], ...opcoes });
}

function garantirRelease(dados) {
  const tag = tagDoConcurso(dados.id);
  try {
    gh(["release", "view", tag, "-R", REPOSITORIO, "--json", "tagName"], { stdio: ["ignore", "pipe", "ignore"] });
  } catch {
    console.log(`Criando a release "${tag}" em ${REPOSITORIO}...`);
    gh([
      "release", "create", tag, "-R", REPOSITORIO,
      "--title", `Áudios: ${dados.nome}`,
      "--notes", `MP3 das aulas do concurso ${dados.nome}, usados pelos apps Aulas. Atualizada com \`npm run publicar\`.`,
      "--latest=false",
    ]);
  }
  return tag;
}

/** nome do asset → sha256 (o GitHub calcula o digest de cada arquivo enviado). */
function assetsPublicados(tag) {
  const json = gh(["release", "view", tag, "-R", REPOSITORIO, "--json", "assets"]);
  return new Map(JSON.parse(json).assets.map((a) => [a.name, (a.digest ?? "").replace(/^sha256:/, "")]));
}

/**
 * O asset precisa se chamar <id>.mp3, mas o arquivo local é aulas/<id>/audio.mp3:
 * copia para uma pasta temporária com o nome certo antes de enviar.
 * Envia um por vez: o --clobber apaga o asset antigo antes de reenviar, e um lote grande
 * deixaria vários arquivos fora do ar ao mesmo tempo.
 */
function enviar(tag, arquivos) {
  const temp = mkdtempSync(join(tmpdir(), "aulas-"));
  try {
    for (const [n, { nome, caminho }] of arquivos.entries()) {
      console.log(`  ↑ [${n + 1}/${arquivos.length}] ${nome}`);
      const copia = join(temp, nome);
      copyFileSync(caminho, copia);
      gh(["release", "upload", tag, "-R", REPOSITORIO, "--clobber", copia], { stdio: "inherit" });
      rmSync(copia);
    }
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

const filtro = process.argv[2];
const catalogos = atualizarCatalogos().filter(({ dados }) => !filtro || dados.id === filtro);
if (filtro && !catalogos.length) throw new Error(`Concurso "${filtro}" não encontrado em concursos/`);

for (const { dados, catalogo } of catalogos) {
  const locais = catalogo.aulas
    .map((a) => ({ nome: a.mp3, caminho: join(PASTA_CONCURSOS, dados.id, "aulas", a.id, "audio.mp3") }))
    .filter((a) => a.nome && existsSync(a.caminho));
  if (!locais.length) {
    console.log(`${dados.id}: nenhum MP3 local.`);
    continue;
  }
  const tag = garantirRelease(dados);
  const publicados = assetsPublicados(tag);
  const pendentes = locais.filter((a) => publicados.get(a.nome) !== sha256(a.caminho));
  console.log(`${dados.id}: ${catalogo.aulas.length} aulas; ${pendentes.length} MP3 para enviar.`);
  enviar(tag, pendentes);
}

console.log(`\nAgora faça commit e push: o GitHub Pages publica roteiros, resumos e catálogos em ${URL_PAGES}`);
