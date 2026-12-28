---
title: Resultados de la maratón
difficulty: media
minutes: 12
tags:
  - tuplas
  - ordenar
summary: Ordena a los corredores por tiempo, con desempate alfabético, y muestra la diferencia de cada uno con el ganador.
hints:
  - Pasa cada tiempo a segundos para compararlos fácilmente.
  - text: Si guardas tuplas (segundos, nombre), sort ordena por tiempo y, si empatan, por nombre.
    after: 2
  - text: Para volver a horas, minutos y segundos usa // 3600, % 3600 // 60 y % 60.
    after: 3
tests:
  - in: |-
      4
      Tomas 2 7 0
      Ana 2 5 3
      Rocio 2 5 3
      Bruno 3 0 59
    out: |
      1. Ana 2 h 5 min 3 s
      2. Rocio 2 h 5 min 3 s (+0 s)
      3. Tomas 2 h 7 min 0 s (+117 s)
      4. Bruno 3 h 0 min 59 s (+3356 s)
  - in: |-
      1
      Elena 4 0 0
    out: |
      1. Elena 4 h 0 min 0 s
  - in: |-
      3
      Zoe 1 59 59
      Ivan 2 0 0
      Luz 1 0 1
    hidden: true
    out: |
      1. Luz 1 h 0 min 1 s
      2. Zoe 1 h 59 min 59 s (+3598 s)
      3. Ivan 2 h 0 min 0 s (+3599 s)
---

Lee la cantidad de corredores y, para cada uno, su nombre y su tiempo en horas, minutos y segundos, en una línea. Muestra la clasificación de menor a mayor tiempo. Si dos corredores tienen el mismo tiempo, va primero el que viene antes en orden alfabético. Junto a cada corredor, salvo el ganador, muestra cuántos segundos más que el ganador tardó.

Con la entrada:

```
4
Tomas 2 7 0
Ana 2 5 3
Rocio 2 5 3
Bruno 3 0 59
```

La salida es:

```output
1. Ana 2 h 5 min 3 s
2. Rocio 2 h 5 min 3 s (+0 s)
3. Tomas 2 h 7 min 0 s (+117 s)
4. Bruno 3 h 0 min 59 s (+3356 s)
```

<!-- plantilla -->
```python
n = int(input())
corredores = []
```

<!-- solucion -->
```python
n = int(input())
corredores = []
for i in range(n):
    nombre, h, m, s = input().split()
    total = int(h) * 3600 + int(m) * 60 + int(s)
    corredores.append((total, nombre))

corredores.sort()
ganador = corredores[0][0]
for i in range(n):
    total, nombre = corredores[i]
    tiempo = f"{total // 3600} h {total % 3600 // 60} min {total % 60} s"
    if i == 0:
        print(f"{i + 1}. {nombre} {tiempo}")
    else:
        print(f"{i + 1}. {nombre} {tiempo} (+{total - ganador} s)")
```

<!-- explicacion -->
El orden de los elementos de la tupla decide cómo se ordena la lista: con los segundos primero, `sort` compara tiempos, y el nombre solo entra en juego cuando dos tiempos son iguales. Pasar todo a segundos convierte tres números en uno solo, fácil de comparar y de restar; al mostrarlo se hace el camino inverso. `corredores[0][0]` es el primer elemento de la primera tupla, el tiempo del ganador.

<!-- pasos -->
1. Convierte cada tiempo a segundos.
2. Guarda una tupla con el tiempo primero y el nombre después, y ordena la lista.
3. Recórrela volviendo a separar cada tiempo en horas, minutos y segundos.
4. Desde el segundo lugar, muestra también cuánto más tardó que el primero.

<!-- ojo -->
El primer lugar no lleva diferencia. Quien empata con él sí, y es de 0 segundos.

<!-- pregunta -->
```quiz
question: El primero tardó 1 h 0 min 50 s y el segundo, 1 h 2 min 0 s. ¿Qué diferencia se muestra?
options:
  - (+110 s)
  - (+70 s)
  - (+1 min 10 s)
answer: 1
explain: Son 3720 menos 3650 segundos, y la diferencia va solo en segundos.
```
