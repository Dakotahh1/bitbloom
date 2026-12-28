---
title: Rotar una lista
difficulty: media
minutes: 10
tags:
  - listas
  - cortes
summary: Rota los elementos de una lista k posiciones hacia la derecha.
hints:
  - Rotar k posiciones a la derecha es mover los últimos k elementos al principio.
  - text: Con cortes, los últimos k son lista[-k:] y el resto es lista[:-k]. Si k es mayor que el largo, usa k % len(lista).
    after: 2
  - text: Cuidado con k % n igual a 0. En ese caso la lista queda igual, y lista[-0:] sería la lista completa.
    after: 3
tests:
  - in: |-
      5
      1
      2
      3
      4
      5
      2
    out: |
      [4, 5, 1, 2, 3]
  - in: |-
      3
      7
      8
      9
      3
    out: |
      [7, 8, 9]
  - in: |-
      4
      10
      20
      30
      40
      9
    hidden: true
    out: |
      [40, 10, 20, 30]
  - in: |-
      1
      42
      5
    hidden: true
    out: |
      [42]
---

Lee `n` (al menos 1), después `n` enteros (uno por línea) y al final un entero `k` (no negativo). Rota la lista `k` posiciones a la derecha: cada elemento avanza `k` lugares y los que se salen por el final vuelven a entrar por el principio. Muestra la lista resultante.

Con la entrada `1 2 3 4 5` y `k = 2`, escrita así:

```
5
1
2
3
4
5
2
```

La salida es:

```output
[4, 5, 1, 2, 3]
```

<!-- plantilla -->
```python
n = int(input())
lista = []
for i in range(n):
    lista.append(int(input()))
k = int(input())

```

<!-- solucion -->
```python
n = int(input())
lista = []
for i in range(n):
    lista.append(int(input()))
k = int(input())

k = k % n
if k > 0:
    lista = lista[-k:] + lista[:-k]
print(lista)
```

<!-- explicacion -->
Rotar `n` posiciones deja la lista igual, así que solo importa el resto `k % n`. Con cortes, los últimos `k` elementos pasan adelante del resto. El caso `k == 0` se trata aparte porque `lista[-0:]` es la lista completa y el resultado quedaría duplicado.

<!-- pasos -->
1. Piensa qué elementos pasan al comienzo: son los últimos k.
2. Arma la lista nueva con dos cortes, primero esos y después los demás.
3. Dar vueltas completas no cambia nada: si k es más grande que la lista, quédate con el resto.
4. Cuida el caso en que no hay que mover ninguno.

<!-- ojo -->
k puede ser 0, y también más grande que la lista.
