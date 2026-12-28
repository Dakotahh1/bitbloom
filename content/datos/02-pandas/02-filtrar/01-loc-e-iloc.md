---
title: Filas y columnas con loc e iloc
minutes: 15
---

Para elegir filas, o filas y columnas a la vez, un DataFrame tiene dos herramientas:

- `df.loc[filas, columnas]` elige por **etiqueta**: los valores del índice y los nombres de las columnas.
- `df.iloc[filas, columnas]` elige por **posición**, contando desde 0.

Los ejemplos de esta lección usan este archivo:

```csv file=curso.csv
rol,nombre,carrera,nota1,nota2,asistencia
2101,Ana Rojas,Informática,5.5,6.1,0.92
2102,Benjamín Soto,Industrial,4.1,3.6,0.75
2103,Catalina Díaz,Informática,6.3,6.8,0.98
2104,Diego Muñoz,Civil,3.8,4.4,0.60
2105,Elena Pérez,Industrial,5.0,5.9,0.88
2106,Felipe Vera,Civil,6.0,4.9,0.81
```

## Por posición: iloc

`iloc` funciona como los índices de NumPy. Una sola posición entrega una fila como Series:

```python run
import pandas as pd

curso = pd.read_csv("curso.csv")
print(curso.iloc[0])
print(curso.iloc[:3, 1:3])
print(curso.iloc[-1, 1])
```

## Por etiqueta: loc

Para elegir por etiqueta conviene que el índice sea algo con sentido. Aquí, el rol de cada estudiante. `index_col` lo indica al leer el archivo (también puedes cambiarlo después con `set_index("rol")`):

```python run
import pandas as pd

curso = pd.read_csv("curso.csv", index_col="rol")
print(curso.loc[2103])
print(curso.loc[2103, "nota2"])
print(curso.loc[[2101, 2104], ["nombre", "carrera"]])
print(curso.loc[2102:2104, "nombre"])
```

```pip
idea: loc busca nombres, e iloc cuenta lugares. Si el índice son números, como un rol, confundirlos es muy fácil.
question: El índice son los roles, desde 2101. ¿Qué pasa con curso.loc[0]?
options:
  - Entrega la primera fila
  - Falla con un KeyError
  - Entrega una fila vacía
answer: 1
explain: Busca una fila que se llame 0, y no hay. La primera es curso.iloc[0].
```

> [!IMPORTANT]
> Un corte con `loc` **incluye** el final: `curso.loc[2102:2104]` trae tres filas. Con `iloc`, como en Python, el final no se incluye.

## Filas que cumplen una condición

`loc` también acepta una máscara en el lugar de las filas, así que puedes filtrar y elegir columnas en un paso:

```python run
import pandas as pd

curso = pd.read_csv("curso.csv", index_col="rol")
print(curso.loc[curso["asistencia"] < 0.8, ["nombre", "asistencia"]])
```

```pip
idea: Siempre van primero las filas, y después de la coma, las columnas. En el lugar de las filas puede ir una condición.
question: Quieres los nombres de quienes tienen más de 6.0 en nota1. ¿Qué va después de la coma?
options:
  - La condición
  - '"nombre"'
  - '"nota1"'
answer: 1
explain: La condición elige las filas, y va antes. Después va lo que quieres ver.
```

## Cambiar valores de algunas filas

Para cambiar una columna solo en las filas que cumplen algo, usa `loc` con la máscara y la columna **en un solo paso**:

```python run
import pandas as pd

curso = pd.read_csv("curso.csv", index_col="rol")
curso["estado"] = "al día"
curso.loc[curso["nota2"] < 4.0, "estado"] = "en riesgo"
print(curso[["nombre", "nota2", "estado"]])
```

> [!WARNING]
> `curso[curso["nota2"] < 4.0]["estado"] = "en riesgo"` parece lo mismo, pero no cambia nada: el primer corchete crea una tabla nueva con las filas filtradas, y el cambio se hace en esa tabla, que se pierde. pandas avisa con un `ChainedAssignmentError`.

```quiz
question: Con el índice por defecto (0, 1, 2...), ¿cuántas filas entrega df.loc[1:3]?
options:
  - "3"
  - "2"
  - "4"
answer: 0
explain: Con loc el final se incluye, así que trae las etiquetas 1, 2 y 3. df.iloc[1:3] traería solo 2.
```
