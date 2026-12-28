---
title: Los tres mejores puntajes
difficulty: facil
minutes: 6
tags:
  - split
  - sort
summary: Lee puntajes de una sola línea, ordénalos de mayor a menor y muestra los tres primeros.
hints:
  - input().split() corta la línea en una lista de textos. Convierte cada uno con int antes de guardarlo.
  - text: Con sort(reverse=True) la lista queda de mayor a menor.
    after: 2
  - text: Si hay menos de tres puntajes, muestra los que haya. min(3, len(puntajes)) te da cuántos mostrar.
    after: 3
tests:
  - in: 45 98 72 88 60
    out: |
      Lugar 1: 98
      Lugar 2: 88
      Lugar 3: 72
  - in: 10 20
    out: |
      Lugar 1: 20
      Lugar 2: 10
  - in: '7'
    hidden: true
    out: |
      Lugar 1: 7
  - in: 50 50 40 50
    hidden: true
    out: |
      Lugar 1: 50
      Lugar 2: 50
      Lugar 3: 50
---

Lee en una sola línea los puntajes de un juego, separados por espacios, y muestra los tres más altos de mayor a menor. Si hay menos de tres, muestra todos.

Con la entrada `45 98 72 88 60`:

```output
Lugar 1: 98
Lugar 2: 88
Lugar 3: 72
```

<!-- plantilla -->
```python
linea = input()
```

<!-- solucion -->
```python
puntajes = []
for texto in input().split():
    puntajes.append(int(texto))
puntajes.sort(reverse=True)
for i in range(min(3, len(puntajes))):
    print(f"Lugar {i + 1}: {puntajes[i]}")
```

<!-- explicacion -->
`split()` entrega textos, como `'45'` y `'98'`; si se ordenaran así, `'7'` quedaría antes que `'60'`, porque los textos se comparan carácter por carácter. Por eso cada puntaje se convierte a `int` antes de guardarlo. `min(3, len(puntajes))` evita pedir una posición que no existe cuando hay menos de tres puntajes.

<!-- pasos -->
1. Separa la línea y convierte cada texto en un número.
2. Ordena la lista de mayor a menor.
3. Muestra los tres primeros con su lugar.
4. Si hay menos de tres, detente cuando se acaben.

<!-- ojo -->
Si no los conviertes se ordenan como textos, y el 9 le gana al 10.
