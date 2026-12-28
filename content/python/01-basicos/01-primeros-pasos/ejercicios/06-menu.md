---
title: El menú del casino
difficulty: facil
minutes: 4
tags:
  - print
  - triples comillas
summary: Muestra un menú de varias líneas con un solo print.
hints:
  - Un texto entre tres comillas puede ocupar varias líneas, y los saltos de línea se muestran tal cual.
  - text: También funciona un texto normal con \n donde va cada salto de línea.
    after: 2
tests:
  - in: ''
    out: |
      Menú del casino
      1. Cazuela de vacuno
      2. Porotos granados
      3. Tallarines con salsa
      Postre: mote con huesillo
---

Muestra el menú del casino **con un solo `print`**:

```output
Menú del casino
1. Cazuela de vacuno
2. Porotos granados
3. Tallarines con salsa
Postre: mote con huesillo
```

<!-- plantilla -->
```python
print()
```

<!-- solucion -->
```python
print("""Menú del casino
1. Cazuela de vacuno
2. Porotos granados
3. Tallarines con salsa
Postre: mote con huesillo""")
```

<!-- explicacion -->
Con tres comillas, el texto se escribe en el código tal como se verá en pantalla, con sus saltos de línea. La alternativa es un texto normal con `\n` en cada salto: `print("Menú del casino\n1. Cazuela de vacuno\n...")`. Las dos dan la misma salida; la primera se lee mejor cuando el texto es largo.

<!-- pasos -->
1. Usa las comillas que permiten escribir un texto de varias líneas.
2. Escribe el menú tal cual, con cada línea en su lugar.
3. Cierra las comillas al final de la última línea.

<!-- ojo -->
Es una sola instrucción para las cinco líneas.

<!-- pregunta -->
```quiz
question: Abres las tres comillas, presionas Enter y recién ahí escribes el menú. ¿Qué cambia?
options:
  - Nada
  - Sale una línea vacía al comienzo
  - Python da un error
answer: 1
explain: Todo lo que está entre las comillas es parte del texto, también ese primer salto de línea.
```
