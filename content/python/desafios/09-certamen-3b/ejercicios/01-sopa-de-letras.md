---
title: Sopa de letras
difficulty: dificil
minutes: 35
tags:
  - cadenas
  - listas
  - find
summary: Busca palabras en una sopa de letras en las cuatro direcciones.
tests:
  - in: |-
      5
      PERROXQ
      ASOLZLR
      TAMORUA
      ORANANM
      QESOLAT
      5
      PERRO
      ROMA
      LUNA
      MAR
      GATO
    out: |
      PERRO: fila 1, columna 1, hacia la derecha
      ROMA: fila 3, columna 5, hacia la izquierda
      LUNA: fila 2, columna 6, hacia abajo
      MAR: fila 4, columna 7, hacia arriba
      GATO: no está
  - in: |-
      3
      OSO
      SOL
      ASA
      3
      OSO
      SOL
      LOS
    out: |
      OSO: fila 1, columna 1, hacia la derecha
      SOL: fila 2, columna 1, hacia la derecha
      LOS: fila 2, columna 3, hacia la izquierda
  - in: |-
      5
      PERROXQ
      ASOLZLR
      TAMORUA
      ORANANM
      QESOLAT
      4
      SOL
      ANA
      PATO
      RAMO
    hidden: true
    out: |
      SOL: fila 2, columna 2, hacia la derecha
      ANA: fila 4, columna 3, hacia la derecha
      PATO: fila 1, columna 1, hacia abajo
      RAMO: no está
  - in: |-
      4
      ABCD
      EFGH
      IJKL
      MNOP
      6
      AEIM
      PLHD
      DCBA
      FGH
      KO
      AFKP
    hidden: true
    out: |
      AEIM: fila 1, columna 1, hacia abajo
      PLHD: fila 4, columna 4, hacia arriba
      DCBA: fila 1, columna 4, hacia la izquierda
      FGH: fila 2, columna 2, hacia la derecha
      KO: fila 3, columna 3, hacia abajo
      AFKP: no está
  - in: |-
      2
      XYX
      YXY
      2
      XY
      YY
    hidden: true
    out: |
      XY: fila 1, columna 1, hacia la derecha
      YY: no está
---

Una sopa de letras tiene `f` filas del mismo largo. Cada palabra puede estar escrita hacia la derecha, hacia la izquierda, hacia abajo o hacia arriba.

Lee `f` y las `f` filas, después la cantidad de palabras `p` y las `p` palabras, una por línea. Para cada palabra, muestra la fila y la columna (desde 1) de su primera letra y la dirección en que se lee, o que no está.

Si una palabra aparece más de una vez, informa la primera que encuentres buscando en este orden: hacia la derecha, hacia la izquierda, hacia abajo y hacia arriba, y en cada dirección, de la primera fila a la última (o de la primera columna a la última).

Con la entrada:

```
5
PERROXQ
ASOLZLR
TAMORUA
ORANANM
QESOLAT
5
PERRO
ROMA
LUNA
MAR
GATO
```

La salida es:

```output
PERRO: fila 1, columna 1, hacia la derecha
ROMA: fila 3, columna 5, hacia la izquierda
LUNA: fila 2, columna 6, hacia abajo
MAR: fila 4, columna 7, hacia arriba
GATO: no está
```

<!-- plantilla -->
```python
f = int(input())
filas = []
for i in range(f):
    filas.append(input())

```

<!-- solucion -->
```python
def buscar(lineas, texto):
    for i in range(len(lineas)):
        pos = lineas[i].find(texto)
        if pos != -1:
            return (i, pos)
    return (-1, -1)


f = int(input())
filas = []
for i in range(f):
    filas.append(input())

columnas = []
for j in range(len(filas[0])):
    columna = ""
    for i in range(f):
        columna += filas[i][j]
    columnas.append(columna)

p = int(input())
for k in range(p):
    palabra = input()
    al_reves = palabra[::-1]
    largo = len(palabra)
    derecha = buscar(filas, palabra)
    izquierda = buscar(filas, al_reves)
    abajo = buscar(columnas, palabra)
    arriba = buscar(columnas, al_reves)
    if derecha[0] != -1:
        print(f"{palabra}: fila {derecha[0] + 1}, columna {derecha[1] + 1}, hacia la derecha")
    elif izquierda[0] != -1:
        print(f"{palabra}: fila {izquierda[0] + 1}, columna {izquierda[1] + largo}, hacia la izquierda")
    elif abajo[0] != -1:
        print(f"{palabra}: fila {abajo[1] + 1}, columna {abajo[0] + 1}, hacia abajo")
    elif arriba[0] != -1:
        print(f"{palabra}: fila {arriba[1] + largo}, columna {arriba[0] + 1}, hacia arriba")
    else:
        print(f"{palabra}: no está")
```

<!-- explicacion -->
Armar una lista con las columnas como textos permite buscar hacia abajo igual que en las filas, con `find`. Buscar la palabra al revés (`palabra[::-1]`) cubre las direcciones hacia la izquierda y hacia arriba; solo hay que corregir dónde queda su primera letra, que está al final de lo encontrado.
