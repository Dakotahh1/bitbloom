---
title: Pirámide de asteriscos
difficulty: media
minutes: 12
tags:
  - for
  - multiplicación de textos
summary: Dibuja una pirámide centrada de n pisos con asteriscos.
hints:
  - En la fila f (contando desde 1) hay n - f espacios y 2 * f - 1 asteriscos.
  - text: En Python, multiplicar un texto lo repite. " " * 3 es "   " y "*" * 5 es "*****".
    after: 2
tests:
  - in: '4'
    out: |2
         *
        ***
       *****
      *******
  - in: '1'
    out: |
      *
  - in: '6'
    hidden: true
    out: |2
           *
          ***
         *****
        *******
       *********
      ***********
---

Lee un entero `n` (entre 1 y 20) y dibuja una pirámide de `n` pisos. Cada piso va centrado con espacios a la izquierda, sin espacios después del último asterisco.

Con la entrada `4`:

```output
   *
  ***
 *****
*******
```

<!-- plantilla -->
```python
n = int(input())

```

<!-- solucion -->
```python
n = int(input())
for f in range(1, n + 1):
    print(" " * (n - f) + "*" * (2 * f - 1))
```

<!-- explicacion -->
En C esto necesita dos ciclos internos. En Python, la multiplicación de textos arma cada fila en una sola expresión. Lo importante sigue siendo lo mismo: descubrir cuántos espacios y cuántos asteriscos lleva la fila `f`.
