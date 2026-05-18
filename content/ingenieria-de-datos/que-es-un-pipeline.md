---
title: "Qué es un pipeline de datos"
summary: "Cómo los datos viajan desde su origen hasta donde son útiles, paso a paso"
category: "Ingeniería de Datos"
tags: ["pipeline", "ETL", "ingeniería", "flujo de datos", "automatización"]
date: "2026-05-13"
links: ["pandas-para-analisis"]
---

## La idea en una frase

Un pipeline de datos es una serie de pasos automáticos que toman datos crudos de algún origen, los transforman y los dejan listos para ser usados.

## El problema que resuelve

Las empresas generan datos constantemente: ventas, clics en la web, registros de aplicaciones. Esos datos rara vez llegan limpios y en el formato correcto. Alguien tiene que:

1. Extraerlos de donde están (una base de datos, una API, un archivo)
2. Limpiarlos y transformarlos (corregir errores, unificar formatos)
3. Cargarlos a donde se necesitan (un data warehouse, un dashboard, un modelo de ML)

Hacer esto manualmente cada vez sería lento y propenso a errores. Un pipeline automatiza ese proceso completo.

## Los tres pasos: ETL

La sigla **ETL** resume los pasos clásicos:

- **Extract** (Extraer): conectarse a la fuente y obtener los datos
- **Transform** (Transformar): limpiar, filtrar, calcular, unir tablas
- **Load** (Cargar): guardar el resultado en el destino final

También existe **ELT** (Extract, Load, Transform), donde los datos se cargan primero y se transforman después, aprovechando el poder de cómputo del destino (como un data warehouse en la nube).

## Un ejemplo concreto

Una tienda en línea quiere un reporte diario de ventas por región:

1. **Extract**: conectarse a la base de datos de transacciones y extraer las ventas del día anterior
2. **Transform**: unir con la tabla de clientes para agregar la región, calcular el total por región, eliminar registros de prueba
3. **Load**: insertar el resultado en una tabla del data warehouse que alimenta el dashboard

Todo esto se ejecuta automáticamente cada noche a las 2am.

## Herramientas comunes

- **Apache Airflow**: orquestador de pipelines muy popular; define los pasos como código Python
- **dbt**: especializado en la parte de transformación dentro de bases de datos SQL
- **Prefect / Dagster**: alternativas modernas a Airflow, más fáciles de configurar
- **Spark**: para pipelines que procesan volúmenes muy grandes de datos

## Por qué importa

Un buen pipeline garantiza que los datos siempre estén actualizados, sean confiables y lleguen a tiempo. Sin pipelines robustos, los analistas pasan más tiempo corrigiendo datos que analizándolos.
