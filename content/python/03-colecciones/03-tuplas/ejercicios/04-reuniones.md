---
title: Choques de horario
difficulty: dificil
minutes: 20
tags:
  - tuplas
  - sort
summary: Ordena una agenda de reuniones y detecta las que se topan entre sí.
hints:
  - Convierte cada hora a minutos desde la medianoche (horas * 60 + minutos) y guarda cada reunión como una tupla (inicio, fin).
  - text: Ordena la lista. Como las tuplas se comparan por su primer elemento, quedan ordenadas por hora de inicio.
    after: 2
  - text: Dos reuniones seguidas chocan si la segunda empieza antes de que termine la primera. Para mostrar una hora, usa // 60 y % 60 con el formato :02d.
    after: 3
tests:
  - in: |-
      4
      10 0 11 0
      9 30 10 15
      13 0 14 30
      14 0 15 0
    out: |
      09:30-10:15
      10:00-11:00
      13:00-14:30
      14:00-15:00
      Choque: 09:30-10:15 con 10:00-11:00
      Choque: 13:00-14:30 con 14:00-15:00
  - in: |-
      2
      8 0 9 0
      9 0 10 0
    out: |
      08:00-09:00
      09:00-10:00
      Sin choques
  - in: |-
      3
      16 45 17 30
      7 5 8 0
      17 0 18 10
    hidden: true
    out: |
      07:05-08:00
      16:45-17:30
      17:00-18:10
      Choque: 16:45-17:30 con 17:00-18:10
  - in: |-
      1
      12 0 13 0
    hidden: true
    out: |
      12:00-13:00
      Sin choques
---

Una agenda tiene `n` reuniones. Cada una se describe en una línea con cuatro enteros: la hora y los minutos de inicio, y la hora y los minutos de término. Por ejemplo, `9 30 10 15` es una reunión de 9:30 a 10:15.

Muestra las reuniones ordenadas por hora de inicio, con el formato `HH:MM-HH:MM`. Después revisa cada par de reuniones consecutivas en ese orden y, si la segunda empieza antes de que termine la primera, muestra `Choque: A con B`. Si no hay choques, muestra `Sin choques`. Que una termine justo cuando empieza la otra no es un choque.

Con la entrada:

```
4
10 0 11 0
9 30 10 15
13 0 14 30
14 0 15 0
```

La salida es:

```output
09:30-10:15
10:00-11:00
13:00-14:30
14:00-15:00
Choque: 09:30-10:15 con 10:00-11:00
Choque: 13:00-14:30 con 14:00-15:00
```

<!-- plantilla -->
```python
n = int(input())
agenda = []

```

<!-- solucion -->
```python
def formato(minutos):
    return f"{minutos // 60:02d}:{minutos % 60:02d}"


def texto(reunion):
    inicio, fin = reunion
    return f"{formato(inicio)}-{formato(fin)}"


n = int(input())
agenda = []
for i in range(n):
    partes = input().split()
    inicio = int(partes[0]) * 60 + int(partes[1])
    fin = int(partes[2]) * 60 + int(partes[3])
    agenda.append((inicio, fin))

agenda.sort()
for reunion in agenda:
    print(texto(reunion))

choques = 0
for i in range(1, n):
    if agenda[i][0] < agenda[i - 1][1]:
        print(f"Choque: {texto(agenda[i - 1])} con {texto(agenda[i])}")
        choques += 1
if choques == 0:
    print("Sin choques")
```

<!-- explicacion -->
Pasar todo a minutos convierte las horas en números fáciles de comparar y ordenar. Como cada reunión es una tupla `(inicio, fin)`, `sort()` las ordena por inicio sin más trabajo. Después basta comparar cada reunión con la anterior: hay choque si empieza antes de que la otra termine. El formato `:02d` agrega un cero a la izquierda cuando el número tiene un solo dígito.

<!-- pasos -->
1. Convierte cada hora a minutos desde la medianoche: así se comparan y se ordenan fácil.
2. Guarda cada reunión como una tupla con su inicio y su término, y ordena la lista.
3. Escribe una función que pase los minutos a horas y minutos de dos dígitos.
4. Muestra todas y después compara cada una con la anterior.
5. Hay choque si empieza antes de que la otra termine.

<!-- ojo -->
Las horas y los minutos llevan siempre dos dígitos.
