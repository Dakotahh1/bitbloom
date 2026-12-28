---
title: Separar las palabras
difficulty: dificil
minutes: 35
tags:
  - programación dinámica
  - reconstrucción
  - cadenas
summary: Separa un texto sin espacios en la menor cantidad de palabras de un diccionario, o encuentra hasta dónde se puede.
tests:
  - in: |-
      18
      de del la las lago gol go lo ola olas sal sala salas as a al ala alas
      delagolasalas
    out: |
      Palabras: 4
      de lago las alas
  - in: |-
      18
      de del la las lago gol go lo ola olas sal sala salas as a al ala alas
      lasolasdelmar
    out: |
      No se puede separar: el prefijo separable más largo tiene 10 letras
  - in: 80 4000 7 0
    hidden: true
    out: |
      Palabras: 3994
      Primera: lasanumo, última: lafe, más larga: lasanumo
  - in: 40 3000 3 1
    hidden: true
    out: |
      No se puede separar: el prefijo separable más largo tiene 8152 letras
  - in: 25 12 5 0
    hidden: true
    out: |
      Palabras: 12
      lomorime suba colori veti sasanu mo rarave ni merave tife sasanu femo
  - in: |-
      3
      ab a b
      abab
    hidden: true
    out: |
      Palabras: 2
      ab ab
  - in: |-
      2
      aa b
      ab
    hidden: true
    out: |
      No se puede separar: el prefijo separable más largo tiene 0 letras
---

Un texto perdió sus espacios y hay que separarlo en palabras de un diccionario, usando la **menor cantidad de palabras** posible. Si hay varias separaciones con esa cantidad, se elige la que tiene la primera palabra más larga; si siguen empatadas, la que tiene la segunda más larga, y así sucesivamente. Si el texto no se puede separar, muestra el largo del prefijo más largo que sí se puede separar.

La primera línea trae la cantidad de palabras del diccionario, la segunda el diccionario y la tercera el texto; si la primera línea trae cuatro números, la plantilla genera un diccionario de palabras inventadas y un texto. Muestra la cantidad de palabras y, si son a lo más 20, la separación; si son más, la primera palabra, la última y la más larga (la primera si hay varias), en una línea como `Primera: sol, última: mar, más larga: laguna`. Con la entrada:

```
18
de del la las lago gol go lo ola olas sal sala salas as a al ala alas
delagolasalas
```

La salida es:

```output
Palabras: 4
de lago las alas
```

Con la entrada:

```
18
de del la las lago gol go lo ola olas sal sala salas as a al ala alas
lasolasdelmar
```

la salida es:

```output
No se puede separar: el prefijo separable más largo tiene 10 letras
```

Los textos de las pruebas grandes tienen unas 20 000 letras.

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

SILABAS = ["sa", "me", "lo", "ri", "mo", "pe", "ni", "su", "la", "ve", "nu", "ra", "co", "ti", "ba", "fe"]


def generar_caso(d, n, semilla, error):
    """Un diccionario de palabras inventadas y un texto con n de ellas, sin espacios."""
    x = generar(5 * d + n, semilla, 1000)
    diccionario = []
    for i in range(d):
        silabas = 1 + x[5 * i] % 4
        palabra = "".join(SILABAS[x[5 * i + 1 + s] % len(SILABAS)] for s in range(silabas))
        if palabra not in diccionario:
            diccionario.append(palabra)
    texto = "".join(diccionario[x[5 * d + k] % len(diccionario)] for k in range(n))
    if error:
        texto = texto[:len(texto) // 2] + "x" + texto[len(texto) // 2:]
    return diccionario, texto


def leer_caso():
    """Lee el diccionario y el texto. Si la primera línea trae cuatro números, se generan."""
    primera = input().split()
    if len(primera) == 4:
        return generar_caso(*map(int, primera))
    return input().split(), input()


diccionario, texto = leer_caso()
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

SILABAS = ["sa", "me", "lo", "ri", "mo", "pe", "ni", "su", "la", "ve", "nu", "ra", "co", "ti", "ba", "fe"]


def generar_caso(d, n, semilla, error):
    """Un diccionario de palabras inventadas y un texto con n de ellas, sin espacios."""
    x = generar(5 * d + n, semilla, 1000)
    diccionario = []
    for i in range(d):
        silabas = 1 + x[5 * i] % 4
        palabra = "".join(SILABAS[x[5 * i + 1 + s] % len(SILABAS)] for s in range(silabas))
        if palabra not in diccionario:
            diccionario.append(palabra)
    texto = "".join(diccionario[x[5 * d + k] % len(diccionario)] for k in range(n))
    if error:
        texto = texto[:len(texto) // 2] + "x" + texto[len(texto) // 2:]
    return diccionario, texto


def leer_caso():
    """Lee el diccionario y el texto. Si la primera línea trae cuatro números, se generan."""
    primera = input().split()
    if len(primera) == 4:
        return generar_caso(*map(int, primera))
    return input().split(), input()


diccionario, texto = leer_caso()
palabras = set(diccionario)
largo = max(len(p) for p in palabras)
n = len(texto)
NUNCA = n + 1
mejor = [NUNCA] * (n + 1)          # mejor[i]: la menor cantidad de palabras para texto[i:]
corte = [0] * (n + 1)
mejor[n] = 0
for i in range(n - 1, -1, -1):
    for l in range(1, min(largo, n - i) + 1):
        if texto[i:i + l] in palabras and mejor[i + l] + 1 <= mejor[i]:   # en un empate, la más larga
            mejor[i], corte[i] = mejor[i + l] + 1, i + l

if mejor[0] < NUNCA:
    separadas = []
    i = 0
    while i < n:
        separadas.append(texto[i:corte[i]])
        i = corte[i]
    print("Palabras:", len(separadas))
    if len(separadas) <= 20:
        print(*separadas)
    else:
        print(f"Primera: {separadas[0]}, última: {separadas[-1]}, más larga: {max(separadas, key=len)}")
else:
    alcanza = [False] * (n + 1)    # alcanza[i]: texto[:i] se puede separar
    alcanza[0] = True
    for i in range(n):
        if alcanza[i]:
            for l in range(1, min(largo, n - i) + 1):
                if texto[i:i + l] in palabras:
                    alcanza[i + l] = True
    p = max(i for i in range(n + 1) if alcanza[i])
    print(f"No se puede separar: el prefijo separable más largo tiene {p} letras")
```

<!-- explicacion -->
Si m(i) es la menor cantidad de palabras para separar `texto[i:]`, entonces m(n) = 0 y m(i) es 1 más el menor m(i + l) entre los largos l para los que `texto[i:i + l]` está en el diccionario. La tabla se llena desde el final, y cada casilla prueba a lo más tantos largos como letras tiene la palabra más larga, así que todo cuesta O(n · L) consultas a un conjunto. Probar cada palabra del diccionario en cada posición también funciona, pero cuesta O(n · d · L).

El desempate es el mismo del segundo informe: al recorrer los largos de menor a mayor y reemplazar también en un empate, `corte[i]` queda en la palabra más larga entre las que logran el mínimo. Cuando el texto no se puede separar, la tabla hacia adelante `alcanza` marca qué prefijos sí se pueden, y el mayor marcado es la respuesta.
