---
title: Pagar con la menor cantidad de monedas
difficulty: facil
minutes: 15
tags:
  - programación dinámica
  - recurrencias
  - algoritmos voraces
summary: Calcula la menor cantidad de monedas para pagar un monto y compárala con la estrategia de usar siempre la moneda más grande.
hints:
  - 'Escribe la recurrencia de la lección: f(M) = 1 + mín f(M − c) entre las monedas c que caben, con f(0) = 0 e infinito si no cabe ninguna.'
  - text: Para la voraz, recorre las monedas de mayor a menor tomando todas las que quepan de cada una. Si al final queda algo por pagar, no logró pagar.
    after: 2
tests:
  - in: |-
      1 5 12
      4
      15
      24
      20
      7
    out: |
      15: 3 monedas, la voraz usa 4
      24: 2 monedas, la voraz usa 2
      20: 4 monedas, la voraz usa 5
      7: 3 monedas, la voraz usa 3
  - in: |-
      4 7
      3
      8
      13
      18
    out: |
      8: 2 monedas, la voraz no logra pagar
      13: imposible
      18: 3 monedas, la voraz usa 3
  - in: |-
      1 6 10
      4
      12
      18
      25
      33
    hidden: true
    out: |
      12: 2 monedas, la voraz usa 3
      18: 3 monedas, la voraz usa 4
      25: 5 monedas, la voraz usa 7
      33: 5 monedas, la voraz usa 6
  - in: |-
      5 9 13
      4
      27
      1
      31
      40
    hidden: true
    out: |
      27: 3 monedas, la voraz no logra pagar
      1: imposible
      31: 3 monedas, la voraz usa 3
      40: 4 monedas, la voraz no logra pagar
  - in: |-
      1 4 9
      3
      12
      16
      26
    hidden: true
    out: |
      12: 3 monedas, la voraz usa 4
      16: 4 monedas, la voraz usa 5
      26: 4 monedas, la voraz usa 4
---

La primera línea trae los valores de las monedas disponibles, con todas las que se necesiten de cada valor. Después viene la cantidad de montos y un monto por línea.

Para cada monto, muestra la menor cantidad de monedas que lo pagan exactamente y cuántas usaría la estrategia voraz, que toma siempre la moneda más grande que cabe; si la voraz se queda sin monedas que quepan, la línea termina en `la voraz no logra pagar`. Si el monto no se puede pagar de ninguna forma, muestra `imposible`. Con la entrada:

```
1 5 12
4
15
24
20
7
```

La salida es:

```output
15: 3 monedas, la voraz usa 4
24: 2 monedas, la voraz usa 2
20: 4 monedas, la voraz usa 5
7: 3 monedas, la voraz usa 3
```

Los montos son pequeños, así que la recursión directa alcanza.

<!-- plantilla -->
```python
monedas = list(map(int, input().split()))
q = int(input())
for _ in range(q):
    monto = int(input())
```

<!-- solucion -->
```python
INF = float("inf")
monedas = list(map(int, input().split()))


def optimo(m):
    if m == 0:
        return 0
    mejor = INF
    for c in monedas:
        if c <= m:
            mejor = min(mejor, optimo(m - c) + 1)
    return mejor


def voraz(m):
    cuenta = 0
    for c in sorted(monedas, reverse=True):
        cuenta += m // c
        m %= c
    return cuenta if m == 0 else None


q = int(input())
for _ in range(q):
    monto = int(input())
    mejor = optimo(monto)
    if mejor == INF:
        print(f"{monto}: imposible")
        continue
    v = voraz(monto)
    texto = "la voraz no logra pagar" if v is None else f"la voraz usa {v}"
    print(f"{monto}: {mejor} monedas, {texto}")
```

<!-- explicacion -->
La recurrencia prueba cada moneda como la primera y resuelve lo que falta de la misma forma, así que no se le escapa ninguna manera de pagar. La voraz, en cambio, se compromete con la moneda más grande y nunca revisa esa elección.

Con monedas de 4 y 7, la voraz paga 8 con una de 7 y se queda con 1 que no puede pagar, aunque dos monedas de 4 bastaban. Con los sistemas de monedas que se usan en la práctica la voraz suele funcionar, pero eso depende de los valores, no es una propiedad general.

<!-- pasos -->
1. Para el óptimo, prueba cada moneda que cabe como la primera, y resuelve lo que falta de la misma forma.
2. Quédate con la menor cantidad. Para pagar 0 no hace falta ninguna.
3. Si ninguna moneda sirve, el monto es imposible. Puedes representarlo con infinito.
4. Para la voraz, recorre las monedas de mayor a menor y usa todas las que quepan de cada una.
5. Si al final le sobra algo por pagar, la voraz no lo logró.

<!-- ojo -->
Que la voraz no logre pagar no quiere decir que el monto sea imposible.

<!-- pregunta -->
```quiz
question: Hay monedas de 1, 4 y 5, y el monto es 8. ¿Cuántas monedas usa la mejor forma, y cuántas la voraz?
options:
  - "2 y 2"
  - "2 y 4"
  - "4 y 4"
answer: 1
explain: La mejor es 4 + 4. La voraz toma 5 + 1 + 1 + 1.
```
