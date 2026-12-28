---
title: Contar vocales
difficulty: facil
minutes: 6
tags:
  - cadenas
  - for
summary: Lee una frase y cuenta sus vocales, con o sin tilde, mayúsculas o minúsculas.
hints:
  - Recorre la frase con for y pregunta si cada carácter, pasado a minúscula, está en "aeiouáéíóú".
tests:
  - in: Hola Mundo
    out: |
      Vocales: 4
  - in: xyz
    out: |
      Vocales: 0
  - in: AEIOU aeiou
    hidden: true
    out: |
      Vocales: 10
  - in: Él estudió en la Católica de Valparaíso
    hidden: true
    out: |
      Vocales: 17
---

Lee una línea de texto y muestra cuántas vocales tiene. Cuentan las mayúsculas, las minúsculas y las vocales con tilde.

Con la entrada `Hola Mundo`:

```output
Vocales: 4
```

<!-- plantilla -->
```python
frase = input()

```

<!-- solucion -->
```python
frase = input()
vocales = 0
for c in frase:
    if c.lower() in "aeiouáéíóú":
        vocales += 1
print(f"Vocales: {vocales}")
```

<!-- explicacion -->
En Python, las letras con tilde son un carácter más, así que se pueden incluir en el texto de vocales sin problema. En C esto era más complicado, porque ocupan dos `char`. Pasar cada carácter a minúscula reduce las comparaciones a la mitad.

<!-- pasos -->
1. Recorre el texto letra por letra.
2. Pasa cada una a minúscula y mira si está entre las vocales.
3. Si está, cuéntala.

<!-- ojo -->
Las vocales con tilde también cuentan.

<!-- pregunta -->
```quiz
question: ¿Cuántas vocales tiene «ÁRBOL alto»?
options:
  - "2"
  - "3"
  - "4"
answer: 2
explain: "Son Á, O, a y o: cuentan las mayúsculas y las que llevan tilde."
```
