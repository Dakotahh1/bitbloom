---
title: ¿Qué tan parecidas son?
difficulty: media
minutes: 16
tags:
  - programación dinámica
  - LCS
  - secuencias
summary: Mide la similitud entre pares de palabras con su subsecuencia común más larga.
hints:
  - Usa la recurrencia de la lección sobre los prefijos x[:i] e y[:j].
  - text: La similitud es 2 · L / (|x| + |y|), donde L es el largo de la LCS. Muéstrala con dos decimales usando `f"{s:.2f}"`.
    after: 2
tests:
  - in: |-
      3
      ALGORITMO LOGARITMO
      PERRO GATO
      CASA COSA
    out: |
      ALGORITMO y LOGARITMO: 7 en común, similitud 0.78
      PERRO y GATO: 1 en común, similitud 0.22
      CASA y COSA: 3 en común, similitud 0.75
  - in: |-
      2
      ABCDEF FEDCBA
      MAR MAR
    out: |
      ABCDEF y FEDCBA: 1 en común, similitud 0.17
      MAR y MAR: 3 en común, similitud 1.00
  - in: |-
      5
      INVIERNO VERANO
      PROGRAMA PROBLEMA
      ARBOL ROBLE
      XYZ ABC
      SECUENCIA CIENCIAS
    hidden: true
    out: |
      INVIERNO y VERANO: 5 en común, similitud 0.71
      PROGRAMA y PROBLEMA: 5 en común, similitud 0.62
      ARBOL y ROBLE: 3 en común, similitud 0.60
      XYZ y ABC: 0 en común, similitud 0.00
      SECUENCIA y CIENCIAS: 6 en común, similitud 0.71
  - in: |-
      2
      A A
      A B
    hidden: true
    out: |
      A y A: 1 en común, similitud 1.00
      A y B: 0 en común, similitud 0.00
---

La primera línea trae la cantidad de pares de palabras, y después viene un par por línea. Para cada par, muestra el largo de su subsecuencia común más larga y su **similitud**, 2 · L / (|x| + |y|), con dos decimales: vale 1 si las palabras son iguales y 0 si no comparten ninguna letra. Con la entrada:

```
3
ALGORITMO LOGARITMO
PERRO GATO
CASA COSA
```

La salida es:

```output
ALGORITMO y LOGARITMO: 7 en común, similitud 0.78
PERRO y GATO: 1 en común, similitud 0.22
CASA y COSA: 3 en común, similitud 0.75
```

Las palabras tienen a lo más 9 letras.

<!-- plantilla -->
```python
q = int(input())
for _ in range(q):
    x, y = input().split()
```

<!-- solucion -->
```python
def lcs(x, y, i, j):
    if i == 0 or j == 0:
        return 0
    if x[i - 1] == y[j - 1]:
        return lcs(x, y, i - 1, j - 1) + 1
    return max(lcs(x, y, i - 1, j), lcs(x, y, i, j - 1))


q = int(input())
for _ in range(q):
    x, y = input().split()
    largo = lcs(x, y, len(x), len(y))
    similitud = 2 * largo / (len(x) + len(y))
    print(f"{x} y {y}: {largo} en común, similitud {similitud:.2f}")
```

<!-- explicacion -->
La LCS mide cuántos caracteres se pueden emparejar en el mismo orden, y dividir por el largo promedio la convierte en un número entre 0 y 1 que se puede comparar entre pares de distinto largo. Es la misma idea que usan los programas que comparan versiones de un archivo, línea por línea en vez de letra por letra.

«ABCDEF» y «FEDCBA» tienen las mismas letras, pero en orden inverso: solo se puede emparejar una. La subsecuencia exige respetar el orden.

<!-- pasos -->
1. Compara las dos palabras desde el final.
2. Si las últimas letras son iguales, suma una y sigue con las dos palabras sin esa letra.
3. Si son distintas, prueba quitando la última de una, y después la de la otra. Quédate con lo mejor.
4. Si una de las dos está vacía, no hay nada en común.
5. Con ese largo calcula la similitud, y muéstrala con dos decimales.

<!-- ojo -->
No basta con que las palabras tengan las mismas letras: también cuenta el orden.
