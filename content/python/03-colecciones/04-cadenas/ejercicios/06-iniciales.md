---
title: Las iniciales
difficulty: facil
minutes: 6
tags:
  - split
  - upper
summary: Arma las iniciales de un nombre completo, en mayúsculas y separadas por puntos.
hints:
  - split() sin argumentos corta por los espacios y no deja palabras vacías, aunque haya varios espacios seguidos.
  - text: La inicial de una palabra es palabra[0]. upper() la pasa a mayúscula.
    after: 2
tests:
  - in: Ana María Pérez Soto
    out: |
      A.M.P.S.
  - in: juan carlos bodoque
    out: |
      J.C.B.
  - in: '  Pedro   Pablo  '
    hidden: true
    out: |
      P.P.
  - in: x
    hidden: true
    out: |
      X.
  - in: ñuñoa vidal
    hidden: true
    out: |
      Ñ.V.
---

Lee un nombre completo y muestra sus iniciales en mayúscula, cada una seguida de un punto. El nombre puede tener espacios de más.

Con la entrada `juan carlos bodoque`:

```output
J.C.B.
```

<!-- plantilla -->
```python
nombre = input()
```

<!-- solucion -->
```python
nombre = input()
iniciales = ""
for palabra in nombre.split():
    iniciales += palabra[0].upper() + "."
print(iniciales)
```

<!-- explicacion -->
`split()` sin argumentos trata cualquier cantidad de espacios como un solo separador e ignora los del comienzo y del final, así que nunca entrega palabras vacías. Eso importa, porque pedir `palabra[0]` a un texto vacío daría un `IndexError`. `upper()` también funciona con letras como la ñ.

<!-- pasos -->
1. Separa el nombre en palabras.
2. De cada una toma la primera letra y pásala a mayúscula.
3. Agrégala al resultado, seguida de un punto.

<!-- ojo -->
Los espacios de más no son palabras.
