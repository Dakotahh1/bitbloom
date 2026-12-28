---
title: Heurísticas para el vendedor viajero
minutes: 16
---

La programación dinámica de Held y Karp resuelve el vendedor viajero exacto hasta unas veinte ciudades. Para cientos o miles se usan heurísticas voraces, que construyen un recorrido en pocos pasos. Esta lección muestra las más conocidas, usando la distancia de Manhattan entre puntos de coordenadas enteras.

## Vecino más cercano

Desde la ciudad actual, ir siempre a la ciudad no visitada más cercana, y al final volver al inicio. Es la heurística que usaría cualquier persona.

```python run
def d(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])

def vecino_mas_cercano(ciudades, inicio=0):
    recorrido = [inicio]
    pendientes = set(range(len(ciudades))) - {inicio}
    while pendientes:
        actual = ciudades[recorrido[-1]]
        siguiente = min(pendientes, key=lambda j: (d(actual, ciudades[j]), j))
        recorrido.append(siguiente)
        pendientes.remove(siguiente)
    return recorrido

def largo(ciudades, recorrido):
    return sum(d(ciudades[recorrido[k]], ciudades[recorrido[(k + 1) % len(recorrido)]]) for k in range(len(recorrido)))

ciudades = [(0, 0), (2, 0), (10, 0), (10, 3), (3, 1), (0, 3)]
r = vecino_mas_cercano(ciudades)
print(r, largo(ciudades, r))
```

```output
[0, 1, 4, 5, 3, 2] 32
```

Cuesta O(n²). Su defecto es el final: después de visitar todo lo cercano, puede quedar una ciudad lejana que obliga a un viaje largo, y además hay que volver al inicio. En la práctica suele quedar un 25 % sobre el óptimo, y hay casos construidos a propósito en que queda mucho peor.

## Heurísticas de inserción

Otra familia parte de un recorrido pequeño, de dos o tres ciudades, y va **insertando** las demás. Insertar la ciudad c entre dos ciudades consecutivas a y b del recorrido aumenta su largo en

```
d(a, c) + d(c, b) − d(a, b)
```

Las variantes difieren en qué ciudad insertar en cada paso:

| Variante | Ciudad que se inserta |
| --- | --- |
| Más cercana | la más cercana a alguna ciudad del recorrido |
| Más lejana | la más lejana del recorrido, para fijar pronto la forma general |
| Más barata | la que, en su mejor posición, aumenta menos el largo |

En todas, la ciudad elegida se inserta en la posición donde aumenta menos el largo. La inserción más barata revisa todas las ciudades pendientes y todas las posiciones en cada paso: O(n²) por paso y O(n³) en total, o menos con más cuidado.

```pip
idea: Insertar una ciudad es quitar un arco del recorrido y poner dos.
question: De a hasta b hay 5, de a hasta c hay 4 y de c hasta b hay 3. ¿Cuánto aumenta el largo al insertar c entre a y b?
options:
  - "2"
  - "7"
  - "12"
answer: 0
explain: Se agregan 4 + 3 y se quita el 5.
```

```python run
def d(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])

def insercion_mas_barata(ciudades):
    n = len(ciudades)
    lejana = max(range(1, n), key=lambda j: (d(ciudades[0], ciudades[j]), -j))
    recorrido = [0, lejana]
    pendientes = set(range(n)) - set(recorrido)
    while pendientes:
        mejor = None
        for c in sorted(pendientes):
            for k in range(len(recorrido)):
                a, b = ciudades[recorrido[k]], ciudades[recorrido[(k + 1) % len(recorrido)]]
                aumento = d(a, ciudades[c]) + d(ciudades[c], b) - d(a, b)
                if mejor is None or aumento < mejor[0]:
                    mejor = (aumento, c, k + 1)
        _, c, pos = mejor
        recorrido.insert(pos, c)
        pendientes.remove(c)
    return recorrido

ciudades = [(0, 0), (2, 0), (10, 0), (10, 3), (3, 1), (0, 3)]
r = insercion_mas_barata(ciudades)
print(r, sum(d(ciudades[r[k]], ciudades[r[(k + 1) % len(r)]]) for k in range(len(r))))
```

```output
[0, 1, 2, 3, 4, 5] 30
```

En este ejemplo, la inserción más barata logra 30, contra 32 del vecino más cercano. El recorrido óptimo mide 28: ninguna de las dos lo encuentra.

## El arco más corto

Una heurística distinta mira los arcos en vez de las ciudades: ordena todos los pares de ciudades por distancia y agrega cada arco al recorrido siempre que ninguna ciudad quede con más de dos arcos y no se cierre un ciclo antes de tiempo. Para saber si un arco cerraría un ciclo antes de tiempo, basta revisar si sus dos extremos ya son las puntas de un mismo trozo de recorrido.

## Comparar heurísticas

Ninguna heurística gana siempre. Lo que se hace en la práctica es probarlas en instancias de distintos tamaños y formas, compararlas con el óptimo cuando se puede calcular, o con una cota inferior cuando no, y medir su tiempo. Es el diseño de experimentos del segundo módulo, ahora aplicado a la calidad de las soluciones además del tiempo.

```pip
idea: Para comparar dos heurísticas, dales los mismos datos y prueba muchos casos distintos. Con uno solo puede ganar cualquiera.
```

```quiz
question: ¿Cuál es el punto débil típico del vecino más cercano?
options:
  - Que cuesta O(2ⁿ)
  - Que al final pueden quedar ciudades lejanas que obligan a viajes largos, porque nunca planifica más allá del paso siguiente
  - Que no siempre visita todas las ciudades
answer: 1
explain: Cada paso es localmente bueno, pero las ciudades que se dejan para el final, y la vuelta al inicio, pueden costar mucho. Es el precio de no mirar hacia adelante.
```
