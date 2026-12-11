# Discursiva 1 · Vulnerabilidades em uma API de benefícios

Treino da situação-problema de conhecimentos específicos: até 60 linhas, 70 pontos. A questão parte de um trecho de código Spring com três falhas clássicas e pede o diagnóstico, a correção, os controles do ciclo de desenvolvimento e o tratamento do incidente com dados pessoais.

## 1. Enunciado

> O Portal do Beneficiário, de um ministério fictício, permite ao cidadão autenticado consultar os benefícios que recebe. Um cidadão relatou à ouvidoria que, ao trocar o número no endereço `/beneficios/1520` por `/beneficios/1521`, passou a ver o benefício de outra pessoa, com nome, CPF e dados bancários. Em seguida, um teste de intrusão contratado pelo órgão encontrou outra falha na pesquisa por nome. A equipe também descobriu que os logs da aplicação, enviados a uma ferramenta de monitoramento de terceiros, continham senhas. O código envolvido é o seguinte.

```java
@GetMapping("/beneficios/{id}")
public Beneficio buscar(@PathVariable Long id) {
    return repositorio.findById(id).orElseThrow();
}

@GetMapping("/beneficios")
public List<Beneficio> pesquisar(@RequestParam String nome) {
    String sql = "SELECT * FROM beneficio WHERE nome_titular LIKE '%" + nome + "%'";
    return jdbc.query(sql, mapeador);
}

@PostMapping("/login")
public Token login(@RequestBody Credenciais c) {
    log.info("Tentativa de login: usuario={} senha={}", c.usuario(), c.senha());
    return autenticacao.autenticar(c);
}
```

Considerando a situação hipotética apresentada, redija um texto dissertativo acerca da segurança da aplicação. Em seu texto, aborde os seguintes aspectos:

1. as vulnerabilidades presentes no código e os riscos que cada uma representa;
2. as correções necessárias no código;
3. os controles que, no ciclo de desenvolvimento, teriam evitado ou detectado as falhas;
4. as providências de tratamento do incidente à luz da Lei Geral de Proteção de Dados Pessoais (LGPD).

*Até 60 linhas. Valor: 70 pontos.*

## 2. Plano de resolução

### Leitura do comando

Quatro aspectos em 60 linhas dão cerca de 13 linhas para cada um, mais introdução e conclusão curtas. O primeiro e o segundo pedem as três falhas: quem achar só duas perde pontos nos dois aspectos. Uma boa técnica é tratar as falhas na mesma ordem nos dois blocos.

| Método | Falha | Nome técnico |
| --- | --- | --- |
| `buscar` | Não verifica se o benefício pertence ao usuário autenticado | Quebra de controle de acesso (IDOR; na API, BOLA) |
| `pesquisar` | Concatena a entrada do usuário na consulta | Injeção de SQL |
| `login` | Registra a senha no log | Exposição de dado sensível em log |

O quarto aspecto pede a LGPD aplicada ao incidente: o vazamento é **incidente de segurança com dados pessoais**, e há dever de comunicação.

### Esqueleto

| Bloco | Linhas | Conteúdo |
| --- | --- | --- |
| Introdução | 3 | A API expõe dados pessoais e financeiros; três falhas de categorias distintas |
| Aspecto 1 | 14 | IDOR/BOLA, injeção de SQL e senha em log, com o risco de cada uma |
| Aspecto 2 | 14 | Autorização por titular; consulta parametrizada; remoção da senha do log e troca das credenciais expostas; menor privilégio no banco |
| Aspecto 3 | 13 | Requisitos e modelagem de ameaças; revisão de código; SAST, DAST e SCA no pipeline; testes de autorização; teste de intrusão |
| Aspecto 4 | 13 | Contenção; avaliação do risco; comunicação à ANPD e aos titulares (art. 48); registro; papel do encarregado |
| Conclusão | 3 | Segurança desde a concepção |

### O que não pode faltar

- **Autenticação não é autorização:** o usuário está logado, mas o sistema não verifica se o recurso pedido é dele. O identificador sequencial facilita a enumeração, mas a causa é a falta de checagem.
- **Injeção de SQL:** a entrada `%' OR '1'='1` muda a lógica da consulta. Correção por **consulta parametrizada** (`?` com parâmetro), não por filtro de caracteres.
- **Senhas em log:** quem acessa os logs, inclusive o terceiro, obtém credenciais. Corrigir o log, apagar os registros e **forçar a troca** das senhas expostas.
- **Ciclo seguro:** modelagem de ameaças, revisão de código com foco em segurança, análise estática (SAST), análise dinâmica (DAST), análise de dependências (SCA) e testes automatizados de autorização.
- **LGPD, art. 48:** o controlador comunica à **ANPD** e aos **titulares** o incidente que possa acarretar risco ou dano relevante. Pela Resolução CD/ANPD nº 15/2024, a comunicação ocorre em **3 dias úteis** a partir do conhecimento do incidente. Dados bancários e CPF elevam o risco (fraude).

### Erros que tiram ponto

- Propor "trocar o id sequencial por UUID" como correção do IDOR: dificulta adivinhar, mas sem verificar o titular a falha continua.
- Propor "escapar aspas" como defesa principal contra injeção.
- Esquecer as senhas que já vazaram e tratar só o código.
- Dizer que a comunicação à ANPD é facultativa ou que só cabe se houver dano comprovado.

## 3. Resposta

O Portal do Beneficiário trata dados pessoais e bancários de cidadãos, e o código analisado apresenta três vulnerabilidades de naturezas distintas, que comprometem a confidencialidade e a integridade dessas informações.

O método de consulta por identificador apresenta quebra de controle de acesso, conhecida como referência direta insegura a objeto (IDOR) ou, em APIs, como falha de autorização no nível do objeto. O sistema autentica o usuário, mas não verifica se o benefício solicitado lhe pertence, de modo que qualquer pessoa logada pode percorrer os identificadores sequenciais e obter dados de terceiros. O método de pesquisa concatena o parâmetro recebido na instrução SQL, o que permite injeção de SQL: uma entrada maliciosa altera a lógica da consulta e pode expor a tabela inteira ou, conforme os privilégios da conexão, alterar e apagar dados. Por fim, o método de login registra a senha em texto claro, e quem tem acesso aos logs, inclusive o fornecedor da ferramenta de monitoramento, passa a dispor de credenciais válidas.

As correções devem seguir a mesma ordem. Na consulta, o serviço deve obter o titular a partir do usuário autenticado e buscar o benefício pelo identificador e pelo titular, retornando erro de acesso negado ou de recurso não encontrado quando não houver correspondência. Identificadores não sequenciais dificultam a enumeração, mas não substituem essa verificação. Na pesquisa, a consulta deve ser parametrizada, passando o nome como parâmetro, de forma que o banco o trate como dado, e não como comando. Convém, ainda, que a aplicação acesse o banco com usuário de privilégios mínimos. No login, o registro deve conter apenas o usuário, o horário, a origem e o resultado da tentativa. Os logs já gravados devem ser apagados, inclusive na ferramenta de terceiros, e as senhas expostas, invalidadas, com troca obrigatória.

Essas falhas seriam evitadas ou detectadas por um ciclo de desenvolvimento seguro. Na concepção, requisitos de segurança e modelagem de ameaças evidenciariam a necessidade de autorização por objeto. A revisão de código com foco em segurança identificaria a concatenação de SQL e o registro da senha. No pipeline de integração contínua, a análise estática de segurança apontaria a injeção, a análise de composição de software verificaria as dependências e a análise dinâmica testaria a aplicação em execução. Testes automatizados de autorização, em que um usuário tenta acessar recurso de outro, impediriam a regressão. O teste de intrusão, que revelou uma das falhas, deve ser complemento periódico, e não a primeira barreira.

Quanto à LGPD, o caso configura incidente de segurança com dados pessoais. O órgão, como controlador, deve conter o incidente, corrigindo as falhas e preservando as evidências, e avaliar seu alcance: quantos titulares foram afetados e quais dados foram expostos. Como CPF e dados bancários permitem fraudes, o incidente pode acarretar risco ou dano relevante, o que obriga a comunicação à Autoridade Nacional de Proteção de Dados e aos titulares, nos termos do art. 48 da LGPD, no prazo de três dias úteis previsto em regulamento da ANPD. A comunicação deve descrever os dados afetados, os riscos e as medidas adotadas. O encarregado conduz a interlocução, e o incidente deve ser registrado, para subsidiar a prestação de contas e a melhoria dos controles.

Em síntese, as três falhas decorrem da ausência de segurança desde a concepção, e sua correção exige tanto ajustes no código quanto controles permanentes no processo de desenvolvimento.

## 4. Padrão de correção

| Aspecto | Pontos | Para nota máxima |
| --- | --- | --- |
| Apresentação e estrutura textual | 7,00 | Texto dissertativo, sem tópicos, com introdução, um bloco por aspecto e conclusão |
| 1. Vulnerabilidades e riscos | 16,00 | As três falhas nomeadas, com o risco de cada uma |
| 2. Correções | 16,00 | Autorização por titular (UUID não basta); consulta parametrizada; log sem senha; limpeza dos logs e troca das senhas; menor privilégio |
| 3. Ciclo seguro | 15,00 | Ao menos quatro controles: modelagem de ameaças, revisão, SAST, DAST, SCA, testes de autorização, teste de intrusão |
| 4. LGPD | 16,00 | Incidente com dados pessoais; contenção e avaliação; comunicação à ANPD e aos titulares (art. 48) e prazo; conteúdo da comunicação; registro e encarregado |

Nota da questão: NQ2 = NC − 14 × NE ÷ TL. Com 58 linhas, cada erro de língua custa cerca de 0,24 ponto.
