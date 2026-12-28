---
title: for y range
minutes: 14
---

Cuando sabes cuántas veces quieres repetir algo, el ciclo `for` es más directo que `while`. Se combina con `range`, que genera una secuencia de números:

```python run
for i in range(5):
    print("Vuelta", i)
```

`for i in range(5)` significa: "para cada número `i` de la secuencia 0, 1, 2, 3, 4, ejecuta el bloque". En cada vuelta, `i` toma el siguiente valor. No hace falta inicializarla ni sumarle 1: el `for` se encarga.

## Las formas de range

| Escribes | Genera |
| --- | --- |
| `range(5)` | 0, 1, 2, 3, 4 |
| `range(1, 6)` | 1, 2, 3, 4, 5 |
| `range(0, 20, 5)` | 0, 5, 10, 15 |
| `range(10, 0, -2)` | 10, 8, 6, 4, 2 |

La regla clave: **el último número nunca se incluye**. `range(1, 6)` llega hasta el 5. Para contar del 1 al `n` se escribe `range(1, n + 1)`.

```pip
idea: "`range` nunca incluye el último número. Para llegar hasta `n` se escribe `n + 1`."
question: ¿Cuántas vueltas da un ciclo con range(1, 10)?
options:
  - "9"
  - "10"
  - "11"
answer: 0
explain: Va del 1 al 9. El 10 queda fuera.
```

```python run
n = 5
factorial = 1
for i in range(1, n + 1):
    factorial *= i
print(f"{n}! = {factorial}")
```

## Recorrer un texto

`for` también puede recorrer los caracteres de un texto, uno por uno:

```python run
palabra = "Valparaíso"
vocales = 0
for letra in palabra:
    if letra in "aeiouáéíóú":
        vocales += 1
print(palabra, "tiene", vocales, "vocales")
```

Más adelante vas a usar `for` de la misma forma para recorrer listas.

## break y continue

- `break` termina el ciclo de inmediato.
- `continue` salta lo que queda de la vuelta actual y pasa a la siguiente.

```python run
for i in range(1, 11):
    if i % 3 == 0:
        continue
    print(i, end=" ")
print()
```

## Ciclos anidados

Un ciclo dentro de otro: por cada vuelta del externo, el interno da todas sus vueltas.

```python run
for fila in range(1, 4):
    for col in range(1, 6):
        print(fila * col, end="\t")
    print()
```

`end="\t"` separa los números con tabulaciones, y el `print()` vacío del final de cada fila hace el salto de línea.

```pip
idea: En un ciclo anidado, el de adentro da todas sus vueltas por cada vuelta del de afuera.
question: El de afuera da 3 vueltas y el de adentro, 5. ¿Cuántas veces se ejecuta el bloque de adentro?
options:
  - "5"
  - "8"
  - "15"
answer: 2
explain: Son 5 por cada una de las 3 de afuera.
```

> [!TIP]
> ¿`for` o `while`? Si puedes decir de antemano cuántas vueltas son ("del 1 al n", "cada letra del texto"), usa `for`. Si depende de algo que pasa durante el ciclo ("hasta que el usuario escriba 0"), usa `while`.

```quiz
question: ¿Qué números genera range(2, 10, 3)?
options:
  - "2, 5, 8"
  - "2, 5, 8, 11"
  - "3, 6, 9"
answer: 0
explain: "Parte en 2 y avanza de 3 en 3: 2, 5, 8. El siguiente sería 11, que ya no es menor que 10."
```
