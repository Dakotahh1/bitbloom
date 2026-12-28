---
title: 'Parte 2: un calendario voraz'
difficulty: media
minutes: 35
tags:
  - NP-difícil
  - voraz
  - grado con pesos
summary: Construye un calendario ubicando primero los exámenes con más conflictos, cada uno donde suma menos choques.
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
    out: |
      Calendario propuesto: 15 choques, 9 estudiantes afectados
      Voraz: 5 choques, 5 estudiantes afectados
      Bloque 0: 0 3 6
      Bloque 1: 2 5 7 8
      Bloque 2: 1 4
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
    out: |
      Calendario propuesto: 8 choques, 8 estudiantes afectados
      Voraz: 1 choque, 1 estudiante afectado
      Bloque 0: 0 4 7 8
      Bloque 1: 3 6 9
      Bloque 2: 1 2 5
  - in: 400 30000 20 7
    hidden: true
    out: |
      Calendario propuesto: 8080 choques, 7067 estudiantes afectados
      Voraz: 0 choques, 0 estudiantes afectados
      Exámenes por bloque: 30 30 32 32 30 32 30 33 32 29 29 26 17 14 4 0 0 0 0 0
  - in: 60 2000 8 3
    hidden: true
    out: |
      Calendario propuesto: 1049 choques, 835 estudiantes afectados
      Voraz: 460 choques, 431 estudiantes afectados
      Exámenes por bloque: 7 8 8 6 8 8 7 8
  - in: |-
      5 4 2
      0
      3
      3
      4
      0 1 0 1 0
    hidden: true
    out: |
      Calendario propuesto: 0 choques, 0 estudiantes afectados
      Voraz: 0 choques, 0 estudiantes afectados
      Bloque 0: 0 1 2 3 4
      Bloque 1: sin exámenes
  - in: |-
      16 1 4
      0 4 8 12
      0 0 1 1 0 2 2 2 0 3 3 3 0 1 2 3
    hidden: true
    out: |
      Calendario propuesto: 6 choques, 1 estudiante afectado
      Voraz: 0 choques, 0 estudiantes afectados
      Bloque 0: 0 1 2 3 5 6 7 9 10 11 13 14 15
      Bloque 1: 4
      Bloque 2: 8
      Bloque 3: 12
---

Una facultad debe repartir `E` exámenes, numerados desde 0, en `B` bloques de horario. Dos exámenes están en **conflicto** si algún estudiante da ambos, y el peso del conflicto es la cantidad de estudiantes que los dan. Si dos exámenes en conflicto quedan en el mismo bloque, producen tantos **choques** como estudiantes tienen en común: un estudiante con tres exámenes en el mismo bloque suma tres choques, uno por cada par.

La plantilla es la solución de la parte 1. Agrégale un calendario **voraz**: ordena los exámenes de mayor a menor **grado con pesos**, la suma de los pesos de sus conflictos, y si empatan, de menor a mayor número; después, ubica cada examen en el bloque donde suma menos choques con los exámenes ya ubicados, y si empatan, en el de menor número.

Muestra los choques y los estudiantes afectados del calendario propuesto y del voraz. Si hay a lo más 20 exámenes, muestra también los exámenes de cada bloque, o `sin exámenes` si quedó vacío; si hay más, cuántos tiene cada bloque, como en `Exámenes por bloque: 9 7 8`. La primera línea trae `E`, la cantidad de estudiantes y `B`; después viene una línea por estudiante con sus exámenes, y al final un calendario propuesto: el bloque de cada examen, de 0 a B − 1. Si la primera línea trae además una semilla, la plantilla genera estudiantes que dan de 2 a 5 exámenes cercanos en el plan de estudios, y un calendario al azar. Con la entrada:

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
```

La salida es:

```output
Calendario propuesto: 15 choques, 9 estudiantes afectados
Voraz: 5 choques, 5 estudiantes afectados
Bloque 0: 0 3 6
Bloque 1: 2 5 7 8
Bloque 2: 1 4
```

Con la entrada:

```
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
```

la salida es:

```output
Calendario propuesto: 8 choques, 8 estudiantes afectados
Voraz: 1 choque, 1 estudiante afectado
Bloque 0: 0 4 7 8
Bloque 1: 3 6 9
Bloque 2: 1 2 5
```

En esta segunda prueba, cada estudiante da dos exámenes, que son los extremos de un arco de un grafo que se puede colorear con tres colores.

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


E, B, estudiantes, calendario = leer_instancia()
peso = conflictos(estudiantes)
print("Pares en conflicto:", len(peso))
if peso:
    a, b = min(peso, key=lambda par: (-peso[par], par))
    comun = "estudiante" if peso[(a, b)] == 1 else "estudiantes"
    print(f"Mayor conflicto: exámenes {a} y {b}, con {peso[(a, b)]} {comun} en común")
else:
    print("Mayor conflicto: ninguno")
choques, afectados = evaluar(calendario)
print("Choques del calendario:", choques)
print(f"Estudiantes afectados: {afectados} de {len(estudiantes)}")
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

<!-- explicacion -->
El voraz decide cada examen una sola vez, sin volver atrás: ordenar cuesta O(E log E) y ubicar cada examen cuesta su cantidad de conflictos más B, así que es rápido incluso con cientos de exámenes. Ubicar primero los exámenes con más conflictos sigue la misma idea que colorear primero los nodos de mayor grado: son los más difíciles de acomodar cuando los bloques ya están ocupados.

No hay garantía de que sea óptimo. En la segunda prueba el grafo se puede colorear con tres colores, pero el voraz deja un choque: al ubicar los primeros exámenes no ve cómo quedarán los demás. Sus calendarios son, en cambio, un buen punto de partida para la búsqueda local de la parte 3.
