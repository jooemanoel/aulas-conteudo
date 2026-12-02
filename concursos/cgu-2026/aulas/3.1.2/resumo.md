# 3.1.2 Programação e correção

## 1. Java: tipos, controle, métodos, classes

- **8 primitivos**: byte (8), short (16), int (32), long (64), float (32), double (64), **char (16, sem sinal)**, boolean (**não vira número**).
- Regras:
  - atributo tem **valor padrão**; **variável local sem inicializar não compila**;
  - **byte, short e char viram int** na aritmética (`b = b + 1` não compila; `b += 1` compila);
  - **7 / 2 = 3**; 7 % 2 = 1;
  - **estouro silencioso** (MAX + 1 = MIN);
  - 0.1 + 0.2 ≠ 0.3: dinheiro com **BigDecimal**;
  - inteiro / 0 → **ArithmeticException**; double / 0 → **Infinity ou NaN**;
  - **cache de Integer de −128 a 127**: `==` com 127 dá true, com **128 dá false**; equals dá true.
- **var** (Java 10): só **local com valor inicial**; o tipo continua **estático**.
- **do while** executa **pelo menos uma vez**. **&& e ||** fazem **curto-circuito**. **i++** devolve o antigo; **++i**, o novo.
- **switch** aceita byte, short, char, int, wrappers, enum e **String**; **não aceita long, float, double, boolean**. Sem break, **cai** (valor 2 imprime **B, C, D**). Switch com **seta** (Java 14) não cai.
- **Passagem sempre por valor**: com objetos, copia-se **a referência**. Alterar o objeto **aparece** para o chamador; reatribuir o parâmetro **não**.
- **Assinatura = nome + tipos dos parâmetros** (sem retorno). Mudar só o retorno **não é sobrecarga**. **Estático** não tem **this**.
- **final**: variável (não reatribui), método (não sobrescreve), classe (não herda).
- Acesso: **private < pacote < protected < public** (protected é **mais aberto** que pacote).

## 2. Encapsulamento, interfaces, herança e polimorfismo

- **Encapsular** é proteger as regras; **get/set para tudo não é encapsulamento**. Devolver lista interna mutável **quebra** o encapsulamento.
- **Herança simples** de classes; tudo descende de **Object**. **Construtores não são herdados**; `super(...)` explícito vem **primeiro**. Privados existem, mas **não são acessíveis**. **Prefira composição** para "tem um".
- **Interface × classe abstrata**: várias interfaces × uma classe; interface **sem construtor** e só constantes. **Interface pode ter corpo** (**default e static** desde o Java 8; **private** no 9). Dois defaults iguais → **sobrescrever obrigatório**. **Interface funcional**: **um método abstrato** (lambda).
- **Ligação dinâmica**: método de instância sobrescrito → **tipo real do objeto**.
- **Sobrescrita** (execução) × **sobrecarga** (**compilação, pelo tipo declarado**). Sobrescrita: visibilidade **não restringe**, **sem exceções verificadas mais amplas**, retorno **igual ou subtipo**; final, static e private **não são sobrescritos**.
- **Atributos e estáticos não são polimórficos**: `Animal a = new Cao()` → `a.som()` é do Cão; **`a.nome` e `a.tipo()` são de Animal**.
- Upcast implícito; **downcast explícito** (ClassCastException). **instanceof com null = false**.

## 3. Coleções e genéricos

- **Map não estende Collection.**
- Implementações:
  - **ArrayList**: índice constante, meio caro;
  - **LinkedList**: pontas constantes, **índice linear**;
  - **HashSet**: sem ordem; **LinkedHashSet**: ordem de inserção; **TreeSet**: ordenado (log);
  - **HashMap** (aceita **uma chave nula**); **LinkedHashMap**; **TreeMap**;
  - **PriorityQueue**: heap, retira o **menor**.
- Hash usa **equals/hashCode**; Tree usa **Comparable** (ordem natural) ou **Comparator** (alternativa), inclusive para duplicatas. **Hashtable e ConcurrentHashMap não aceitam nulo.**
- **List.of**: imutável, sem nulo. **Arrays.asList**: **tamanho fixo**, permite set. **unmodifiableList**: **visão** (muda com a original). **List.copyOf**: cópia imutável.
- Remover no **for each** → **ConcurrentModificationException** **mesmo com uma thread**; use **removeIf** ou o iterador. **`lista.remove(1)` remove o índice**.
- **Type erasure**: genéricos só na compilação (sem `new T()`, sem instanceof de `List<String>`, **sem primitivos**).
- **Invariância**: `List<Integer>` **não é** `List<Number>`; **vetores são covariantes**.
- **Produz extends, consome super**: `? extends Number` só lê; `? super Integer` adiciona inteiros, lê Object.

## 4. Igualdade, mutabilidade, exceções e arquivos

- **`==`** compara **referências** em objetos; **equals** compara conteúdo **se sobrescrito**.
- Contrato: iguais pelo equals → **mesmo hashCode**; o inverso **não** (colisão). **Sobrescrever só equals quebra o HashSet.**
- Strings: literais no **pool** (`==` true); **new String** é outro objeto; concatenação de literais é de compilação, **com variável é de execução**. **Compare com equals.** Vetores: **Arrays.equals**. **BigDecimal.equals considera a escala** (2.0 ≠ 2.00): use **compareTo**.
- **Imutáveis**: String, wrappers, BigDecimal, LocalDate. Receita: classe **final**, campos **private final**, sem set, **cópia defensiva**. Concatenar no laço → **StringBuilder** (StringBuffer é sincronizado). Alterar campo do hashCode após inserir → **não se acha mais**.
- **Throwable**: **Error** (não se trata) e **Exception**. **Verificadas** (IOException, SQLException) exigem **capturar ou declarar**; **não verificadas** (RuntimeException).
- **throw** lança; **throws** declara. **catch mais específico primeiro**.
- **finally executa sempre**, inclusive com return. **return no finally engole a exceção.**
- **try com recursos**: fecha **em ordem inversa**, **antes de catch e finally**; prevalece a exceção do corpo (a outra fica **suprimida**).
- Arquivos: **Stream = bytes**, **Reader/Writer = caracteres**. **readLine → null** no fim; **read → −1**. Escrita **sobrescreve** por padrão. **Files usa UTF-8**; FileReader usa o padrão da plataforma. Fechar o fluxo.

## 5. Estruturas de dados, algoritmos e pseudocódigo

- **Hash**: **constante no caso médio**, **linear no pior** (colisões). HashMap: **16 posições, carga 0,75**, dobra.
- **Árvore binária de busca**: log se equilibrada; **dados ordenados degeneram em lista**. **AVL e rubro-negra** (TreeMap) se balanceiam. **Em ordem → crescente**.
- **Busca binária**: log, **exige ordenação**.
- **Ordenação**:
  - **quadráticos**: bolha, seleção, **inserção** (boa para quase ordenados);
  - **merge sort**: n log n sempre, **memória extra**, **estável**;
  - **quick sort**: n log n médio, **quadrático no pior**, não estável;
  - **heap sort**: n log n sempre, sem memória extra, não estável.
- Pseudocódigo: conferir **índice inicial**, **limite inclusivo** e **divisão inteira**. Na busca binária, **< no lugar de <=** perde o último candidato; **inicio = meio** pode dar **laço infinito**.

## 6. Leitura, depuração e testes de borda

- Defeitos típicos: **erro por um** (`<=` tamanho), divisão inteira, **`==` em String**, nulo, falta de break, **`=` em if booleano**, **`;` após o for**, retorno de String **ignorado**.
- **Testar mostra o defeito; depurar localiza a causa** (reproduzir, isolar, **corrigir a causa**, **teste de regressão**). No stack trace, **caused by: a causa raiz é a última**.
- **Partição de equivalência** (um representante por classe, inclusive inválidas) + **valor limite** (18 a 65 → **17, 18, 65, 66**). Só a borda revela `> 65` no lugar de `>= 65`.

## 7. Complexidade

- Mede **crescimento**, não segundos. **O** (superior), **Ω** (inferior), **Θ** (justo). Descartam-se constantes.
- **1 < log n < n < n log n < n² < 2ⁿ < n!**
- Sequência **soma**; laços aninhados **multiplicam**; dividir pela metade é **log**. Laço interno começando no externo: ~n²/2, **ainda quadrático**. **Custo amortizado**: add no ArrayList.
- Decisões: **contains em lista no laço → HashSet**; busca por chave → **HashMap**; ordenado → **TreeMap**; índice → **ArrayList**; texto → **StringBuilder**; **ordenar uma vez + busca binária**; **N+1 consultas → junção ou lote**.
- **Medir antes de otimizar.**

## 8. Modularidade e padrões

- **Alta coesão, baixo acoplamento** (a banca inverte). Ocultação de informação, separação em camadas, **injeção de dependências**.
- **SOLID**: responsabilidade única, **aberto/fechado**, **Liskov**, segregação de interfaces, **inversão de dependência**.
- **GoF: 23 padrões** (**5 criacionais, 7 estruturais, 11 comportamentais**). Spring usa **Proxy** (transações) e **Chain of Responsibility** (filtros de segurança).
- Pares trocados:
  - **Adapter converte** interface existente; **Facade simplifica** com uma nova;
  - **Decorator acrescenta**; **Proxy controla acesso**;
  - **Strategy**: o cliente escolhe; **State**: o objeto muda sozinho;
  - **Strategy por composição**; **Template Method por herança**;
  - **Factory Method**: um produto, herança; **Abstract Factory**: famílias, composição.
- Exemplo: **if por tipo de glosa viola o aberto/fechado** → **Strategy** com uma classe por regra.
