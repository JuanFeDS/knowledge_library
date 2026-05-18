---
title: "Correlación vs. Causalidad"
summary: "Por qué dos cosas pueden moverse juntas sin que una cause la otra, y cómo distinguirlo"
category: "Estadística"
tags: ["causalidad", "correlación", "estadística", "sesgos", "análisis"]
date: "2026-05-16"
links: ["regresion-lineal", "inferencia-causal"]
---

## El error más común en análisis de datos

Encontrar que dos variables se mueven juntas es fácil. Concluir que una *causa* a la otra es mucho más difícil — y confundir las dos cosas lleva a decisiones equivocadas constantemente.

**Correlación** significa que dos cosas cambian juntas.  
**Causalidad** significa que una de ellas *provoca* el cambio en la otra.

## Un ejemplo absurdo (que demuestra el punto)

Durante varios años, el consumo de helado y la cantidad de ahogamientos en piscinas correlacionaron perfectamente. ¿Comer helado causa ahogamientos?

No. Ambas cosas comparten una **causa común**: el calor del verano. Cuando hace calor, la gente come más helado *y* nada más. El helado no tiene nada que ver con los ahogamientos.

A esta tercera variable escondida se le llama **variable de confusión** (o confounder).

## Por qué es tan fácil confundirse

Los modelos estadísticos —incluyendo los de machine learning— son muy buenos detectando correlaciones. Pero no distinguen automáticamente entre:

- **A causa B**
- **B causa A**
- **C causa tanto A como B**
- **Es solo coincidencia**

Un modelo entrenado con datos puede aprender que los países con más televisores per cápita tienen mayor esperanza de vida. ¿Deberían los gobiernos repartir televisores? No: tanto los televisores como la salud son consecuencias del nivel de desarrollo económico.

## Cómo identificar causalidad

La herramienta más confiable es el **experimento controlado aleatorio** (RCT, por sus siglas en inglés):

1. Tomas un grupo de personas o unidades
2. Las divides **aleatoriamente** en dos grupos
3. Al grupo de tratamiento le aplicas el cambio; al de control, no
4. Mides la diferencia

Al asignar aleatoriamente, te aseguras de que los dos grupos sean comparables en todo lo demás. Si el grupo de tratamiento mejora más, puedes concluir con confianza que el cambio fue la causa.

Es exactamente lo que hacen los ensayos clínicos para probar si un medicamento funciona.

## Cuando no puedes hacer un experimento

En datos del mundo real, no siempre puedes asignar personas aleatoriamente. Ahí entran las técnicas de **inferencia causal**:

- **Diferencias en diferencias**: comparar cómo cambió algo antes y después de una intervención, usando un grupo de control que no recibió la intervención
- **Variables instrumentales**: encontrar una variable que afecte a A pero no directamente a B, para usarla como "palanca" causal
- **Regresión discontinua**: aprovechar umbrales o cortes arbitrarios para simular un experimento natural

## La pregunta que siempre debes hacerte

Antes de concluir que X causa Y, pregúntate:

> ¿Existe alguna otra variable que pueda explicar por qué X e Y se mueven juntas?

Si la respuesta es sí —o si no estás seguro— la correlación que encontraste no es suficiente evidencia de causalidad.
