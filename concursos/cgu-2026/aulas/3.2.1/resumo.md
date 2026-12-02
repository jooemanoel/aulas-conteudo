# 3.2.1 Arquiteturas de aplicações

## 1. Monolitos, microsserviços e eventos

- **Monolito**: uma unidade de implantação. **Não é sinônimo de código ruim**: chamadas rápidas, transação única, um artefato. O problema é a **grande bola de lama** (falta de modularidade). **Monolito modular**: uma implantação com **módulos de fronteiras explícitas**.
- **Microsserviços (Lewis e Fowler, 2014)**: serviços pequenos, **processos próprios**, comunicação leve, **implantação independente**. Características:
  - **organização por capacidade de negócio** (não por camada técnica);
  - **produtos, não projetos**;
  - **pontas inteligentes e canos burros** (oposto do **ESB**);
  - governança descentralizada;
  - **cada serviço é dono dos seus dados**.
- Teste principal: **implantação independente**. Serviços sempre implantados juntos = **monolito distribuído** (causa comum: **banco compartilhado**).
- **Lei de Conway**: o sistema copia a comunicação da organização; **manobra inversa** organiza as equipes pela arquitetura desejada. Fowler: **começar pelo monolito**.
- **Eventos**: fato passado ("processo autuado"). **Comando** pede a um destinatário (pode recusar); **evento** avisa sem saber quem consome. **Desacoplamento** inclusive **temporal** (broker).
- Padrões de Fowler: **notificação**, **transferência de estado**, **event sourcing** (estado = sequência de eventos) e **CQRS** (gravação e consulta separadas; **um não exige o outro**).
- **Coreografia** (broker, mais desacoplada) × **orquestração** (mediador, mais controle).
- Custos: **consistência eventual**, fluxo difícil de seguir, mensagens **duplicadas, fora de ordem ou perdidas**.

## 2. Responsabilidades, acoplamento e dependências

- **DDD (Evans)**: **contexto delimitado** (modelo com significado único) e **linguagem ubíqua**. Fronteira natural de módulo ou serviço. **Dividir por camada técnica** faz tudo mudar junto.
- **O que muda junto fica junto.** **Nanosserviços** multiplicam comunicação.
- Acoplamentos distribuídos: **temporal** (chamada síncrona), **de implantação**, **de dados** (mesmas tabelas), **de domínio**.
- **Disponibilidades se multiplicam**: três serviços de 99,9% → **~99,7%**; latências se somam.
- **Falácias da computação distribuída (Deutsch)**: rede confiável, **latência zero**, banda infinita, rede segura, topologia fixa, um administrador, transporte gratuito, rede homogênea.
- **Hexagonal (Cockburn)**: núcleo define **portas**; **adaptadores** ligam ao mundo. **Arquitetura limpa (Martin)**: dependências **apontam para dentro**.
- **Biblioteca com modelo de domínio compartilhado acopla os serviços.**

## 3. Desempenho, escalabilidade, segurança e custo

- **Tudo em arquitetura é escolha com custos** (Richards e Ford).
- **Latência ≠ vazão**; medir por **percentis**. Distribuir **piora a latência**; **cache** reduz.
- **Vertical** (máquina maior; limite e ponto único de falha) × **horizontal** (mais instâncias; exige **aplicação sem estado**). **Afinidade de sessão** é paliativa; estado **fora da aplicação** ou em **tokens**.
- **Cubo AKF**: **X** (clonar), **Y** (dividir por função), **Z** (particionar dados). Microsserviços escalam **só a parte necessária**.
- Segurança: **defesa em profundidade**, **menor privilégio**, **confiança zero**. **Gateway de API** não dispensa autorização em cada serviço. Segredos em **variáveis de ambiente ou cofres**.
- **LGPD, art. 46, § 2º**: segurança **desde a concepção**.
- Custo inclui **pessoas e operação**; microsserviços têm **custo fixo alto**. Nuvem: custo **variável** (**FinOps**).

## 4. Escolha conforme restrições

- **Não existe arquitetura melhor em abstrato.** Fatores: **requisitos de qualidade** (poucos prioritários), **restrições** e **contexto organizacional**.
- **Cenário de atributo de qualidade (SEI)**: **fonte, estímulo, ambiente, artefato, resposta e medida**.
- **ATAM**: **pontos de sensibilidade**, **pontos de compromisso** (criptografia: segurança × desempenho) e **riscos**.
- Regras práticas:
  - domínio novo, equipe pequena → **monolito modular**;
  - escalas e ritmos diferentes → **microsserviços**, **se houver** provisionamento rápido, monitoramento e implantação automatizada;
  - muitos sistemas reagindo aos mesmos fatos, picos → **eventos**.
- Decisões **irreversíveis** se adiam até o **último momento responsável**. **Funções de aptidão** verificam a arquitetura continuamente.
- Exemplo: sistema de denúncias com 4 pessoas → **monolito modular com fila** para os picos.

## 5. Spring: inversão de controle e injeção

- **IoC**: o framework cria e liga os objetos; **DI** é a forma mais comum. Contêiner = **ApplicationContext** (estende **BeanFactory**).
- **Estereótipos**: **@Service**, **@Repository** (**traduz exceções** de persistência), **@Controller** / **@RestController** (retorno é o corpo). **@Configuration + @Bean** para classes de terceiros.
- **Injeção por construtor é a recomendada** (campos finais, teste simples; **@Autowired dispensável** com um construtor desde a 4.3). Setter para opcionais; **campo não recomendado**. Muitos parâmetros = **responsabilidades demais**.
- Dois beans do mesmo tipo → **NoUniqueBeanDefinitionException**: **@Primary**, **@Qualifier** ou **lista**.
- Escopos: **singleton** (padrão, **por contêiner**), **prototype**, request, session, application. **Prototype injetado em singleton vira um só**: pedir ao contêiner (provedor).
- **@PostConstruct** e **@PreDestroy** (prototype não tem destruição gerenciada). **Dependências circulares proibidas desde o Boot 2.6**: redesenhar.

## 6. Spring Boot

- **Convenção em vez de configuração**: starters, autoconfiguração, configuração externalizada, servidor embutido (**jar executável**).
- **@SpringBootApplication** = **@SpringBootConfiguration + @EnableAutoConfiguration + @ComponentScan**. **Varredura a partir do pacote da classe principal e subpacotes.**
- Autoconfiguração condicional: **@ConditionalOnClass**, **@ConditionalOnProperty**, **@ConditionalOnMissingBean** (**o bean do desenvolvedor prevalece**). Registro em **META-INF/.../AutoConfiguration.imports** desde a 2.7 (antes, **spring.factories**).
- **Actuator** expõe pela web **só o health** por padrão.
- **Precedência**: **linha de comando > variáveis de ambiente > propriedades do perfil > propriedades padrão**. **Vinculação flexível** (`SPRING_DATASOURCE_URL`). **Perfis** e **@Profile**.
- **@Value** (valor isolado) × **@ConfigurationProperties** (grupo tipado e validado, **recomendado**).
- **Boot 3**: **Java 17** e **javax → jakarta**. **Boot 4** (nov/2025, Spring 7): mantém Java 17.

## 7. REST e separação em camadas

- **REST (Fielding, 2000)**: estilo com restrições: **cliente-servidor, sem estado, cache, interface uniforme, camadas** e **código sob demanda (opcional)**. Interface uniforme inclui **HATEOAS**.
- **Richardson**: **0** (um endereço), **1** (recursos), **2** (**métodos e status**, onde está a maioria), **3** (hipermídia).
- **GET** seguro e idempotente; **POST** nenhum dos dois; **PUT** idempotente (substitui); **PATCH** não necessariamente; **DELETE** idempotente.
- Status: **200, 201** (com Location), **204, 400, 401 (não autenticado), 403 (sem permissão)**, **404, 409** (conflito), **422** (validação), **500**.
- Spring: **@PathVariable** (caminho), **@RequestParam** (consulta), **@RequestBody** (corpo); **ResponseEntity**; **@Valid** → 400; **@RestControllerAdvice + @ExceptionHandler**; **Problem Details (RFC 9457)**, **sem stack trace**.
- **Camadas**: **controlador** (só protocolo, **sem regra de negócio**), **serviço** (regras e **@Transactional**), **repositório**. **Antipadrão do ralo.**
- **DTOs (records)**, não entidades: evitam **atribuição em massa**, acoplamento ao esquema e **carregamento tardio** inesperado.
- **Pacotes por funcionalidade** mantêm junto o que muda junto.
