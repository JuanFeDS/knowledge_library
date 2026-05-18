---
title: "Pandas: tu herramienta para analizar datos en Python"
summary: "Qué es Pandas, para qué sirve y cómo empezar a usarlo en tus análisis"
category: "Python"
tags: ["python", "pandas", "análisis", "dataframe", "datos"]
date: "2026-05-14"
links: ["que-es-un-pipeline"]
---

## Qué es Pandas

Pandas es una librería de Python que te permite trabajar con datos tabulares —como una hoja de Excel o una tabla de base de datos— directamente en tu código. Es uno de los primeros paquetes que aprende cualquier persona que trabaja con datos.

La pieza central de Pandas es el **DataFrame**: una tabla con filas y columnas, donde cada columna puede ser de un tipo diferente (números, texto, fechas, etc.).

## Por qué importa

Sin Pandas, analizar datos en Python sería tedioso: leer un archivo CSV manualmente, iterar fila por fila, hacer cálculos acumulados a mano. Pandas hace todo eso con una sola línea.

## Operaciones básicas

### Leer datos

```python
import pandas as pd

df = pd.read_csv("ventas.csv")
```

### Explorar el dataset

```python
df.head()        # primeras 5 filas
df.shape         # (filas, columnas)
df.dtypes        # tipo de cada columna
df.describe()    # estadísticas básicas
```

### Filtrar filas

```python
# Solo ventas mayores a 1000
grandes = df[df["monto"] > 1000]
```

### Agregar y resumir

```python
# Total de ventas por categoría
df.groupby("categoria")["monto"].sum()
```

### Manejar valores faltantes

```python
df.dropna()                          # eliminar filas con nulos
df.fillna(0)                         # reemplazar nulos con 0
df["edad"].fillna(df["edad"].mean()) # reemplazar con el promedio
```

## Cuándo usarlo

Pandas es ideal para:

- Exploración inicial de un dataset
- Limpieza y transformación de datos
- Análisis estadístico descriptivo
- Preparar datos antes de entrenar un modelo

Para datasets muy grandes (decenas de millones de filas), herramientas como **Polars** o **PySpark** pueden ser más eficientes, pero Pandas sigue siendo el punto de entrada más común.
