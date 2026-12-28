---
title: El problema de Josefo
difficulty: dificil
minutes: 15
tags:
  - pop
  - resto
summary: Simula una ronda en que se elimina a una de cada k personas hasta que queda una.
hints:
  - Guarda a las personas en una lista, del 1 al n. Cuando alguien sale, pop(pos) lo saca y te devuelve su número.
  - text: Si la última eliminación fue en la posición pos, la siguiente es (pos + k - 1) % len(ronda). El resto hace que la cuenta dé la vuelta al círculo.
    after: 2
  - text: Después de un pop, el que estaba a la derecha del eliminado queda en la misma posición pos, por eso se suma k - 1 y no k.
    after: 3
tests:
  - in: 7 3
    out: |
      Eliminados: 3 6 2 7 5 1
      Sobrevive: 4
  - in: 5 2
    out: |
      Eliminados: 2 4 1 5
      Sobrevive: 3
  - in: 6 1
    hidden: true
    out: |
      Eliminados: 1 2 3 4 5
      Sobrevive: 6
  - in: 10 4
    hidden: true
    out: |
      Eliminados: 4 8 2 7 3 10 9 1 6
      Sobrevive: 5
  - in: 2 5
    hidden: true
    out: |
      Eliminados: 1
      Sobrevive: 2
---

Hay `n` personas en círculo, numeradas del 1 al `n`. Empezando por la 1, se cuenta hasta `k` y la persona en que termina la cuenta sale del círculo. La cuenta sigue desde la persona siguiente, y así hasta que queda una sola.

Lee `n` (al menos 2) y `k` en una línea, y muestra el orden en que salen y quién sobrevive.

Con la entrada `7 3`:

```output
Eliminados: 3 6 2 7 5 1
Sobrevive: 4
```

<!-- plantilla -->
```python
datos = input().split()
n = int(datos[0])
k = int(datos[1])
```

<!-- solucion -->
```python
datos = input().split()
n = int(datos[0])
k = int(datos[1])
ronda = []
for i in range(1, n + 1):
    ronda.append(i)

eliminados = []
pos = 0
while len(ronda) > 1:
    pos = (pos + k - 1) % len(ronda)
    eliminados.append(ronda.pop(pos))

print("Eliminados:", end="")
for e in eliminados:
    print(f" {e}", end="")
print()
print(f"Sobrevive: {ronda[0]}")
```

<!-- explicacion -->
El resto con el largo actual de la ronda convierte la lista en un círculo: al pasar del último elemento, la cuenta sigue desde el primero. Después de cada `pop`, los que estaban a la derecha del eliminado se corren una posición a la izquierda, así que la persona siguiente ya ocupa `pos` y la cuenta avanza `k - 1` desde ahí. El largo de la lista cambia en cada vuelta, por eso se usa `len(ronda)` y no `n`.

<!-- pasos -->
1. Arma la lista con las personas en orden y parte en la primera posición.
2. Avanza k menos un lugares. Si te pasas del final, sigue desde el comienzo.
3. Saca a esa persona y anótala entre los eliminados.
4. Repite mientras quede más de una.
5. Muestra los eliminados en orden y a quien sobrevive.

<!-- ojo -->
Al sacar a alguien, los que siguen se corren: en esa misma posición ya está la persona siguiente.
