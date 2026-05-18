---
title: "Qué es la desviación estándar"
summary: "Una medida que te dice qué tan dispersos están los datos alrededor del promedio"
category: "Estadística"
tags: ["estadística", "dispersión", "varianza", "distribución"]
date: "2026-05-15"
links: ["regresion-lineal"]
---

## El problema del promedio

Supón que dos grupos de estudiantes sacan estas notas en un examen:

- **Grupo A**: 70, 72, 68, 71, 69 → promedio: 70
- **Grupo B**: 50, 90, 45, 95, 70 → promedio: 70

Ambos grupos tienen el mismo promedio, pero son muy diferentes. El Grupo A es bastante uniforme; el Grupo B tiene grandes diferencias entre estudiantes. La desviación estándar captura exactamente eso: **qué tan separados están los datos del promedio**.

## Cómo funciona

La desviación estándar calcula la distancia promedio de cada valor al promedio del grupo.

Para el Grupo A, casi todos los valores están a 1–2 puntos del promedio → desviación estándar baja (~1.4).  
Para el Grupo B, los valores están muy lejos del promedio → desviación estándar alta (~21.5).

## Para qué sirve

1. **Comparar variabilidad**: ¿Cuál producto tiene ventas más estables mes a mes?
2. **Detectar anomalías**: Un valor que está a más de 3 desviaciones estándar del promedio es inusual.
3. **Normalizar datos en ML**: Escalar variables para que todas tengan el mismo peso en el modelo.

## La regla 68-95-99.7

En datos con distribución normal (la famosa "campana de Gauss"):

- El **68%** de los datos cae dentro de 1 desviación estándar del promedio
- El **95%** cae dentro de 2 desviaciones estándar
- El **99.7%** cae dentro de 3 desviaciones estándar

Esto es muy útil para saber qué tan "raro" es un valor específico. Si un usuario tiene un tiempo de sesión que está a 4 desviaciones estándar del promedio, probablemente algo inusual está pasando.

## Varianza vs. desviación estándar

La **varianza** es el promedio de los errores al cuadrado. La desviación estándar es simplemente la raíz cuadrada de la varianza.

Se prefiere la desviación estándar porque tiene las **mismas unidades que los datos originales**: si estás midiendo kilos, la desviación estándar también es en kilos, mientras que la varianza sería en kilos².
