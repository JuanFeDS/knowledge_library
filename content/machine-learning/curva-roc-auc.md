---
title: "Curva ROC y AUC"
summary: "Cómo medir qué tan bien separa un clasificador las dos clases a cualquier umbral posible"
category: "Machine Learning"
tags: ["clasificación", "evaluación", "métricas", "ROC", "AUC", "supervisado"]
date: "2026-05-17"
links: ["matriz-de-confusion", "precision-recall-f1", "curva-precision-recall"]
---

## La idea central

La mayoría de los clasificadores no devuelven directamente "spam" o "no spam" — devuelven una **probabilidad**: "este correo tiene 87% de probabilidad de ser spam". Tú eliges un umbral (por ejemplo, 50%) para convertir esa probabilidad en una decisión.

El problema: ese umbral cambia todo. Con umbral 50% quizás detectas mucho spam pero también bloqueas correos legítimos. Con 90% casi no cometes errores, pero dejas pasar más spam.

La **Curva ROC** es la forma de evaluar el modelo a *todos los umbrales posibles a la vez*, en lugar de quedar atado a uno solo.

## Las dos métricas que traza la curva

Para cada valor de umbral posible, se calculan dos tasas:

**Tasa de Verdaderos Positivos (TPR)** — también llamada *Recall* o *Sensibilidad*:
```
TPR = TP / (TP + FN)
```
De todos los positivos reales, ¿qué fracción detectó el modelo?

**Tasa de Falsos Positivos (FPR)**:
```
FPR = FP / (FP + TN)
```
De todos los negativos reales, ¿qué fracción marcó el modelo incorrectamente como positivo?

## Cómo se construye

1. Se ordenan todas las predicciones de mayor a menor probabilidad.
2. Se va bajando el umbral desde 1.0 hasta 0.0 — marcando cada punto como positivo de a uno.
3. En cada paso se calcula el TPR y el FPR actuales.
4. Se grafican esos pares (FPR, TPR) como puntos.

El resultado es una curva que va desde (0, 0) hasta (1, 1).

## Cómo leer la curva

```
TPR
1 |         ___________
  |      __/
  |   __/
  |  /
  | / (línea diagonal = azar)
0 |_______________
  0               1   FPR
```

- **La línea diagonal** (de esquina a esquina) representa un modelo que predice al azar. La mitad de las veces acierta, la mitad falla — no distingue nada.
- **Una curva que se arquea hacia la esquina superior izquierda** representa un buen modelo: detecta muchos positivos reales (TPR alto) con pocos falsos positivos (FPR bajo).
- **La esquina superior izquierda exacta** (TPR=1, FPR=0) sería un modelo perfecto.

## AUC — El área bajo la curva

Comparar curvas visualmente es difícil. El **AUC** (Area Under the Curve) condensa toda la curva en un solo número: el área entre la curva y el eje horizontal.

| AUC | Interpretación |
|---|---|
| 1.0 | Modelo perfecto — distingue todas las clases sin error |
| 0.5 | Equivalente al azar — no aprende nada útil |
| < 0.5 | El modelo está invertido — sus predicciones son sistemáticamente incorrectas |
| 0.7 – 0.8 | Aceptable en muchos contextos |
| > 0.9 | Excelente — aunque conviene sospechar de sobreajuste |

**Interpretación intuitiva del AUC**: si tomas un ejemplo positivo y un ejemplo negativo al azar del dataset, el AUC es la probabilidad de que el modelo le asigne mayor probabilidad al positivo que al negativo.

## Cuándo usar ROC/AUC

El AUC es útil para:

- **Comparar modelos** sin fijar un umbral: el mejor modelo bajo el criterio ROC es el de mayor AUC.
- **Datasets razonablemente balanceados**: cuando ambas clases tienen una representación similar.
- **Seleccionar el umbral óptimo**: una vez elegido el modelo, puedes usar la curva para encontrar el punto que mejor balancea TPR y FPR según tus necesidades.

## Sus limitaciones

El AUC puede ser engañoso con **datasets muy desbalanceados**. Si el 99% de los ejemplos son negativos, incluso un modelo mediocre puede tener AUC alto porque hay muy pocos negativos que falsificar. En ese caso, la **Curva Precision-Recall** es más informativa.
