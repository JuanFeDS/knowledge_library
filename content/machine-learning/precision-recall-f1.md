---
title: "Precision, Recall y F1"
summary: "Las tres métricas que van más allá de la exactitud cuando los errores no cuestan lo mismo"
category: "Machine Learning"
tags: ["clasificación", "evaluación", "métricas", "desbalance", "supervisado"]
date: "2026-05-17"
links: ["matriz-de-confusion", "curva-roc-auc", "curva-precision-recall"]
---

## La idea central

La exactitud (accuracy) te dice qué porcentaje de predicciones son correctas. Pero hay problemas donde eso no es suficiente: cuando detectar casos positivos correctamente importa más que el porcentaje global de aciertos, necesitas métricas más precisas.

**Precision**, **Recall** y **F1** son tres formas distintas de mirar la misma matriz de confusión, cada una respondiendo una pregunta diferente.

## Precision — ¿Cuándo digo "sí", cuántas veces tengo razón?

```
Precision = TP / (TP + FP)
```

De todos los casos que el modelo marcó como positivos, ¿qué proporción realmente lo era?

**Ejemplo**: Un modelo de detección de fraude marca 100 transacciones como fraudulentas. Si 80 de ellas son realmente fraude, la Precision es 80%.

Alta Precision significa que el modelo es **conservador**: cuando lanza una alerta, casi siempre tiene razón. El costo es que probablemente deja pasar algunos fraudes.

## Recall — ¿De todos los casos reales, cuántos encontré?

```
Recall = TP / (TP + FN)
```

De todos los casos que realmente son positivos, ¿qué proporción detectó el modelo?

**Ejemplo**: Hay 200 transacciones fraudulentas en el dataset. Si el modelo detecta 160 de ellas, el Recall es 80%.

Alto Recall significa que el modelo es **exhaustivo**: casi no deja pasar casos positivos. El costo es que probablemente genera más falsas alarmas.

## El trade-off inevitable

Precision y Recall están en tensión: mejorar uno generalmente empeora el otro.

- Si el modelo baja su umbral de decisión (más agresivo), detecta más positivos reales → sube el Recall, baja la Precision.
- Si sube el umbral (más conservador), solo alerta cuando está muy seguro → sube la Precision, baja el Recall.

La pregunta clave es: **¿qué error te cuesta más?**

| Situación | Prioridad |
|---|---|
| Detección de cáncer | Alto Recall — mejor detectar de más que no detectar |
| Filtro de spam agresivo | Alta Precision — mejor dejar pasar spam que borrar correos importantes |
| Detección de fraude bancario | Depende del costo por tipo de error |

## F1 — El promedio armónico

Cuando necesitas una sola métrica que balancee ambas:

```
F1 = 2 × (Precision × Recall) / (Precision + Recall)
```

El F1 usa el **promedio armónico** en lugar del promedio simple, lo que lo penaliza fuertemente cuando uno de los dos valores es muy bajo. Un modelo con Precision 90% y Recall 10% tiene un F1 de apenas 18%, no 50%.

Esto lo hace útil para datasets desbalanceados donde quieres que el modelo sea razonablemente bueno en ambas dimensiones.

## F-beta — cuando el balance no es igual

Si quieres dar más peso a una de las dos métricas, existe la variante F-beta:

```
F_β = (1 + β²) × (Precision × Recall) / (β² × Precision + Recall)
```

- **β < 1** (ej. F0.5): da más peso a Precision
- **β > 1** (ej. F2): da más peso a Recall

## Cuándo usar cada una

- Usa **Precision** cuando los falsos positivos son costosos (spam, alertas de sistema).
- Usa **Recall** cuando los falsos negativos son costosos (diagnóstico médico, seguridad).
- Usa **F1** como métrica de referencia cuando el dataset está desbalanceado y no tienes una preferencia clara.
- Si quieres ver el trade-off completo a todos los umbrales posibles, usa la **Curva Precision-Recall**.
