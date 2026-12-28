---
title: ¿Está cargado el dado?
difficulty: media
minutes: 10
tags:
  - listas
  - frecuencias
summary: Cuenta cuántas veces salió cada cara de un dado y encuentra la más frecuente.
hints:
  - Crea una lista de contadores con [0] * 7 y usa cada resultado como índice.
  - text: Para la más frecuente, recorre las caras de la 1 a la 6 quedándote con la de mayor contador. Usa > para que en un empate gane la menor.
    after: 2
tests:
  - in: |-
      10
      3
      6
      6
      2
      6
      1
      3
      6
      4
      5
    out: |
      1: 1
      2: 1
      3: 2
      4: 1
      5: 1
      6: 4
      Más frecuente: 6
  - in: |-
      3
      1
      2
      3
    out: |
      1: 1
      2: 1
      3: 1
      4: 0
      5: 0
      6: 0
      Más frecuente: 1
  - in: |-
      12
      5
      5
      4
      4
      2
      2
      5
      4
      1
      1
      6
      3
    hidden: true
    out: |
      1: 2
      2: 2
      3: 1
      4: 3
      5: 3
      6: 1
      Más frecuente: 4
---

Lee la cantidad de lanzamientos `n` y después los `n` resultados de un dado, uno por línea (cada uno entre 1 y 6). Muestra cuántas veces salió cada cara y, al final, la cara que más salió. Si hay empate, muestra la menor.

Con la entrada `10` seguida de `3 6 6 2 6 1 3 6 4 5` (un número por línea), la salida es:

```output
1: 1
2: 1
3: 2
4: 1
5: 1
6: 4
Más frecuente: 6
```

<!-- plantilla -->
```python
n = int(input())

```

<!-- solucion -->
```python
n = int(input())
veces = [0] * 7
for i in range(n):
    cara = int(input())
    veces[cara] += 1

mas_frecuente = 1
for cara in range(1, 7):
    print(f"{cara}: {veces[cara]}")
    if veces[cara] > veces[mas_frecuente]:
        mas_frecuente = cara
print(f"Más frecuente: {mas_frecuente}")
```

<!-- explicacion -->
No hace falta guardar los lanzamientos, solo cuántas veces apareció cada cara. Usar el resultado como índice (`veces[cara] += 1`) evita escribir seis condiciones. La posición 0 de la lista simplemente no se usa.

<!-- pasos -->
1. Parte con una lista de ceros que tenga un lugar para cada cara.
2. Por cada lanzamiento, súmale uno al lugar de esa cara.
3. Recorre las caras en orden y muestra cuántas veces salió cada una.
4. Guarda la que lleva más, y cámbiala solo si otra la supera.

<!-- ojo -->
Las caras que nunca salieron también se muestran.

<!-- pregunta -->
```quiz
question: En cuatro lanzamientos salen 5, 2, 2 y 5. ¿Cuál se muestra como la más frecuente?
options:
  - "2"
  - "5"
  - Las dos
answer: 0
explain: Las dos salieron dos veces, y en un empate se muestra la menor.
```
