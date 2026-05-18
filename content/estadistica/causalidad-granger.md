---
title: "Causalidad de Granger"
summary: "Cómo detectar si una serie de tiempo predice a otra mejor que ella misma sola"
category: "Estadística"
tags: ["causalidad", "series de tiempo", "econometría", "predicción", "VAR"]
date: "2026-05-17"
links: ["inferencia-causal", "correlacion-vs-causalidad", "escalera-causal-pearl"]
---

## La idea central

¿El precio del petróleo "causa" el crecimiento económico? ¿Los tweets de un CEO "causan" movimientos en el precio de las acciones?

La **causalidad de Granger** ofrece una respuesta operacional y práctica a estas preguntas cuando trabajas con series de tiempo: X "Granger-causa" Y si saber los valores pasados de X mejora tu capacidad de predecir Y, más allá de lo que ya sabes solo con el historial de Y.

Es un test de **precedencia predictiva**, no de causalidad en el sentido filosófico.

## La definición formal

X Granger-causa Y si:
```
Var(Y_t | Y_{t-1}, Y_{t-2}, ...) > Var(Y_t | Y_{t-1}, Y_{t-2}, ..., X_{t-1}, X_{t-2}, ...)
```

Es decir: el error de predicción de Y disminuye cuando incluyes el historial de X.

## Cómo se implementa

El test estándar compara dos modelos de regresión:

**Modelo restringido** (solo el pasado de Y):
```
Y_t = α + β₁·Y_{t-1} + β₂·Y_{t-2} + ... + βₚ·Y_{t-p} + ε_t
```

**Modelo irrestricto** (pasado de Y + pasado de X):
```
Y_t = α + β₁·Y_{t-1} + ... + βₚ·Y_{t-p} + γ₁·X_{t-1} + ... + γₚ·X_{t-p} + ε_t
```

Si los coeficientes γ son conjuntamente significativos (test F), concluyes que X Granger-causa Y.

## El número de rezagos (lags)

El parámetro p — cuántos períodos hacia atrás incluir — importa mucho. Muy pocos rezagos pueden perder relaciones de largo plazo; demasiados consumen grados de libertad y aumentan el ruido. Se elige típicamente con criterios de información como AIC o BIC.

## Causalidad de Granger vs. causalidad real

Esta distinción es crucial y frecuentemente mal entendida:

| Causalidad de Granger | Causalidad real |
|---|---|
| X predice a Y en el tiempo | X produce cambios en Y |
| Se detecta con datos | Requiere teoría o experimento |
| Puede ser falsa (spurious) | Es el mecanismo real |
| Simétrica: puedes testear ambas direcciones | Asimétrica: A→B no implica B→A |

Un ejemplo clásico: los gallos cantan antes de que salga el sol. El canto del gallo Granger-causa al amanecer (predice su llegada), pero no *causa* que el sol salga.

Dos variables que comparten una tendencia común (cointegración) pueden Granger-causarse mutuamente aunque la relación real sea más compleja. Una variable "líder" que precede a otra también produce Granger-causalidad sin causalidad estructural.

## Cuándo usarlo

Granger-causalidad es útil cuando:

- Trabajas con **series de tiempo** y quieres saber si una variable tiene poder predictivo sobre otra.
- Construyes modelos **VAR** (Vector Autoregression) y quieres entender la estructura de dependencias.
- Buscas hipótesis para investigar con métodos más robustos.

No es útil cuando:

- Quieres conclusiones sobre mecanismos causales reales (usa la escalera de Pearl).
- Tus series son no estacionarias y no cointegradas (el test es inválido; hay que diferenciar o modelar la cointegración).

## Granger en la práctica moderna

Con datos de alta frecuencia y muchas variables, el test de Granger se ha extendido a:

- **Granger-causalidad en redes**: detectar qué nodos de una red de series temporales se influyen mutuamente.
- **Granger-causalidad condicional**: X Granger-causa Y *dado* Z — controlando por otras series.
- **Modelos de aprendizaje automático**: variantes no lineales del test usando random forests o redes neuronales para capturar relaciones más complejas que la regresión lineal.

## Resumen

Granger-causalidad responde: *¿saber el historial de X te dice algo útil sobre el futuro de Y?* Es una herramienta de diagnóstico y exploración, no una prueba de mecanismo causal. Úsala para generar hipótesis; valídalas con diseños causales más sólidos.
