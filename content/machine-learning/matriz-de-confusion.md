---
title: "Matriz de confusión"
summary: "La tabla que descompone los errores de un clasificador en cuatro tipos distintos"
category: "Machine Learning"
tags: ["clasificación", "evaluación", "métricas", "supervisado"]
date: "2026-05-17"
links: ["precision-recall-f1", "curva-roc-auc"]
---

## La idea central

Cuando un modelo de clasificación hace una predicción, puede acertar o equivocarse. Pero hay más de una forma de acertar y más de una forma de equivocarse. La **matriz de confusión** es la tabla que desglosa exactamente cuántas veces pasó cada cosa.

Imagina un modelo que detecta correos spam. Cada correo pertenece a una de estas cuatro categorías:

|  | El modelo dice: Spam | El modelo dice: No spam |
|---|---|---|
| **Es spam** | ✅ Verdadero Positivo (TP) | ❌ Falso Negativo (FN) |
| **No es spam** | ❌ Falso Positivo (FP) | ✅ Verdadero Negativo (TN) |

## Las cuatro celdas

- **Verdadero Positivo (TP)** — El modelo dijo "spam" y era spam. Acierto.
- **Verdadero Negativo (TN)** — El modelo dijo "no spam" y no era spam. Acierto.
- **Falso Positivo (FP)** — El modelo dijo "spam" pero era un correo legítimo. Error tipo I. A veces llamado *alarma falsa*.
- **Falso Negativo (FN)** — El modelo dijo "no spam" pero era spam. Error tipo II. A veces llamado *fallo silencioso*.

## Por qué importa separar los errores

Con solo saber que el modelo tiene un 95% de exactitud no alcanza. Si el 95% de tus correos son legítimos, un modelo que diga "no spam" siempre tendría 95% de exactitud... sin detectar ni un solo spam.

La matriz de confusión te muestra **qué tipo de errores está cometiendo** el modelo, lo cual cambia completamente la decisión de si es útil o no.

## El costo asimétrico de los errores

En la mayoría de los problemas reales, un tipo de error es mucho más costoso que el otro:

- En detección de cáncer: un **falso negativo** (no detectar un tumor real) es mucho peor que un falso positivo.
- En filtros de spam agresivos: un **falso positivo** (marcar un correo importante como spam) puede ser más costoso que dejar pasar algo de spam.

La matriz de confusión te permite ver cuál de los dos errores está dominando y ajustar el modelo en consecuencia.

## Exactitud (Accuracy) y sus limitaciones

La métrica más simple que sale de la matriz es la **exactitud**:

```
Exactitud = (TP + TN) / (TP + TN + FP + FN)
```

Es el porcentaje de predicciones correctas. Pero como muestra el ejemplo del spam, puede ser engañosa cuando las clases están desbalanceadas — cuando hay muchos más ejemplos de una clase que de la otra.

Para esos casos existen métricas que se enfocan en la clase minoritaria: **Precision**, **Recall** y **F1**.
