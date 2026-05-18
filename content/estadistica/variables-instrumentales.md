---
title: "Variables instrumentales"
summary: "Cómo usar una palanca externa para estimar efectos causales cuando hay confounders inobservables"
category: "Estadística"
tags: ["causalidad", "inferencia causal", "econometría", "confounders", "2SLS"]
date: "2026-05-17"
links: ["inferencia-causal", "correlacion-vs-causalidad", "dags-causales", "diferencias-en-diferencias"]
---

## El problema que resuelven

Quieres saber si estudiar más años causa mejores salarios. Pero hay un problema: las personas más capaces o más disciplinadas tienden tanto a estudiar más *como* a ganar más. Si haces una regresión de salario sobre años de educación, el coeficiente estará inflado — captura tanto el efecto de la educación como el efecto de la capacidad.

A ese factor no observado que afecta a ambas variables se le llama **confounder** (variable de confusión). Y cuando no puedes medirlo ni controlarlo, la regresión ordinaria produce estimaciones sesgadas.

Las **variables instrumentales** (IV) son una forma de salir de esta trampa.

## La idea intuitiva

Busca una variable — el **instrumento** — que empuje a las personas a estudiar más o menos, pero que no tenga ningún efecto directo sobre los salarios. Si encuentras esa palanca externa, puedes usarla para aislar la parte de la educación que *no* está contaminada por la capacidad.

## Las tres condiciones del instrumento

Un instrumento válido (llamémoslo Z) debe cumplir:

1. **Relevancia**: Z está correlacionada con X (la variable de tratamiento).
   > La distancia a la universidad más cercana afecta cuántos años estudias.

2. **Exclusión**: Z no afecta a Y (el resultado) excepto *a través* de X.
   > Vivir lejos de una universidad no cambia tu salario directamente — solo lo hace porque reduce tus años de estudio.

3. **Independencia**: Z no está correlacionada con los confounders inobservables.
   > La distancia a la universidad no depende de tu capacidad innata.

## Ejemplos clásicos

| Instrumento (Z) | Tratamiento (X) | Resultado (Y) |
|---|---|---|
| Distancia a universidad | Años de educación | Salario |
| Mes de nacimiento | Años de escolaridad (edad al entrar) | Ingresos adultos |
| Lotería de reclutamiento militar | Servicio militar | Ingresos futuros |
| Precio del petróleo | Gasto en defensa | Crecimiento económico |
| Lluvia en día de elección | Participación electoral | Resultado de votación |

## El estimador de dos etapas (2SLS)

En la práctica, las variables instrumentales se estiman con **regresión de dos etapas** (Two-Stage Least Squares):

**Primera etapa**: regresa X sobre Z (y cualquier control adicional).
```
X̂ = α + β·Z + controles
```
Esto produce X̂: la parte de X que se explica *solo* por el instrumento, libre de la contaminación del confounder.

**Segunda etapa**: regresa Y sobre X̂ (no sobre X original).
```
Y = γ + δ·X̂ + controles
```
El coeficiente δ es la estimación causal del efecto de X sobre Y, libre del sesgo de selección.

## Lo que IV en realidad estima: LATE

Un detalle importante: las variables instrumentales no estiman el efecto causal promedio para *toda* la población. Estiman el efecto causal para los **cumplidores** (*compliers*) — las personas cuyo valor de X cambia en respuesta al instrumento Z.

A esto se le llama **LATE** (Local Average Treatment Effect).

Si la distancia a la universidad afecta cuánto estudian solo las personas indecisos sobre ir a la universidad (no los que irían sin importar la distancia ni los que nunca irían), entonces el IV estima el efecto de la educación *solo para ese grupo*, no para la población general.

## Cómo saber si tu instrumento es bueno

**La condición de relevancia es testeable**: simplemente mira si Z tiene un coeficiente estadísticamente significativo en la primera etapa. Una regla práctica: el estadístico F de la primera etapa debe ser mayor que 10 (instrumento "fuerte"). Un instrumento débil produce estimaciones muy ruidosas.

**La condición de exclusión NO es completamente testeable**: requiere argumentación teórica. Es la parte más difícil y la más criticada. Siempre debes preguntarte: ¿existe alguna vía directa entre Z e Y que no pase por X?

## Cuándo usar IV vs otros métodos

- Usa **IV** cuando hay confounders inobservables y puedes encontrar un instrumento creíble.
- Usa **diferencias en diferencias** cuando tienes datos de panel y el tratamiento ocurrió en un momento específico.
- Usa **regresión discontinua** cuando hay un umbral que determina el tratamiento.
- Si puedes hacer el experimento, usa **A/B testing** — es más limpio que cualquier método observacional.
