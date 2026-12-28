---
title: De la suma de subconjuntos a la mochila
difficulty: media
minutes: 22
tags:
  - reducciones
  - mochila
  - suma de subconjuntos
summary: Decide si algunos números suman exactamente una meta usando la mochila como caja negra, y encuentra cuáles.
hints:
  - 'Para decidir, llama a `mochila` con los números como pesos y como valores, y capacidad T: hay solución si y solo si devuelve T.'
  - text: 'Para encontrar los números, recorre la lista e intenta quitar cada uno: si sin él la mochila todavía devuelve T, quítalo para siempre.'
    after: 2
  - text: Cuenta cada llamada a `mochila`, incluida la primera que decide.
    after: 3
tests:
  - in: |-
      10 50
      41 34 21 20 8 7 7 4 3 3
    out: |
      Sí: 21 8 7 7 4 3
      Llamadas a mochila: 11
  - in: |-
      3 25
      6 10 14
    out: |
      No
      Llamadas a mochila: 1
  - in: |-
      22 777
      83 31 90 39 114 117 45 71 93 78 77 33 93 88 74 51 97 77 71 66 46 96
    hidden: true
    out: |
      Sí: 78 33 88 74 51 97 77 71 66 46 96
      Llamadas a mochila: 23
  - in: |-
      18 501
      58 116 144 118 172 166 52 148 110 120 102 70 54 120 112 94 56 132
    hidden: true
    out: |
      No
      Llamadas a mochila: 1
  - in: |-
      1 5
      5
    hidden: true
    out: |
      Sí: 5
      Llamadas a mochila: 2
  - in: |-
      7 59
      12 7 9 30 4 18 25
    hidden: true
    out: |
      Sí: 30 4 25
      Llamadas a mochila: 8
---

La plantilla trae una función `mochila` que calcula el mayor valor que cabe en una mochila. Úsala como caja negra, sin modificarla, para resolver la **suma de subconjuntos**: dados `n` números y una meta `T`, ¿algunos de ellos suman exactamente `T`?

- Si se puede, muestra `Sí` y los números de un subconjunto que suma `T`, en el orden de la entrada. Encuéntralo así: recorre los números en orden y quita cada uno si sin él todavía se alcanza `T`.
- Si no, muestra `No`.

Muestra también cuántas veces llamaste a `mochila`. Con la entrada:

```
10 50
41 34 21 20 8 7 7 4 3 3
```

La salida es:

```output
Sí: 21 8 7 7 4 3
Llamadas a mochila: 11
```

<!-- plantilla -->
```python
def mochila(pesos, valores, W):
    """Mayor valor que cabe en una mochila de capacidad W. No la modifiques: úsala como subrutina."""
    mejor = [0] * (W + 1)
    for p, v in zip(pesos, valores):
        for c in range(W, p - 1, -1):
            mejor[c] = max(mejor[c], v + mejor[c - p])
    return mejor[W]


n, T = map(int, input().split())
numeros = list(map(int, input().split()))
```

<!-- solucion -->
```python
def mochila(pesos, valores, W):
    """Mayor valor que cabe en una mochila de capacidad W. No la modifiques: úsala como subrutina."""
    mejor = [0] * (W + 1)
    for p, v in zip(pesos, valores):
        for c in range(W, p - 1, -1):
            mejor[c] = max(mejor[c], v + mejor[c - p])
    return mejor[W]


n, T = map(int, input().split())
numeros = list(map(int, input().split()))

llamadas = 0


def alcanza(lista):
    global llamadas
    llamadas += 1
    return mochila(lista, lista, T) == T


if not alcanza(numeros):
    print("No")
else:
    quedan = numeros[:]
    i = 0
    while i < len(quedan):
        sin = quedan[:i] + quedan[i + 1:]
        if alcanza(sin):
            quedan = sin
        else:
            i += 1
    print("Sí:", *quedan)
print("Llamadas a mochila:", llamadas)
```

<!-- explicacion -->
La reducción para decidir es directa: con peso igual a valor, lo más que cabe en capacidad T es T justo cuando algún subconjunto suma T. Para encontrar el subconjunto, la subrutina se usa n veces más: un número se puede quitar si el resto todavía alcanza T. Al final, cada número que queda es indispensable, y eso solo pasa si los que quedan suman exactamente T.

Son n + 1 llamadas a la mochila, así que encontrar cuesta apenas un factor n más que decidir. Y como la suma de subconjuntos es NP-completa, la reducción muestra también que la mochila es al menos igual de difícil.

<!-- pasos -->
1. Usa cada número como peso y como valor a la vez, con capacidad T.
2. Si el mejor valor que cabe es justo T, algún subconjunto suma T.
3. Pregunta primero con todos los números. Si no se alcanza, la respuesta es No.
4. Si se alcanza, recórrelos en orden y prueba la lista sin cada uno. Si todavía se alcanza, quítalo para siempre.
5. Suma uno cada vez que usas la mochila.

<!-- ojo -->
Al quitar un número, los demás se corren un lugar. Revisa que no te saltes ninguno.
