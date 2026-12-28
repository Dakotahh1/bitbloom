---
title: ¿En qué cuadrante está?
difficulty: facil
minutes: 7
tags:
  - if
  - and
summary: Ubica un punto del plano en su cuadrante o en uno de los ejes.
hints:
  - Revisa primero los casos en que alguna coordenada es 0, que no pertenecen a ningún cuadrante.
  - text: Para los cuadrantes, combina las dos condiciones con and, como x > 0 and y > 0.
    after: 2
tests:
  - in: |-
      3
      4
    out: |
      Primer cuadrante
  - in: |-
      5
      0
    out: |
      Sobre el eje X
  - in: |-
      -2
      5
    hidden: true
    out: |
      Segundo cuadrante
  - in: |-
      -1
      -1
    hidden: true
    out: |
      Tercer cuadrante
  - in: |-
      7
      -3
    hidden: true
    out: |
      Cuarto cuadrante
  - in: |-
      0
      -8
    hidden: true
    out: |
      Sobre el eje Y
  - in: |-
      0
      0
    hidden: true
    out: |
      Origen
---

Lee las coordenadas `x` e `y` de un punto, dos enteros en líneas separadas. Muestra en qué cuadrante está: `Primer cuadrante`, `Segundo cuadrante`, `Tercer cuadrante` o `Cuarto cuadrante`. Un punto con alguna coordenada 0 no está en ningún cuadrante: en ese caso muestra `Sobre el eje X`, `Sobre el eje Y` u `Origen`.

| Cuadrante | x | y |
| --- | --- | --- |
| Primero | positivo | positivo |
| Segundo | negativo | positivo |
| Tercero | negativo | negativo |
| Cuarto | positivo | negativo |

Con la entrada:

```
5
0
```

La salida es:

```output
Sobre el eje X
```

<!-- plantilla -->
```python
x = int(input())
y = int(input())
```

<!-- solucion -->
```python
x = int(input())
y = int(input())
if x == 0 and y == 0:
    print("Origen")
elif y == 0:
    print("Sobre el eje X")
elif x == 0:
    print("Sobre el eje Y")
elif x > 0 and y > 0:
    print("Primer cuadrante")
elif x < 0 and y > 0:
    print("Segundo cuadrante")
elif x < 0:
    print("Tercer cuadrante")
else:
    print("Cuarto cuadrante")
```

<!-- explicacion -->
El orden de las preguntas importa. El origen va primero, porque también cumple `y == 0` y `x == 0`. Después de los ejes, ya se sabe que ninguna coordenada es 0, y por eso el `elif x < 0` puede concluir que es el tercer cuadrante: si `y` fuera positivo, el `elif` anterior ya lo habría atrapado.

<!-- pasos -->
1. Revisa primero si el punto es el origen.
2. Después, si está sobre alguno de los ejes.
3. Si no, mira los signos de las dos coordenadas.

<!-- ojo -->
Los ejes y el origen no son parte de ningún cuadrante.

<!-- pregunta -->
```quiz
question: ¿Qué se muestra para un punto con x en 0 e y en 3?
options:
  - Sobre el eje X
  - Sobre el eje Y
  - Primer cuadrante
answer: 1
explain: Con x en 0 el punto está en la recta vertical, que es el eje Y.
```
