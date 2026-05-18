---
title: "La escalera causal de Pearl"
summary: "Los tres niveles de preguntas causales y por qué los datos solos no pueden responder los más altos"
category: "Estadística"
tags: ["causalidad", "Pearl", "contrafactuales", "do-calculus", "inferencia causal"]
date: "2026-05-17"
links: ["inferencia-causal", "correlacion-vs-causalidad", "dags-causales", "contrafactuales"]
---

## La idea central

Judea Pearl, uno de los padres de la inteligencia artificial moderna, argumenta que hay tres tipos de preguntas sobre el mundo — y que la mayoría de la estadística y el machine learning solo puede responder el primero.

A esta jerarquía la llama la **Escalera Causal** (o *Ladder of Causation*).

## Los tres peldaños

### Peldaño 1 — Asociación: *ver*

**Pregunta tipo**: ¿Qué observo? ¿Qué se correlaciona con qué?

> "¿Qué ventas tuve el mes pasado?"
> "¿Los pacientes que tomaron el medicamento se recuperaron más?"

Este es el territorio de la estadística clásica y el machine learning. Se responde mirando datos. No requiere ningún supuesto sobre causalidad.

**Notación**: P(Y | X) — la probabilidad de Y dado que observo X.

**Limitación**: no distingue entre "X causa Y", "Y causa X" y "una tercera variable causa ambas".

---

### Peldaño 2 — Intervención: *hacer*

**Pregunta tipo**: ¿Qué pasaría si intervengo activamente?

> "¿Qué ventas tendría si *forzara* el precio a $10?"
> "¿Qué pasaría si *administrara* el medicamento a todos los pacientes?"

La diferencia con el peldaño 1 es sutil pero crucial. "Las personas que tomaron el medicamento se recuperaron más" no es lo mismo que "si administramos el medicamento a todos, se recuperarán más". Las que eligieron tomarlo pueden ser distintas a las que no.

**Notación**: P(Y | do(X)) — la probabilidad de Y si *hago* X, no si simplemente observo X.

**Cómo responderlo**: experimentos aleatorizados (A/B testing), o mediante el do-calculus de Pearl sobre un DAG causal.

---

### Peldaño 3 — Contrafactual: *imaginar*

**Pregunta tipo**: ¿Qué habría pasado si el pasado hubiera sido diferente?

> "¿Habría comprado el cliente si el precio hubiera sido $5 en lugar de $10?"
> "¿El paciente se habría recuperado si *no* hubiera tomado el medicamento?"

Esto requiere razonar sobre mundos posibles que no ocurrieron. Los datos observacionales nunca muestran el contrafactual — solo muestran lo que pasó en el mundo real.

**Notación**: P(Y_x | X = x', Y = y) — la probabilidad de que Y hubiera sido y* si X hubiera sido x, dado que en realidad observamos X = x' e Y = y.

**Cómo responderlo**: solo con un modelo causal completo (un DAG con ecuaciones estructurales). Los datos solos son insuficientes.

## Por qué el machine learning está atascado en el peldaño 1

Un modelo de ML aprende P(Y | X). Puede predecir con alta precisión. Pero:

- Si entrenas un modelo para predecir ventas en función del precio, aprende la correlación histórica entre precio y ventas. Eso incluye el hecho de que las empresas suelen bajar precios cuando las ventas van mal — lo cual contamina la estimación.
- Si usas ese modelo para simular "¿qué pasa si bajo el precio?", estás haciendo una pregunta de intervención (peldaño 2) con una herramienta de asociación (peldaño 1). El resultado puede ser completamente incorrecto.

Esta es la raíz del problema de la **distributional shift**: los modelos fallan cuando el mundo cambia porque no tienen un modelo causal del mundo, solo correlaciones del pasado.

## El do-calculus

Pearl desarrolló un conjunto de reglas algebraicas — el **do-calculus** — que permite responder preguntas del peldaño 2 usando solo datos observacionales, siempre que el DAG causal sea correcto.

La idea intuitiva: si conoces la estructura causal (quién causa a quién), puedes "simular" una intervención sin necesidad de hacer el experimento real, siempre que existan las condiciones de identificabilidad adecuadas.

## La implicación más profunda

Pearl argumenta que la causalidad no está en los datos — está en los supuestos que traes al análisis. Dos analistas con los mismos datos pero distintos DAGs causales pueden llegar a conclusiones opuestas, y ambas ser internamente consistentes con los datos.

Esto no es una debilidad del método: es una honestidad sobre la naturaleza del problema. La causalidad siempre requiere asumir algo sobre el mecanismo generador de los datos.
