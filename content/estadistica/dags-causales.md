---
title: "DAGs causales"
summary: "Cómo representar supuestos causales como grafos para razonar con rigor sobre confounders, mediadores y colliders"
category: "Estadística"
tags: ["causalidad", "DAG", "Pearl", "confounders", "colliders", "inferencia causal"]
date: "2026-05-17"
links: ["escalera-causal-pearl", "inferencia-causal", "correlacion-vs-causalidad", "variables-instrumentales"]
---

## La idea central

Antes de analizar datos causalmente, necesitas especificar *qué crees que causa qué*. Un **DAG** (Directed Acyclic Graph — grafo dirigido acíclico) es la herramienta para hacer eso de forma explícita y rigurosa.

Es un diagrama donde:
- Cada **nodo** es una variable
- Cada **flecha** representa "esta variable causa a aquella"
- No hay ciclos — no puedes volver al mismo nodo siguiendo las flechas

Hacer explícito el DAG es hacer explícitos tus supuestos causales. Y eso es fundamental: dos analistas con el mismo dataset pero distintos DAGs pueden llegar a conclusiones opuestas.

## Los tres roles que puede jugar una variable

### Confounder (variable de confusión)

```
C → X
C → Y
```

C causa tanto a X como a Y. Si no controlas por C, la asociación entre X e Y parece más fuerte (o más débil) de lo que realmente es.

**Ejemplo**: el nivel socioeconómico (C) afecta tanto la educación (X) como la salud (Y). Si ignoras C, concluirás que la educación "causa" salud, pero parte de esa correlación es espuria.

**Acción**: debes **controlar** por el confounder (incluirlo en la regresión).

---

### Mediador

```
X → M → Y
```

M es la variable a través de la cual X afecta a Y. Es parte del *mecanismo* causal.

**Ejemplo**: el ejercicio (X) mejora la salud (Y) en parte reduciendo el peso (M).

**Acción**: depende de tu pregunta.
- Si quieres el **efecto total** de X sobre Y: no controles por M.
- Si quieres el **efecto directo** de X sobre Y (sin pasar por M): controla por M.
- Si controlas por M cuando no debes, bloqueas el mecanismo y subestimas el efecto real.

---

### Collider

```
X → C ← Y
```

C es causado *tanto* por X como por Y. A diferencia del confounder, X e Y son independientes — a menos que condiciones sobre C.

**Ejemplo**: ser admitido a una empresa de élite (C) requiere o bien ser muy hábil (X) o bien tener muchos contactos (Y). Si analizas solo a los empleados de esa empresa (condicionas sobre C), observarás una correlación negativa entre habilidad y contactos — aunque en la población general no exista. A esto se le llama **sesgo de collider** o sesgo de selección.

**Acción**: **no controles** por un collider. Controlarlo abre un camino espurio entre X e Y.

## El criterio de puerta trasera (backdoor criterion)

Para estimar el efecto causal de X sobre Y sin sesgo, debes bloquear todos los **caminos de puerta trasera** — caminos que van desde X hasta Y en dirección contraria a las flechas (es decir, a través de confounders).

Un conjunto de variables S satisface el criterio de puerta trasera si:
1. Bloquea todos los caminos de puerta trasera entre X e Y.
2. No contiene ningún descendiente de X.

Si encuentras ese conjunto S, controlar por S en la regresión te da el efecto causal.

## Por qué importa el orden de los controles

En una regresión, agregar variables parece inofensivo. Los DAGs muestran que no lo es:

- Agregar un **confounder**: reduce el sesgo. Bien.
- Agregar un **mediador**: bloquea el mecanismo. Puede estar mal.
- Agregar un **collider**: *introduce* sesgo donde no había. Siempre mal.

El "problema del control excesivo" es real: más controles no siempre es mejor.

## d-separación

La **d-separación** es la regla que determina, dado un DAG y un conjunto de variables controladas, qué pares de variables son independientes.

Intuitivamente: dos variables están d-separadas (son condicionalmente independientes) si todos los caminos entre ellas están "bloqueados" — ya sea porque una variable en el camino está controlada (para caminos fork y chain) o porque un collider en el camino *no* está controlado.

Esto permite leer directamente del DAG qué correlaciones esperamos ver en los datos, y usarlo para testear si el DAG es consistente con los datos.

## Los DAGs como lenguaje

Lo más valioso de los DAGs no es la matemática — es que obligan a hacer explícito lo que normalmente queda implícito. Cuando dibujas un DAG, estás respondiendo:

> ¿Qué variables afectan a cuáles? ¿Por qué caminos? ¿Qué estoy asumiendo que no mido?

Ese ejercicio, por sí solo, suele revelar supuestos problemáticos antes de analizar un solo dato.
