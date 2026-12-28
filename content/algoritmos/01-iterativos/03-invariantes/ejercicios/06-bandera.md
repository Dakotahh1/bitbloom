---
title: Tres zonas en una pasada
difficulty: media
minutes: 18
tags:
  - partición
  - invariantes
summary: Separa una lista en menores, iguales y mayores que un pivote, en una sola pasada y sin listas extra.
hints:
  - 'Mantén tres índices. Al comienzo de cada vuelta: a[0..lt−1] < p, a[lt..i−1] == p, a[i..gt] sin revisar y a[gt+1..n−1] > p.'
  - text: 'Si a[i] es mayor que p, intercámbialo con a[gt] y baja gt, pero no avances i: el elemento que llegó desde gt todavía no se ha revisado.'
    after: 2
tests:
  - in: |-
      8 5
      7 5 2 9 5 1 8 3
    out: |
      3 2 1 5 5 8 9 7
      Menores: 3, iguales: 2, mayores: 3
  - in: |-
      5 3
      3 3 3 3 3
    out: |
      3 3 3 3 3
      Menores: 0, iguales: 5, mayores: 0
  - in: |-
      40 5
      3 3 5 4 1 9 1 5 9 1 2 5 4 9 3 7 1 8 9 3 3 2 2 8 7 3 4 9 8 6 9 7 6 1 8 8 7 1 9 5
    hidden: true
    out: |
      3 3 4 1 1 1 1 2 4 1 3 4 1 3 2 3 3 2 5 5 5 5 8 7 9 8 9 8 6 9 7 6 7 8 8 7 9 9 9 9
      Menores: 18, iguales: 4, mayores: 18
  - in: |-
      6 0
      4 1 5 2 6 3
    hidden: true
    out: |
      1 5 2 6 3 4
      Menores: 0, iguales: 0, mayores: 6
  - in: |-
      1 7
      7
    hidden: true
    out: |
      7
      Menores: 0, iguales: 1, mayores: 0
---

Lee `n` y un pivote `p`, y después la lista. Reordénala en su lugar con este algoritmo de tres índices, que deja a la izquierda los menores que `p`, al centro los iguales y a la derecha los mayores:

- Parte con `lt = 0`, `i = 0` y `gt = n − 1`.
- Mientras `i ≤ gt`:
  - si `a[i] < p`, intercambia `a[lt]` con `a[i]` y avanza `lt` e `i`;
  - si `a[i] > p`, intercambia `a[i]` con `a[gt]` y retrocede `gt`;
  - si `a[i] == p`, solo avanza `i`.

Muestra la lista final y cuántos elementos quedaron en cada zona. Con la entrada:

```
8 5
7 5 2 9 5 1 8 3
```

La salida es:

```output
3 2 1 5 5 8 9 7
Menores: 3, iguales: 2, mayores: 3
```

<!-- plantilla -->
```python
n, p = map(int, input().split())
a = list(map(int, input().split()))
```

<!-- solucion -->
```python
n, p = map(int, input().split())
a = list(map(int, input().split()))

lt, i, gt = 0, 0, n - 1
# Invariante: a[:lt] < p, a[lt:i] == p, a[i:gt+1] sin revisar, a[gt+1:] > p
while i <= gt:
    if a[i] < p:
        a[lt], a[i] = a[i], a[lt]
        lt += 1
        i += 1
    elif a[i] > p:
        a[i], a[gt] = a[gt], a[i]
        gt -= 1
    else:
        i += 1

print(*a)
print(f"Menores: {lt}, iguales: {i - lt}, mayores: {n - i}")
```

<!-- explicacion -->
El invariante divide la lista en cuatro zonas: menores, iguales, sin revisar y mayores. Cada vuelta achica la zona sin revisar en uno (avanza i o retrocede gt) y deja el elemento revisado en la zona que le corresponde, así que el ciclo termina después de n vueltas con la zona sin revisar vacía.

El detalle delicado es no avanzar i después del intercambio con gt: lo que llega desde la derecha todavía no se revisó, y saltárselo rompería el invariante. Esta partición en tres es la que usan las versiones de Quicksort que manejan bien los datos con muchos repetidos.

<!-- pasos -->
1. Parte con los tres índices que da el enunciado.
2. Repite mientras quede algo sin revisar entre i y gt.
3. Compara el elemento de i con el pivote, y haz lo que corresponde a cada uno de los tres casos.
4. Al terminar, los menores están antes de lt, los iguales entre lt e i, y el resto son mayores.

<!-- ojo -->
En cada vuelta ocurre uno solo de los tres casos.

<!-- pregunta -->
```quiz
question: Cuando a[i] es mayor que p, se intercambia con a[gt]. ¿Por qué no avanza i?
options:
  - Porque el que llegó a esa posición todavía no se revisa
  - Porque i avanza al final del ciclo
  - Porque ese elemento ya está en su lugar
answer: 0
explain: Viene de la zona sin revisar, así que hay que mirarlo en la vuelta siguiente.
```
