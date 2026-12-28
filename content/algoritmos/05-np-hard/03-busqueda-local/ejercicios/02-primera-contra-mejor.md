---
title: Primera mejora contra mejor mejora
difficulty: media
minutes: 25
tags:
  - búsqueda local
  - makespan
  - función objetivo
summary: Equilibra las cargas de las máquinas con dos estrategias de búsqueda local y compara cuánto revisa cada una.
hints:
  - Guarda la asignación de cada trabajo y la carga de cada máquina; un movimiento solo cambia dos cargas.
  - text: En la primera mejora, después de aplicar un movimiento sal de los dos ciclos y vuelve a empezar desde el trabajo 0. Una variable `mejoro` controla el ciclo de afuera.
    after: 2
  - text: Cuenta un vecino revisado cada vez que evalúas un par (trabajo, máquina) distinto de la máquina actual, también en la última revisión, la que no encuentra mejoras.
    after: 3
tests:
  - in: |-
      10 3
      7 2 9 4 8 3 6 5 1 9
    out: |
      Inicial: makespan 26
      Primera mejora: makespan 19, 3 movimientos, 35 vecinos revisados
      Mejor mejora: makespan 19, 2 movimientos, 60 vecinos revisados
      Cota inferior: 18
  - in: |-
      2 4
      3 5
    out: |
      Inicial: makespan 5
      Primera mejora: makespan 5, 0 movimientos, 6 vecinos revisados
      Mejor mejora: makespan 5, 0 movimientos, 6 vecinos revisados
      Cota inferior: 5
  - in: 200 10 3
    hidden: true
    out: |
      Inicial: makespan 1164
      Primera mejora: makespan 979, 100 movimientos, 33586 vecinos revisados
      Mejor mejora: makespan 976, 12 movimientos, 23400 vecinos revisados
      Cota inferior: 976
  - in: 120 4 9
    hidden: true
    out: |
      Inicial: makespan 1899
      Primera mejora: makespan 1711, 21 movimientos, 1183 vecinos revisados
      Mejor mejora: makespan 1711, 5 movimientos, 2160 vecinos revisados
      Cota inferior: 1709
  - in: |-
      14 5
      12 40 7 33 21 8 30 15 26 9 18 5 37 11
    hidden: true
    out: |
      Inicial: makespan 75
      Primera mejora: makespan 59, 9 movimientos, 231 vecinos revisados
      Mejor mejora: makespan 59, 4 movimientos, 280 vecinos revisados
      Cota inferior: 55
---

Una búsqueda local para el makespan parte de una asignación de trabajos a máquinas y, en cada movimiento, cambia un trabajo de máquina. Minimizar directamente el makespan es una función objetivo gruesa: mover un trabajo entre dos máquinas que no son la más cargada no lo cambia. Usa una más fina, la suma de los cuadrados de las cargas, que baja cuando las cargas se emparejan.

Parte asignando el trabajo `i` a la máquina `i % m`. Mover el trabajo `i`, de duración `d`, de la máquina `a` a la `b` cambia la suma de cuadrados en 2d · (carga(b) + d − carga(a)), así que mejora si y solo si carga(b) + d < carga(a). Los vecinos se revisan en orden: el trabajo 0 hacia cada máquina distinta de la suya, de la 0 a la `m − 1`; después el trabajo 1, y así.

- **Primera mejora:** aplica el primer vecino que mejora y vuelve a revisar desde el comienzo.
- **Mejor mejora:** revisa todos los vecinos y aplica el que más baja la suma de cuadrados; si empatan, el primero revisado.

Ambas parten de la misma asignación y se detienen cuando una revisión completa no encuentra mejoras. Cuenta los movimientos y los vecinos revisados, incluida la última revisión. Muestra el makespan inicial, el resultado de cada estrategia y la cota inferior de Graham. La entrada es como la de Graham. Con la entrada:

```
10 3
7 2 9 4 8 3 6 5 1 9
```

La salida es:

```output
Inicial: makespan 26
Primera mejora: makespan 19, 3 movimientos, 35 vecinos revisados
Mejor mejora: makespan 19, 2 movimientos, 60 vecinos revisados
Cota inferior: 18
```

Hay hasta 200 trabajos y 10 máquinas.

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


def leer_trabajos():
    """Lee n, m y las duraciones. Si la primera línea trae una semilla, las duraciones se generan."""
    primera = list(map(int, input().split()))
    n, m = primera[0], primera[1]
    if len(primera) == 3:
        return m, [1 + x for x in generar(n, primera[2], 100)]
    return m, list(map(int, input().split()))


m, duraciones = leer_trabajos()
n = len(duraciones)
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


def leer_trabajos():
    """Lee n, m y las duraciones. Si la primera línea trae una semilla, las duraciones se generan."""
    primera = list(map(int, input().split()))
    n, m = primera[0], primera[1]
    if len(primera) == 3:
        return m, [1 + x for x in generar(n, primera[2], 100)]
    return m, list(map(int, input().split()))


m, duraciones = leer_trabajos()
n = len(duraciones)

inicial = [i % m for i in range(n)]


def cargas_de(asignacion):
    cargas = [0] * m
    for i, j in enumerate(asignacion):
        cargas[j] += duraciones[i]
    return cargas


def primera_mejora():
    asignacion, cargas = inicial[:], cargas_de(inicial)
    movimientos = revisados = 0
    mejoro = True
    while mejoro:
        mejoro = False
        for i in range(n):
            a, d = asignacion[i], duraciones[i]
            for b in range(m):
                if b == a:
                    continue
                revisados += 1
                if cargas[b] + d < cargas[a]:
                    cargas[a] -= d
                    cargas[b] += d
                    asignacion[i] = b
                    movimientos += 1
                    mejoro = True
                    break
            if mejoro:
                break
    return max(cargas), movimientos, revisados


def mejor_mejora():
    asignacion, cargas = inicial[:], cargas_de(inicial)
    movimientos = revisados = 0
    while True:
        mejor = (0, -1, -1)
        for i in range(n):
            a, d = asignacion[i], duraciones[i]
            for b in range(m):
                if b == a:
                    continue
                revisados += 1
                cambio = 2 * d * (cargas[b] + d - cargas[a])
                if cambio < mejor[0]:
                    mejor = (cambio, i, b)
        if mejor[1] == -1:
            return max(cargas), movimientos, revisados
        _, i, b = mejor
        cargas[asignacion[i]] -= duraciones[i]
        cargas[b] += duraciones[i]
        asignacion[i] = b
        movimientos += 1


print("Inicial: makespan", max(cargas_de(inicial)))
for nombre, (makespan, movimientos, revisados) in (("Primera mejora", primera_mejora()), ("Mejor mejora", mejor_mejora())):
    print(f"{nombre}: makespan {makespan}, {movimientos} movimiento{'' if movimientos == 1 else 's'}, {revisados} vecinos revisados")
print("Cota inferior:", max(max(duraciones), -(-sum(duraciones) // m)))
```

<!-- explicacion -->
Cada revisión completa cuesta O(n · m), y cada vecino se evalúa en O(1) porque un movimiento solo cambia dos cargas. La mejor mejora hace una revisión completa por movimiento; la primera mejora suele detenerse mucho antes, pero da más pasos, porque cada uno mejora menos.

En el ejemplo, la primera mejora revisa 35 vecinos y la mejor mejora 60, y ambas terminan en el mismo makespan. Pero no siempre gana la primera: en una de las pruebas, con 200 trabajos y 10 máquinas, la primera mejora hace 100 movimientos pequeños y revisa más de 33 000 vecinos, mientras que la mejor mejora necesita 12 movimientos y 23 400 vecinos, y además termina en la cota inferior, así que su solución es óptima. Cuál conviene depende del problema y se decide con experimentos.

<!-- pasos -->
1. Arma la asignación inicial y la carga de cada máquina.
2. Revisa los vecinos en el orden del enunciado: trabajo por trabajo y, en cada uno, máquina por máquina.
3. Un cambio mejora si la máquina de destino, con el trabajo puesto, queda con menos carga que la que tenía la de origen.
4. La primera mejora lo aplica apenas lo encuentra y vuelve al comienzo.
5. La mejor mejora los revisa todos y aplica el que más baja la suma de cuadrados.
6. Cuenta cada vecino que miras, sirva o no.

<!-- ojo -->
La última revisión, la que no encuentra nada, también suma vecinos revisados.

<!-- pregunta -->
```quiz
question: Hay 5 trabajos y 3 máquinas, y ningún cambio mejora. ¿Cuántos vecinos se revisan?
options:
  - "5"
  - "10"
  - "15"
answer: 1
explain: Cada trabajo puede ir a las 2 máquinas distintas de la suya.
```
