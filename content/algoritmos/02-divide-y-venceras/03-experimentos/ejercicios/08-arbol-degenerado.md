---
title: Árboles que se vuelven listas
difficulty: media
minutes: 22
tags:
  - experimentos
  - árboles de búsqueda
summary: Inserta claves en un árbol de búsqueda sin balancear y mide cómo el orden de llegada cambia su altura.
hints:
  - 'Representa el árbol con tres listas: clave, izq y der, donde izq[i] y der[i] son el índice del hijo o −1. Así no necesitas clases.'
  - text: 'Inserta sin recursión: baja desde la raíz con un ciclo, contando una comparación por cada nodo que visitas. Con claves ordenadas el camino mide n, y una recursión tan profunda fallaría.'
    after: 2
  - text: La profundidad del nodo nuevo es la cantidad de nodos que visitaste. La altura del árbol es la mayor profundidad.
    after: 3
tests:
  - in: 8 3
    out: |
      aleatorio: comparaciones 18, altura 5
      ordenado: comparaciones 28, altura 7
      inverso: comparaciones 28, altura 7
      zigzag: comparaciones 28, altura 7
  - in: 1000 5
    out: |
      aleatorio: comparaciones 10751, altura 18
      ordenado: comparaciones 499500, altura 999
      inverso: comparaciones 499500, altura 999
      zigzag: comparaciones 499500, altura 999
  - in: 700 9
    hidden: true
    out: |
      aleatorio: comparaciones 6903, altura 18
      ordenado: comparaciones 244650, altura 699
      inverso: comparaciones 244650, altura 699
      zigzag: comparaciones 244650, altura 699
  - in: 1 4
    hidden: true
    out: |
      aleatorio: comparaciones 0, altura 0
      ordenado: comparaciones 0, altura 0
      inverso: comparaciones 0, altura 0
      zigzag: comparaciones 0, altura 0
---

Inserta las claves de cada caso, en orden, en un árbol de búsqueda binaria sin balancear: cada clave baja desde la raíz, a la izquierda si es menor que la del nodo y a la derecha si es mayor, hasta encontrar un lugar vacío. Si encuentra una clave igual, no se inserta.

La entrada trae `n` y una semilla, y la plantilla arma cuatro casos: aleatorio, ordenado, inverso y zigzag (1, n, 2, n − 1, 3…). Para cada uno, muestra:

- las **comparaciones**: la suma, para todas las inserciones, de los nodos que se visitaron;
- la **altura**: la mayor cantidad de aristas entre la raíz y un nodo. Un árbol de un solo nodo tiene altura 0.

Con la entrada `8 3`:

```output
aleatorio: comparaciones 18, altura 5
ordenado: comparaciones 28, altura 7
inverso: comparaciones 28, altura 7
zigzag: comparaciones 28, altura 7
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


def casos(n, semilla):
    zigzag = []
    lo, hi = 1, n
    while lo <= hi:
        zigzag.append(lo)
        if lo != hi:
            zigzag.append(hi)
        lo, hi = lo + 1, hi - 1
    return {
        "aleatorio": generar(n, semilla, 1000000),
        "ordenado": list(range(1, n + 1)),
        "inverso": list(range(n, 0, -1)),
        "zigzag": zigzag,
    }


n, semilla = map(int, input().split())
for tipo, claves in casos(n, semilla).items():
    pass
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


def casos(n, semilla):
    zigzag = []
    lo, hi = 1, n
    while lo <= hi:
        zigzag.append(lo)
        if lo != hi:
            zigzag.append(hi)
        lo, hi = lo + 1, hi - 1
    return {
        "aleatorio": generar(n, semilla, 1000000),
        "ordenado": list(range(1, n + 1)),
        "inverso": list(range(n, 0, -1)),
        "zigzag": zigzag,
    }


def medir(claves):
    clave, izq, der = [], [], []
    comparaciones = 0
    altura = 0
    for x in claves:
        if not clave:
            clave.append(x)
            izq.append(-1)
            der.append(-1)
            continue
        nodo, profundidad = 0, 0
        while True:
            comparaciones += 1
            if x == clave[nodo]:
                break
            hijos = izq if x < clave[nodo] else der
            profundidad += 1
            if hijos[nodo] == -1:
                hijos[nodo] = len(clave)
                clave.append(x)
                izq.append(-1)
                der.append(-1)
                altura = max(altura, profundidad)
                break
            nodo = hijos[nodo]
    return comparaciones, altura


n, semilla = map(int, input().split())
for tipo, claves in casos(n, semilla).items():
    c, h = medir(claves)
    print(f"{tipo}: comparaciones {c}, altura {h}")
```

<!-- explicacion -->
Con claves aleatorias, el árbol queda con una altura de unas pocas veces log₂ n y cada inserción cuesta O(log n). Con claves ordenadas, inversas o en zigzag, cada clave nueva cae al final de una cadena: el árbol es una lista disfrazada, la altura llega a n − 1 y las inserciones suman n(n − 1)/2 comparaciones.

Este es el caso de borde de la tabla de la primera lección: un experimento que compare un árbol de búsqueda con una tabla hash usando solo claves aleatorias esconde que el árbol sin balancear se degenera con datos que llegan en orden, algo muy común en la práctica. Los árboles balanceados existen justamente para evitarlo.

<!-- pasos -->
1. Guarda el árbol en tres listas: la clave de cada nodo, su hijo izquierdo y su hijo derecho.
2. La primera clave es la raíz, y no visita a nadie.
3. Cada clave baja desde la raíz. Suma una comparación por cada nodo que visita.
4. En el primer lugar vacío, crea el nodo. Su profundidad es una más que la del último que visitó.
5. La altura es la mayor de esas profundidades.

<!-- ojo -->
Con los datos en orden, el árbol tiene un nivel por cada clave. Baja con un ciclo, no con recursión.

<!-- pregunta -->
```quiz
question: Se insertan 4, 2, 6 y 1. ¿Cuántas comparaciones se hacen en total?
options:
  - "3"
  - "4"
  - "6"
answer: 1
explain: El 2 y el 6 visitan un nodo, y el 1 visita dos. El 4 llega al árbol vacío.
```
