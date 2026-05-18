---
title: "Contrafactuales"
summary: "La pregunta imposible que está en el corazón de toda inferencia causal: ¿qué habría pasado si...?"
category: "Estadística"
tags: ["causalidad", "contrafactuales", "Pearl", "inferencia causal", "potential outcomes"]
date: "2026-05-17"
links: ["escalera-causal-pearl", "inferencia-causal", "dags-causales", "diferencias-en-diferencias"]
---

## La pregunta imposible

Un paciente tomó un medicamento y se recuperó. ¿El medicamento fue la causa?

Para responder esto con certeza absoluta necesitarías comparar dos mundos:
- **El mundo real**: el paciente tomó el medicamento y se recuperó.
- **El mundo contrafactual**: el mismo paciente, en las mismas condiciones, *sin* tomar el medicamento. ¿Se habría recuperado igual?

Ese segundo mundo no existe. Nunca puedes observar el contrafactual de una persona — solo puedes observar lo que realmente ocurrió. Esta es la raíz del **problema fundamental de la inferencia causal**.

## El framework de resultados potenciales (Rubin)

El estadístico Donald Rubin formalizó esto con el concepto de **resultados potenciales** (*potential outcomes*):

Para cada unidad i (persona, empresa, ciudad), define:
- **Y_i(1)**: el resultado que *habría tenido* si recibiera el tratamiento
- **Y_i(0)**: el resultado que *habría tenido* si no recibiera el tratamiento

El **efecto causal individual** es: `Y_i(1) - Y_i(0)`

El problema: solo observas uno de los dos. Si la persona tomó el medicamento, observas Y_i(1) pero nunca Y_i(0). Si no lo tomó, observas Y_i(0) pero nunca Y_i(1).

A esta imposibilidad se le llama el **problema fundamental de la causalidad**.

## Lo que hacemos en la práctica

Como no podemos observar ambos mundos para la misma persona, usamos grupos como aproximación:

- **ATT** (Average Treatment Effect on the Treated): el efecto promedio del tratamiento para quienes recibieron el tratamiento.
- **ATE** (Average Treatment Effect): el efecto promedio en toda la población.
- **LATE** (Local Average Treatment Effect): el efecto para un subgrupo específico (el que responde al instrumento en variables instrumentales).

El objetivo de casi todos los métodos de inferencia causal — A/B testing, DiD, variables instrumentales — es estimar estos promedios de la forma más creíble posible.

## La clave de los experimentos aleatorios

¿Por qué el A/B testing funciona tan bien? Porque la asignación aleatoria garantiza que, en promedio, los grupos tratado y control son intercambiables:

```
E[Y(0) | Tratado] ≈ E[Y(0) | Control]
```

En otras palabras: lo que le habría pasado al grupo tratado *sin* el tratamiento es igual (en promedio) a lo que le pasó al grupo control. Eso hace que el grupo control sea un contrafactual válido para el grupo tratado.

Sin aleatorización, esto no está garantizado — las personas que eligen recibir un tratamiento suelen ser distintas a las que no lo reciben.

## Contrafactuales en el tercer peldaño de Pearl

Para Pearl, los contrafactuales son el nivel más sofisticado de razonamiento causal. Requieren no solo saber qué pasó, sino poder "retroceder" a un estado previo y simular un mundo diferente.

Una pregunta contrafactual típica:

> "El cliente compró después de ver el anuncio. ¿Habría comprado si no hubiera visto el anuncio?"

Para responder esto necesitas:
1. Un modelo causal (DAG con ecuaciones estructurales)
2. Los valores observados de todas las variables relevantes
3. "Mutilar" el modelo: eliminar la causa del anuncio y recomputar

Esto requiere más supuestos que simplemente estimar el efecto promedio — necesitas especificar *cómo* funciona cada mecanismo, no solo *que* existe.

## Aplicaciones prácticas

Los contrafactuales son la base conceptual de:

- **Explicabilidad de modelos**: "¿Qué habría predicho el modelo si este atributo fuera diferente?" (SHAP, counterfactual explanations)
- **Evaluación de políticas**: "¿Qué habría pasado con el desempleo si no hubiera habido cuarentena?"
- **Atribución de marketing**: "¿Cuántas conversiones habría habido sin esta campaña?"
- **Fairness en ML**: "¿Habría tomado el modelo la misma decisión si la persona fuera de otro género o etnia?"

En todos estos casos, la pregunta contrafactual es la pregunta causal de fondo. Y responderla siempre requiere supuestos — explicitarlos es la mitad del trabajo.
