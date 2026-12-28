---
title: Escalar variables
minutes: 14
---

Muchos métodos de análisis comparan casos midiendo distancias: dos clientes se parecen si sus datos están cerca. Si una variable es el ingreso, en cientos de miles de pesos, y otra es la edad, en decenas de años, la distancia queda dominada por el ingreso, solo por sus unidades. **Escalar** lleva las variables a una escala común para que todas pesen parecido.

```csv file=clientes.csv
cliente,edad,ingreso,visitas
C1,23,650000,12
C2,35,820000,4
C3,31,1200000,8
C4,45,980000,2
C5,29,540000,15
C6,52,1500000,6
```

## Mín-máx: de 0 a 1

El escalamiento mín-máx resta el mínimo y divide por el rango: el menor queda en 0 y el mayor en 1. Con un DataFrame, la fórmula se aplica a todas las columnas de una vez, cada una con su propio mínimo y máximo:

```python run
import pandas as pd

clientes = pd.read_csv("clientes.csv", index_col="cliente")
minmax = (clientes - clientes.min()) / (clientes.max() - clientes.min())
print(minmax.round(2))
```

`clientes.min()` entrega una Series con el mínimo de cada columna, y pandas la alinea con las columnas por nombre: es el broadcasting que viste en NumPy, pero con etiquetas.

```pip
idea: "Escalar no cambia el orden de los casos: solo cambia la regla con la que los mides."
question: C6 tiene el ingreso más alto. Después de escalar, ¿quién lo tiene?
options:
  - C6
  - Puede ser otro
  - Todos quedan iguales
answer: 0
explain: A todos se les hace la misma cuenta, así que el orden se mantiene.
```

## Estandarizar: el puntaje z

Estandarizar resta el promedio y divide por la desviación estándar. Cada columna queda con promedio 0 y desviación 1, y cada valor dice a cuántas desviaciones está del promedio de su variable:

```python run
import pandas as pd

clientes = pd.read_csv("clientes.csv", index_col="cliente")
z = (clientes - clientes.mean()) / clientes.std()
print(z.round(2))
print(z.mean().round(2))
print(z.std().round(2))
```

C6 tiene un ingreso de 1,45 desviaciones sobre el promedio; C5 hace 1,42 desviaciones más visitas que el promedio. Con las variables en la misma escala, ya se pueden comparar.

## Cuál usar

- **Mín-máx** deja todo entre 0 y 1, pero un solo valor atípico aplasta al resto contra un extremo.
- **Estandarizar** no tiene límites fijos y se deja afectar menos por los extremos. Es la opción más común.

```pip
idea: Si vas a comparar cosas medidas en unidades distintas, escala primero. Si todas usan la misma, quizás no haga falta.
```

> [!NOTE]
> Más adelante vas a usar scikit-learn, cuyo `StandardScaler` estandariza dividiendo por la desviación con `n` y no con `n - 1`, como pandas. Por eso sus resultados difieren un poco de los de esta lección.

```quiz
question: Después de estandarizar una columna, un valor quedó en -2. ¿Qué significa?
options:
  - Está 2 desviaciones estándar bajo el promedio de su columna
  - Vale 2 unidades menos que el promedio
  - Es el segundo valor más bajo
answer: 0
explain: El puntaje z mide la distancia al promedio en desviaciones estándar. El signo dice si está bajo o sobre el promedio.
```
