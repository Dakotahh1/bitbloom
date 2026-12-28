---
title: Tuplas
minutes: 14
---

Una **tupla** es una secuencia de valores, como una lista, pero **inmutable**: una vez creada, no se puede modificar. Se escribe con paréntesis:

```python run
punto = (3, 7)
alumno = (202301, "Valentina", 5.8)
print(punto[0], punto[1])
print(alumno)
print(len(alumno))
```

Se indexa, se corta y se recorre igual que una lista. La diferencia es que no tiene `append`, `remove` ni ningún método que la cambie, y asignar `punto[0] = 5` produce un `TypeError`.

## ¿Para qué sirven?

Las tuplas se usan para **agrupar datos que van juntos** y representan una sola cosa: las coordenadas de un punto, el día, mes y año de una fecha, o el rol, nombre y promedio de un estudiante. Son el equivalente más cercano a un `struct` de C para guardar un registro.

Que sean inmutables es una ventaja: nadie puede cambiar por accidente una parte del registro.

```pip
idea: Una tupla junta los datos de una misma cosa y no cambia. Si algo va a crecer o a cambiar, usa una lista.
question: ¿Qué usarías para guardar los puntajes que van llegando durante un juego?
options:
  - Una tupla
  - Una lista
answer: 1
explain: Llegan de a uno, y a una tupla no se le puede agregar nada.
```

## Crear tuplas

```python
vacia = ()
punto = (3, 7)
fecha = 15, 3, 2026          # los paréntesis son opcionales
uno_solo = (42,)             # con un solo elemento, la coma es obligatoria
desde_lista = tuple([1, 2, 3])
```

Sin la coma, `(42)` es solo el número 42 entre paréntesis.

## Desempaquetar

Puedes asignar los valores de una tupla a varias variables en una sola línea:

```python run
fecha = (15, 3, 2026)
dia, mes, anio = fecha
print(f"Día {dia}, mes {mes}, año {anio}")
```

La cantidad de variables tiene que ser igual a la cantidad de elementos. Esto mismo es lo que pasa cuando una función devuelve varios valores: en realidad devuelve una tupla.

```python run
def minimo_y_maximo(numeros):
    return min(numeros), max(numeros)

menor, mayor = minimo_y_maximo([7, 2, 9, 4])
print(menor, mayor)
```

## Operadores

- `in` revisa si un elemento está en la tupla.
- `+` concatena tuplas y `*` las repite, creando tuplas nuevas.
- `len`, `sum`, `min` y `max` funcionan igual que con listas.
- Los métodos `count(x)` e `index(x)` también existen.

## Comparar tuplas

Las tuplas se comparan elemento por elemento, de izquierda a derecha: se mira el primero, y solo si es igual se pasa al segundo, y así.

```python run
print((6, 1) > (1, 6))        # True: 6 > 1 decide
print((1, 3, 3) < (1, 2, 3))  # False: el segundo elemento decide
print((2, "Ana") < (2, "Luis"))
```

Por eso ordenar una lista de tuplas ordena por el primer elemento y desempata con los siguientes.

```pip
idea: Las tuplas se ordenan por su primer dato, y el segundo solo desempata. Pon primero lo que decide el orden.
question: Quieres ordenar por precio y, si empatan, por nombre. ¿Cómo armas cada tupla?
options:
  - (nombre, precio)
  - (precio, nombre)
  - Da lo mismo
answer: 1
explain: Se compara primero el precio, y el nombre se mira solo cuando los precios son iguales.
```

## Listas de tuplas

La combinación más útil: una lista donde cada elemento es un registro.

```python run
curso = [("Rojas", 5.8), ("Abarca", 4.1), ("Muñoz", 6.5)]
for apellido, promedio in curso:
    print(f"{apellido}: {promedio}")

mejor = curso[0]
for alumno in curso:
    if alumno[1] > mejor[1]:
        mejor = alumno
print("Mejor promedio:", mejor[0])
```

El `for apellido, promedio in curso` desempaqueta cada tupla en la misma línea del ciclo.

```quiz
question: ¿Qué pasa al ejecutar t = (1, 2, 3) y luego t[0] = 10?
options:
  - "t queda (10, 2, 3)"
  - "Se produce un TypeError"
  - "Se crea una tupla nueva"
answer: 1
explain: "Las tuplas son inmutables: no se puede asignar un valor a una de sus posiciones."
```
