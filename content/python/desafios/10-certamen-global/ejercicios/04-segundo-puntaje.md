---
title: El segundo puntaje
difficulty: media
minutes: 12
tags:
  - listas
  - max
  - split
summary: Encuentra el mayor y el segundo mayor puntaje, y en qué posiciones aparecen.
tests:
  - in: |-
      70 95 88 60 95
    out: |
      Primero: 95
      Posiciones: 2 5
      Segundo: 88
      Posiciones: 3
  - in: |-
      50 50 50
    out: |
      Primero: 50
      Posiciones: 1 2 3
      No hay segundo puntaje
  - in: |-
      -5 -2 -9 -2
    hidden: true
    out: |
      Primero: -2
      Posiciones: 2 4
      Segundo: -5
      Posiciones: 1
  - in: |-
      7
    hidden: true
    out: |
      Primero: 7
      Posiciones: 1
      No hay segundo puntaje
  - in: |-
      1 2 3 4 5 6 7 8 9 10 9
    hidden: true
    out: |
      Primero: 10
      Posiciones: 10
      Segundo: 9
      Posiciones: 9 11
---

Lee en una línea los puntajes de un concurso, separados por espacios. Muestra el puntaje más alto y las posiciones (desde 1) donde aparece. Después, lo mismo para el segundo puntaje más alto, que debe ser distinto del primero. Si todos los puntajes son iguales, en lugar del segundo muestra `No hay segundo puntaje`.

Con la entrada:

```
70 95 88 60 95
```

La salida es:

```output
Primero: 95
Posiciones: 2 5
Segundo: 88
Posiciones: 3
```

Y con la entrada:

```
50 50 50
```

La salida es:

```output
Primero: 50
Posiciones: 1 2 3
No hay segundo puntaje
```

<!-- plantilla -->
```python
linea = input()

```

<!-- solucion -->
```python
def posiciones(lista, valor):
    texto = ""
    for i in range(len(lista)):
        if lista[i] == valor:
            texto += " " + str(i + 1)
    return texto.strip()


puntajes = []
for parte in input().split():
    puntajes.append(int(parte))

primero = max(puntajes)
print(f"Primero: {primero}")
print(f"Posiciones: {posiciones(puntajes, primero)}")

otros = []
for p in puntajes:
    if p != primero:
        otros.append(p)
if len(otros) == 0:
    print("No hay segundo puntaje")
else:
    segundo = max(otros)
    print(f"Segundo: {segundo}")
    print(f"Posiciones: {posiciones(puntajes, segundo)}")
```

<!-- explicacion -->
El segundo puntaje es el mayor de los que no son el primero, así que basta armar esa lista y usar `max` otra vez. Si queda vacía, todos los puntajes eran iguales. La función `posiciones` sirve para los dos casos.
