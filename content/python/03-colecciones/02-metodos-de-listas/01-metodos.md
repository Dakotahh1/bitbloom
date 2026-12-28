---
title: Los métodos de una lista
minutes: 16
---

Un **método** es una función que pertenece a un tipo de objeto y se llama con un punto: `lista.nombre_metodo(argumentos)`. Las listas traen métodos para las tareas más comunes.

## Agregar elementos

| Método | Hace |
| --- | --- |
| `lista.append(x)` | agrega `x` al final |
| `lista.insert(i, x)` | inserta `x` en la posición `i`, corriendo el resto hacia la derecha |

```python run
fila = ["Ana", "Benja"]
fila.append("Cata")
fila.insert(0, "Diego")
print(fila)
```

`insert(0, x)` pone el elemento al principio, e `insert(len(lista), x)` equivale a `append(x)`.

## Eliminar elementos

| Método | Hace |
| --- | --- |
| `lista.remove(x)` | elimina la **primera aparición** del valor `x` |
| `lista.pop()` | elimina el último elemento y lo devuelve |
| `lista.pop(i)` | elimina el elemento de la posición `i` y lo devuelve |
| `lista.clear()` | deja la lista vacía |

```python run
colores = ["rojo", "verde", "azul", "verde"]
colores.remove("verde")
print(colores)
ultimo = colores.pop()
print("Saqué", ultimo, "y quedó", colores)
```

> [!WARNING]
> `remove(x)` produce un `ValueError` si `x` no está en la lista. Si no estás seguro, revisa antes con `if x in lista:`.

```pip
idea: "`remove` busca por valor y `pop`, por posición. `pop` además te entrega lo que sacó."
question: x es [5, 8, 5]. ¿Cómo queda después de x.remove(5)?
options:
  - "[8]"
  - "[8, 5]"
  - "[5, 8]"
answer: 1
explain: Quita solo la primera aparición.
```

## Buscar y contar

| Método | Devuelve |
| --- | --- |
| `lista.index(x)` | la posición de la primera aparición de `x` (error si no está) |
| `lista.count(x)` | cuántas veces aparece `x` |

```python run
notas = [5.5, 4.0, 6.8, 4.0, 3.2]
print(notas.index(4.0))
print(notas.count(4.0))
```

## Ordenar e invertir

| Método o función | Hace |
| --- | --- |
| `lista.sort()` | ordena la lista de menor a mayor, modificándola |
| `lista.sort(reverse=True)` | ordena de mayor a menor |
| `sorted(lista)` | devuelve una lista **nueva** ordenada, sin tocar la original |
| `lista.reverse()` | invierte el orden de la lista |

```python run
puntajes = [45, 80, 12, 99, 63]
ordenados = sorted(puntajes)
print("Original:", puntajes)
print("Ordenada:", ordenados)
puntajes.sort(reverse=True)
print("Descendente:", puntajes)
```

La diferencia entre `sort` y `sorted` importa: `sort()` cambia la lista y devuelve `None`. Escribir `x = lista.sort()` es un error común que deja `x` en `None`.

## Copiar

`lista.copy()` devuelve una copia independiente. Úsala cuando quieras modificar una lista sin perder la original.

## De una línea de texto a una lista

En los ejercicios vas a ver `linea.split()`. Es un método de los textos que corta una línea en sus palabras y las entrega en una lista: `"agregar pan".split()` da `['agregar', 'pan']`. Lo vas a ver en detalle en el tema de cadenas.

## Listas y funciones

Si una función recibe una lista y la modifica con un método, el cambio se nota afuera, porque la función trabaja sobre la misma lista y no sobre una copia:

```python run
def agregar_iva(precios):
    for i in range(len(precios)):
        precios[i] = round(precios[i] * 1.19)

lista = [1000, 2500]
agregar_iva(lista)
print(lista)
```

Esto pasa porque las listas son mutables. Con números y textos no ocurre: una función no puede cambiar el valor de un `int` que recibió.

```pip
idea: "Si una función cambia la lista que recibió, cambia la tuya: es la misma lista, no una copia."
question: Una función recibe una lista y le agrega un 0 con append, sin return. ¿Se ve el cambio afuera?
options:
  - No, falta el return
  - Sí
  - Solo si la lista se llama igual
answer: 1
explain: append modifica la lista que le pasaste, así que no hace falta devolverla.
```

```quiz
question: ¿Qué contiene x después de x = [3, 1, 2].sort()?
options:
  - "[1, 2, 3]"
  - "None"
  - "[3, 1, 2]"
answer: 1
explain: "sort() ordena la lista en su lugar y devuelve None, así que x queda en None. Para obtener una lista ordenada se usa sorted()."
```
