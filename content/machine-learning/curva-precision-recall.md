---
title: "Curva Precision-Recall"
summary: "La alternativa a ROC cuando el dataset está desbalanceado y los positivos son escasos"
category: "Machine Learning"
tags: ["clasificación", "evaluación", "métricas", "desbalance", "supervisado"]
date: "2026-05-17"
links: ["precision-recall-f1", "curva-roc-auc", "matriz-de-confusion"]
---

## La idea central

Cuando buscas algo raro — fraude entre millones de transacciones, una enfermedad en una población sana, un defecto en una línea de producción — el 99.9% de tus ejemplos son negativos. En ese contexto, la Curva ROC puede pintar una imagen demasiado optimista del modelo.

La **Curva Precision-Recall** está diseñada específicamente para estos casos: pone el foco en qué tan bien encuentra el modelo los positivos, ignorando casi por completo los verdaderos negativos (que son abundantes y fáciles de acertar).

## Qué traza

Para cada umbral posible, se calculan:

- **Precision**: de todo lo que el modelo marcó como positivo, ¿cuánto era realmente positivo?
- **Recall**: de todos los positivos reales, ¿cuántos encontró el modelo?

La curva grafica Recall en el eje X y Precision en el eje Y.

```
Precision
1 |___
  |   \___
  |       \___
  |           \___
  |               \___
0 |___________________
  0                   1   Recall
```

La forma característica es descendente: a medida que el modelo es más agresivo (baja el umbral para detectar más positivos), el Recall sube pero la Precision cae.

## La línea base

A diferencia de ROC (donde la línea base es la diagonal, indicando azar), la línea base en una curva Precision-Recall es una **línea horizontal** al nivel de la prevalencia de la clase positiva.

Si el 2% de tus ejemplos son fraude, un clasificador aleatorio tendría Precision = 2% a cualquier nivel de Recall. La curva de tu modelo debería estar muy por encima de esa línea.

## AP — Average Precision

La métrica resumen de esta curva se llama **AP** (Average Precision), que es el área bajo la curva Precision-Recall, calculada como el promedio ponderado de la Precision en cada umbral:

```
AP = Σ (Recall_n - Recall_{n-1}) × Precision_n
```

Un AP de 1.0 es perfecto. Un AP cercano a la prevalencia de la clase positiva indica que el modelo no aprende nada útil.

En contextos con múltiples clases (como detección de objetos en imágenes), se calcula el AP por clase y se promedia: eso da el **mAP** (mean Average Precision).

## ROC vs Precision-Recall: ¿cuál usar?

| Situación | Métrica recomendada |
|---|---|
| Dataset balanceado | ROC / AUC |
| Dataset desbalanceado (< 10% positivos) | Precision-Recall / AP |
| Quieres comparar modelos sin fijar umbral | Ambas sirven, pero PR es más informativa si hay desbalance |
| Importa el rendimiento en negativos | ROC |
| Solo importa qué tan bien detecta positivos | Precision-Recall |

## Un ejemplo concreto

Supón que tienes 10,000 transacciones: 100 fraudulentas (1%) y 9,900 legítimas.

Un modelo que marca todo como "no fraude" tiene:
- **Accuracy**: 99% — parece excelente
- **AUC-ROC**: ~0.5 — revela que no distingue nada
- **AP**: ~0.01 — confirma que es inútil para encontrar fraude

La Curva Precision-Recall expone el problema que la exactitud y, en menor medida, el AUC ocultan.

## Cómo elegir el umbral final

Una vez que tienes la curva, puedes buscar el umbral que maximiza el **F1** (el punto donde Precision y Recall están más balanceados), o elegir manualmente el punto que satisface un mínimo de Recall aceptable para tu negocio. Esa es la ventaja de visualizar toda la curva en lugar de colapsar todo en un solo número.
