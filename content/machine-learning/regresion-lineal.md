---
title: "Qué es la regresión lineal"
summary: "Cómo un modelo aprende la relación entre variables y hace predicciones numéricas"
category: "Machine Learning"
tags: ["regresión", "supervisado", "estadística", "predicción"]
date: "2026-05-16"
links: ["desviacion-estandar"]
---

## La idea central

Imagina que tienes datos de cientos de departamentos: cuántos metros cuadrados tienen y cuánto cuestan. Si los graficas, probablemente verás que los departamentos más grandes tienden a costar más. La regresión lineal es el método que traza **la mejor línea recta** posible a través de esos puntos.

Esa línea no es solo un dibujo: es una fórmula que puedes usar para predecir el precio de cualquier departamento nuevo, aunque no lo hayas visto antes.

## La fórmula

La ecuación de una línea recta es:

```
precio = m × metros + b
```

Donde:

- **m** (pendiente) — cuánto sube el precio por cada metro cuadrado extra
- **b** (intercepto) — el precio base cuando los metros son 0 (un valor teórico)

El modelo aprende los valores de `m` y `b` analizando los datos históricos.

## ¿Cómo "aprende" el modelo?

El modelo prueba muchas líneas y busca la que minimiza el **error total**: la suma de las diferencias entre los precios reales y los precios que predice la línea.

A este proceso se le llama **mínimos cuadrados**: se eleva al cuadrado cada error (para que los errores positivos y negativos no se cancelen) y se busca la línea que hace esa suma lo más pequeña posible.

## Cuándo usarla

La regresión lineal funciona bien cuando:

- La variable que quieres predecir es un número continuo (precio, temperatura, ventas)
- Existe una relación aproximadamente lineal entre las variables
- Quieres un modelo simple y explicable

No es la mejor opción cuando la relación entre variables es muy curva o cuando hay muchas interacciones complejas entre ellas.

## Un detalle importante: correlación no es causalidad

El modelo puede encontrar que el tamaño del departamento y el precio están correlacionados, pero eso no significa que agrandar un departamento *cause* que su precio suba. Pueden haber factores comunes (la zona, la calidad de construcción) que expliquen ambas cosas.
