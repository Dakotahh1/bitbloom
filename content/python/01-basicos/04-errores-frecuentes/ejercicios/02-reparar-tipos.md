---
title: Repara la boleta
difficulty: media
minutes: 8
tags:
  - errores
  - TypeError
  - NameError
summary: El programa de la boleta se cae al ejecutarse. Corrige los errores de tipos y de nombres.
hints:
  - input siempre entrega texto. ¿Se está convirtiendo a número antes de multiplicar?
  - text: Revisa también que cada variable se escriba igual en todas partes, con las mismas mayúsculas.
    after: 2
tests:
  - in: |-
      Cuaderno
      1990
      3
    out: |
      3 x Cuaderno = $5970
  - in: |-
      Lápiz
      350
      10
    out: |
      10 x Lápiz = $3500
  - in: |-
      Mochila
      24990
      1
    hidden: true
    out: |
      1 x Mochila = $24990
---

Este programa lee el nombre de un producto, su precio y la cantidad, y muestra una línea de boleta. Pero al ejecutarlo se detiene con errores.

Corrígelo para que funcione. Con la entrada:

```
Cuaderno
1990
3
```

La salida es:

```output
3 x Cuaderno = $5970
```

<!-- plantilla -->
```python
producto = input()
precio = input()
cantidad = input()

total = precio * Cantidad
print(f"{cantidad} x {producto} = $" + total)
```

<!-- solucion -->
```python
producto = input()
precio = int(input())
cantidad = int(input())

total = precio * cantidad
print(f"{cantidad} x {producto} = ${total}")
```

<!-- explicacion -->
Había tres problemas. `Cantidad` con mayúscula no existe (`NameError`). El precio y la cantidad nunca se convertían a número, así que no se podían multiplicar entre sí (`TypeError`). Y al final se intentaba unir texto con `+` a un número (`TypeError` otra vez). Con la f-string, el total se mete directamente dentro del texto.

<!-- pasos -->
1. Ejecuta el programa y lee la última línea del error.
2. Piensa qué tipo entrega cada lectura y cuáles de esos datos tienen que ser números.
3. Compara los nombres de las variables letra por letra.
4. Muestra el total dentro del mismo texto, sin sumarlo.

<!-- ojo -->
Al arreglar un error puede aparecer otro. Ejecuta de nuevo cada vez.
