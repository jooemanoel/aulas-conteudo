# Padrão das aulas

Use estas regras para gerar o roteiro de uma aula sobre um item do `conteudo.md` de um concurso (`concursos/<concurso>/conteudo.md`; os dados do concurso estão no `concurso.json` ao lado). O texto da aula não menciona concurso, cargo nem banca: basta o item do edital.

Este padrão foi escrito para o `cgu-2026` (banca Cebraspe, itens Certo/Errado). Num concurso de outra banca, adapte os itens de fixação ao formato da prova (por exemplo, múltipla escolha com gabarito por letra).

O modelo de referência é a aula `concursos/cgu-2026/aulas/1.4.4/roteiro.txt`.

## Dois formatos de aula

- **Roteiro para áudio** (`roteiro.txt`): texto corrido para ser ouvido, com MP3 gerado. É o formato das aulas do `cgu-2026`, e as seções de "Escopo" a "Resumo" abaixo valem para ele.
- **Texto formatado** (`aula.md`): para ler na tela, sem áudio. É o formato dos concursos novos, a partir do `ms-pss-2026-analista`. Segue a seção "Aula em texto formatado", mais "Escopo" e "Estilo e concisão".

Uma aula tem até quatro arquivos, nenhum obrigatório sozinho (mas pelo menos `aula.md` ou `roteiro.txt`): `aula.md` (texto formatado), `roteiro.txt` (texto para ouvir), `resumo.md` e `audio.mp3` (gerado do roteiro). Nem toda aula tem áudio: o MP3 só existe quando há `roteiro.txt`. Uma aula só com `aula.md` aparece no app como aula de leitura; com os dois, o app toca o áudio e o botão "Mostrar texto" abre o `aula.md`. As aulas 3.1.1, 3.1.2 e 3.1.3 da CGU têm os quatro.

## Agrupamento de itens

- Itens de nível 3 (`###` do `conteudo.md`) com temas parecidos viram uma aula só, para não repetir explicação e mostrar como os temas se ligam. Exemplo: compreensão de texto, tipologia e elementos da comunicação.
- O plano de cada concurso fica em `concursos/<concurso>/plano.md`: grupos, ordem e situação. Siga o plano ao escrever a próxima aula e atualize a coluna de situação.
- A aula fica na pasta do primeiro item do grupo (`aulas/1.1.1/`). O `aula.json` traz o título e todos os itens, com o da pasta primeiro: `{ "titulo": "Leitura e texto", "itens": ["1.1.1", "1.1.2", "1.1.14"] }`.
- Itens de normas extensas não se agrupam: dividem-se em partes (`-p1`, `-p2`).

## Escopo

- Cubra todos os subitens do item no `conteudo.md`, na ordem, sem pular nenhum.
- Indique a base normativa de cada tema (lei, decreto, artigo). Se não tiver certeza de um dispositivo ou da redação vigente, diga isso uma única vez, no ponto em que aparece, em uma frase curta. Não repita a ressalva no gabarito.
- Destaque alterações legislativas recentes que a banca costuma explorar.
- Não repita o que já foi visto no item anterior: faça no máximo uma frase de ponte. Não aprofunde temas do item seguinte, só cite que virão.

## Estilo e concisão

O ouvinte já conhece o formato das aulas e o estilo Cebraspe. Cada frase deve trazer conteúdo novo. Não inclua:

- orientações sobre como resolver os itens ou estudar ("Pense. Certo ou errado?", "ouça todos e anote", "leia com atenção", "desconfie de sempre e nunca", "um erro anula um acerto", "antes de marcar, simule");
- explicação genérica dos padrões de pegadinha da banca (generalizações, inversão de regra e exceção etc.). Aplique esses padrões aos itens, sem descrevê-los;
- frases de transição ou de animação ("Olá de novo", "Vamos lá", "Agora, atenção", "Esse ponto é muito importante", "Chegamos ao fim");
- recapitulação ao fim de cada bloco ou resumo final;
- listas de pegadinhas, dentro ou fora dos blocos ("Pegadinhas do bloco", "Primeira pegadinha"). Quem estuda encontra as pegadinhas resolvendo questões; o bloco explica o conteúdo e as distinções corretas;
- repetição do mesmo conceito em mais de um bloco;
- encerramento de qualquer tipo, nem mesmo o anúncio da próxima aula ou parte.

Use frases curtas e diretas. Use exemplo prático (situação de trabalho de um auditor ou desenvolvedor na CGU) só quando ele esclarecer algo que a explicação sozinha não deixa claro, no máximo um por subitem.

## Duração

- A faixa é teto, não meta: escreva o necessário para cobrir os subitens com profundidade, sem encher. Referência: 3.500 a 6.000 palavras.
- Estenda quando o conteúdo exigir (muitos subitens, legislação extensa ou muito cobrada, temas técnicos interdependentes, norma recente). Limite de referência: cerca de 10.000 palavras.
- A cobertura completa tem prioridade: nunca resuma superficialmente um subitem para caber na faixa.
- Se passar de cerca de 10.000 palavras, divida em partes. A abertura da parte seguinte lista só os blocos que virão, sem recapitular a anterior. Os itens com gabarito ficam na última parte, cobrindo a aula inteira.
- Ao entregar (fora do arquivo), informe a contagem aproximada de palavras e, se passar de 6.000, explique o motivo em uma frase.

## Formato para áudio

- O arquivo contém apenas o texto a ser lido em voz alta. Sem glossário de pronúncia, notas ao leitor ou qualquer trecho que não deva ser ouvido.
- Texto corrido: sem tabelas, marcadores, setas ou símbolos.
- Escreva por extenso números de artigos e incisos (ex.: "artigo cento e dezessete, inciso nove, da Lei oito mil cento e doze").
- Os títulos de seção ficam sozinhos na linha, em maiúsculas, com uma linha em branco antes e depois. Parágrafos são separados por linha em branco: o gerador de áudio transforma isso em pausa.

## Siglas e termos em inglês

O texto é lido junto com o áudio, então fica na forma escrita: STF, CGU, API, JSON, Spring Boot, @Transactional, findById.

- Sempre que existir um termo consagrado em português, use-o (ex.: "injeção de dependências", "inversão de controle", "chave estrangeira").
- A pronúncia fica no arquivo `pronuncia.json` desta pasta, que associa a forma escrita à falada (`"Spring Boot": "Sprín Búti"`, `"STF": "ésse tê éfe"`). O gerador de áudio aplica as trocas só na fala; os títulos em maiúsculas não são trocados.
- Ao usar uma sigla ou termo em inglês que ainda não está no arquivo, acrescente a entrada. Siglas lidas letra a letra usam os nomes das letras em português ("API": "á pê í"); termos em inglês usam grafia aportuguesada ("framework": "freimuórqui", "endpoint": "endpóinti", "token": "tôquen").
- Não inclua no arquivo palavras que também existem em português (base, data, item, define, auto), porque a troca mudaria a leitura do texto comum.
- Não leia código linha a linha: descreva o que o código faz e cite só os nomes essenciais.

## Estrutura

Siga exatamente esta sequência e estes títulos:

```
AULA. ITEM UM PONTO QUATRO PONTO QUATRO DO EDITAL: PLANEJAMENTO E RECURSOS


ABERTURA

No máximo quatro frases. Diga o item, liste os subitens (ou os blocos) e, se houver,
uma frase sobre o que a banca costuma cobrar especificamente deste item.


BLOCO UM: TÍTULO DO SUBITEM

Explicação, base legal e, quando útil, um exemplo.


BLOCO DOIS: ...


ITENS DE FIXAÇÃO COM GABARITO

Item um. Afirmação no estilo Cebraspe.

Gabarito: certo. Justificativa de uma ou duas frases, com o dispositivo.

Item dois. ...

Gabarito: errado. ...
```

A aula termina no gabarito do último item, sem encerramento.

Detalhes:

- **Título:** "AULA. ITEM [número por extenso] DO EDITAL: [TEMA]". Em aula dividida, acrescente ". PARTE UM DE DUAS" (ou "DOIS DE DUAS" etc.).
- **Blocos:** um por subitem, numerados por extenso ("BLOCO UM", "BLOCO DOIS"...). Um subitem extenso pode ser dividido em mais de um bloco; diga isso na abertura.
- **Itens de fixação:** 12, sem instruções antes, cada um seguido imediatamente do seu gabarito ("Gabarito: certo." ou "Gabarito: errado."). Misture itens literais da norma e situacionais, explorando as distinções dos blocos. Em aulas estendidas ou divididas, até 20 itens, distribuídos proporcionalmente entre os subitens.
- **Aula dividida:** só a última parte tem itens de fixação.

## Entrega

- Arquivo TXT em UTF-8: `concursos/<concurso>/aulas/[ITEM]/roteiro.txt`. Exemplo: `concursos/cgu-2026/aulas/1.4.5/roteiro.txt`.
- Se houver divisão, uma pasta por parte: `aulas/[ITEM]-p1/roteiro.txt`, `aulas/[ITEM]-p2/roteiro.txt` etc.
- O nome da pasta é o id da aula e não muda depois de publicado: o progresso dos alunos fica gravado por ele.
- O título que aparece no app vem do `conteudo.md` (linha `### [ITEM]`); se o item não estiver lá, vem do título do roteiro.

## Resumo

- Cada aula tem um resumo em Markdown, lido no app: `resumo.md`, na mesma pasta do roteiro.
- Tamanho: cerca de 12 a 15% da aula e **nunca acima de 20%**, medido em caracteres sem a marcação.
- Estrutura: `# [item] [tema]`, uma seção `##` por bloco e itens com `-` (subitens com dois espaços). Destaque em `**negrito**` os conceitos, números, prazos e artigos cobrados.
- Use só a marcação que o app entende (lista na seção "Aula em texto formatado"). Até o app 1.4, listas numeradas não apareciam como lista; desde então, `1.` funciona.
- Não precisa da abertura nem dos itens de fixação. Mantenha um exemplo prático por bloco, em uma linha.

## Aula em texto formatado (`aula.md`)

Para ler na tela, no celular ou no computador. Valem "Escopo" e "Estilo e concisão". Nos exemplos práticos, use situações do órgão do concurso, como o atendimento no SUS ou um processo administrativo no Ministério da Saúde. Não valem as regras de áudio: números e artigos ficam em algarismos (art. 5º, Lei nº 8.080/1990), e não é preciso mexer no `pronuncia.json`.

**Tamanho:** 2.500 a 5.000 palavras, contando as questões. Grupos grandes podem chegar a 7.000. Acima disso, divida em partes.

**Estrutura:**

```
# 1.1.1, 1.1.2 e 1.1.14 Título da aula

Abertura: no máximo três frases, com os itens cobertos e como se ligam.

## 1. Primeiro tema (item 1.1.1)
### Subtema
Texto, listas e exemplos.

## 2. Segundo tema (item 1.1.2)
...

## Questões
### Questão 1
> Texto-base, quando houver (citação).

Enunciado.

- (A) ...
- (B) ...
- (C) ...
- (D) ...
- (E) ...

## Gabarito comentado
- **1. C.** Justificativa curta, com a regra ou o dispositivo.
```

- Uma seção `##` numerada por tema, dizendo entre parênteses o item do edital coberto. Subtemas em `###`.
- **Questões:** no formato da prova do concurso. No MS, 5 alternativas, de (A) a (E). São 8 a 12 por aula, distribuídas entre os itens, e textos-base originais e curtos. Varie a letra correta. Evite que a correta seja sempre a mais longa: na geração das questões do MS, esse viés chegou a 71%.
- O **gabarito comentado** fica no fim, todo junto, para não entregar a resposta durante a leitura.
- Marcação que o app entende:
  - `#`, `##` e `###`;
  - listas com `-` (subitens com dois espaços) e numeradas (`1.`);
  - citação com `>` (uma linha `>` vazia separa parágrafos);
  - separador `---`;
  - `**negrito**`, `*itálico*` e `` `código` ``;
  - tabelas (`| a | b |` com a linha `| --- | --- |` logo abaixo do cabeçalho; desde o app 1.5). No celular cada linha vira um cartão, então prefira poucas colunas e a 1ª coluna como nome da linha;
  - blocos de código entre ` ``` ` (desde o app 1.5);
  - links `[texto](https://...)` (desde o app 1.5).
- Nada de imagens, HTML (`<details>`, `<br>`) ou fórmulas LaTeX: aparecem como texto cru. Fórmula vai em texto simples ou num bloco de código.
- Não ponha nome, data ou assinatura do autor: o repositório é público.
- Use *itálico* para citar palavras e expressões como exemplo ("a palavra *onde* indica lugar"). Não termine um negrito com itálico (`**ver *casa***`): o app não entende.
- Resumo (`resumo.md`) é opcional na aula em texto.

## Aula de revisão

Aula menos teórica, para quem já estudou os itens: uma história com personagens e situações hipotéticas, e a teoria entra para explicar cada situação e as suas consequências. O modelo é `concursos/cgu-2026/aulas/1.r1/aula.md`.

- **Vínculo:** não segue um item do edital, e sim um módulo (`1` básicos, `2` complementares, `3` específicos). Pode misturar itens do módulo, e é bom que misture: a revisão mostra como os temas se ligam. Pode citar de passagem um item de outro módulo quando a história pedir.
- **Pasta e id:** `aulas/<módulo>.r<n>/`, por exemplo `aulas/1.r1/` (revisão 1 dos conhecimentos básicos). O app mostra "Revisão 1" numa seção "Revisão" no fim do módulo. O id não muda depois de publicado.
- **aula.json:** `{ "titulo": "...", "itens": ["1.1.1", "1.3.3", ...] }`. O título é o da história; `itens` lista os itens do edital que a aula retoma, na ordem do edital (vão para `relacionados` no catálogo).
- **Formato:** `aula.md`, com as regras da seção anterior (marcação, questões no formato da banca, gabarito comentado no fim). Valem "Escopo" (base normativa, ressalva única quando houver dúvida) e "Estilo e concisão", com duas exceções: aqui a narrativa e os exemplos são o centro da aula, e os personagens têm nome.
- **Estrutura:** `# Revisão N · Título`, abertura de até três frases, uma seção `##` numerada por cena da história (com os itens entre parênteses), teoria em `###` dentro da cena, depois `## Questões` e `## Gabarito comentado`. As questões partem das situações da história.
- **Personagens e órgãos inventados:** a história é fictícia, e a abertura diz isso. Não atribua conduta da história a pessoa, empresa ou órgão real.
- **Casos reais:** quando houver um que ilustre o tema (escândalo de corrupção, decisão de tribunal, operação de controle), inclua-o numa citação `>` que começa com `**Caso real: ...**`, seguida de um parágrafo `**Leitura teórica:**` que liga o caso à teoria. Prefira os mais recentes. Fique nos fatos públicos e diga em que fase o caso está: investigação, indiciamento, denúncia ou condenação, sem tratar suspeito como condenado.
- **Tamanho:** 4.000 a 7.000 palavras, com 12 a 20 questões.
- Sem resumo e sem áudio, a menos que o usuário peça.

## Treino de discursiva

Aula de treinamento com uma questão discursiva demonstrativa, no formato da prova discursiva do concurso. Na CGU (edital, item 9): no módulo `2`, questão de conhecimentos complementares em até **30 linhas** (30 pontos); no módulo `3`, situação-problema de conhecimentos específicos em até **60 linhas** (70 pontos). Avaliam-se o conteúdo e o domínio da língua escrita.

- **Pasta e id:** `aulas/<módulo>.d<n>/` (`3.d2` é a discursiva 2 dos específicos). O app mostra "Discursiva N" numa seção "Treino de discursiva", no fim do módulo e antes da revisão. O id não muda depois de publicado.
- **aula.json:** `{ "titulo": "...", "itens": [...] }`, com o tema no título e, em `itens`, os itens do edital que a questão cobra (vão para `relacionados`).
- **Formato:** `aula.md`, com a marcação da seção "Aula em texto formatado". Sem resumo, sem áudio e sem itens C/E.
- **Estrutura:**
  - `# Discursiva N · Título` e abertura de até três frases;
  - `## 1. Enunciado`: situação (em citação `>`, e código em bloco quando houver), comando no estilo da banca ("Redija um texto dissertativo… Em seu texto, aborde os seguintes aspectos: 1 …; 2 …") e o limite de linhas e pontos;
  - `## 2. Plano de resolução`: como ler o comando, o esqueleto com um parágrafo por aspecto e linhas previstas, os conceitos e dispositivos que não podem faltar e os erros que tiram ponto;
  - `## 3. Resposta`: texto dissertativo corrido, em registro formal, sem tópicos nem títulos, que caiba no limite: cerca de 10 palavras por linha manuscrita, ou seja, até ~300 palavras em 30 linhas e ~600 em 60;
  - `## 4. Padrão de correção`: os pontos de cada aspecto, no estilo do espelho da banca.
- Personagens e órgãos da situação são fictícios. Valem "Escopo" e "Estilo e concisão".

## Depois do roteiro (no Claude Code)

Tudo neste repositório (`aulas-conteudo`). Na aula em texto, sem áudio, pule o passo 1 e rode `npm run catalogo` no lugar do passo 3.

1. Rode `npm run gerar-audios -- <concurso>/[ITEM]` para gerar o `audio.mp3` (fica fora do git). Leva cerca de 10 minutos por aula.
2. Escreva o resumo, conforme a seção anterior.
3. Rode `npm run publicar`: regrava os catálogos e envia os MP3 novos ou alterados à release `aulas-<concurso>`.
4. Faça commit e push (roteiro, resumo, `catalogo.json` e `concursos.json`). O GitHub Pages publica em alguns minutos e os apps passam a ver a aula.
