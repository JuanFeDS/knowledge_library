---
title: "Diferencias en diferencias"
summary: "Cómo estimar el efecto causal de una intervención cuando no puedes asignar aleatoriamente quién la recibe"
category: "Estadística"
tags: ["causalidad", "inferencia causal", "econometría", "panel", "política pública"]
date: "2026-05-17"
links: ["inferencia-causal", "variables-instrumentales", "dags-causales"]
---

## La idea central

Imagina que una ciudad sube el salario mínimo y quieres saber si eso redujo el empleo. No puedes hacer un experimento: no puedes asignar aleatoriamente qué ciudades cambian su política. Y comparar el empleo antes y después en esa ciudad tampoco es suficiente — quizás el empleo habría caído de todas formas por una recesión.

**Diferencias en diferencias** (DiD, o Diff-in-Diff) resuelve esto con una idea elegante: usa un grupo de comparación para estimar qué habría pasado en la ciudad tratada si la política nunca hubiera ocurrido.

## La lógica del método

Necesitas cuatro números:

| | Antes de la intervención | Después de la intervención |
|---|---|---|
| **Grupo tratado** | A | B |
| **Grupo control** | C | D |

El estimador DiD es:
```
DiD = (B - A) - (D - C)
```

- `(B - A)`: cómo cambió el grupo tratado
- `(D - C)`: cómo cambió el grupo control en el mismo período

Si el control captura bien lo que habría pasado sin la intervención, la diferencia entre ambos cambios es el efecto causal.

## El supuesto de tendencias paralelas

Todo el método descansa en un supuesto central: **sin la intervención, el grupo tratado y el grupo control habrían seguido tendencias paralelas**.

No necesitan tener los mismos niveles — es aceptable que el empleo en una ciudad sea mayor que en otra. Lo que debe ser similar es la *trayectoria* antes de la intervención.

**Cómo validarlo**: verifica visualmente (y estadísticamente) que ambos grupos se movieron en paralelo durante el período previo a la intervención. Si ya divergían antes, el supuesto es cuestionable.

## Un ejemplo completo

El estudio clásico de Card y Krueger (1994) analizó el efecto del salario mínimo en el empleo de fast food:

- **Grupo tratado**: restaurantes de fast food en Nueva Jersey (subió el salario mínimo)
- **Grupo control**: restaurantes de fast food en Pennsylvania (no cambió nada)
- **Período**: antes y después del aumento en Nueva Jersey

Resultado: el empleo en Nueva Jersey no cayó más que en Pennsylvania. Contradijo las predicciones económicas estándar y revolucionó el debate sobre el salario mínimo.

## Extensiones modernas

### DiD con múltiples períodos y grupos (Staggered DiD)

En datos reales, los tratamientos suelen ocurrir en distintos momentos para distintos grupos — algunas ciudades adoptaron la política en 2015, otras en 2017, otras en 2020. El DiD clásico es insuficiente aquí.

La literatura reciente (Callaway & Sant'Anna, de Chaisemartin & D'Haultfœuille) muestra que el estimador de dos vías por efectos fijos (TWFE) puede dar resultados distorsionados en este caso, y propone estimadores más robustos que promedian efectos heterogéneos correctamente.

### DiD sintético (Synthetic Control)

Cuando no tienes un grupo de control natural obvio — por ejemplo, solo una región recibió el tratamiento — puedes construir un **control sintético**: una combinación ponderada de otras regiones que replica la tendencia pre-tratamiento del grupo tratado.

Es como crear un "California virtual" ponderando otros estados para estimar qué habría pasado en California sin una política específica.

## Fortalezas y limitaciones

**Fortalezas**:
- Controla automáticamente por diferencias fijas entre grupos (características que no cambian con el tiempo)
- Controla por shocks comunes a todos los grupos en el tiempo
- Relativamente fácil de implementar y comunicar

**Limitaciones**:
- El supuesto de tendencias paralelas es fuerte y no completamente testeable
- Vulnerable a si el tratamiento fue anticipado (comportamiento cambia antes del tratamiento oficial)
- Con staggered DiD, el estimador TWFE simple puede ser muy engañoso
- No funciona bien si los grupos son muy distintos en sus tendencias históricas

## En qué se diferencia de otros métodos

- **A/B testing**: la asignación es aleatoria. DiD no requiere eso, pero sí requiere el supuesto de tendencias paralelas.
- **Variables instrumentales**: IV lidia con confounders inobservables dentro de un período. DiD lidia con diferencias fijas entre grupos a lo largo del tiempo.
- **Regresión discontinua**: explota un umbral en una variable continua. DiD explota la variación temporal del tratamiento.
