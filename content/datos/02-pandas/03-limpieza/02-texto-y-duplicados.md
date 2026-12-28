---
title: Texto y duplicados
minutes: 15
---

Cuando una columna de texto se escribió a mano, el mismo valor aparece de muchas formas: `Valparaíso`, `valparaíso` y `Valparaíso ` con un espacio al final son tres comunas distintas para pandas.

```csv file=inscritos.csv
rut,nombre,comuna,taller
12345678-5,ana rojas,Valparaíso,Fotografía
15222333-1,BENJAMÍN SOTO,valparaíso ,Teatro
9876543-2,Catalina Díaz,Viña del Mar,Fotografía
12345678-5,Ana Rojas,Valparaíso,Fotografía
18555444-K,diego muñoz, Quilpué,Cerámica
```

```python run
import pandas as pd

inscritos = pd.read_csv("inscritos.csv")
print(inscritos["comuna"].value_counts())
```

## Los métodos de texto: .str

El accesor `.str` aplica los métodos de las cadenas de Python a toda una columna:

| Método | Hace |
| --- | --- |
| `.str.strip()` | quita los espacios del principio y del final |
| `.str.lower()`, `.str.upper()` | todo en minúsculas o en mayúsculas |
| `.str.title()` | La Primera Letra De Cada Palabra En Mayúscula |
| `.str.replace(a, b)` | cambia el texto `a` por `b` |
| `.str.contains(texto)` | máscara con `True` donde aparece `texto` |
| `.str.len()` | el largo de cada texto |

```python run
import pandas as pd

inscritos = pd.read_csv("inscritos.csv")
inscritos["comuna"] = inscritos["comuna"].str.strip().str.title()
inscritos["nombre"] = inscritos["nombre"].str.title()
print(inscritos)
print(inscritos["comuna"].value_counts())
```

Los métodos se encadenan: cada uno entrega una Series nueva y el siguiente trabaja sobre ella.

```pip
idea: Limpia el texto antes de contar o de agrupar. Si no, la misma comuna aparece varias veces, y ninguna cuenta es la correcta.
question: ¿Cuál de estas diferencias arregla strip()?
options:
  - "«Valparaiso» sin tilde"
  - "«Valparaíso » con un espacio al final"
  - "«Valpo» en vez de Valparaíso"
answer: 1
explain: Solo quita los espacios de los bordes. Las otras se cambian con replace.
```

`str.contains` sirve para filtrar por una parte del texto. Con `case=False` no distingue mayúsculas:

```python run
import pandas as pd

inscritos = pd.read_csv("inscritos.csv")
print(inscritos[inscritos["comuna"].str.contains("valpo|valparaíso", case=False)])
```

El texto que le pasas a `contains` es una expresión regular: la barra `|` significa "o". Si buscas un punto o un paréntesis literal, agrega `regex=False`.

## Duplicados

Ana Rojas se inscribió dos veces. `duplicated()` marca las filas que repiten una anterior, y `drop_duplicates()` las elimina:

```python run
import pandas as pd

inscritos = pd.read_csv("inscritos.csv")
print(inscritos.duplicated(subset=["rut"]))
sin_repetir = inscritos.drop_duplicates(subset=["rut"], keep="last")
print(sin_repetir)
```

Sin `subset`, solo cuentan como repetidas las filas idénticas en todas las columnas, y estas dos no lo son: una dice `ana rojas` y la otra `Ana Rojas`. Por eso conviene comparar por una columna que identifique a cada persona, como el RUT. `keep="first"`, que es lo normal, conserva la primera aparición, y `keep="last"`, la última.

```pip
idea: Elige bien qué columna identifica a cada persona. Dos pueden llamarse igual, pero no comparten RUT.
question: Dos filas tienen el mismo RUT y otro taller. ¿Cuántas deja drop_duplicates(subset=["rut"])?
options:
  - Las dos
  - Una
  - Ninguna
answer: 1
explain: Compara solo el RUT y deja la primera. El otro taller se pierde.
```

## Ordenar la tabla

Dos métodos más para dejar la tabla presentable:

```python run
import pandas as pd

inscritos = pd.read_csv("inscritos.csv")
inscritos = inscritos.rename(columns={"taller": "actividad"})
inscritos = inscritos.drop(columns=["rut"])
print(inscritos.columns)
```

Casi todos los métodos de pandas entregan una tabla nueva y no cambian la original. Por eso se reasigna el resultado, como en `inscritos = inscritos.rename(...)`.

```quiz
question: ¿Qué deja " Viña del mar ".strip().title()?
options:
  - "Viña Del Mar"
  - "Viña del mar"
  - " Viña Del Mar "
answer: 0
explain: strip quita los espacios de los extremos y title pone en mayúscula la primera letra de cada palabra, incluida "del".
```
