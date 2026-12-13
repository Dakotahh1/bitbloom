---
title: Asientos del bus
difficulty: media
minutes: 30
tags:
  - listas
  - validación
  - split
summary: Procesa reservas de asientos, muestra el mapa del bus y busca asientos juntos para un grupo.
tests:
  - in: |-
      10
      6
      R 3
      R 4
      R 3
      L 7
      R 11
      R 9
      3
    out: |
      Asiento 3 ya está ocupado
      Asiento 7 ya estaba libre
      Asiento 11 no existe
      __XX____X_
      Libres: 7
      Grupo de 3: asientos 5 a 7
  - in: |-
      4
      5
      R 1
      R 2
      R 3
      R 4
      L 2
      2
    out: |
      X_XX
      Libres: 1
      Grupo de 2: no hay asientos juntos
  - in: |-
      5
      0
      5
    hidden: true
    out: |
      _____
      Libres: 5
      Grupo de 5: asientos 1 a 5
  - in: |-
      8
      7
      R 0
      L 8
      R 8
      R 1
      L 1
      R 2
      R 5
      2
    hidden: true
    out: |
      Asiento 0 no existe
      Asiento 8 ya estaba libre
      _X__X__X
      Libres: 5
      Grupo de 2: asientos 3 a 4
  - in: |-
      3
      3
      R 1
      R 2
      R 3
      1
    hidden: true
    out: |
      XXX
      Libres: 0
      Grupo de 1: no hay asientos juntos
  - in: |-
      12
      4
      R 6
      R 6
      L 6
      L 6
      12
    hidden: true
    out: |
      Asiento 6 ya está ocupado
      Asiento 6 ya estaba libre
      ____________
      Libres: 12
      Grupo de 12: asientos 1 a 12
---

Un bus tiene `n` asientos numerados del 1 al `n`, todos libres al comenzar. La boletería recibe dos tipos de operaciones: `R s` reserva el asiento `s` y `L s` lo libera.

Lee `n`, la cantidad de operaciones `k` y las `k` operaciones, una por línea. Cuando una operación no se puede hacer, muestra por qué y sigue con la siguiente:

- `Asiento s no existe` si `s` no está entre 1 y `n`.
- `Asiento s ya está ocupado` al reservar un asiento ocupado.
- `Asiento s ya estaba libre` al liberar un asiento libre.

Después muestra el mapa del bus, con `X` para cada asiento ocupado y `_` para cada libre, y cuántos asientos quedan libres. Por último, lee el tamaño `g` de un grupo que quiere viajar junto y muestra los primeros `g` asientos libres seguidos, o `Grupo de g: no hay asientos juntos` si no los hay.

Con la entrada:

```
10
6
R 3
R 4
R 3
L 7
R 11
R 9
3
```

La salida es:

```output
Asiento 3 ya está ocupado
Asiento 7 ya estaba libre
Asiento 11 no existe
__XX____X_
Libres: 7
Grupo de 3: asientos 5 a 7
```

Y con la entrada:

```
4
5
R 1
R 2
R 3
R 4
L 2
2
```

La salida es:

```output
X_XX
Libres: 1
Grupo de 2: no hay asientos juntos
```

<!-- plantilla -->
```python
n = int(input())

```

<!-- solucion -->
```python
n = int(input())
ocupado = []
for i in range(n):
    ocupado.append(False)

k = int(input())
for i in range(k):
    partes = input().split()
    tipo = partes[0]
    s = int(partes[1])
    if s < 1 or s > n:
        print(f"Asiento {s} no existe")
    elif tipo == "R":
        if ocupado[s - 1]:
            print(f"Asiento {s} ya está ocupado")
        else:
            ocupado[s - 1] = True
    else:
        if ocupado[s - 1]:
            ocupado[s - 1] = False
        else:
            print(f"Asiento {s} ya estaba libre")

mapa = ""
libres = 0
for estado in ocupado:
    if estado:
        mapa += "X"
    else:
        mapa += "_"
        libres += 1
print(mapa)
print(f"Libres: {libres}")

g = int(input())
seguidos = 0
inicio = 0
for i in range(n):
    if ocupado[i]:
        seguidos = 0
    else:
        seguidos += 1
        if seguidos == g:
            inicio = i - g + 2
            break
if inicio > 0:
    print(f"Grupo de {g}: asientos {inicio} a {inicio + g - 1}")
else:
    print(f"Grupo de {g}: no hay asientos juntos")
```

<!-- explicacion -->
Una lista de `True` y `False` guarda el estado de cada asiento, y el asiento `s` está en la posición `s - 1`. Antes de mirar la lista hay que revisar que `s` exista: con `s = 0`, `ocupado[s - 1]` miraría el último asiento sin dar error. Para el grupo se cuenta cuántos asientos libres van seguidos; al llegar a `g`, el tramo empezó `g - 1` asientos antes.
