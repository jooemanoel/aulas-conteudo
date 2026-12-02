# 3.2.4 Integração com dados e IA

## 1. Serviços de dados

- Três formas: **consulta por API** (pontual; Portal da Transparência exige **chave** e limita por minuto), **carga em lote** (grandes volumes) e **fluxo de mudanças** (quase tempo real).
- **Extração completa** × **incremental** (pela data de atualização). Na incremental, **exclusão física não aparece**: a origem deve **marcar como excluído**.
- **CSV** (sem tipos; **CPF como número perde zeros**), **JSON** (aninhado, **sem tipo data**), **Parquet** (**colunar**, comprimido, com esquema; ideal para análise).
- Consumidor **valida** e manda inválidos para **quarentena**. Provedor publica **dicionário de dados**, periodicidade, responsável e versão.
- **LAI, art. 8º, § 3º**: formatos **abertos e não proprietários**, **acesso automatizado legível por máquina**, formatos divulgados.
- **Decreto 8.777/2016 (Política de Dados Abertos)**: dados **legíveis por máquina, formato aberto, licença aberta**, **forma primária e granular**, responsável designado. Gestão pela **CGU (INDA)** desde o **Decreto 9.903/2019**. **PDF é formato aberto, mas não é dado aberto.**
- **LGPD, art. 7º, § 3º**: dado pessoal público mantém a proteção (**finalidade, boa-fé, interesse público**).

## 2. Modelos de linguagem

- **LLM** prevê o próximo **token** (≠ palavra; português gasta mais). **Janela de contexto** = entrada + saída.
- **O modelo não aprende no uso** (data de corte); a API é **sem estado**: a aplicação **reenvia o histórico**.
- **Instrução de sistema** + mensagens (usuário/assistente). **Temperatura** controla a aleatoriedade (**zero não garante respostas idênticas**). **Limite de saída não dá erro**: devolve texto cortado e o **motivo da parada**.
- **Streaming** reduz o tempo **até o primeiro trecho**, não o total. **Saída estruturada** garante **formato, não conteúdo**. **Lote** é mais barato.
- Custo **por token**, **saída mais cara**; **429** por limite.
- **Fixar a versão** do modelo (não usar apelido); **Spring AI** abstrai provedores.
- Hospedagem: **provedor pela internet** (mais capaz; dados saem), **nuvem contratada** (meio-termo), **pesos abertos** em casa.
- **LGPD**: o provedor é **operador** (art. 5º, VII; art. 39); usar dados para treinar sem autorização o **equipara ao controlador** (art. 42, § 1º, I): **vedar no contrato**. Fora do país = **transferência internacional** (art. 33; **Resolução ANPD 19/2024**, cláusulas-padrão).
- **Necessidade**: marcadores no lugar de CPF e nomes (**pseudonimizado ainda é pessoal**).
- **Gateway de modelos**: autenticação, **cotas**, custo, **mascaramento**, chave do provedor **só no gateway**; registros com **retenção**.

## 3. Vetores, busca semântica e RAG

- **Busca lexical**: **índice invertido** e **BM25**; precisa para termos exatos, **sem sinônimos**.
- **Embedding**: texto → vetor; significados parecidos ficam próximos. Medidas: **cosseno** (ângulo, −1 a 1), **produto escalar**, **euclidiana**; com vetores **normalizados**, mesma ordem.
- **Vetores só são comparáveis no mesmo modelo**; trocar o modelo exige **reprocessar a base**.
- **Identificadores exatos** (processo, CNPJ) → **lexical**. **Busca híbrida** com **fusão pela posição recíproca (RRF)**.
- **Busca aproximada (ANN)**: **HNSW** (grafo em camadas) ou grupos; troca um pouco de **revocação** por velocidade. **pgvector**.
- **RAG**: **ingestão** (extrair, dividir em trechos, vetorizar, indexar com **metadados**: fonte, vigência, **nível de acesso**) e **consulta** (recuperar e montar o contexto, pedindo **citação** e "não sei").
- **Trechos**: grandes diluem, pequenos perdem contexto; **sobreposição**; normas **por artigo**.
- **Reordenação**: **codificador cruzado** sobre os primeiros candidatos.
- RAG **reduz, não elimina** alucinações (trecho errado gera resposta errada com cara de fundamentada).
- **Ajuste fino**: formato e estilo; ruim para conhecimento que muda e **sem citação**. Tudo no contexto: só bases pequenas (**perdido no meio**).
- **Vetor de texto com dado pessoal é dado pessoal** (reconstrução possível); eliminar junto.

## 4. Agentes e ferramentas

- **Chamada de ferramentas**: o modelo devolve **pedido estruturado**; **quem executa é a aplicação**. **O modelo só produz texto.**
- **Descrição** orienta a escolha. Preferir ferramentas **específicas** a genéricas (SQL livre). **Argumentos do modelo são entrada não confiável.** Ferramentas com efeito **idempotentes**. **@Tool** no Spring AI.
- **Agente**: o modelo conduz, em ciclo, o uso de ferramentas (**ReAct**: raciocinar, agir, observar).
- **Fluxo predefinido** (previsível, barato) × **agente** (flexível, caro, difícil de auditar). **Usar o mais simples.**
- Padrões: **encadeamento, roteamento, paralelização, orquestrador e trabalhadores, avaliador e otimizador**.
- Memória **curta** (contexto) e **longa** (externa). **Limites pela aplicação**: passos, prazo, tokens.
- **MCP (2024)**: **hospedeiro, cliente e servidor**; servidor expõe **ferramentas, recursos e prompts**; **JSON-RPC**; transporte **stdio ou HTTP** (autorização **OAuth**). **Não decide nada nem dispensa controle de acesso.** **A2A** liga agentes entre si (**cartão** de capacidades).
- Exemplo: classificar manifestações = **fluxo com roteamento**; investigar sócios em comum = **agente só leitura**.

## 5. Avaliação funcional

- Respostas variam: usar **conjuntos de casos** e **taxas em várias execuções**.
- **Conjunto de referência** versionado: inclui **perguntas sem resposta**, ambíguas, **norma alterada** e **manipulação**; reaplicado a cada troca (**regressão**).
- **Recuperação**: **precisão@k**, **revocação@k**, **MRR** (1, ½, ⅓...). **Trecho não recuperado não se corrige com prompt.**
- **Geração**: **fidelidade** (apoiada nos trechos), **pertinência**, **correção**, **completude**. **Fiel ≠ correto** (trecho desatualizado).
- **Citações**: existe, foi recuperada e **sustenta** a afirmação (**precisão e revocação das citações**).
- **Fonte**: autoridade, **vigência**, integridade, pertinência (**texto oficial consolidado**).
- Métodos:
  - **determinísticos** (JSON, citação, **sem CPF**);
  - **BLEU/ROUGE** (**forma, não verdade**);
  - **modelo como juiz** (vieses de **posição, tamanho e família**; calibrar com humanos);
  - **humanos** com rubrica (**kappa de Cohen**).
- Em produção: retorno, taxa de "não encontrado", amostragem, comparação entre versões.

## 6. Autorização, supervisão e injeção de instruções

- **O modelo não é barreira de segurança**: prompt "não mostre" **não é controle de acesso**. Autorização **determinística, nas ferramentas e na recuperação** (LGPD, art. 46).
- **Agir com as permissões do usuário** (evita o **deputado confuso**): **token delegado**; acesso = **interseção** usuário × delegação. **Identidade da sessão, nunca de argumento do modelo.**
- RAG: **filtrar na recuperação**, não depois da resposta.
- **OWASP LLM 2025**: **agência excessiva** (funcionalidade, permissão, autonomia); **injeção de instruções em 1º**; saída inadequada, vazamento do prompt, vetores, **consumo ilimitado**.
- Supervisão: humano **no circuito** (aprova antes), **sobre o circuito** (acompanha), **fora**. Aprovação mostra **a ação real**, não um resumo do modelo. Preferir **ações reversíveis** (rascunho).
- **Injeção direta** (usuário; **jailbreak**) × **indireta** (conteúdo externo: página, e-mail, PDF, trecho do RAG; o usuário é **vítima**). Causa: **instruções e dados no mesmo canal**; **não há solução completa**.
- Danos: **exfiltração** (imagem Markdown com dados na URL, **sem clique**), **ações indevidas**, manipulação.
- **Trinca letal**: **dados privados + conteúdo não confiável + comunicação externa**. Tirar uma quebra o caminho.
- Camadas: menor privilégio, aprovação, conteúdo **delimitado**, classificadores, **saída não confiável** (escapar HTML, bloquear URLs externas), **rede restrita**, **controle da ingestão**.
- Padrões: **planejar e depois executar**; **dois modelos** (quem lê não tem ferramentas).
- **Sem segredos na instrução de sistema.**
