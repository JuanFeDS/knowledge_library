---
title: "Inferencia causal: cómo identificar causas reales en los datos"
summary: "Métodos para responder preguntas del tipo '¿funcionó esta intervención?' cuando no puedes hacer un experimento"
category: "Estadística"
tags: ["causalidad", "inferencia causal", "experimentos", "A/B testing", "política de datos"]
date: "2026-05-16"
links: ["correlacion-vs-causalidad", "regresion-lineal"]
---

## El problema central

Supón que lanzas una nueva funcionalidad en tu aplicación y las ventas suben. ¿La funcionalidad causó el aumento? ¿O las ventas habrían subido de todas formas por la temporada, por una campaña de marketing, o por algo completamente ajeno?

La **inferencia causal** es el conjunto de herramientas que te permite responder esa pregunta con rigor.

## El contrafactual: la pregunta imposible

La causalidad perfecta requeriría comparar dos mundos idénticos: uno donde ocurrió la intervención y uno donde no. Pero solo puedes observar uno de los dos.

A lo que no puedes observar se le llama **contrafactual**: ¿qué habría pasado si no hubieras hecho el cambio?

Toda la inferencia causal es una forma de estimar ese contrafactual de la manera más creíble posible.

## Método 1: A/B Testing (experimento aleatorio)

La forma más limpia. Divides aleatoriamente tu audiencia en dos grupos:

- **Grupo A** (control): no ve la nueva funcionalidad
- **Grupo B** (tratamiento): sí la ve

Si el grupo B convierte más, puedes concluir que la funcionalidad causó la mejora, porque la asignación aleatoria garantiza que ambos grupos eran comparables al inicio.

**Cuándo usarlo**: cuando puedes controlar quién recibe el tratamiento.  
**Limitación**: no siempre es ético o posible asignar aleatoriamente.

## Método 2: Diferencias en diferencias (Diff-in-Diff)

Útil cuando el tratamiento ya ocurrió y no fue aleatorio.

La idea: comparar cómo cambió el grupo tratado *antes y después* de la intervención, usando un grupo de control que no recibió la intervención para calibrar cuánto habría cambiado de todas formas.

**Ejemplo**: una ciudad sube el salario mínimo. Para saber si eso afectó el empleo, comparas el empleo en esa ciudad antes y después, y lo comparas con el cambio que hubo en una ciudad vecina que no cambió el salario.

**Supuesto clave**: sin la intervención, ambos grupos habrían seguido tendencias paralelas.

## Método 3: Regresión discontinua

Aprovecha umbrales arbitrarios que separan quién recibe un tratamiento y quién no.

**Ejemplo**: para recibir una beca estudiantil se necesita un puntaje ≥ 600. Los estudiantes justo por encima y justo por debajo del umbral son casi idénticos, pero unos reciben la beca y otros no. Comparar sus resultados futuros da una buena estimación del efecto causal de la beca.

**Cuándo funciona**: cuando existe un corte claro y los individuos no pueden manipular su posición alrededor del umbral.

## Método 4: Variables instrumentales

Se busca una variable (el "instrumento") que:

1. Afecte a la variable de tratamiento (X)
2. No afecte directamente al resultado (Y) — solo a través de X
3. No esté correlacionada con los confounders

**Ejemplo clásico**: estudiar el efecto de la educación en los salarios es difícil porque personas más hábiles estudian más *y* ganan más. Usar la distancia al colegio más cercano como instrumento: afecta cuánto estudias, pero no directamente tu salario.

## La escalera causal de Pearl

El estadístico Judea Pearl propone tres niveles de preguntas causales:

| Nivel | Pregunta | Ejemplo |
|---|---|---|
| **Asociación** | ¿Qué pasó? | ¿Qué ventas tuvimos? |
| **Intervención** | ¿Qué pasaría si...? | Si bajo el precio 10%, ¿cuánto vendo? |
| **Contrafactual** | ¿Por qué pasó? | ¿Habría comprado si no hubiera visto el anuncio? |

Los modelos estadísticos clásicos solo responden el nivel 1. Las técnicas de inferencia causal permiten responder los niveles 2 y 3.

## Cuándo importa más

La inferencia causal es crítica cuando tomas decisiones basadas en datos:

- Evaluar si una política o intervención funcionó
- Entender por qué los usuarios hacen algo (no solo que lo hacen)
- Evitar gastar recursos en cambios que no tienen efecto real
