---
title: Datos faltantes y tipos
minutes: 18
---

Los datos reales casi nunca vienen limpios. Una encuesta tiene preguntas sin responder, alguien escribió "sin dato" donde iba un número y las fechas llegan como texto. Antes de calcular cualquier cosa, hay que revisar y corregir.

```csv file=encuesta.csv
id,fecha,edad,comuna,ingreso,satisfaccion
1,2026-04-01,23,Valparaíso,650000,4
2,2026-04-01,,Viña del Mar,820000,5
3,2026-04-02,31,Valparaíso,,3
4,2026-04-03,45,Quilpué,1200000,
5,2026-04-03,29,Viña del Mar,sin dato,4
6,2026-04-05,38,Villa Alemana,980000,2
```

## Encontrar lo que falta

Una celda vacía en el CSV se lee como `NaN`. `isna()` entrega una máscara con `True` donde falta un dato, y sumándola por columna sabes cuántos faltan en cada una:

```python run
import pandas as pd

encuesta = pd.read_csv("encuesta.csv")
print(encuesta)
print(encuesta.isna().sum())
```

Lo contrario de `isna()` es `notna()`, con `True` donde sí hay un dato. Y `count()` cuenta directamente los datos que no faltan en cada columna:

```python run
import pandas as pd

encuesta = pd.read_csv("encuesta.csv")
print(encuesta.count())
```

Fíjate en que `ingreso` tiene un solo faltante, pero mira su tipo:

```python run
import pandas as pd

encuesta = pd.read_csv("encuesta.csv")
print(encuesta.dtypes)
```

Es `str`, no un número. El culpable es `"sin dato"`: basta un texto en la columna para que pandas la lea entera como texto, y con texto no se puede sacar un promedio.

## Convertir a número

`pd.to_numeric` convierte una columna a números. Con `errors="coerce"`, lo que no se pueda convertir queda como `NaN` en vez de producir un error:

```python run
import pandas as pd

encuesta = pd.read_csv("encuesta.csv")
encuesta["ingreso"] = pd.to_numeric(encuesta["ingreso"], errors="coerce")
print(encuesta["ingreso"])
print("Promedio:", encuesta["ingreso"].mean())
```

Si sabes de antemano cómo marcan los faltantes, puedes avisarle a `read_csv`: `pd.read_csv("encuesta.csv", na_values=["sin dato"])`.

Los métodos de pandas, como `mean` y `sum`, ignoran los `NaN`. Para convertir una columna que no tiene faltantes a otro tipo está `astype`, como en `encuesta["id"].astype(str)`.

```pip
idea: Un dato que falta no es un cero. pandas lo salta, y el promedio sale solo con los que están.
question: Las notas son 4.0, 6.0 y una que falta. ¿Qué entrega mean()?
options:
  - "3.3"
  - "5.0"
  - NaN
answer: 1
explain: Suma 10 y divide por las 2 que sí están.
```

## Qué hacer con los faltantes

Hay dos caminos, y elegir uno es una decisión de análisis, no solo de código:

- **Eliminar** las filas con faltantes: `dropna()` borra las que tengan alguno, y `dropna(subset=["edad"])` solo las que no tienen edad.
- **Rellenar** con un valor: `fillna(valor)`. Para números se suele usar la mediana, que no se deja arrastrar por los valores extremos.

```python run
import pandas as pd

encuesta = pd.read_csv("encuesta.csv", na_values=["sin dato"])
completas = encuesta.dropna()
print("Filas completas:", len(completas))

mediana = encuesta["ingreso"].median()
encuesta["ingreso"] = encuesta["ingreso"].fillna(mediana)
print(encuesta["ingreso"])
```

Eliminar es lo más simple, pero si los datos no faltan al azar puedes sesgar el análisis. Por ejemplo, si las personas de mayores ingresos responden menos esa pregunta, borrar esas filas baja el promedio.

```pip
idea: Antes de borrar o de rellenar, cuenta cuántos faltan y mira de quiénes son. Esa decisión cambia el resultado.
question: Rellenas con 0 los ingresos que faltan. ¿Qué le pasa al promedio?
options:
  - Queda igual
  - Baja
  - Sube
answer: 1
explain: Cada 0 cuenta como si alguien no ganara nada.
```

## Fechas

Las fechas también llegan como texto. `pd.to_datetime` las convierte, y desde ahí el accesor `.dt` entrega sus partes:

```python run
import pandas as pd

encuesta = pd.read_csv("encuesta.csv")
encuesta["fecha"] = pd.to_datetime(encuesta["fecha"])
print(encuesta["fecha"].dt.day)
print(encuesta["fecha"].max() - encuesta["fecha"].min())
```

`.dt.year`, `.dt.month` y `.dt.dayofweek` (0 es lunes) funcionan igual. Restar dos fechas entrega un plazo, que se muestra como `4 days 00:00:00`. También puedes leer las fechas directo con `pd.read_csv("encuesta.csv", parse_dates=["fecha"])`.

```quiz
question: Una columna de precios tiene los valores 1200, 990 y "s/i". ¿De qué tipo la lee pandas?
options:
  - str
  - int64
  - float64, con "s/i" como NaN
answer: 0
explain: Basta un texto para que la columna completa quede como texto. Para convertirla, usa pd.to_numeric con errors="coerce" o avisa con na_values al leer.
```
