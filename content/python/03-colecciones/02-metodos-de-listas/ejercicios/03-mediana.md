---
title: La mediana
difficulty: media
minutes: 10
tags:
  - sort
  - listas
summary: Ordena los datos y calcula la mediana, con cantidad par o impar de datos.
hints:
  - Ordena la lista con sort(). La mediana es el valor del centro.
  - text: Si n es impar, es lista[n // 2]. Si es par, es el promedio de lista[n // 2 - 1] y lista[n // 2].
    after: 2
tests:
  - in: |-
      5
      7
      3
      9
      1
      5
    out: |
      [1, 3, 5, 7, 9]
      Mediana: 5.0
  - in: |-
      6
      10
      2
      8
      4
      6
      12
    out: |
      [2, 4, 6, 8, 10, 12]
      Mediana: 7.0
  - in: |-
      1
      42
    hidden: true
    out: |
      [42]
      Mediana: 42.0
  - in: |-
      4
      5
      6
      1
      2
    hidden: true
    out: |
      [1, 2, 5, 6]
      Mediana: 3.5
---

La mediana es el valor que queda al centro cuando los datos se ordenan. Si la cantidad de datos es par, hay dos valores centrales y la mediana es su promedio.

Lee `n` y `n` enteros (uno por línea). Muestra la lista ordenada y la mediana con un decimal.

Con la entrada `5` seguida de `7 3 9 1 5` (uno por línea), la salida es:

```output
[1, 3, 5, 7, 9]
Mediana: 5.0
```

<!-- plantilla -->
```python
n = int(input())
datos = []
for i in range(n):
    datos.append(int(input()))

```

<!-- solucion -->
```python
n = int(input())
datos = []
for i in range(n):
    datos.append(int(input()))

datos.sort()
if n % 2 == 1:
    mediana = datos[n // 2]
else:
    mediana = (datos[n // 2 - 1] + datos[n // 2]) / 2

print(datos)
print(f"Mediana: {mediana:.1f}")
```

<!-- explicacion -->
Con `sort()` la lista queda ordenada en una línea; en C tuviste que escribir el algoritmo de selección. Para 5 datos, `n // 2` es 2, el tercer elemento. Para 6, los centrales son los índices 2 y 3.

<!-- pasos -->
1. Ordena la lista.
2. Si la cantidad es impar, la mediana es el valor del centro.
3. Si es par, es el promedio de los dos del centro.
4. Muestra la lista ordenada y la mediana con un decimal.

<!-- ojo -->
El centro se busca en la lista ordenada, no en el orden en que llegaron.
