# Padrão das aulas

Use estas regras para gerar o roteiro de uma aula sobre um item do `conteudo.md` de um concurso (`concursos/<concurso>/conteudo.md`; os dados do concurso estão no `concurso.json` ao lado). O texto da aula não menciona concurso, cargo nem banca: basta o item do edital.

Este padrão foi escrito para o `cgu-2026` (banca Cebraspe, itens Certo/Errado). Num concurso de outra banca, adapte os itens de fixação ao formato da prova (por exemplo, múltipla escolha com gabarito por letra).

O modelo de referência é a aula `concursos/cgu-2026/aulas/1.4.4/roteiro.txt`.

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
- Use só o que o app entende: títulos `#`, `##` e `###`, listas com `-`, `**negrito**` e `` `código` ``. Listas numeradas não aparecem como lista: escreva `- 1. ...`.
- Não precisa da abertura nem dos itens de fixação. Mantenha um exemplo prático por bloco, em uma linha.

## Depois do roteiro (no Claude Code)

Tudo neste repositório (`aulas-conteudo`):

1. Rode `npm run gerar-audios -- <concurso>/[ITEM]` para gerar o `audio.mp3` (fica fora do git). Leva cerca de 10 minutos por aula.
2. Escreva o resumo, conforme a seção anterior.
3. Rode `npm run publicar`: regrava os catálogos e envia os MP3 novos ou alterados à release `aulas-<concurso>`.
4. Faça commit e push (roteiro, resumo, `catalogo.json` e `concursos.json`). O GitHub Pages publica em alguns minutos e os apps passam a ver a aula.
