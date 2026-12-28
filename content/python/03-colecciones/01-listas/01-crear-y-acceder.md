---
title: Crear listas y acceder a sus elementos
minutes: 14
---

Los tipos que viste hasta ahora (`int`, `float`, `bool`) guardan un solo valor. Una **lista** guarda una secuencia de valores en un solo objeto: las notas de un curso, los precios de un carro de compras, las temperaturas de una semana.

```python run
notas = [5.5, 6.2, 4.8, 7.0]
print(notas)
print(len(notas), "notas")
```

Una lista se escribe con corchetes y los elementos separados por coma. Puede tener elementos de distintos tipos, aunque lo normal es que sean todos del mismo.

## Formas de crear una lista

```python
vacia = []
numeros = [10, 20, 30]
otra_vacia = list()
letras = list("hola")       # ['h', 'o', 'l', 'a']
```

La forma más común de llenar una lista con datos del usuario es partir vacía y agregar cada dato con `append`:

```python run
temperaturas = []
for i in range(4):
    t = int(input(f"Temperatura {i + 1}: "))
    temperaturas.append(t)
print(temperaturas)
```

## Índices

Cada elemento ocupa una posición, contando desde 0. Con `x = [10, 25, 3, 48]`:

| Índice | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| Valor | 10 | 25 | 3 | 48 |
| Índice negativo | -4 | -3 | -2 | -1 |

```python run
x = [10, 25, 3, 48]
print(x[0])     # el primero
print(x[3])     # el último
print(x[-1])    # también el último
print(x[-2])    # el penúltimo
```

Los índices negativos cuentan desde el final: `x[-1]` siempre es el último elemento, sin importar el largo de la lista.

```pip
idea: Las posiciones se cuentan desde 0. Por eso la última es el largo de la lista menos uno.
question: Una lista tiene 6 elementos. ¿En qué posición está el último?
options:
  - "6"
  - "5"
  - "7"
answer: 1
explain: "Son las posiciones 0, 1, 2, 3, 4 y 5: seis en total."
```

> [!WARNING]
> Pedir una posición que no existe, como `x[4]` en una lista de cuatro elementos, produce un `IndexError`. El último índice válido es siempre `len(x) - 1`.

## Las listas se pueden modificar

Las listas son **mutables**: puedes cambiar un elemento asignándole un valor nuevo.

```python run
dias = ["lunes", "martes", "miercoles"]
dias[2] = "miércoles"
print(dias)
```

## Cortes

El operador de corte `[inicio:fin]` entrega una sublista desde `inicio` hasta `fin - 1`. Como en `range`, el final no se incluye.

```python run
x = [10, 20, 30, 40, 50, 60]
print(x[1:4])    # [20, 30, 40]
print(x[:3])     # los primeros tres
print(x[3:])     # desde el índice 3 hasta el final
print(x[::-1])   # la lista al revés
```

El tercer número, opcional, es el paso: `x[::2]` toma uno sí y uno no, y `x[::-1]` recorre hacia atrás.

## Dos nombres, una lista

Una variable no guarda la lista en sí, sino una **referencia** a ella. Si escribes `y = x`, las dos variables apuntan a la misma lista:

```python run
x = [1, 2, 3]
y = x
y[0] = 99
print(x)
```

Para tener una copia independiente usa `y = x.copy()` o `y = x[:]`.

```pip
idea: "Escribir y = x no copia la lista: le pone otro nombre a la misma."
question: Después de y = x agregas un elemento con y.append(8). ¿Qué pasa con x?
options:
  - Sigue igual
  - También tiene el 8
  - Da un error
answer: 1
explain: Las dos variables apuntan a la misma lista, así que hay un solo cambio que se ve con los dos nombres.
```

```quiz
question: Si x = [4, 8, 15, 16, 23, 42], ¿qué es x[-2]?
options:
  - "8"
  - "23"
  - "16"
answer: 1
explain: "Los índices negativos cuentan desde el final: x[-1] es 42 y x[-2] es 23."
```
