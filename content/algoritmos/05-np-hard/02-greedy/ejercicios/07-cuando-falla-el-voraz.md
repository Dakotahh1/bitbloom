---
title: Cuando falla el voraz
difficulty: media
minutes: 22
tags:
  - greedy
  - mochila
  - programación dinámica
summary: Compara tres heurísticas voraces para la mochila con el óptimo de la programación dinámica.
hints:
  - Escribe una sola función voraz que reciba el orden de los objetos; las tres heurísticas solo cambian la clave con que ordenas.
  - text: 'La voraz no se detiene en el primer objeto que no cabe: sigue revisando, porque uno más liviano puede caber todavía.'
    after: 2
  - text: Para el óptimo usa la mochila de una fila de la lección de bottom-up, recorriendo la capacidad de mayor a menor.
    after: 3
tests:
  - in: |-
      5 10
      6 30
      5 24
      5 24
      1 3
      4 10
    out: |
      Mayor valor: 40
      Menor peso: 37
      Mayor valor por kilo: 33
      Óptimo: 48
      Alcanzan el óptimo: ninguna
  - in: |-
      4 7
      3 9
      4 12
      2 4
      5 5
    out: |
      Mayor valor: 21
      Menor peso: 13
      Mayor valor por kilo: 21
      Óptimo: 21
      Alcanzan el óptimo: mayor valor, mayor valor por kilo
  - in: 100 5000 13
    hidden: true
    out: |
      Mayor valor: 48440
      Menor peso: 46904
      Mayor valor por kilo: 48440
      Óptimo: 48440
      Alcanzan el óptimo: mayor valor, mayor valor por kilo
  - in: 60 800 5
    hidden: true
    out: |
      Mayor valor: 13958
      Menor peso: 13792
      Mayor valor por kilo: 15627
      Óptimo: 15706
      Alcanzan el óptimo: ninguna
  - in: 40 2000 9
    hidden: true
    out: |
      Mayor valor: 21306
      Menor peso: 19059
      Mayor valor por kilo: 21597
      Óptimo: 21597
      Alcanzan el óptimo: mayor valor por kilo
  - in: |-
      6 10
      1 6
      1 6
      2 9
      3 11
      5 14
      9 30
    hidden: true
    out: |
      Mayor valor: 36
      Menor peso: 32
      Mayor valor por kilo: 32
      Óptimo: 37
      Alcanzan el óptimo: ninguna
---

Para la mochila con objetos que no se pueden partir hay tres heurísticas voraces naturales: ordenar los objetos por **mayor valor**, por **menor peso** o por **mayor valor por kilo**, y después recorrerlos en ese orden llevando cada objeto que todavía cabe. Ninguna es óptima siempre: compáralas con el óptimo, calculado con programación dinámica.

La primera línea trae `n` y la capacidad `W`, y cada línea siguiente, el peso y el valor de un objeto; si la primera línea trae además una semilla, la plantilla genera pesos entre 1 y 100 y valores entre 1 y 1000. En los empates, primero el objeto de menor número. Muestra el valor de cada heurística, el óptimo y cuáles heurísticas lo alcanzan, o `ninguna`. Con la entrada:

```
5 10
6 30
5 24
5 24
1 3
4 10
```

La salida es:

```output
Mayor valor: 40
Menor peso: 37
Mayor valor por kilo: 33
Óptimo: 48
Alcanzan el óptimo: ninguna
```

Hay hasta 100 objetos y una capacidad de hasta 5000.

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


def leer_objetos():
    """Lee n, W y los objetos. Si la primera línea trae una semilla, los objetos se generan."""
    primera = list(map(int, input().split()))
    n, W = primera[0], primera[1]
    if len(primera) == 3:
        d = generar(2 * n, primera[2], 1000)
        return W, [(1 + d[2 * i] % 100, 1 + d[2 * i + 1]) for i in range(n)]
    return W, [tuple(map(int, input().split())) for _ in range(n)]


W, objetos = leer_objetos()
n = len(objetos)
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


def leer_objetos():
    """Lee n, W y los objetos. Si la primera línea trae una semilla, los objetos se generan."""
    primera = list(map(int, input().split()))
    n, W = primera[0], primera[1]
    if len(primera) == 3:
        d = generar(2 * n, primera[2], 1000)
        return W, [(1 + d[2 * i] % 100, 1 + d[2 * i + 1]) for i in range(n)]
    return W, [tuple(map(int, input().split())) for _ in range(n)]


W, objetos = leer_objetos()
n = len(objetos)


def voraz(orden):
    libre, total = W, 0
    for i in orden:
        peso, valor = objetos[i]
        if peso <= libre:
            libre -= peso
            total += valor
    return total


criterios = [
    ("Mayor valor", lambda i: (-objetos[i][1], i)),
    ("Menor peso", lambda i: (objetos[i][0], i)),
    ("Mayor valor por kilo", lambda i: (-objetos[i][1] / objetos[i][0], i)),
]
logrado = []
for nombre, clave in criterios:
    v = voraz(sorted(range(n), key=clave))
    logrado.append((nombre, v))
    print(f"{nombre}: {v}")

mejor = [0] * (W + 1)
for peso, valor in objetos:
    for c in range(W, peso - 1, -1):
        mejor[c] = max(mejor[c], valor + mejor[c - peso])
print("Óptimo:", mejor[W])
alcanzan = [nombre.lower() for nombre, v in logrado if v == mejor[W]]
print("Alcanzan el óptimo:", ", ".join(alcanzan) if alcanzan else "ninguna")
```

<!-- explicacion -->
Cada heurística cuesta O(n log n) y el óptimo, O(n · W). Mayor valor falla cuando los objetos valiosos son pesados; menor peso, cuando los livianos valen poco; y mayor valor por kilo, cuando el objeto más conveniente deja un espacio que nada más llena. En el ejemplo, el objeto 0 tiene el mejor valor por kilo, pero llevarlo impide llevar los objetos 1 y 2, que juntos llenan la mochila exacta.

En instancias al azar, mayor valor por kilo suele ser la mejor de las tres. Con un cambio pequeño gana además una garantía: si se compara su resultado con el del objeto más valioso que cabe solo y se elige lo mejor, nunca queda por debajo de la mitad del óptimo.

<!-- pasos -->
1. Escribe una función que reciba los objetos en cierto orden y lleve cada uno que todavía cabe.
2. Úsala con los tres órdenes: por valor, por peso y por valor por kilo.
3. En los empates, deja primero el de menor número.
4. Calcula el óptimo con la programación dinámica de la mochila.
5. Compara cada resultado con el óptimo y junta los nombres de las que lo alcanzan.

<!-- ojo -->
Si un objeto no cabe, no te detengas: uno más liviano que venga después puede caber.

<!-- pregunta -->
```quiz
question: La capacidad es 8. Hay un objeto de peso 5 y valor 9, y dos de peso 4 y valor 8. ¿Cuánto logra elegir por mayor valor?
options:
  - "9"
  - "16"
  - "17"
answer: 0
explain: Lleva el de 9 y quedan 3 kilos libres, donde no cabe ninguno. El óptimo es 16.
```
