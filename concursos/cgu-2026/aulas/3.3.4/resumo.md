# 3.3.4 Privacidade e segurança de dados

## 1. Minimização, finalidade, acesso e segregação

- **LGPD, art. 6º**, em cadeia: **finalidade** (legítima, **específica**, explícita, informada; **sem uso posterior incompatível**) → **adequação** → **necessidade** (o **mínimo**). "Melhorar os serviços" **não é finalidade específica**.
- Minimizar **campos, granularidade** (maioridade em vez de data de nascimento; município em vez de endereço), **prazo** e **cópias**. **Dado não coletado não vaza.**
- **Acesso por finalidade**: vincular a uma **demanda atribuída**; **acesso emergencial** com justificativa, alerta e revisão; analistas usam **visões ou cópias pseudonimizadas**; **revisão periódica**.
- **PPSI 2.0 (Portaria SGD 9.511/2025)**: segurança com o **CIS 8.1**; privacidade sobre a LGPD. Medida **3.14**: registrar acesso a dados críticos.
- **Segregação** (medida **3.12**): **ambientes** (sem dados reais em teste sem mascaramento), **dados por sensibilidade**, **identidade × conteúdo**, **chaves × dados**, **tabela de correspondência × base pseudonimizada**.
- Exemplo da **ouvidoria**: identidade em tabela **separada e cifrada**, só para a triagem; analistas com **identificador sem significado**.

## 2. Criptografia em trânsito e em repouso

- PPSI: **3.10** (trânsito) e **3.11** (repouso), com a **NC 9 do GSI**. **LGPD, art. 48, § 3º**: dados **ininteligíveis** pesam na gravidade do incidente.
- **Simétrico (AES)** para dados; **assimétrico (RSA, curvas)** para troca de chaves e assinatura. **GCM** (sigilo e integridade; **nonce nunca se repete**); **ECB revela padrões**. **Não implementar à mão.**
- **TLS 1.0 e 1.1 descontinuados (RFC 8996)**. **TLS 1.3 (RFC 8446)**: só troca **efêmera** → **sigilo futuro** obrigatório. **0-RTT** admite reenvio: **só idempotentes**.
- **HSTS** impede rebaixamento. Cifrar **também dentro da rede**.
- **Postgres**: o padrão **prefere** cifrar (aceita sem); "require" **não verifica o servidor**; **só verify-full impede interceptação**.
- **Validade dos certificados TLS**: **200 dias (mar/2026)**, **100 (2027)**, **47 (2029)**: **renovação automática**.
- Em repouso, três camadas:
  - **disco/volume**: protege a **mídia**;
  - **TDE do banco**: arquivos e backups; **não protege contra injeção, aplicação comprometida nem DBA**;
  - **de campo**, pela aplicação: o **DBA só vê cifra**; **não indexa nem filtra por faixa**. Busca por igualdade com **HMAC** ao lado.
- **Cifra em envelope**: chave de dados cifrada pela **chave mestra** no **KMS ou HSM**; quem administra o banco **não administra as chaves**. **Destruir a chave = apagar.**
- **Ameaça quântica**: quebra RSA e curvas, **não o AES-256**. **Colher agora, decifrar depois.** NIST (2024): **ML-KEM** e **ML-DSA**; vulneráveis **descontinuados após 2030, proibidos após 2035**. **Troca híbrida** no TLS 1.3; Java **24**.

## 3. Pseudonimização e reidentificação

- **Anonimizado** (art. 5º, III): não identificável pelos **meios razoáveis e disponíveis**. **Pseudonimização** (**art. 13, § 4º**): associação só com **informação adicional mantida à parte**.
- **Art. 12**: anonimizado **não é pessoal**, salvo **reversão com esforço razoável** (custo, tempo, tecnologia); **perfil comportamental** pode ser pessoal; padrões pela autoridade.
- **ANPD virou agência reguladora** (**MP 1.317/2025 → Lei 15.352/2026**), vinculada ao **MJSP**.
- Anonimização é **relativa** (reavaliar) e de **risco residual**.
- **Identificadores diretos** × **quase identificadores**. **Sweeney (2000)**: **CEP, sexo e nascimento identificam ~87%**. **Netflix (2008)** reidentificada por cruzamento.
- **Riscos (grupo europeu, 2014)**: **singularização, vinculação e inferência**.
- Técnicas de pseudonimização:
  - **hash simples do CPF não serve** (~1 bilhão de combinações; **permite vincular bases**);
  - **HMAC com chave** (chaves **por destinatário**);
  - **token aleatório** com tabela à parte;
  - **cifra**.
  - **Quase identificadores continuam lá.**
- Anonimização: **supressão, generalização, agregação, perturbação**.
- **k-anonimato** (grupos de k) → **l-diversidade** (valores sensíveis variados) → **t-proximidade** (distribuição próxima). **Privacidade diferencial** (ruído; **ε** e orçamento; **censo dos EUA 2020**). **Sintéticos** podem vazar extremos.
- **CPF mascarado ao lado do nome identifica**; **máscaras diferentes reconstroem o número**. **Intruso motivado.**

## 4. Retenção, descarte e cópias

- **Término (art. 15)**: finalidade alcançada, fim do período, comunicação do titular, determinação da autoridade.
- **Conservação (art. 16)**: **obrigação legal**, pesquisa (anonimização se possível), transferência, **uso exclusivo anonimizado**.
- **Lei 8.159/1991**: eliminação de documento público exige **autorização da instituição arquivística** (art. 9º) e **tabela de temporalidade**; **Res. Conarq 40/2014** (listagem, **edital**, termo). Destruir documento permanente gera responsabilidade (art. 25). **Pedido do titular não apaga processo administrativo.**
- PPSI **3.4** (prazos **mínimo e máximo**) e **3.5** (descarte seguro).
- **Retenção como código** (evento inicial + prazo), com **suspensão por litígio**.
- **NIST SP 800-88 rev. 2 (set/2025)**: **limpar, expurgar** (inclui **apagamento criptográfico**), **destruir**.
- **Apagar no banco não é eliminar** (WAL, réplicas, backups, índices, caches, logs): exige **inventário**.
- **Backups não se editam**: **expiram** no prazo máximo; **lista de exclusões reaplicada** na restauração; **chave por titular**. **Art. 47**: segurança **após o término**.
- **Marco Civil**: conexão **1 ano** (art. 13); aplicações **6 meses** (art. 15). **Decreto 8.771/2016, art. 13**: acesso estrito, **dupla autenticação**, inventário dos acessos, **encriptação**. **Encadeamento de resumos.** Trilha guarda **o fato, não o conteúdo**.

## 5. Compartilhamento e publicação

- **Art. 26, § 2º**: contratos com privados **comunicados à autoridade**. **Art. 27**: público → privado **informado à autoridade** e com **consentimento**, salvo exceções. Minuta de regulamento em consulta (**out/2025**).
- Instrumento: finalidade e base legal, **dados campo a campo**, vedação de outro uso e repasse, **prazo e destino**, segurança, registro, incidentes, **auditoria**.
- Escala: **verificação** (consta/não consta) → **consulta por identificador** → **extrato mínimo com pseudônimo por destinatário** → **ambiente seguro**. **Five Safes**: projeto, pessoas, ambiente, dados, resultados.
- **STF, Tema 483 (2015)**: legítima a publicação de **nomes e remunerações** de servidores. Publicar **só o necessário**.
- Tabelas: **suprimir células pequenas** com **supressão complementar** (o total revela a diferença). **O cruzamento é o ataque.**

## 6. Proteção desde a concepção

- **Cavoukian, 7 princípios**: **proativa**, **privacidade por padrão**, **incorporada ao projeto**, **soma positiva**, **ponta a ponta**, **transparência**, **foco no usuário**.
- **ECA Digital (Lei 15.211/2025, vigente desde mar/2026)**: configuração **mais protetiva por padrão** para crianças e adolescentes.
- LGPD: **art. 49** (sistemas estruturados), **art. 37** (**registro das operações**), **RIPD** (art. 5º, XVII; **art. 38**; publicação pedida ao poder público pelo **art. 32**).
- PPSI: **20.4** (privacidade desde a concepção) e **23.3** (RIPD). **ISO/IEC 27701 (2025)**: **independente** da 27001.
- **LINDDUN**: vinculação, identificação, não repúdio, detecção, divulgação, desconhecimento, não conformidade.
- Práticas: **inventário por campo**, **chaves substitutas** em vez de CPF, **sem dado pessoal na URL**, identidade separada e cifrada, **retenção como rotina**, **dados de teste mascarados**, padrões protetivos, **direitos do titular** (declaração completa em **15 dias**, art. 19).
