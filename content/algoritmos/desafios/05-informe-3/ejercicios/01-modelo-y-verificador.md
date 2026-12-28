---
title: 'Parte 1: el modelo y el verificador'
difficulty: media
minutes: 35
tags:
  - NP-difícil
  - reducciones
  - verificación
summary: Construye los conflictos entre exámenes y cuenta los choques de un calendario.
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
      Pares en conflicto: 22
      Mayor conflicto: exámenes 0 y 2, con 3 estudiantes en común
      Choques del calendario: 15
      Estudiantes afectados: 9 de 11
  - in: |-
      5 4 2
      0
      3
      3
      4
      0 1 0 1 0
    out: |
      Pares en conflicto: 0
      Mayor conflicto: ninguno
      Choques del calendario: 0
      Estudiantes afectados: 0 de 4
  - in: 400 30000 20 7
    hidden: true
    out: |
      Pares en conflicto: 3600
      Mayor conflicto: exámenes 182 y 183, con 104 estudiantes en común
      Choques del calendario: 8080
      Estudiantes afectados: 7067 de 30000
  - in: 60 2000 8 3
    hidden: true
    out: |
      Pares en conflicto: 539
      Mayor conflicto: exámenes 33 y 35, con 46 estudiantes en común
      Choques del calendario: 1049
      Estudiantes afectados: 835 de 2000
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
      0 0 2 1 1 0 0 1 2 1
    hidden: true
    out: |
      Pares en conflicto: 17
      Mayor conflicto: exámenes 0 y 2, con 1 estudiante en común
      Choques del calendario: 0
      Estudiantes afectados: 0 de 17
  - in: |-
      16 1 4
      0 4 8 12
      0 0 1 1 0 2 2 2 0 3 3 3 0 1 2 3
    hidden: true
    out: |
      Pares en conflicto: 6
      Mayor conflicto: exámenes 0 y 4, con 1 estudiante en común
      Choques del calendario: 6
      Estudiantes afectados: 1 de 1
---

Una facultad debe repartir `E` exámenes, numerados desde 0, en `B` bloques de horario. Dos exámenes están en **conflicto** si algún estudiante da ambos, y el peso del conflicto es la cantidad de estudiantes que los dan. Si dos exámenes en conflicto quedan en el mismo bloque, producen tantos **choques** como estudiantes tienen en común: un estudiante con tres exámenes en el mismo bloque suma tres choques, uno por cada par.

Se busca el calendario con menos choques, y es un problema **NP-difícil**: si cada estudiante da exactamente dos exámenes, los exámenes son los nodos de un grafo, los estudiantes son sus arcos y un calendario sin choques con B bloques es un coloreo del grafo con B colores. Así, un algoritmo eficiente para los calendarios también decidiría si un grafo se puede colorear con tres colores, que es NP-completo.

En esta parte, construye los conflictos y evalúa un calendario. Muestra cuántos pares de exámenes están en conflicto, el conflicto de mayor peso (si empatan, el de menor primer examen y, después, el de menor segundo examen; si no hay conflictos, `Mayor conflicto: ninguno`), los choques del calendario y cuántos estudiantes tienen algún choque.

La primera línea trae `E`, la cantidad de estudiantes y `B`; después viene una línea por estudiante con sus exámenes, y al final un calendario propuesto: el bloque de cada examen, de 0 a B − 1. Si la primera línea trae además una semilla, la plantilla genera estudiantes que dan de 2 a 5 exámenes cercanos en el plan de estudios, y un calendario al azar. Con la entrada:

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
Pares en conflicto: 22
Mayor conflicto: exámenes 0 y 2, con 3 estudiantes en común
Choques del calendario: 15
Estudiantes afectados: 9 de 11
```

Las pruebas grandes tienen 400 exámenes y 30 000 estudiantes.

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


E, B, estudiantes, calendario = leer_instancia()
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

<!-- explicacion -->
El verificador revisa un calendario en tiempo polinomial: construir los pesos cuesta la suma de k² entre todos los estudiantes, si cada uno da k exámenes, y contar los choques recorre una vez los pares en conflicto. Por eso la versión de decisión, si existe un calendario con a lo más c choques, está en NP: el calendario es un certificado fácil de comprobar.

La reducción va en el otro sentido. Dado un grafo, se crea un examen por nodo y un estudiante por arco que da los exámenes de sus dos extremos; el grafo se puede colorear con B colores si y solo si existe un calendario con B bloques y cero choques. La transformación es polinomial, así que resolver los calendarios es al menos tan difícil como colorear grafos. Una de las pruebas es justamente un grafo convertido en calendario, con un coloreo de tres colores.
