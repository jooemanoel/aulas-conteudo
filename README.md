# aulas-conteudo

Conteúdo das aulas usadas pelos apps **Aulas** (`aulas-mobile`, `aulas-web`), organizado por concurso.

- **Roteiros, resumos e catálogos** ficam no git e são servidos pelo GitHub Pages: <https://jooemanoel.github.io/aulas-conteudo/>
- **Áudios (MP3)** ficam fora do git, numa release por concurso (`aulas-<concurso>`), como `<id>.mp3`.

## Estrutura

```
concursos.json                          lista de concursos (gerada)
pronuncia.json                          como a voz fala siglas e termos (escrita → fala)
PADRAO.md                               como escrever roteiros e resumos
concursos/<concurso>/
  concurso.json                         dados do concurso (escrito à mão; mesmo id do Questões)
  conteudo.md                           tópicos do edital; dão os títulos das aulas e dos grupos
  edital.md                             texto do edital
  catalogo.json                         lista de aulas (gerada)
  aulas/<id>/roteiro.txt
  aulas/<id>/resumo.md
  aulas/<id>/audio.mp3                  fora do git
```

O id da aula é o item do edital, com `-p<N>` quando a aula tem partes (`1.1.1`, `1.4.1-p2`). Ele não muda depois de publicado: o progresso dos alunos é gravado como `<concurso>/<id>`.

`concursos/cgu-2026/ids-antigos.json` liga os ids antigos (nomes de arquivo do repositório `estudos`) aos novos. Serve para migrar o progresso salvo pelos apps até a versão 1.2.

## Catálogo

```json
{
  "concurso": "cgu-2026",
  "versao": "2026-12-02T21:41:39.845Z",
  "audios": "https://github.com/jooemanoel/aulas-conteudo/releases/download/aulas-cgu-2026/",
  "grupos": { "1": "Conhecimentos básicos", "1.1": "Estado, democracia, direitos e ciência política" },
  "aulas": [
    {
      "id": "1.1.1", "item": "1.1.1", "parte": null, "titulo": "Estado e legitimidade",
      "modulo": "1", "secao": "1.1",
      "roteiro": "aulas/1.1.1/roteiro.txt", "roteiroHash": "2cf68dcca703",
      "resumo": "aulas/1.1.1/resumo.md", "resumoHash": "578011af4463",
      "mp3": "1.1.1.mp3", "mp3Bytes": 15382944, "mp3Hash": "80d863af2b74"
    }
  ]
}
```

- `roteiro` e `resumo` são relativos à pasta do concurso no Pages; `mp3` é relativo a `audios`.
- Os hashes (12 primeiros dígitos do sha256) mudam quando o arquivo muda. Os apps pedem `roteiro.txt?v=<hash>` para não pegar a cópia antiga do cache do Pages (10 minutos) e comparam o hash para saber se o MP3 baixado está desatualizado.
- `versao` só muda quando algo no catálogo muda.

O asset da release não tem CORS: o navegador não consegue ler JSON ou texto de lá, mas toca o MP3 com `<audio>`. Por isso só os áudios ficam na release.

## Comandos

```
npm install
npm run gerar-audios -- cgu-2026/1.4.4   gera os MP3 ausentes ou desatualizados (filtro opcional)
npm run publicar                         regrava catálogos e envia os MP3 novos à release
npm run catalogo                         só regrava os catálogos
npm test
```

Depois do `publicar`, faça commit e push: o Pages publica roteiros, resumos e catálogos. Detalhes em `PADRAO.md`.

## Cursos que não são concursos

A mesma estrutura serve para cursos gerais (conhecimentos) e escolares: uma pasta em `concursos/<id>/`, com o `conteudo.md` em três níveis (`# 1` macrotema, `## 1.1` disciplina, `### 1.1.1` aula). Os apps mostram a barra curso → disciplina → aula. Campos do `concurso.json`:

- `id` e `nome`: obrigatórios. Os demais campos de concurso (`orgao`, `edital`, `cargo`, `banca`) são opcionais.
- `sigla`: nome curto, para a barra do app ("CGU", "1º ano"). Sem ela, vale o começo do nome, até o " · ".
- `categoria`: grupo na lista de cursos ("Conhecimentos", "Escola"). Sem ela, "Concursos".
- `numeracao: "simples"`: as aulas aparecem como "Aula 1", "Aula 2"... em cada disciplina, na ordem dos itens, no lugar de "1.1.1".

```json
{ "id": "ensino-fundamental-1", "nome": "1º ano do ensino fundamental", "sigla": "1º ano", "categoria": "Escola", "numeracao": "simples" }
```

```
# 1 1º ANO
## 1.1 LÍNGUA PORTUGUESA
### 1.1.1 As vogais
## 1.2 MATEMÁTICA
### 1.2.1 Contar até dez
```

Com um macrotema só, o título dele não aparece no app. O repositório é público: não ponha nome nem dados pessoais de alunos.

## Novo concurso

1. Crie `concursos/<id>/concurso.json` (use o mesmo id do Questões) e `conteudo.md`.
2. Escreva as aulas em `concursos/<id>/aulas/<item>/`.
3. `npm run gerar-audios -- <id>` e `npm run publicar` (a release `aulas-<id>` é criada na primeira vez).
4. Commit e push.
