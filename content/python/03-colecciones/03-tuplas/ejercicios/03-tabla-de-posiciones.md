---
title: Tabla de posiciones
difficulty: media
minutes: 15
tags:
  - tuplas
  - sort
  - comparación de tuplas
summary: Ordena los equipos de un campeonato por puntos y diferencia de goles aprovechando cómo se comparan las tuplas.
hints:
  - Para cada equipo calcula los puntos (3 por victoria, 1 por empate) y la diferencia de goles.
  - text: Si guardas cada equipo como (puntos, diferencia, nombre), ordenar la lista con sort(reverse=True) ordena por puntos y desempata por diferencia.
    after: 2
  - text: Para mostrar la diferencia con su signo, usa el formato {diferencia:+d} en la f-string.
    after: 3
tests:
  - in: |-
      4
      Halcones 5 2 1 18 9
      Tiburones 4 4 0 15 8
      Leones 5 2 1 14 10
      Zorros 1 1 6 6 20
    out: |
      1. Halcones 17 pts (+9)
      2. Leones 17 pts (+4)
      3. Tiburones 16 pts (+7)
      4. Zorros 4 pts (-14)
  - in: |-
      2
      Norte 0 0 0 0 0
      Sur 1 0 0 2 1
    out: |
      1. Sur 3 pts (+1)
      2. Norte 0 pts (+0)
  - in: |-
      5
      Rojo 3 0 2 9 7
      Azul 2 3 0 8 5
      Verde 3 0 2 7 7
      Negro 0 1 4 2 11
      Blanco 2 3 0 10 6
    hidden: true
    out: |
      1. Blanco 9 pts (+4)
      2. Azul 9 pts (+3)
      3. Rojo 9 pts (+2)
      4. Verde 9 pts (+0)
      5. Negro 1 pts (-9)
---

En un campeonato, cada equipo gana 3 puntos por partido ganado, 1 por empate y 0 por derrota. La tabla se ordena por puntos de mayor a menor; si dos equipos tienen los mismos puntos, va primero el de mejor diferencia de goles (a favor menos en contra). No habrá empates en ambos criterios.

Lee la cantidad de equipos `n` y luego, por equipo, su nombre (una palabra), partidos ganados, empatados y perdidos, goles a favor y goles en contra. Muestra la tabla ordenada.

Con la entrada:

```
4
Halcones 5 2 1 18 9
Tiburones 4 4 0 15 8
Leones 5 2 1 14 10
Zorros 1 1 6 6 20
```

La salida es:

```output
1. Halcones 17 pts (+9)
2. Leones 17 pts (+4)
3. Tiburones 16 pts (+7)
4. Zorros 4 pts (-14)
```

<!-- plantilla -->
```python
n = int(input())
tabla = []

```

<!-- solucion -->
```python
n = int(input())
tabla = []
for i in range(n):
    partes = input().split()
    nombre = partes[0]
    ganados = int(partes[1])
    empatados = int(partes[2])
    favor = int(partes[4])
    contra = int(partes[5])
    puntos = 3 * ganados + empatados
    tabla.append((puntos, favor - contra, nombre))

tabla.sort(reverse=True)
for i in range(n):
    puntos, diferencia, nombre = tabla[i]
    print(f"{i + 1}. {nombre} {puntos} pts ({diferencia:+d})")
```

<!-- explicacion -->
El orden de los elementos dentro de la tupla define el criterio de orden: como las tuplas se comparan de izquierda a derecha, `(puntos, diferencia, nombre)` ordena por puntos y desempata por diferencia. En C necesitaste una función de comparación; aquí basta con armar bien la tupla. Los partidos perdidos (`partes[3]`) no se usan para nada, así que ni siquiera hace falta convertirlos.

<!-- pasos -->
1. Por cada equipo, calcula sus puntos y su diferencia de goles.
2. Guárdalos en una tupla que empiece por lo que decide el orden.
3. Ordena la lista de mayor a menor.
4. Muestra cada equipo con su lugar, y la diferencia siempre con su signo.

<!-- ojo -->
Los partidos perdidos vienen en la línea, pero no suman puntos.
