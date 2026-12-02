# 3.1.3 Concorrência e processamento

## 1. Concorrência, paralelismo e assincronia

- **Concorrência**: várias tarefas **no mesmo período** (podem só se alternar; **um núcleo basta**). **Paralelismo**: **no mesmo instante** (**mais de um núcleo**). **Assincronia**: **não ficar esperando** (JavaScript é assíncrono com **uma thread**).
- **Processo** tem memória própria; **threads compartilham o heap** e têm **pilha própria** (locais não são compartilhadas).
- Java:
  - **start cria a thread; run direto roda na thread atual**;
  - **Runnable** (sem retorno) × **Callable** (retorno e exceção);
  - **sleep não libera o bloqueio; wait libera**;
  - **interrupt só sinaliza**;
  - **não existe estado "em execução"** (RUNNABLE cobre pronta e rodando).
- **Executores**: pool **fixo** (fila sem limite), **com cache**, **thread única**, **agendado**, **fork join** (roubo de trabalho). **execute** não devolve; **submit** devolve **Future**, cujo **get bloqueia**. **CompletableFuture** encadeia sem bloquear.
- **Threads virtuais (Java 21)**: leves, liberam a thread real na espera de E/S. **Não aceleram cálculo pesado.** **Streams paralelos**: só para muito dado, **sem estado**.
- **Limitada por CPU**: pool ≈ **núcleos**. **Limitada por E/S**: **mais threads que núcleos**.
- **Lei de Amdahl**: 90% paralelizável → máximo **10×**; com 4 núcleos, **~3×**.
- **Spring tradicional**: uma thread por requisição. **Reativo**: poucas threads; **uma chamada bloqueante trava tudo**. **@Async por proxy**: chamada **interna à classe roda síncrona**. **await suspende a função, não a thread.**

## 2. Condições de corrida e sincronização

- **Corrida**: o resultado depende do **intercalamento**. `valor++` = **ler, somar, gravar** → **atualização perdida**. Padrões: **ler-modificar-gravar** e **verificar-e-agir**.
- **Três garantias**: **atomicidade**, **visibilidade** e **ordenação**.
- **synchronized** (monitor): **exclusão mútua + visibilidade**. Instância → **this**; estático → **a classe**; bloco → o objeto indicado. **Estático e de instância não se excluem.** **Reentrante**; libera **mesmo com exceção**.
- **volatile**: **visibilidade e ordenação, sem atomicidade**. Serve para **sinalizador**; **contador volatile continua errado**.
- **Atômicas** (AtomicInteger): **comparar e trocar (CAS)**, otimista. **Duas chamadas seguidas não são atômicas juntas.**
- **ReentrantLock**: tryLock com prazo, interrompível, justo; **unlock no finally** (**não é automático**). **ReadWriteLock**: vários leitores ou um escritor.
- **wait/notify**: só com o bloqueio do objeto; **wait dentro de while**.
- Sincronizadores: **semáforo** (limita acessos), **CountDownLatch** (**não reutilizável**), **CyclicBarrier** (**reutilizável**), **BlockingQueue** (produtor e consumidor).
- **ConcurrentHashMap** (sem nulos), **CopyOnWriteArrayList** (muita leitura), lista sincronizada (iteração manual). **Coleção segura garante cada operação, não a composição**: use o método atômico (putIfAbsent).

## 3. Estado compartilhado, bloqueios e falhas

- Problema só com estado **mutável e compartilhado**. Preferência: **não compartilhar → não alterar (imutável) → sincronizar**.
- **Beans do Spring são singleton**: atributo mutável num serviço **mistura requisições** (relatório de outro órgão). Correção: **variável local**. **O Spring não torna o bean seguro.**
- **ThreadLocal** (usuário no Spring Security): **remover** no pool; **não acompanha a tarefa** em outra thread.
- **Bloqueios Java valem numa só JVM**: com várias instâncias, proteger **no banco**.
- **Deadlock**: espera mútua. **Coffman**: **exclusão mútua, posse e espera, não preempção, espera circular**, **as quatro juntas**; quebrar uma impede. Solução usual: **ordem global de aquisição**; ou bloqueio com prazo. **A JVM não desfaz** (diagnóstico por **thread dump**); **o banco aborta uma vítima**.
- **Livelock**: ativas, sem progresso. **Inanição**: uma nunca recebe o recurso. **Contenção**: disputa reduz a vazão.
- **Segurança** (nada de errado; corrida viola) × **vivacidade** (algo útil acontece; deadlock viola).
- Falhas: exceção **encerra só a thread**. **execute** → tratador de não capturadas; **submit** → **guardada no Future** (silenciosa sem get). **Não engolir InterruptedException.**
- **ThreadPoolExecutor**: básico → **fila** → máximo → **rejeição**. **Fila sem limite: nunca passa do básico** e pode esgotar a memória.
- Dependência lenta prende todas as threads: **timeout, filas limitadas, pools separados, disjuntor**.

## 4. Correção e desempenho sob requisições concorrentes

- O defeito mais comum está **nos dados**. Com várias instâncias, **o banco é o único ponto comum**.
- **Atualização perdida**: saldo 100, dois débitos de 80 → **160 debitados, saldo 20**.
- **Anomalias**: **leitura suja** (não confirmado), **não repetível** (**uma linha mudou**), **fantasma** (**o conjunto mudou**).
- **Isolamento**:
  - **read uncommitted**: permite as três;
  - **read committed**: impede a suja;
  - **repeatable read**: impede suja e não repetível;
  - **serializable**: impede as três.
  - Mais isolamento, **menos vazão**. Padrão **read committed** (PostgreSQL, Oracle, SQL Server); **repeatable read** no **MySQL**.
- **Otimista**: coluna de **versão** (**@Version**), **detecta na gravação** e repete; ruim com muita disputa. **Pessimista**: **SELECT FOR UPDATE**, bloqueia na leitura; espera e deadlock.
- **Atualização atômica** (`UPDATE ... WHERE saldo >= 80`, conferir linhas afetadas); **restrição de unicidade**; **idempotência**.
- HTTP: **GET, PUT, DELETE idempotentes; POST não** (**chave de idempotência**). **Idempotente ≠ seguro** (DELETE é idempotente, não seguro).
- **@Transactional**: isolamento do banco; **rollback em não verificadas**; funciona **por proxy**.
- **Latência, vazão, percentis, saturação.** **A média esconde a cauda** (p99 de 8 s). Perto da saturação, **a latência dispara**.
- Gargalo típico: **pool de conexões**. **Sem chamada externa dentro da transação.** Escalar horizontalmente exige **aplicação sem estado**.
- Proteções: **timeout, limite de taxa, contrapressão, disjuntor, compartimentos, fila assíncrona**. **Repetir só se for idempotente.**
- Testes: **carga** (esperado), **estresse** (ruptura), **pico**, **resistência** (vazamentos). **Defeito de concorrência é não determinístico: teste que passa não prova ausência de corrida.**
