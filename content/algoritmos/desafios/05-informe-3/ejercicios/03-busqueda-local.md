---
title: 'Parte 3: dos búsquedas locales'
difficulty: dificil
minutes: 60
tags:
  - NP-difícil
  - búsqueda local
  - búsqueda tabú
summary: Mejora los calendarios con descenso y con búsqueda tabú, evaluando cada movimiento con una tabla.
tests:
  - in: |-
      9 11 3
      4 7
      2 4
      0 6
      1 2 3
      0 1 2 3
      0 5 7
      0 1 2
      0 4 8
      3 7 8
      4 5 6
      0 2 5
      0 2 0 1 0 0 0 1 0
      50 2
    out: |
      Descenso desde el propuesto: de 15 a 3 choques en 4 movimientos
      Descenso desde el voraz: de 5 a 3 choques en 2 movimientos
      Tabú desde el voraz: 2 choques, el mejor en la iteración 4
  - in: |-
      10 17 3
      0 2
      0 3
      0 7
      0 9
      1 4
      1 9
      2 3
      2 4
      3 5
      3 8
      4 5
      4 6
      5 7
      5 8
      6 7
      6 8
      8 9
      2 1 2 1 2 2 2 2 0 1
      100 3
    out: |
      Descenso desde el propuesto: de 8 a 1 choque en 3 movimientos
      Descenso desde el voraz: de 1 a 1 choque en 0 movimientos
      Tabú desde el voraz: 0 choques, el mejor en la iteración 6
  - in: |-
      60 2000 8 3
      500 7
    hidden: true
    out: |
      Descenso desde el propuesto: de 1049 a 415 choques en 28 movimientos
      Descenso desde el voraz: de 460 a 443 choques en 2 movimientos
      Tabú desde el voraz: 365 choques, el mejor en la iteración 442
  - in: |-
      120 5000 12 5
      300 9
    hidden: true
    out: |
      Descenso desde el propuesto: de 1836 a 113 choques en 47 movimientos
      Descenso desde el voraz: de 142 a 106 choques en 4 movimientos
      Tabú desde el voraz: 4 choques, el mejor en la iteración 279
  - in: |-
      40 900 5 11
      400 5
    hidden: true
    out: |
      Descenso desde el propuesto: de 893 a 499 choques en 13 movimientos
      Descenso desde el voraz: de 491 a 471 choques en 3 movimientos
      Tabú desde el voraz: 431 choques, el mejor en la iteración 247
  - in: |-
      5 4 2
      0
      3
      3
      4
      0 1 0 1 0
      10 2
    hidden: true
    out: |
      Descenso desde el propuesto: de 0 a 0 choques en 0 movimientos
      Descenso desde el voraz: de 0 a 0 choques en 0 movimientos
      Tabú desde el voraz: 0 choques, el mejor en la iteración 0
---

Una facultad debe repartir `E` exámenes, numerados desde 0, en `B` bloques de horario. Dos exámenes están en **conflicto** si algún estudiante da ambos, y el peso del conflicto es la cantidad de estudiantes que los dan. Si dos exámenes en conflicto quedan en el mismo bloque, producen tantos **choques** como estudiantes tienen en común: un estudiante con tres exámenes en el mismo bloque suma tres choques, uno por cada par.

La plantilla es la solución de la parte 2. Mejora los calendarios con dos búsquedas locales. En ambas, un **movimiento** cambia un examen que tiene algún choque a otro bloque, y los empates entre movimientos se resuelven a favor del examen de menor número y, después, del bloque de menor número.

- **Descenso:** en cada paso, el movimiento que más baja los choques; se detiene cuando ningún movimiento los baja. Aplícalo desde el calendario propuesto y desde el voraz, y cuenta los movimientos.
- **Tabú:** desde el voraz, en cada iteración, el movimiento permitido que deja menos choques, aunque los suba. Después de sacar un examen de un bloque, devolverlo a ese bloque queda prohibido durante las `T` iteraciones siguientes, salvo que deje menos choques que el mejor calendario visto hasta ese momento. Se detiene al llegar a cero choques o después de `L` iteraciones. Muestra los choques del mejor calendario y la iteración en que apareció, o 0 si fue el inicial.

La entrada es como en las partes anteriores, con una última línea que trae `L` y `T`. Para evaluar un movimiento sin recalcular todo, lleva una tabla con los choques que tendría cada examen en cada bloque. Con la entrada:

```
9 11 3
4 7
2 4
0 6
1 2 3
0 1 2 3
0 5 7
0 1 2
0 4 8
3 7 8
4 5 6
0 2 5
0 2 0 1 0 0 0 1 0
50 2
```

La salida es:

```output
Descenso desde el propuesto: de 15 a 3 choques en 4 movimientos
Descenso desde el voraz: de 5 a 3 choques en 2 movimientos
Tabú desde el voraz: 2 choques, el mejor en la iteración 4
```

Con el grafo de la parte 2 y `L = 100`, `T = 3`, la salida es:

```output
Descenso desde el propuesto: de 8 a 1 choque en 3 movimientos
Descenso desde el voraz: de 1 a 1 choque en 0 movimientos
Tabú desde el voraz: 0 choques, el mejor en la iteración 6
```

<!-- plantilla -->
```python
def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


def generar_estudiantes(E, S, semilla):
    """S estudiantes; cada uno da de 2 a 5 exámenes elegidos entre 10 seguidos del plan de estudios."""
    d = generar(7 * S, semilla, 1000000)
    estudiantes = []
    for s in range(S):
        base, k = d[7 * s] % E, 2 + d[7 * s + 1] % 4
        ventana = list(range(10))
        for j in range(k):                    # elige k posiciones distintas de la ventana
            t = j + d[7 * s + 2 + j] % (10 - j)
            ventana[j], ventana[t] = ventana[t], ventana[j]
        estudiantes.append([(base + x) % E for x in ventana[:k]])
    return estudiantes


def leer_instancia():
    """Lee los exámenes, los estudiantes y un calendario. Con una semilla, ambos se generan."""
    primera = list(map(int, input().split()))
    E, S, B = primera[0], primera[1], primera[2]
    if len(primera) == 4:
        return E, B, generar_estudiantes(E, S, primera[3]), generar(E, primera[3] + 1, B)
    estudiantes = [list(map(int, input().split())) for _ in range(S)]
    calendario = list(map(int, input().split()))
    return E, B, estudiantes, calendario


def conflictos(estudiantes):
    """peso[(a, b)], con a < b: cuántos estudiantes dan los exámenes a y b."""
    peso = {}
    for examenes in estudiantes:
        for i in range(len(examenes)):
            for j in range(i + 1, len(examenes)):
                par = (min(examenes[i], examenes[j]), max(examenes[i], examenes[j]))
                peso[par] = peso.get(par, 0) + 1
    return peso


def evaluar(cal):
    """Los choques de un calendario y cuántos estudiantes tienen alguno."""
    choques = sum(w for (a, b), w in peso.items() if cal[a] == cal[b])
    afectados = sum(1 for examenes in estudiantes if len({cal[e] for e in examenes}) < len(examenes))
    return choques, afectados


def vecindad(peso):
    """Para cada examen, la lista de (examen en conflicto, peso)."""
    vecinos = [[] for _ in range(E)]
    for (a, b), w in peso.items():
        vecinos[a].append((b, w))
        vecinos[b].append((a, w))
    return vecinos


def voraz():
    """Ubica los exámenes de mayor a menor grado con pesos, cada uno donde suma menos choques."""
    grado = [sum(w for _, w in vecinos[e]) for e in range(E)]
    cal = [-1] * E
    for e in sorted(range(E), key=lambda e: (-grado[e], e)):
        suma = [0] * B
        for f, w in vecinos[e]:
            if cal[f] != -1:
                suma[cal[f]] += w
        cal[e] = suma.index(min(suma))       # el primer bloque con menos choques
    return cal


def cuantos(k, singular, plural):
    return f"{k} {singular if k == 1 else plural}"


def resumen(cal):
    choques, afectados = evaluar(cal)
    return cuantos(choques, "choque", "choques") + ", " + cuantos(afectados, "estudiante afectado", "estudiantes afectados")


E, B, estudiantes, calendario = leer_instancia()
peso = conflictos(estudiantes)
vecinos = vecindad(peso)
cal = voraz()
print("Calendario propuesto:", resumen(calendario))
print("Voraz:", resumen(cal))
if E <= 20:
    for b in range(B):
        examenes = [e for e in range(E) if cal[e] == b]
        if examenes:
            print(f"Bloque {b}:", *examenes)
        else:
            print(f"Bloque {b}: sin exámenes")
else:
    print("Exámenes por bloque:", *[cal.count(b) for b in range(B)])
```

<!-- solucion -->
```python
def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


def generar_estudiantes(E, S, semilla):
    """S estudiantes; cada uno da de 2 a 5 exámenes elegidos entre 10 seguidos del plan de estudios."""
    d = generar(7 * S, semilla, 1000000)
    estudiantes = []
    for s in range(S):
        base, k = d[7 * s] % E, 2 + d[7 * s + 1] % 4
        ventana = list(range(10))
        for j in range(k):                    # elige k posiciones distintas de la ventana
            t = j + d[7 * s + 2 + j] % (10 - j)
            ventana[j], ventana[t] = ventana[t], ventana[j]
        estudiantes.append([(base + x) % E for x in ventana[:k]])
    return estudiantes


def leer_instancia():
    """Lee los exámenes, los estudiantes y un calendario. Con una semilla, ambos se generan."""
    primera = list(map(int, input().split()))
    E, S, B = primera[0], primera[1], primera[2]
    if len(primera) == 4:
        return E, B, generar_estudiantes(E, S, primera[3]), generar(E, primera[3] + 1, B)
    estudiantes = [list(map(int, input().split())) for _ in range(S)]
    calendario = list(map(int, input().split()))
    return E, B, estudiantes, calendario


def conflictos(estudiantes):
    """peso[(a, b)], con a < b: cuántos estudiantes dan los exámenes a y b."""
    peso = {}
    for examenes in estudiantes:
        for i in range(len(examenes)):
            for j in range(i + 1, len(examenes)):
                par = (min(examenes[i], examenes[j]), max(examenes[i], examenes[j]))
                peso[par] = peso.get(par, 0) + 1
    return peso


def evaluar(cal):
    """Los choques de un calendario y cuántos estudiantes tienen alguno."""
    choques = sum(w for (a, b), w in peso.items() if cal[a] == cal[b])
    afectados = sum(1 for examenes in estudiantes if len({cal[e] for e in examenes}) < len(examenes))
    return choques, afectados


def vecindad(peso):
    """Para cada examen, la lista de (examen en conflicto, peso)."""
    vecinos = [[] for _ in range(E)]
    for (a, b), w in peso.items():
        vecinos[a].append((b, w))
        vecinos[b].append((a, w))
    return vecinos


def voraz():
    """Ubica los exámenes de mayor a menor grado con pesos, cada uno donde suma menos choques."""
    grado = [sum(w for _, w in vecinos[e]) for e in range(E)]
    cal = [-1] * E
    for e in sorted(range(E), key=lambda e: (-grado[e], e)):
        suma = [0] * B
        for f, w in vecinos[e]:
            if cal[f] != -1:
                suma[cal[f]] += w
        cal[e] = suma.index(min(suma))       # el primer bloque con menos choques
    return cal


def cuantos(k, singular, plural):
    return f"{k} {singular if k == 1 else plural}"


def resumen(cal):
    choques, afectados = evaluar(cal)
    return cuantos(choques, "choque", "choques") + ", " + cuantos(afectados, "estudiante afectado", "estudiantes afectados")


def tabla(cal):
    """en[e][b]: los choques que tendría el examen e en el bloque b, con el resto fijo."""
    en = [[0] * B for _ in range(E)]
    for e in range(E):
        for f, w in vecinos[e]:
            en[e][cal[f]] += w
    return en


def mover(cal, en, e, b):
    """Cambia el examen e al bloque b y actualiza la tabla."""
    a = cal[e]
    for f, w in vecinos[e]:
        en[f][a] -= w
        en[f][b] += w
    cal[e] = b


def descenso(inicio):
    """Aplica el movimiento que más baja los choques hasta un óptimo local."""
    cal = inicio[:]
    en = tabla(cal)
    actual = sum(en[e][cal[e]] for e in range(E)) // 2
    movimientos = 0
    while True:
        mejor = None
        for e in range(E):
            a = cal[e]
            if en[e][a] == 0:                # solo se mueven exámenes con algún choque
                continue
            for b in range(B):
                if b != a and (mejor is None or en[e][b] - en[e][a] < mejor[0]):
                    mejor = (en[e][b] - en[e][a], e, b)
        if mejor is None or mejor[0] >= 0:
            return actual, movimientos
        mover(cal, en, mejor[1], mejor[2])
        actual += mejor[0]
        movimientos += 1


def tabu(inicio, L, T):
    """Los choques del mejor calendario visto y la iteración en que apareció."""
    cal = inicio[:]
    en = tabla(cal)
    actual = sum(en[e][cal[e]] for e in range(E)) // 2
    mejor, cuando = actual, 0
    prohibido = {}
    for it in range(1, L + 1):
        if mejor == 0:
            break
        elegido = None
        for e in range(E):
            a = cal[e]
            if en[e][a] == 0:
                continue
            for b in range(B):
                if b == a:
                    continue
                nuevo = actual + en[e][b] - en[e][a]
                if prohibido.get((e, b), 0) >= it and nuevo >= mejor:    # prohibido y sin aspiración
                    continue
                if elegido is None or nuevo < elegido[0]:
                    elegido = (nuevo, e, b)
        if elegido is None:
            break
        nuevo, e, b = elegido
        prohibido[(e, cal[e])] = it + T
        mover(cal, en, e, b)
        actual = nuevo
        if actual < mejor:
            mejor, cuando = actual, it
    return mejor, cuando


E, B, estudiantes, calendario = leer_instancia()
L, T = map(int, input().split())
peso = conflictos(estudiantes)
vecinos = vecindad(peso)
cal = voraz()
for nombre, inicio in (("el propuesto", calendario), ("el voraz", cal)):
    antes = evaluar(inicio)[0]
    despues, movimientos = descenso(inicio)
    print(f"Descenso desde {nombre}: de {antes} a {cuantos(despues, 'choque', 'choques')}"
          f" en {cuantos(movimientos, 'movimiento', 'movimientos')}")
mejor, cuando = tabu(cal, L, T)
print(f"Tabú desde el voraz: {cuantos(mejor, 'choque', 'choques')}, el mejor en la iteración {cuando}")
```

<!-- explicacion -->
Con la tabla `en`, un movimiento del examen e del bloque a al b cambia los choques en `en[e][b] - en[e][a]`, que se calcula en O(1), y aplicarlo cuesta la cantidad de conflictos de e. Cada paso revisa a lo más E · (B − 1) movimientos, en vez de recalcular los choques de cada calendario vecino desde cero.

El descenso se detiene en el primer óptimo local, y el punto de partida importa: desde el calendario al azar hace muchos más movimientos, y el resultado depende del óptimo local en que cae, a veces mejor y a veces peor que desde el voraz. La búsqueda tabú sigue moviéndose después del óptimo local, porque acepta empeorar, y la lista tabú le impide deshacer de inmediato lo que acaba de hacer. En el grafo de la segunda prueba encuentra un calendario sin choques, que el voraz y el descenso no encontraron.
