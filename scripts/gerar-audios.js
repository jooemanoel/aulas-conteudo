// Gera o audio.mp3 de cada aula a partir do roteiro.txt, com a voz neural pt-BR-AntonioNeural,
// pelo serviço de leitura em voz alta do Microsoft Edge. Não é uma API oficial: não exige
// chave, mas pode mudar sem aviso.
//
// Uso:
//   npm run gerar-audios                          gera só os MP3 ausentes ou mais antigos que o roteiro
//   npm run gerar-audios -- cgu-2026              só um concurso
//   npm run gerar-audios -- cgu-2026/1.4          só as aulas do concurso cujo id começa com "1.4"
//   npm run gerar-audios -- 1.4.4                 aulas "1.4.4" de qualquer concurso
//   npm run gerar-audios -- --forcar 1.1          regenera mesmo que o MP3 esteja em dia
//
// O áudio sai em MP3 mono, 24 kHz, 48 kbps. Leva cerca de 10 minutos por aula.
// Depois, rode npm run publicar para enviar os arquivos novos.
import { existsSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { listarConcursos, lerId, PASTA_CONCURSOS, RAIZ } from "./lib.js";

const VOZ = "pt-BR-AntonioNeural";
const FORMATO = OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3;
const LIMITE_TRECHO = 2500; // caracteres por requisição
const TENTATIVAS = 4;

/**
 * O roteiro fica na forma escrita (STF, Spring Boot, JSON), boa para ler junto com o áudio.
 * pronuncia.json, na raiz, diz como a voz deve falar cada termo
 * ({ "Spring Boot": "Sprín Búti", "STF": "ésse tê éfe" }). A troca vale só para o áudio
 * e não mexe nos títulos de seção (linhas em maiúsculas).
 */
export function criarPronuncia(dic) {
  const fala = new Map();
  for (const [escrita, falado] of Object.entries(dic)) {
    fala.set(escrita, falado);
    // termo em minúscula também vale com inicial maiúscula (início de frase)
    const inicial = escrita[0].toUpperCase() + escrita.slice(1);
    if (inicial !== escrita && !fala.has(inicial)) fala.set(inicial, falado[0].toUpperCase() + falado.slice(1));
  }
  if (!fala.size) return (t) => t;
  const termos = [...fala.keys()].sort((a, b) => b.length - a.length);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(?<![\\p{L}\\p{N}])(?:${termos.map(esc).join("|")})(?![\\p{L}\\p{N}])`, "gu");
  const titulo = (l) => /\p{Lu}/u.test(l) && l === l.toUpperCase();
  return (texto) =>
    texto
      .split("\n")
      .map((linha) => (titulo(linha) ? linha : linha.replace(re, (m) => fala.get(m))))
      .join("\n");
}

const escaparXml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/**
 * Divide o texto em trechos de até LIMITE_TRECHO caracteres, sem cortar parágrafos
 * (e, se um parágrafo for longo demais, sem cortar frases).
 */
export function dividir(texto) {
  const partes = texto
    .split(/\r?\n\s*\n/)
    .map((p) => p.replace(/\s*\r?\n\s*/g, " ").trim())
    .filter(Boolean)
    .flatMap((p) => (p.length <= LIMITE_TRECHO ? [p] : p.match(/[^.!?]+[.!?]+["”]?\s*|[^.!?]+$/g).map((f) => f.trim())));
  const trechos = [];
  let atual = "";
  for (const p of partes) {
    if (atual && atual.length + p.length + 2 > LIMITE_TRECHO) {
      trechos.push(atual);
      atual = "";
    }
    // Linha em branco vira pausa: termina com ponto o que não termina (títulos).
    const frase = /[.!?:;"”]$/.test(p) ? p : p + ".";
    atual = atual ? `${atual}\n\n${frase}` : frase;
  }
  if (atual) trechos.push(atual);
  return trechos;
}

/** Filtro "cgu-2026", "cgu-2026/1.4" ou "1.4.4" aplicado a (concurso, id). */
export function combina(filtro, concurso, id) {
  const [a, b] = filtro.split("/");
  if (b !== undefined) return a === concurso && id.startsWith(b);
  return a === concurso || id.startsWith(a);
}

let tts = null;
async function conectar() {
  if (tts) tts.close();
  tts = new MsEdgeTTS({ connectionTimeoutMs: 20000, synthesisTimeoutMs: 120000 });
  await tts.setMetadata(VOZ, FORMATO);
}

function sintetizar(texto) {
  return new Promise((ok, falha) => {
    const { audioStream } = tts.toStream(escaparXml(texto));
    const pedacos = [];
    audioStream.on("data", (d) => pedacos.push(d));
    audioStream.on("error", falha);
    audioStream.on("close", () => {
      const audio = Buffer.concat(pedacos);
      if (audio.length) ok(audio);
      else falha(new Error("nenhum áudio recebido"));
    });
  });
}

async function sintetizarComRetentativa(texto) {
  for (let t = 1; ; t++) {
    try {
      if (!tts) await conectar();
      return await sintetizar(texto);
    } catch (erro) {
      if (t >= TENTATIVAS) throw erro;
      console.log(`    falhou (${erro.message}); nova tentativa ${t + 1}/${TENTATIVAS}`);
      await new Promise((r) => setTimeout(r, 3000 * t));
      tts = null;
    }
  }
}

async function main() {
  const args = process.argv.slice(2);
  const forcar = args.includes("--forcar");
  const filtros = args.filter((a) => !a.startsWith("--"));

  const aulas = listarConcursos().flatMap((concurso) => {
    const pasta = join(PASTA_CONCURSOS, concurso, "aulas");
    if (!existsSync(pasta)) return [];
    return readdirSync(pasta)
      .filter((id) => lerId(id) && existsSync(join(pasta, id, "roteiro.txt")))
      .filter((id) => !filtros.length || filtros.some((f) => combina(f, concurso, id)))
      .map((id) => ({ concurso, id, roteiro: join(pasta, id, "roteiro.txt"), mp3: join(pasta, id, "audio.mp3") }));
  });
  const pendentes = aulas.filter(
    (a) => forcar || !existsSync(a.mp3) || statSync(a.mp3).mtimeMs < statSync(a.roteiro).mtimeMs
  );
  console.log(`${aulas.length} aula(s) selecionada(s); ${pendentes.length} para gerar. Voz: ${VOZ}.`);
  const arquivoPronuncia = join(RAIZ, "pronuncia.json");
  const pronunciar = criarPronuncia(existsSync(arquivoPronuncia) ? JSON.parse(readFileSync(arquivoPronuncia, "utf8")) : {});

  for (const [n, a] of pendentes.entries()) {
    const inicio = Date.now();
    const trechos = dividir(pronunciar(readFileSync(a.roteiro, "utf8")));
    console.log(`[${n + 1}/${pendentes.length}] ${a.concurso}/${a.id} (${trechos.length} trechos)`);
    const audios = [];
    for (const [i, trecho] of trechos.entries()) {
      audios.push(await sintetizarComRetentativa(trecho));
      process.stdout.write(`\r    trecho ${i + 1}/${trechos.length}`);
    }
    // Quadros MP3 do mesmo formato podem ser concatenados diretamente.
    writeFileSync(a.mp3 + ".tmp", Buffer.concat(audios));
    renameSync(a.mp3 + ".tmp", a.mp3);
    const mb = (statSync(a.mp3).size / 1e6).toFixed(1);
    console.log(`\r    ok: ${mb} MB em ${Math.round((Date.now() - inicio) / 1000)} s`);
  }
  if (tts) tts.close();
}

if (import.meta.main) {
  main().catch((erro) => {
    console.error(`\nErro: ${erro.message}`);
    if (tts) tts.close();
    process.exit(1);
  });
}
