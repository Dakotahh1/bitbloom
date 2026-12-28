---
title: Promedio hasta el cero
difficulty: facil
minutes: 10
tags:
  - while
  - centinela
  - acumulador
summary: Lee notas hasta que llegue un 0 y muestra cuántas fueron, su promedio y la más alta.
hints:
  - Lee la primera nota antes del ciclo y la siguiente al final de cada vuelta.
  - text: Para la nota más alta, guarda la mayor vista hasta ahora y compárala con cada nota nueva.
    after: 2
  - text: Si la primera nota ya es 0, no hay notas. Revísalo antes de dividir.
    after: 3
tests:
  - in: |-
      5.5
      6.0
      4.2
      0
    out: |
      Notas: 3
      Promedio: 5.2
      Mayor: 6.0
  - in: '0'
    out: |
      Sin notas
  - in: |-
      7.0
      0
    hidden: true
    out: |
      Notas: 1
      Promedio: 7.0
      Mayor: 7.0
  - in: |-
      3.9
      2.5
      6.8
      6.8
      5.1
      0
    hidden: true
    out: |
      Notas: 5
      Promedio: 5.0
      Mayor: 6.8
---

Lee notas, una por línea, hasta que se ingrese `0`. Al terminar, muestra cuántas notas se ingresaron, el promedio con un decimal y la nota más alta con un decimal. Si no se ingresó ninguna nota, muestra solo `Sin notas`.

Con la entrada:

```
5.5
6.0
4.2
0
```

La salida es:

```output
Notas: 3
Promedio: 5.2
Mayor: 6.0
```

<!-- plantilla -->
```python
nota = float(input())

```

<!-- solucion -->
```python
cantidad = 0
suma = 0
mayor = 0

nota = float(input())
while nota != 0:
    cantidad += 1
    suma += nota
    if nota > mayor:
        mayor = nota
    nota = float(input())

if cantidad == 0:
    print("Sin notas")
else:
    print(f"Notas: {cantidad}")
    print(f"Promedio: {suma / cantidad:.1f}")
    print(f"Mayor: {mayor:.1f}")
```

<!-- explicacion -->
El programa combina un contador, un acumulador y una variable que recuerda el máximo. Como las notas válidas siempre son positivas, `mayor` puede partir en 0. Antes de dividir se revisa que haya al menos una nota.

<!-- pasos -->
1. Lee la primera nota antes del ciclo.
2. Mientras no sea 0, cuéntala, súmala y compárala con la mayor que llevas.
3. Al final de cada vuelta, lee la nota siguiente.
4. Al terminar, revisa si hubo alguna antes de calcular el promedio.

<!-- ojo -->
El 0 no es una nota: ni se cuenta ni se promedia.
