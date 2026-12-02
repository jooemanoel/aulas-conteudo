# 3.2.2 APIs e identidade

## 1. Desenho, contrato e versionamento de APIs REST

- Endereços identificam **recursos (substantivos no plural)**; a ação vem do **método**. `/buscarProcesso` é má prática.
- Ação fora do CRUD: modelar como **recurso** (`POST /processos/{id}/arquivamento`) ou **PATCH** no estado.
- Filtros, ordenação e paginação vão na **query string**. Paginação por **deslocamento** é simples, mas lenta em páginas distantes; por **cursor** é estável, mas não salta páginas.
- `Accept` diz o que o cliente quer receber (**406** se o servidor não produz); `Content-Type`, o que ele envia (**415** se não é aceito). Limite de taxa: **429** com `Retry-After`.
- Contrato: **OpenAPI** (ex-Swagger), em JSON ou YAML. **Contrato primeiro** favorece o acordo entre equipes; **código primeiro** (springdoc), a velocidade. Testes de contrato **orientados ao consumidor** pegam quebras no fornecedor.
- **Nova versão só com mudança incompatível.** Estratégias: caminho (`/v1`, a mais simples), query, cabeçalho ou tipo de mídia (a mais alinhada ao REST). O cabeçalho **Sunset** (RFC 8594) avisa a data de desligamento.

## 2. Autenticação e autorização

- **Identificação** declara, **autenticação** comprova, **autorização** decide o que pode. Autenticar uma vez não autoriza tudo.
- **Multifator** exige categorias diferentes (sabe, tem, é). Senha + pergunta secreta **não** é multifator. SMS é o segundo fator mais fraco.
- Senhas: **hash lento com sal** (bcrypt, scrypt, Argon2, PBKDF2), **nunca MD5/SHA**. NIST: priorizar comprimento, sem regras de composição nem troca periódica sem indício; **15 caracteres** quando a senha é o único fator (revisão de 2025).
- Basic envia Base64, que é **codificação, não criptografia**. **Chave de API identifica a aplicação, não o usuário.**
- gov.br: níveis **bronze, prata e ouro**. Lei 14.063/2020: assinatura **simples, avançada e qualificada** (ICP-Brasil, a de maior confiança).

## 3. OAuth 2.0 e OpenID Connect

- OAuth 2.0 (RFC 6749) é **autorização delegada**, sem entregar a senha ao cliente.
- Papéis: **dono do recurso, cliente, servidor de autorização** (autentica e emite tokens) e **servidor de recursos** (a API que aceita os tokens).
- **Refresh token** vai só ao servidor de autorização. **Escopo limita a delegação**; o acesso efetivo é a interseção com as permissões do usuário.
- Fluxos: **código de autorização + PKCE** (recomendado para todos), **credenciais do cliente** (sistema a sistema, sem usuário), **código de dispositivo**. **Implícito e senha** estão desaconselhados (RFC 9700, 2025). Endereço de retorno com **comparação exata**; `state` contra CSRF.
- **OAuth não é autenticação.** O **OpenID Connect** acrescenta o **ID token** (escopo `openid`), que serve ao cliente e **não vai às APIs**. Para SPA, o padrão é o **BFF**.

## 4. Tokens

- JWT (RFC 7519): cabeçalho, conteúdo e assinatura. **Assinado não é cifrado**: qualquer um lê o conteúdo.
- Assinatura simétrica (HS256) ou assimétrica (RS256/ES256, com a **chave pública** publicada em JWKS).
- Validar **assinatura com o algoritmo fixado pelo servidor** (contra `alg: none` e confusão de algoritmos), **emissor, audiência e validade**. Só depois, escopos.
- **JWT autocontido não é revogável** antes de expirar; o **opaco** usa introspecção (RFC 7662). Acesso curto + refresh **rotacionado**: reuso de um refresh antigo indica roubo.
- Token **nunca na URL nem em logs**. Token exchange (RFC 8693) e tokens vinculados (mTLS, **DPoP**) reduzem o estrago de um vazamento.

## 5. Controle de acesso e segregação de funções

- Modelos: **discricionário** (o dono decide), **obrigatório** (rótulos centrais), **RBAC** (papéis), **ABAC** (atributos de usuário, recurso, ação e ambiente) e por **relacionamento**.
- Princípios: **menor privilégio, negação por padrão, mediação completa** e separação de privilégios.
- Segregação: ninguém controla o ciclo inteiro. Lei 14.133/2021, **art. 5º** (princípio) e **art. 7º, § 1º** (veda o mesmo agente em funções de risco simultâneas). **Estática** impede os dois papéis no mesmo usuário; **dinâmica**, os dois papéis na mesma operação.
- Movimentação acumula acessos: **recertificação periódica** e revogação na saída.

## 6. Spring Security

- Atua por **filtros** antes dos controladores (`SecurityFilterChain`). O usuário fica no `SecurityContextHolder`.
- `AuthenticationManager` → provedores → `UserDetailsService` + `PasswordEncoder`. O encoder **delegante** grava `{bcrypt}` e permite trocar de algoritmo.
- Desde a versão 6: **bean `SecurityFilterChain`** com lambdas e `authorizeHttpRequests`; o `WebSecurityConfigurerAdapter` foi removido.
- Com o starter, **tudo exige autenticação por padrão**. **CSRF** pode ser desligado só em API sem estado com token no cabeçalho.
- `hasRole("AUDITOR")` confere `ROLE_AUDITOR`; escopos viram `SCOPE_`. Falta de autenticação dá **401**; falta de permissão, **403**.

## 7. Endpoints e métodos

- Regras por endereço: **a primeira que corresponde vence**, então as específicas vão antes. Termine com **`denyAll`**. Atenção ao método HTTP (GET liberado, DELETE esquecido).
- `@EnableMethodSecurity`: **`@PreAuthorize` antes** da execução, **`@PostAuthorize` depois** (com o retorno), `@PreFilter`/`@PostFilter` para coleções.
- Por usar proxy, **chamadas internas e métodos privados não são verificados**. **Esconder o botão não é proteção.**

## 8. Falhas de controle de acesso

- **Quebra de controle de acesso** é a 1ª do OWASP Top 10 (2021 e 2025). No API Top 10 (2023): **BOLA/IDOR (1º)**, propriedade (3º), função (5º).
- Escalada **horizontal** (dados de um igual) e **vertical** (funções superiores).
- Causas: checar só autenticação, **confiar em dados do cliente**, proteger só a interface, **UUID não substitui verificação**.
- Permissão excessiva (ex.: app conectada ao banco como administrador) **amplia o raio de impacto** mesmo sem uso indevido.
- Correção: negar por padrão, **centralizar a decisão**, verificar o objeto no serviço ou na consulta, usar **DTOs**, revisar acessos. Para recurso sensível, **404** em vez de 403 não revela que ele existe.
