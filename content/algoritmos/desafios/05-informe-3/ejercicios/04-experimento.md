---
title: 'Parte 4: el experimento'
difficulty: dificil
minutes: 50
tags:
  - NP-difícil
  - experimentos
  - búsqueda tabú
summary: Compara el calendario al azar, el voraz, el descenso y la búsqueda tabú en varias instancias generadas.
tests:
  - in: 40 800 6 7 5 300 7
    out: |
      Instancia 1: aleatorio 677, voraz 335, descenso 304, tabú 278
      Instancia 2: aleatorio 619, voraz 320, descenso 320, tabú 269
      Instancia 3: aleatorio 641, voraz 313, descenso 297, tabú 268
      Instancia 4: aleatorio 662, voraz 319, descenso 319, tabú 270
      Instancia 5: aleatorio 712, voraz 297, descenso 297, tabú 256
      Total: aleatorio 3311, voraz 1584, descenso 1537, tabú 1341
      El tabú mejoró al descenso en 5 de 5 instancias
  - in: 30 500 5 3 3 200 5
    out: |
      Instancia 1: aleatorio 454, voraz 285, descenso 285, tabú 252
      Instancia 2: aleatorio 521, voraz 267, descenso 255, tabú 228
      Instancia 3: aleatorio 530, voraz 284, descenso 284, tabú 245
      Total: aleatorio 1505, voraz 836, descenso 824, tabú 725
      El tabú mejoró al descenso en 3 de 3 instancias
  - in: 60 1500 8 21 4 300 7
    hidden: true
    out: |
      Instancia 1: aleatorio 911, voraz 329, descenso 302, tabú 241
      Instancia 2: aleatorio 970, voraz 302, descenso 281, tabú 251
      Instancia 3: aleatorio 1236, voraz 291, descenso 282, tabú 240
      Instancia 4: aleatorio 1029, voraz 300, descenso 291, tabú 261
      Total: aleatorio 4146, voraz 1222, descenso 1156, tabú 993
      El tabú mejoró al descenso en 4 de 4 instancias
  - in: 24 400 4 2 6 200 4
    hidden: true
    out: |
      Instancia 1: aleatorio 548, voraz 334, descenso 334, tabú 319
      Instancia 2: aleatorio 492, voraz 337, descenso 304, tabú 298
      Instancia 3: aleatorio 365, voraz 295, descenso 292, tabú 274
      Instancia 4: aleatorio 465, voraz 322, descenso 317, tabú 300
      Instancia 5: aleatorio 434, voraz 366, descenso 366, tabú 309
      Instancia 6: aleatorio 558, voraz 339, descenso 322, tabú 296
      Total: aleatorio 2862, voraz 1993, descenso 1935, tabú 1796
      El tabú mejoró al descenso en 6 de 6 instancias
---

Una facultad debe repartir `E` exámenes, numerados desde 0, en `B` bloques de horario. Dos exámenes están en **conflicto** si algún estudiante da ambos, y el peso del conflicto es la cantidad de estudiantes que los dan. Si dos exámenes en conflicto quedan en el mismo bloque, producen tantos **choques** como estudiantes tienen en común: un estudiante con tres exámenes en el mismo bloque suma tres choques, uno por cada par.

Compara los cuatro métodos en varias instancias. La entrada trae `E`, la cantidad de estudiantes, `B`, una semilla, una cantidad de instancias `R` y los parámetros `L` y `T` de la búsqueda tabú. Para cada `r` entre 0 y R − 1, genera los estudiantes con la semilla `semilla + r` y el calendario al azar con la semilla `semilla + r + 1`, como lo hace `leer_instancia`, y calcula los choques del calendario al azar, del voraz, del descenso desde el voraz y de la búsqueda tabú desde el voraz.

La plantilla es la solución de la parte 3. Muestra una línea por instancia, los totales y en cuántas instancias la búsqueda tabú dejó menos choques que el descenso. Con la entrada `40 800 6 7 5 300 7`:

```output
Instancia 1: aleatorio 677, voraz 335, descenso 304, tabú 278
Instancia 2: aleatorio 619, voraz 320, descenso 320, tabú 269
Instancia 3: aleatorio 641, voraz 313, descenso 297, tabú 268
Instancia 4: aleatorio 662, voraz 319, descenso 319, tabú 270
Instancia 5: aleatorio 712, voraz 297, descenso 297, tabú 256
Total: aleatorio 3311, voraz 1584, descenso 1537, tabú 1341
El tabú mejoró al descenso en 5 de 5 instancias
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


E, S, B, semilla, R, L, T = map(int, input().split())
totales = [0, 0, 0, 0]
mejoras = 0
for r in range(R):
    estudiantes = generar_estudiantes(E, S, semilla + r)
    calendario = generar(E, semilla + r + 1, B)
    peso = conflictos(estudiantes)
    vecinos = vecindad(peso)
    cal = voraz()
    fila = [evaluar(calendario)[0], evaluar(cal)[0], descenso(cal)[0], tabu(cal, L, T)[0]]
    print(f"Instancia {r + 1}: aleatorio {fila[0]}, voraz {fila[1]}, descenso {fila[2]}, tabú {fila[3]}")
    for k in range(4):
        totales[k] += fila[k]
    if fila[3] < fila[2]:
        mejoras += 1
print(f"Total: aleatorio {totales[0]}, voraz {totales[1]}, descenso {totales[2]}, tabú {totales[3]}")
print(f"El tabú mejoró al descenso en {mejoras} de {R} instancias")
```

<!-- explicacion -->
Los totales ordenan claramente los métodos: el voraz deja menos de la mitad de los choques del calendario al azar, el descenso apenas lo mejora (en tres de las cinco instancias del ejemplo, el voraz ya era un óptimo local) y la búsqueda tabú deja cerca de un 13 % menos choques que el descenso. Que gane en todas las instancias no prueba que siempre lo haga, pero repetir el experimento con varias semillas evita que la conclusión dependa de una instancia afortunada.

Ninguno de estos números es necesariamente el óptimo: con estos tamaños no se puede calcular por fuerza bruta, que tendría que revisar B elevado a E calendarios. En un informe, la comparación se completa con el tiempo de cada método, con cotas inferiores cuando se pueden calcular y con cómo cambian los resultados al variar L y T.
