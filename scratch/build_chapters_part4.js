const fs = require('fs');

const chaptersPart4 = [
  // CHAPTER 6
  {
    id: 'spring-boot-microservices-persistence',
    number: 6,
    title: 'Spring Boot 3, Cloud Microservices & Database Persistence',
    subtitle: 'From IoC container internals & Hibernate N+1 traps to Spring Security 6 and Kafka streams',
    description: 'Master enterprise Spring Boot 3: auto-configuration internals, JPA/Hibernate entity lifecycles, N+1 query optimization, Spring Security 6 JWT chains, and Apache Kafka event-driven architectures.',
    level: 'Advanced',
    iconName: 'Layers',
    color: '#eab308',
    gradient: 'from-amber-500 to-yellow-600',
    topics: [
      {
        id: 'spring-boot3-auto-config',
        title: 'Spring Boot 3 Architecture, Auto-Configuration & IoC Container',
        subtitle: 'How Spring Boot bootstraps beans conditionally and replaces spring.factories',
        chapterId: 'spring-boot-microservices-persistence',
        level: 'Intermediate',
        estimatedMinutes: 22,
        summary: 'Explore the internals of Spring Boot 3: ApplicationContext bootstrapping, Bean lifecycle phases (BeanPostProcessor, InitializingBean), condition evaluation (@ConditionalOnClass, @ConditionalOnMissingBean), and the new META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports registration.',
        realWorldScenarioTitle: 'The Broken Starter Conflict in Multi-Tenant Microservice',
        realWorldScenarioDescription: 'An enterprise service failed to boot because a legacy database starter bean collided with a new multi-tenant DataSource configuration. Understanding Spring Boot auto-configuration order (@AutoConfigureBefore/@AutoConfigureAfter) and @ConditionalOnMissingBean allowed developers to customize beans cleanly without breaking framework defaults.',
        mentalModelAnalogy: 'The Spring IoC container is like a modern smart factory: Instead of building every engine and bolt by hand (new Service()), you register blueprints (@Component, @Bean), and the factory assembly line automatically matches inputs, inspects dependencies, and delivers fully operational machinery.',
        underTheHoodNotes: [
          'Spring Boot 3 uses AutoConfiguration.imports instead of legacy spring.factories for modular auto-configuration registration.',
          'Condition evaluation parses @ConditionalOnClass, @ConditionalOnProperty, and @ConditionalOnBean before creating bean definitions.',
          'BeanPostProcessors intercept bean creation: postProcessBeforeInitialization and postProcessAfterInitialization (where AOP proxies are created).',
          'ApplicationContext combines BeanFactory dependency injection with internationalization, event publishing, and environment resolution.'
        ],
        keyTakeaways: [
          'Use @ConditionalOnMissingBean when building custom internal libraries so downstream applications can override default beans.',
          'Prefer constructor injection over field injection (@Autowired on fields) for immutability and easier unit testing.',
          'Use Spring Boot Actuator (/actuator/beans, /actuator/conditions) to inspect which auto-configurations were evaluated and why.'
        ],
        codeSample: {
          title: 'Custom Spring Boot 3 Auto-Configuration Class with Conditions',
          description: 'Writing an auto-configured service bean using modern Spring Boot 3 conditions.',
          language: 'java',
          code: `package com.edxpro.spring;

import org.springframework.boot.autoconfigure.AutoConfiguration;
import org.springframework.boot.autoconfigure.condition.ConditionalOnClass;
import org.springframework.boot.autoconfigure.condition.ConditionalOnMissingBean;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;

@AutoConfiguration
@ConditionalOnClass(name = "com.edxpro.audit.AuditClient")
@ConditionalOnProperty(prefix = "enterprise.audit", name = "enabled", havingValue = "true", matchIfMissing = true)
public class AuditAutoConfiguration {

    public interface AuditClient {
        void record(String event);
    }

    public static class DefaultAuditClient implements AuditClient {
        public void record(String event) {
            System.out.println("[AUDIT EMITTED] " + event);
        }
    }

    // Only instantiated if user hasn't supplied their own custom AuditClient bean!
    @Bean
    @ConditionalOnMissingBean(AuditClient.class)
    public AuditClient defaultAuditClient() {
        return new DefaultAuditClient();
    }
}`
        },
        quiz: [
          {
            id: 'q-sp-1',
            question: 'Where are auto-configuration classes registered in modern Spring Boot 3 applications?',
            options: [
              'In web.xml',
              'In META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports',
              'In the Windows registry',
              'Directly in application.properties'
            ],
            correctIndex: 1,
            explanation: 'Spring Boot 3 deprecated spring.factories for auto-configuration and moved to the dedicated AutoConfiguration.imports file.'
          },
          {
            id: 'q-sp-2',
            question: 'What is the primary benefit of Constructor Injection over Field Injection (@Autowired on private fields)?',
            options: [
              'Constructor injection enables immutability (final fields), prevents NullPointerExceptions, and allows easy unit testing without reflection',
              'Constructor injection makes the application boot 10x faster',
              'Constructor injection is required by SQL',
              'Constructor injection disables garbage collection'
            ],
            correctIndex: 0,
            explanation: 'Constructor injection allows fields to be marked final, ensures all dependencies are satisfied at instantiation time, and allows tests to pass mocks directly.'
          },
          {
            id: 'q-sp-3',
            question: 'Where does Spring AOP wrap beans into dynamic proxies during the bean lifecycle?',
            options: [
              'Inside the garbage collector',
              'Inside BeanPostProcessor.postProcessAfterInitialization()',
              'During javac compilation',
              'When the database connects'
            ],
            correctIndex: 1,
            explanation: 'BeanPostProcessor.postProcessAfterInitialization() is the standard hook where Spring creates CGLIB or JDK dynamic proxies for transactional or security interception.'
          }
        ],
        badgeReward: 'Spring Boot 3 Core Architect',
        playgroundType: 'spring-ioc-graph'
      },
      {
        id: 'jpa-hibernate-nplus1',
        title: 'Spring Data JPA, Hibernate Internals & The N+1 Query Trap',
        subtitle: 'Entity states, first-level session caches, dirty checking, and JOIN FETCH optimization',
        chapterId: 'spring-boot-microservices-persistence',
        level: 'Advanced',
        estimatedMinutes: 26,
        summary: 'Master Hibernate and JPA persistence mechanics: Entity lifecycle states (Transient, Persistent, Detached, Removed), First-level Session cache, automatic dirty checking, and solving the infamous N+1 query disaster using JOIN FETCH and @EntityGraph.',
        realWorldScenarioTitle: 'The 10,001 SQL Queries Outage on Dashboard Load',
        realWorldScenarioDescription: 'An enterprise dashboard loading 100 customer records took 8.5 seconds and saturated the PostgreSQL connection pool. Hibernate executed 1 query to fetch the customers, followed by 100 individual queries to fetch each customer orders (the N+1 query problem). Adding a single JOIN FETCH in the repository reduced the query count to 1 and execution time to 12ms.',
        mentalModelAnalogy: 'The N+1 query problem is like going grocery shopping for 20 dinner ingredients, but driving home after picking up each individual item instead of putting everything into a single shopping cart (JOIN FETCH) and checking out once.',
        underTheHoodNotes: [
          'Hibernate manages entities in 4 states: Transient (new), Persistent (managed by session), Detached (session closed), Removed.',
          'Dirty checking: Hibernate snapshots entity state when loaded; during flush(), it compares current values to the snapshot and emits SQL UPDATEs only if fields mutated.',
          'Lazy loading uses ByteBuddy proxy objects; accessing an uninitialized lazy collection outside a transaction throws LazyInitializationException.',
          'N+1 occurs when navigating @OneToMany or @ManyToOne relationships configured as LAZY or EAGER without a JOIN FETCH.'
        ],
        keyTakeaways: [
          'Always configure all relationships as FetchType.LAZY by default; never use EAGER.',
          'Use @Query("SELECT c FROM Customer c JOIN FETCH c.orders") or @EntityGraph to eagerly fetch associations in a single query.',
          'Tune HikariCP connection pool settings (maximumPoolSize = 2 * CPU_CORES + DISK_COUNT) for maximum throughput.'
        ],
        codeSample: {
          title: 'Eliminating the N+1 Query Problem with JOIN FETCH & EntityGraph',
          description: 'Writing optimal Spring Data JPA queries with single-pass relation joins.',
          language: 'java',
          code: `package com.edxpro.jpa;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface OrderRepository extends JpaRepository<OrderEntity, Long> {

    // 1. Solution via explicit JPQL JOIN FETCH (Single SQL query joins orders + line items!)
    @Query("SELECT o FROM OrderEntity o JOIN FETCH o.items WHERE o.status = :status")
    List<OrderEntity> findAllWithItemsByStatus(@Param("status") String status);

    // 2. Solution via declarative @EntityGraph
    @EntityGraph(attributePaths = {"customer", "items"})
    @Query("SELECT o FROM OrderEntity o WHERE o.totalAmount > :minAmount")
    List<OrderEntity> findHighValueOrders(@Param("minAmount") double minAmount);
}`
        },
        quiz: [
          {
            id: 'q-jpa-1',
            question: 'What is the N+1 query problem in Hibernate and Spring Data JPA?',
            options: [
              'A mathematical formula for database sharding',
              'Executing 1 initial query to fetch N parent records, followed by N separate queries to fetch the associated child records for each parent',
              'A syntax error in SQL statements',
              'Having more than N database connections open'
            ],
            correctIndex: 1,
            explanation: 'When loading a list of entities with lazily-loaded associations, iterating over each entity child triggers a separate SQL query per parent, causing catastrophic database load.'
          },
          {
            id: 'q-jpa-2',
            question: 'How does Hibernate dirty checking work under the hood?',
            options: [
              'It monitors filesystem timestamps',
              'When an entity is loaded into the PersistenceContext, Hibernate stores an internal snapshot array of its field values; on flush(), it compares current fields to the snapshot and generates SQL UPDATEs only for mutated fields',
              'It requires manual calls to session.save() for every field changed',
              'It runs a background thread every 5 seconds'
            ],
            correctIndex: 1,
            explanation: 'Hibernate compares the entity current state against the original snapshot stored in the First-Level Cache during session.flush(), automatically saving changes without explicit update calls.'
          },
          {
            id: 'q-jpa-3',
            question: 'What causes a LazyInitializationException in Spring applications?',
            options: [
              'Accessing a lazy-loaded association or collection after the Hibernate Session/Transaction has already closed',
              'Running out of heap memory',
              'Using Java records as entities',
              'Database timeout'
            ],
            correctIndex: 0,
            explanation: 'Lazy associations are represented by uninitialized ByteBuddy proxies. If accessed after the transaction or persistence context closes, the proxy cannot reach the database and throws an exception.'
          }
        ],
        badgeReward: 'Hibernate Query Optimizer',
        playgroundType: 'hibernate-nplusone'
      },
      {
        id: 'spring-security6-jwt',
        title: 'Spring Security 6, OAuth2 & JWT Stateless Architecture',
        subtitle: 'Filter chain architectures, Lambda DSL, and zero-session microservice security',
        chapterId: 'spring-boot-microservices-persistence',
        level: 'Advanced',
        estimatedMinutes: 24,
        summary: 'Master modern Spring Security 6: SecurityFilterChain bean configuration using the Lambda DSL, DelegatingFilterProxy, SecurityContextHolder thread-local propagation, stateless JWT authentication, and method-level authorization with @PreAuthorize.',
        realWorldScenarioTitle: 'The Broken Security Filter Order Authentication Bypass',
        realWorldScenarioDescription: 'A developer registered a custom API token filter without specifying its position in the Spring Security filter chain. The filter ran after the UsernamePasswordAuthenticationFilter, allowing unauthenticated requests to bypass authorization. Configuring the filter explicitly via addFilterBefore() restored enterprise security.',
        mentalModelAnalogy: 'Spring Security is like airport security: You pass through a series of checkpoints in a strict sequence (Filter Chain)—ticket check (CSRF/CORS), passport scan (JWT authentication), luggage X-ray (Rate limiting), and boarding pass check (Role authorization). If any checkpoint fails, you are turned back immediately.',
        underTheHoodNotes: [
          'SecurityFilterChain is a pipeline of javax/jakarta.servlet.Filter beans managed by DelegatingFilterProxy.',
          'Spring Security 6 enforces stateless sessions with SessionCreationPolicy.STATELESS for REST APIs.',
          'SecurityContextHolder stores Authentication tokens in a ThreadLocal by default (can be configured for Virtual Threads).',
          'Method security (@EnableMethodSecurity) generates dynamic AOP advice inspecting SpEL expressions (@PreAuthorize("hasRole(\'ADMIN\')")).'
        ],
        keyTakeaways: [
          'Use Spring Security 6 Lambda DSL (http -> http.csrf(AbstractHttpConfigurer::disable)) instead of deprecated WebSecurityConfigurerAdapter.',
          'For stateless REST APIs, always set SessionCreationPolicy.STATELESS and disable CSRF protection.',
          'Always extract and validate JWT cryptographic signatures before assigning roles into SecurityContextHolder.'
        ],
        codeSample: {
          title: 'Spring Security 6 SecurityFilterChain & Stateless JWT Filter',
          description: 'Modern declarative security filter chain configuration using Lambda DSL.',
          language: 'java',
          code: `package com.edxpro.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableMethodSecurity
public class SecurityConfiguration {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http, JwtAuthenticationFilter jwtFilter) throws Exception {
        return http
            .csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/v1/auth/**", "/actuator/health").permitAll()
                .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)
            .build();
    }
}`
        },
        quiz: [
          {
            id: 'q-sec-1',
            question: 'How has Spring Security 6 modernized its configuration compared to legacy versions?',
            options: [
              'By requiring XML configuration files',
              'By deprecating WebSecurityConfigurerAdapter and adopting component-based SecurityFilterChain beans with Lambda DSL',
              'By removing all security filters',
              'By only running on Apache Tomcat'
            ],
            correctIndex: 1,
            explanation: 'Spring Security 6 eliminated WebSecurityConfigurerAdapter and enforces functional Lambda DSL configurations returning a SecurityFilterChain bean.'
          },
          {
            id: 'q-sec-2',
            question: 'Where is the currently authenticated user credentials stored during the processing of an HTTP request in Spring Security?',
            options: [
              'In the browser cookies',
              'In SecurityContextHolder, which holds the Authentication object in a ThreadLocal variable',
              'In the database server memory',
              'In a static global list'
            ],
            correctIndex: 1,
            explanation: 'SecurityContextHolder provides thread-bound access to the SecurityContext containing the Authentication object of the current caller.'
          },
          {
            id: 'q-sec-3',
            question: 'Why is CSRF (Cross-Site Request Forgery) protection typically disabled in stateless REST microservices using JWT tokens?',
            options: [
              'Because CSRF tokens slow down the network',
              'Because stateless REST APIs do not store session cookies in browser cookie jars, and browsers do not automatically send JWT headers on cross-site requests',
              'Because CSRF only works on mobile devices',
              'Because Spring Security 6 removed CSRF entirely'
            ],
            correctIndex: 1,
            explanation: 'CSRF exploits automatic browser cookie transmission. APIs using Authorization: Bearer <token> headers are immune to classic CSRF attacks.'
          }
        ],
        badgeReward: 'Spring Security Architect',
        playgroundType: 'spring-security-chain'
      },
      {
        id: 'kafka-event-driven-microservices',
        title: 'Event-Driven Microservices: Kafka, RabbitMQ & Spring Cloud Stream',
        subtitle: 'Partitions, consumer groups, offset management, and the transactional outbox pattern',
        chapterId: 'spring-boot-microservices-persistence',
        level: 'Master',
        estimatedMinutes: 26,
        summary: 'Build resilient distributed systems with Apache Kafka: topic partitions, consumer group rebalancing, offset commit strategies, idempotent event processing, and eliminating dual-write distributed transaction failures using the Transactional Outbox Pattern.',
        realWorldScenarioTitle: 'The Dual-Write Data Inconsistency Disaster',
        realWorldScenarioDescription: 'An order service saved orders to PostgreSQL and then immediately published an event to Kafka. When Kafka experienced a network timeout, the database commit succeeded but the message was lost, leaving warehouse workers with orphaned unfulfilled orders. Implementing the Transactional Outbox Pattern with Debezium CDC guaranteed at-least-once message delivery.',
        mentalModelAnalogy: 'Kafka is like a high-speed airport conveyor belt with multiple sorted lanes (partitions): Travelers in the same group (consumer group) each take responsibility for one lane. When a traveler leaves, the group automatically redistributes lanes (rebalance) without stopping the luggage flow.',
        underTheHoodNotes: [
          'Kafka topics are partitioned commit logs stored on disk sequentially, achieving multi-megabyte/sec sequential disk write speeds.',
          'Consumers within the same group divide partitions; maximum concurrency for a topic equals its partition count.',
          'Offsets track consumer progress; at-least-once processing requires committing offsets only AFTER message handling completes.',
          'Transactional Outbox Pattern writes domain mutations and outbound events into the same relational database transaction, preventing partial failure.'
        ],
        keyTakeaways: [
          'Design all Kafka event consumers to be idempotent (deduplicate by unique event ID) to safely handle retried deliveries.',
          'Never use distributed XA two-phase commit transactions across microservices; use the Transactional Outbox Pattern or Sagas.',
          'Route poisonous unprocessable messages to a Dead-Letter Queue (DLQ) after 3 exponential backoff retries.'
        ],
        codeSample: {
          title: 'Idempotent Spring Kafka Consumer with Dead-Letter Topic Error Handling',
          description: 'Consuming events with retry backoff and dead-letter queue routing.',
          language: 'java',
          code: `package com.edxpro.kafka;

import org.springframework.kafka.annotation.DltHandler;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.annotation.RetryableTopic;
import org.springframework.kafka.support.KafkaHeaders;
import org.springframework.messaging.handler.annotation.Header;
import org.springframework.stereotype.Service;

@Service
public class OrderEventConsumer {

    // Automatically retries 3 times with exponential backoff before sending to DLT (Dead Letter Topic)
    @RetryableTopic(attempts = "3", backoff = @org.springframework.retry.annotation.Backoff(delay = 1000, multiplier = 2.0))
    @KafkaListener(topics = "orders.placed.v1", groupId = "inventory-service-group")
    public void consumeOrderEvent(String orderJson, @Header(KafkaHeaders.RECEIVED_KEY) String orderId) {
        System.out.printf("Processing Order Event [%s]: %s%n", orderId, orderJson);
        
        // Idempotent processing logic: check if orderId was already processed in Redis/Postgres
        if (orderJson.contains("POISON_PILL")) {
            throw new IllegalArgumentException("Simulated corrupted payload for order: " + orderId);
        }
    }

    // Dead-Letter Topic (DLT) handler for unrecoverable errors
    @DltHandler
    public void handleDeadLetter(String payload, @Header(KafkaHeaders.RECEIVED_TOPIC) String topic) {
        System.err.printf("[ALERT - DLQ] Poison event routed to DLQ from %s: %s%n", topic, payload);
    }
}`
        },
        quiz: [
          {
            id: 'q-kaf-1',
            question: 'What limits the maximum number of active parallel consumers in a single Kafka consumer group for a given topic?',
            options: [
              'The amount of RAM on the consumer server',
              'The number of partitions in the Kafka topic (one consumer per partition max)',
              'The speed of the network router',
              'The JVM heap size'
            ],
            correctIndex: 1,
            explanation: 'Kafka assigns each partition to exactly one consumer within a consumer group. If you have 6 partitions and 8 consumers in a group, 2 consumers remain idle.'
          },
          {
            id: 'q-kaf-2',
            question: 'What is the Transactional Outbox Pattern used for in microservices?',
            options: [
              'To speed up email delivery',
              'To solve the dual-write problem by saving domain entity mutations and outbound event messages in the same atomic database transaction, ensuring events are never lost',
              'To compress Kafka messages with gzip',
              'To encrypt database passwords'
            ],
            correctIndex: 1,
            explanation: 'It guarantees consistency: events are written to an outbox table in the same ACID transaction as the business data, then published asynchronously to Kafka via CDC or a poller.'
          },
          {
            id: 'q-kaf-3',
            question: 'Why must consumers in event-driven systems be built to be idempotent?',
            options: [
              'Because Kafka guarantees strictly-once delivery across all network failure scenarios',
              'Because network timeouts and consumer rebalances can cause messages to be redelivered, and processing the same event twice must not corrupt state',
              'Because idempotency reduces CPU temperatures',
              'Because Kafka requires it at compile time'
            ],
            correctIndex: 1,
            explanation: 'Distributed message brokers typically provide at-least-once delivery. Idempotent consumers ensure that processing redelivered duplicates produces the same valid state.'
          }
        ],
        badgeReward: 'Event-Driven Architect',
        playgroundType: 'kafka-partitions'
      }
    ]
  },

  // CHAPTER 7
  {
    id: 'graalvm-observability-tuning',
    number: 7,
    title: 'GraalVM Native Image, Observability & Production Tuning',
    subtitle: 'From 15ms Ahead-Of-Time compilation to OpenTelemetry tracing and container tuning',
    description: 'Master advanced production operations: GraalVM Native Image AOT compilation, Micrometer & OpenTelemetry distributed tracing, Resilience4j circuit breakers, and container-aware JVM tuning.',
    level: 'Master',
    iconName: 'Activity',
    color: '#f43f5e',
    gradient: 'from-rose-500 to-red-600',
    topics: [
      {
        id: 'graalvm-native-image-aot',
        title: 'Ahead-Of-Time (AOT) Compilation & GraalVM Native Image',
        subtitle: 'Sub-15ms startup, 30MB memory footprint, and the Closed-World assumption',
        chapterId: 'graalvm-observability-tuning',
        level: 'Master',
        estimatedMinutes: 26,
        summary: 'Explore GraalVM Native Image Ahead-Of-Time (AOT) compilation: how SubstrateVM compiles Java bytecode directly into a standalone native OS binary, achieving 15ms instant cold-starts and 30MB RSS memory footprints for serverless and Kubernetes deployments.',
        realWorldScenarioTitle: 'Kubernetes Horizontal Pod Autoscaling (HPA) Latency Disaster',
        realWorldScenarioDescription: 'A containerized JVM service took 35 seconds and 450MB RAM to boot up when Kubernetes scaled up pods during traffic surges. By the time pods became ready, the traffic spike had already overwhelmed existing instances. Compiling with GraalVM Native Image reduced startup to 22 milliseconds and memory to 38MB, enabling instantaneous auto-scaling.',
        mentalModelAnalogy: 'A standard JVM is like a mobile kitchen that packs raw ingredients and spends 20 minutes setting up stoves and prepping food upon arrival (JIT warmup). GraalVM Native Image is like a pre-baked, freeze-dried meal ready to eat in 2 seconds flat.',
        underTheHoodNotes: [
          'Closed-World Assumption: GraalVM analyzes all reachable bytecode at build time; unreachable code is permanently stripped from the native binary.',
          'Dynamic features (reflection, serialization, JNI, dynamic proxies) require reachability-metadata.json configuration.',
          'SubstrateVM is a tiny embedded runtime included inside the binary providing memory management and thread scheduling.',
          'Build-time vs Runtime initialization: Classes can be initialized at build time to pre-compute static data structures into the binary image heap.'
        ],
        keyTakeaways: [
          'Use GraalVM Native Image for AWS Lambda, Google Cloud Run, and Kubernetes workloads where instant startup and low memory dominate.',
          'Use Spring Boot 3 AOT plugin (spring-boot:build-image) to automatically generate reflection metadata for Spring beans.',
          'For long-running high-throughput workloads with heavy peak load, standard HotSpot C2 JIT can still outperform AOT due to runtime profile-guided optimizations.'
        ],
        codeSample: {
          title: 'Spring Boot 3 Native Image Build & Reflection Configuration',
          description: 'Compiling a native executable and declaring reflection reachability hints.',
          language: 'java',
          code: `package com.edxpro.graalvm;

import org.springframework.aot.hint.RuntimeHints;
import org.springframework.aot.hint.RuntimeHintsRegistrar;

// Registering reachability metadata for dynamic reflection in GraalVM Native Image
public class DomainRuntimeHints implements RuntimeHintsRegistrar {
    @Override
    public void registerHints(RuntimeHints hints, ClassLoader classLoader) {
        // Informs GraalVM compiler that this record will be reflected at runtime by JSON mappers
        hints.reflection().registerType(
            com.edxpro.records.TransactionRecord.class,
            builder -> builder.withMembers(
                org.springframework.aot.hint.MemberCategory.INVOKE_PUBLIC_METHODS,
                org.springframework.aot.hint.MemberCategory.INVOKE_DECLARED_CONSTRUCTORS
            )
        );
    }
}

// Build Command (Compiles to ultra-fast native Linux binary):
// ./mvnw -Pnative native:compile
// ./target/payment-gateway (Starts in 0.018 seconds!)`
        },
        quiz: [
          {
            id: 'q-graal-1',
            question: 'What is the "Closed-World Assumption" in GraalVM Native Image compilation?',
            options: [
              'The requirement that applications only run in offline environments without internet access',
              'The assumption that all classes, methods, and fields reachable at runtime can be identified and analyzed during build time, stripping everything else',
              'A security sandbox that disables file system writes',
              'The requirement that Java only runs on Linux'
            ],
            correctIndex: 1,
            explanation: 'GraalVM analyzes the entire call graph at build time. Any class or reflection invocation not declared in reachability metadata is assumed unreachable and excluded.'
          },
          {
            id: 'q-graal-2',
            question: 'What are the two major benefits of GraalVM Native Image over standard HotSpot JVM for cloud deployments?',
            options: [
              'It makes CPU cores faster and increases disk size',
              'Sub-second startup time (typically 10-30ms) and dramatically smaller memory footprint (RSS ~30-50MB), ideal for serverless and Kubernetes HPA',
              'It eliminates the need for unit tests',
              'It automatically fixes database bugs'
            ],
            correctIndex: 1,
            explanation: 'By pre-compiling bytecode into machine code and bundling SubstrateVM, native images boot instantly and consume a fraction of traditional JVM memory.'
          },
          {
            id: 'q-graal-3',
            question: 'Why can traditional HotSpot C2 JIT compilation sometimes outperform GraalVM AOT on long-running peak throughput workloads?',
            options: [
              'Because C2 compiler uses more electricity',
              'Because HotSpot JIT observes actual runtime CPU telemetry and deoptimizes/recompiles hot loops based on real-world branch probabilities and receiver types',
              'Because GraalVM disables multithreading',
              'Because HotSpot does not use garbage collection'
            ],
            correctIndex: 1,
            explanation: 'HotSpot JIT monitors production execution profile (Profile-Guided Optimization) and performs speculatively aggressive inlining that static AOT cannot foresee.'
          }
        ],
        badgeReward: 'GraalVM Native Pioneer',
        playgroundType: 'graalvm-benchmark'
      },
      {
        id: 'micrometer-opentelemetry-tracing',
        title: 'Observability: Micrometer, Prometheus, OpenTelemetry & Tracing',
        subtitle: 'The 3 pillars of observability: Metrics, structured logging, and distributed W3C trace spans',
        chapterId: 'graalvm-observability-tuning',
        level: 'Master',
        estimatedMinutes: 24,
        summary: 'Architect enterprise production observability: collecting dimensional metrics with Micrometer & Prometheus, propagating distributed context with OpenTelemetry W3C traceparent headers across microservices, and visualizing spans in Jaeger.',
        realWorldScenarioTitle: 'The Needle in a Haystack 45-Second Cross-Service Lag',
        realWorldScenarioDescription: 'An order checkout request took 45 seconds to fail across a topology of 14 microservices. Without distributed tracing, engineers spent 6 hours comparing disconnected server logs. Implementing OpenTelemetry trace IDs and baggage headers pinpointed a 44.8-second database lock in the inventory service within 10 seconds of opening Jaeger.',
        mentalModelAnalogy: 'Distributed tracing is like attaching a glowing GPS tracker (Trace ID) to a parcel at shipping time: As it travels across delivery trucks, sorting facilities, and planes (microservices), every scanner logs its exact timestamp into a unified timeline.',
        underTheHoodNotes: [
          'The 3 pillars of observability: Metrics (Micrometer counters/timers/gauges), Logs (structured JSON), Traces (OpenTelemetry spans).',
          'W3C Trace Context standardizes the traceparent header: version-trace_id-parent_span_id-trace_flags.',
          'Micrometer Observation API unifies metrics and tracing instrumentation behind a single clean abstraction.',
          'Sampling rates (e.g. 10% probabilistic sampling) balance tracing visibility against network and storage overhead in high-volume systems.'
        ],
        keyTakeaways: [
          'Never log plain unformatted text in production; always use structured JSON with trace_id and span_id MDC fields.',
          'Use Micrometer Timer.Sample to record execution durations and export directly to Prometheus scraper endpoints (/actuator/prometheus).',
          'Ensure the HTTP client propagates W3C traceparent headers to maintain end-to-end distributed trace context.'
        ],
        codeSample: {
          title: 'Instrumenting Metrics & Distributed Tracing with Micrometer Observation',
          description: 'Recording timing metrics and propagating trace context in Spring Boot 3.',
          language: 'java',
          code: `package com.edxpro.observability;

import io.micrometer.observation.Observation;
import io.micrometer.observation.ObservationRegistry;
import org.springframework.stereotype.Service;

@Service
public class OrderProcessingService {

    private final ObservationRegistry observationRegistry;

    public OrderProcessingService(ObservationRegistry observationRegistry) {
        this.observationRegistry = observationRegistry;
    }

    public String processPayment(String orderId, double amount) {
        // Records both Prometheus latency timers and OpenTelemetry trace spans simultaneously!
        return Observation.createNotStarted("payment.execution", observationRegistry)
            .lowCardinalityKeyValue("order.tier", amount > 1000 ? "premium" : "standard")
            .highCardinalityKeyValue("order.id", orderId)
            .observe(() -> {
                System.out.printf("Executing payment for order %s ($%.2f)...%n", orderId, amount);
                // Business logic here...
                return "TX_SUCCESS_" + System.currentTimeMillis();
            });
    }
}`
        },
        quiz: [
          {
            id: 'q-obs-1',
            question: 'What are the three core pillars of enterprise application observability?',
            options: [
              'HTML, CSS, and JavaScript',
              'Metrics, Logs, and Distributed Traces',
              'CPUs, Hard Drives, and RAM',
              'Dev, QA, and Production'
            ],
            correctIndex: 1,
            explanation: 'Observability relies on Metrics (aggregatable statistics), Logs (discrete event records), and Distributed Traces (causal end-to-end request journeys).'
          },
          {
            id: 'q-obs-2',
            question: 'What is the purpose of the W3C traceparent HTTP header in distributed systems?',
            options: [
              'To authenticate database passwords',
              'To propagate the global Trace ID and Parent Span ID across HTTP boundaries between microservices',
              'To compress web page HTML',
              'To identify the browser version'
            ],
            correctIndex: 1,
            explanation: 'The W3C Trace Context standard defines traceparent, allowing independent services to correlate logs and spans under the same root request trace.'
          },
          {
            id: 'q-obs-3',
            question: 'What does Micrometer provide in modern Spring Boot 3 applications?',
            options: [
              'A lightweight database engine',
              'A vendor-neutral dimensional metrics facade supporting Prometheus, Datadog, Influx, and OpenTelemetry',
              'A bytecode decompiler',
              'An audio synthesizer'
            ],
            correctIndex: 1,
            explanation: 'Micrometer acts like SLF4J for metrics: you instrument your code once against Micrometer, and it exports formatted telemetry to Prometheus, Grafana, Datadog, or NewRelic.'
          }
        ],
        badgeReward: 'Observability Telemetry Master',
        playgroundType: 'opentelemetry-tracer'
      },
      {
        id: 'resilience4j-circuit-breaker',
        title: 'Resilience Patterns: Circuit Breakers (Resilience4j) & Rate Limiting',
        subtitle: 'Closed, Open, and Half-Open states, Bulkheads, and Token Bucket algorithms',
        chapterId: 'graalvm-observability-tuning',
        level: 'Master',
        estimatedMinutes: 24,
        summary: 'Safeguard distributed architectures against cascading failures: Resilience4j Circuit Breaker state machines (Closed, Open, Half-Open), Bulkhead thread isolation, exponential backoff retries with jitter, and Token Bucket rate limiters.',
        realWorldScenarioTitle: 'The Cascading Microservice Meltdown Across 20 Services',
        realWorldScenarioDescription: 'A third-party SMS verification provider suffered a 30-second latency spike. Unprotected caller services kept threads open waiting for SMS responses, exhausting Tomcat thread pools across 20 downstream microservices and collapsing the entire company infrastructure. Implementing Resilience4j CircuitBreakers tripped open after 5 consecutive failures, returning instant cached fallbacks and shielding internal services.',
        mentalModelAnalogy: 'A Circuit Breaker in software works exactly like the electrical circuit breaker in your home: If a toaster short-circuits and starts drawing dangerous electrical current, the breaker trips OPEN instantly, cutting electricity to protect the entire house from burning down.',
        underTheHoodNotes: [
          'CircuitBreaker states: CLOSED (normal operations, recording metrics), OPEN (tripped, immediately returns fallback without calling target), HALF-OPEN (testing trial requests).',
          'Sliding window metrics: Count-based (e.g. last 100 calls) or Time-based (e.g. last 60 seconds) ring buffers evaluate failure rates.',
          'Bulkhead pattern limits concurrent calls to a downstream dependency to prevent thread pool exhaustion.',
          'Rate Limiter uses the Token Bucket algorithm to throttle requests to a specified rate (e.g. 100 req/sec).'
        ],
        keyTakeaways: [
          'Always configure fallback methods on CircuitBreakers to return graceful degraded responses to users.',
          'Add randomized jitter to retry intervals to prevent the thundering herd problem when services recover.',
          'Use Bulkheads to isolate unreliable legacy dependencies from core business thread pools.'
        ],
        codeSample: {
          title: 'Resilience4j Declarative CircuitBreaker & Fallback Handler',
          description: 'Protecting remote API calls with CircuitBreakers and graceful degradation.',
          language: 'java',
          code: `package com.edxpro.resilience;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.retry.annotation.Retry;
import org.springframework.stereotype.Service;

@Service
public class ThirdPartyPaymentService {

    // Trips OPEN if 50% of the last 10 requests fail; returns fallback instantly
    @CircuitBreaker(name = "paymentGateway", fallbackMethod = "fallbackPayment")
    @Retry(name = "paymentGateway")
    public String executeRemoteCharge(String customerId, double amount) {
        System.out.println("Calling external payment provider API...");
        if (Math.random() > 0.3) {
            throw new RuntimeException("External Gateway 503 Service Unavailable");
        }
        return "SUCCESS_CHARGED_" + amount;
    }

    // Fallback method must have the exact same parameters + Throwable
    public String fallbackPayment(String customerId, double amount, Throwable ex) {
        System.err.println("[CIRCUIT OPEN] External provider failing! Routing to asynchronous queue fallback.");
        return "PENDING_QUEUE_SETTLEMENT";
    }
}`
        },
        quiz: [
          {
            id: 'q-res-1',
            question: 'What are the three primary states of a Resilience4j CircuitBreaker?',
            options: [
              'NEW, RUNNING, TERMINATED',
              'CLOSED (normal), OPEN (tripped/failing fast), and HALF-OPEN (trial recovery)',
              'READ, WRITE, EXECUTE',
              'ACTIVE, PASSIVE, STANDBY'
            ],
            correctIndex: 1,
            explanation: 'In CLOSED, traffic flows normally. When failure rate exceeds threshold, it trips OPEN to fail fast. After a wait duration, it enters HALF-OPEN to test if the remote service recovered.'
          },
          {
            id: 'q-res-2',
            question: 'Why should exponential backoff retry algorithms always include randomized "jitter"?',
            options: [
              'To make the network faster',
              'To prevent the "thundering herd problem" where thousands of clients retry at the exact same millisecond interval, crashing the recovering server again',
              'Because jitter encrypts the packets',
              'To satisfy the JMM memory barrier'
            ],
            correctIndex: 1,
            explanation: 'Jitter spreads retry attempts over random time windows, smoothing traffic spikes and giving struggling servers a chance to recover.'
          },
          {
            id: 'q-res-3',
            question: 'What is the purpose of the Bulkhead resilience pattern?',
            options: [
              'To restrict the maximum number of concurrent executions allocated to a specific dependency, preventing one slow service from exhausting all thread resources in the application',
              'To compress database tables',
              'To encrypt passwords',
              'To clean up heap memory'
            ],
            correctIndex: 0,
            explanation: 'Like watertight bulkheads in a ship that stop leaks in one compartment from sinking the whole vessel, Bulkheads limit resource allocation per downstream service.'
          }
        ],
        badgeReward: 'Resilience Circuit Master',
        playgroundType: 'circuit-breaker'
      },
      {
        id: 'production-jvm-tuning-oom',
        title: 'Production JVM Tuning, Garbage Collection Flags & Enterprise Hardening',
        subtitle: 'Container memory limits (-XX:MaxRAMPercentage), thread dumps, and surviving OOM',
        chapterId: 'graalvm-observability-tuning',
        level: 'Master',
        estimatedMinutes: 28,
        summary: 'Master enterprise production operations: cgroup v2 container awareness in Kubernetes (-XX:MaxRAMPercentage=75), diagnosing 100% CPU thread loops with jstack and top -H, capturing live heap dumps on OOM, and applying zero-trust dependency hardening.',
        realWorldScenarioTitle: 'The Kubernetes Pod OOMKilled 137 Mystery',
        realWorldScenarioDescription: 'A containerized microservice deployed to Kubernetes with limits: memory: 2Gi was repeatedly killed by the Linux kernel OOM Killer with exit code 137. The developers had configured -Xmx2g, leaving 0MB of headroom for JVM Metaspace, thread stacks, and JIT code buffers. Changing to -XX:MaxRAMPercentage=75 allowed the JVM to size its heap to 1.5GB while leaving 512MB for native memory, completely stopping the OOMKilled crashes.',
        mentalModelAnalogy: 'Configuring a JVM in a container is like parking a truck in a low-clearance parking garage: If you set your cargo height (-Xmx) to match the exact garage ceiling (container limit), the antenna and roof rack (Metaspace and thread stacks) will crash into the ceiling and crush the truck (OOMKilled 137).',
        underTheHoodNotes: [
          'The Linux kernel OOM killer terminates containers exceeding cgroup memory limits with exit code 137.',
          'Total JVM process memory = Heap (-Xmx) + Metaspace + Thread Stacks (thread_count * -Xss) + Direct Off-Heap + JIT CodeCache.',
          '-XX:MaxRAMPercentage=75 (default in container environments) calculates heap dynamically based on cgroup container limits.',
          '-XX:+HeapDumpOnOutOfMemoryError and -XX:+CrashOnOutOfMemoryError prevent zombie processes from serving corrupted traffic.'
        ],
        keyTakeaways: [
          'Never hardcode -Xmx inside containerized Docker images; always use -XX:MaxRAMPercentage=75.',
          'Always configure -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/var/log/dumps to preserve crash diagnostics.',
          'Analyze high CPU threads by finding the native thread ID (nid) with top -H and cross-referencing with jstack thread dumps in hex.'
        ],
        codeSample: {
          title: 'Enterprise Production JVM Flags for Docker & Kubernetes Containers',
          description: 'Production-tested JVM startup flags for Java 21+ containerized workloads.',
          language: 'bash',
          code: `# Enterprise Production Container JVM Flags (Java 21+ on Kubernetes)
java -XX:+UseG1GC \\
     -XX:MaxGCPauseMillis=100 \\
     -XX:InitialRAMPercentage=50.0 \\
     -XX:MaxRAMPercentage=75.0 \\
     -XX:MinRAMPercentage=50.0 \\
     -XX:+AlwaysPreTouch \\
     -XX:+HeapDumpOnOutOfMemoryError \\
     -XX:HeapDumpPath=/var/log/dumps/oom_dump.hprof \\
     -XX:+ExitOnOutOfMemoryError \\
     -XX:+UseStringDeduplication \\
     -Djava.security.egd=file:/dev/./urandom \\
     -Dfile.encoding=UTF-8 \\
     -jar app.jar

# Diagnosing High CPU in Production:
# 1. Find the top CPU-consuming native thread ID (e.g. PID 2049):
#    top -H -p <jvm_pid>
# 2. Convert PID to hex: 2049 -> 0x801
# 3. Search for nid=0x801 in jstack output:
#    jstack <jvm_pid> | grep -A 20 "nid=0x801"`
        },
        quiz: [
          {
            id: 'q-tune-1',
            question: 'Why did Kubernetes containers crash with OOMKilled (Exit Code 137) when -Xmx was set equal to the container memory limit?',
            options: [
              'Because the operating system required more disk storage',
              'Because total JVM process memory includes Metaspace, Thread stacks, Direct memory, and JIT buffers in addition to heap; if heap equals container limit, native memory pushes total usage over the cgroup boundary',
              'Because -Xmx is not supported in Linux',
              'Because of network timeouts'
            ],
            correctIndex: 1,
            explanation: 'The JVM consumes native memory for Metaspace, thread stacks (-Xss), DirectByteBuffers, and GC tables. If heap takes 100% of container limits, native memory causes the Linux kernel to kill the process.'
          },
          {
            id: 'q-tune-2',
            question: 'What is the recommended modern flag for configuring heap size inside Docker and Kubernetes containers?',
            options: [
              '-Xmx4g',
              '-XX:MaxRAMPercentage=75.0 (which dynamically calculates heap based on cgroup container memory limits)',
              '-Xms100m',
              '-XX:+AggressiveOpts'
            ],
            correctIndex: 1,
            explanation: '-XX:MaxRAMPercentage lets the JVM inspect cgroup limits at boot time, allocating a safe percentage (typically 75%) to heap while leaving 25% for native overhead.'
          },
          {
            id: 'q-tune-3',
            question: 'What does -XX:+ExitOnOutOfMemoryError achieve in enterprise production microservices?',
            options: [
              'It ignores the error and continues running',
              'It immediately terminates the JVM process when an OutOfMemoryError occurs, allowing Kubernetes to restart a fresh container rather than lingering in a corrupted zombie state',
              'It automatically doubles the RAM',
              'It deletes temporary files'
            ],
            correctIndex: 1,
            explanation: 'When an OOM occurs, application threads crash and internal state is corrupted. -XX:+ExitOnOutOfMemoryError forces a fast exit so Kubernetes can restart the pod instantly.'
          }
        ],
        badgeReward: 'Production JVM Commander',
        playgroundType: 'production-jvm-tuning'
      }
    ]
  }
];

fs.writeFileSync('c:/Users/susmi/Downloads/edxpro/scratch/chapters_part4.json', JSON.stringify(chaptersPart4, null, 2));
console.log('Part 4 saved');
