---
title: 'Parte 3: el experimento'
difficulty: media
minutes: 40
tags:
  - programación dinámica
  - voraz
  - experimentos
summary: Compara el costo del método voraz con el óptimo y el trabajo de la tabla con el de la recursión sin memoria.
tests:
  - in: 30 200 7
    out: |
      200 palabras
        Voraz: 1149, óptimo: 955 (el voraz cuesta 20 % más)
        Pares revisados: 837, llamadas sin memoria: un número de 58 cifras
      400 palabras
        Voraz: 1931, óptimo: 1613 (el voraz cuesta 19 % más)
        Pares revisados: 1700, llamadas sin memoria: un número de 115 cifras
      800 palabras
        Voraz: 3822, óptimo: 3242 (el voraz cuesta 17 % más)
        Pares revisados: 3439, llamadas sin memoria: un número de 229 cifras
      1600 palabras
        Voraz: 6889, óptimo: 5893 (el voraz cuesta 16 % más)
        Pares revisados: 7080, llamadas sin memoria: un número de 459 cifras
  - in: 20 50 3
    out: |
      50 palabras
        Voraz: 438, óptimo: 374 (el voraz cuesta 17 % más)
        Pares revisados: 135, llamadas sin memoria: un número de 13 cifras
      100 palabras
        Voraz: 896, óptimo: 768 (el voraz cuesta 16 % más)
        Pares revisados: 267, llamadas sin memoria: un número de 25 cifras
      200 palabras
        Voraz: 1534, óptimo: 1334 (el voraz cuesta 14 % más)
        Pares revisados: 550, llamadas sin memoria: un número de 50 cifras
      400 palabras
        Voraz: 2922, óptimo: 2442 (el voraz cuesta 19 % más)
        Pares revisados: 1108, llamadas sin memoria: un número de 100 cifras
  - in: 40 500 5
    hidden: true
    out: |
      500 palabras
        Voraz: 1736, óptimo: 1500 (el voraz cuesta 15 % más)
        Pares revisados: 3003, llamadas sin memoria: un número de 149 cifras
      1000 palabras
        Voraz: 2977, óptimo: 2595 (el voraz cuesta 14 % más)
        Pares revisados: 5989, llamadas sin memoria: un número de 297 cifras
      2000 palabras
        Voraz: 5774, óptimo: 5050 (el voraz cuesta 14 % más)
        Pares revisados: 12053, llamadas sin memoria: un número de 594 cifras
      4000 palabras
        Voraz: 11976, óptimo: 10120 (el voraz cuesta 18 % más)
        Pares revisados: 24019, llamadas sin memoria: un número de 1186 cifras
  - in: 60 100 11
    hidden: true
    out: |
      100 palabras
        Voraz: 57, óptimo: 57 (el voraz también es óptimo)
        Pares revisados: 795, llamadas sin memoria: un número de 31 cifras
      200 palabras
        Voraz: 156, óptimo: 156 (el voraz también es óptimo)
        Pares revisados: 1674, llamadas sin memoria: un número de 61 cifras
      400 palabras
        Voraz: 742, óptimo: 628 (el voraz cuesta 18 % más)
        Pares revisados: 3528, llamadas sin memoria: un número de 121 cifras
      800 palabras
        Voraz: 1428, óptimo: 1198 (el voraz cuesta 19 % más)
        Pares revisados: 7127, llamadas sin memoria: un número de 241 cifras
  - in: 14 120 2
    hidden: true
    out: |
      120 palabras
        Voraz: 1144, óptimo: 1040 (el voraz cuesta 10 % más)
        Pares revisados: 230, llamadas sin memoria: un número de 23 cifras
      240 palabras
        Voraz: 2504, óptimo: 2236 (el voraz cuesta 11 % más)
        Pares revisados: 467, llamadas sin memoria: un número de 44 cifras
      480 palabras
        Voraz: 4960, óptimo: 4498 (el voraz cuesta 10 % más)
        Pares revisados: 919, llamadas sin memoria: un número de 85 cifras
      960 palabras
        Voraz: 10091, óptimo: 9337 (el voraz cuesta 8 % más)
        Pares revisados: 1821, llamadas sin memoria: un número de 167 cifras
---

Compara la programación dinámica con dos alternativas: el método **voraz**, que pone en cada línea todas las palabras que caben, y la recursión sin memoria de la parte 1. La entrada trae el ancho `W`, una cantidad de palabras `n` y una semilla. Para cada tamaño `n`, `2n`, `4n` y `8n`, genera las palabras con `generar_palabras` y la misma semilla, y muestra:

- el costo del voraz, el óptimo y cuánto más caro es el voraz, en porcentaje redondeado hacia abajo;
- los **pares revisados** por la programación dinámica: las veces que prueba dónde termina una primera línea;
- cuántas cifras tiene la cantidad de llamadas que haría la recursión sin memoria. No la ejecutes: esa cantidad también cumple una recurrencia, porque las llamadas de `mejor(i)` son 1 más las de cada `mejor(j)` a la que llama.

La plantilla es la solución de la parte 2. Con la entrada `30 200 7`:

```output
200 palabras
  Voraz: 1149, óptimo: 955 (el voraz cuesta 20 % más)
  Pares revisados: 837, llamadas sin memoria: un número de 58 cifras
400 palabras
  Voraz: 1931, óptimo: 1613 (el voraz cuesta 19 % más)
  Pares revisados: 1700, llamadas sin memoria: un número de 115 cifras
800 palabras
  Voraz: 3822, óptimo: 3242 (el voraz cuesta 17 % más)
  Pares revisados: 3439, llamadas sin memoria: un número de 229 cifras
1600 palabras
  Voraz: 6889, óptimo: 5893 (el voraz cuesta 16 % más)
  Pares revisados: 7080, llamadas sin memoria: un número de 459 cifras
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

SILABAS = ["la", "me", "ri", "to", "su", "na", "ve", "co", "pi", "ra",
           "lu", "de", "mo", "sa", "ti", "bre", "cal", "dor", "en", "mar"]


def generar_palabras(n, semilla):
    """n palabras inventadas, de una a cuatro sílabas."""
    d = generar(5 * n, semilla, 1000)
    palabras = []
    for i in range(n):
        silabas = 1 + d[5 * i] % 4
        palabras.append("".join(SILABAS[d[5 * i + 1 + s] % len(SILABAS)] for s in range(silabas)))
    return palabras


def leer_parrafo():
    """Lee el ancho y las palabras. Si la primera línea trae además n y una semilla, se generan."""
    primera = list(map(int, input().split()))
    if len(primera) == 3:
        return primera[0], generar_palabras(primera[1], primera[2])
    return primera[0], input().split()


def resolver(palabras):
    """La tabla del menor costo desde cada palabra y dónde termina su primera línea."""
    n = len(palabras)
    mejor = [0] * (n + 1)
    corte = [n] * (n + 1)
    for i in range(n - 1, -1, -1):
        mejor[i] = None
        ancho, j = -1, i
        while j < n and ancho + 1 + len(palabras[j]) <= W:
            ancho += 1 + len(palabras[j])
            j += 1
            costo = (0 if j == n else (W - ancho) ** 2) + mejor[j]
            if mejor[i] is None or costo <= mejor[i]:      # en un empate, la línea más larga
                mejor[i], corte[i] = costo, j
    return mejor, corte


W, palabras = leer_parrafo()
n = len(palabras)
mejor, corte = resolver(palabras)
lineas = []
i = 0
while i < n:
    lineas.append(" ".join(palabras[i:corte[i]]))
    i = corte[i]

print("Costo mínimo:", mejor[0])
print("Líneas:", len(lineas))
if n <= 40:
    for linea in lineas:
        print(f"|{linea:<{W}}|")
else:
    print(f"Primera: |{lineas[0]:<{W}}|")
    print(f"Última: |{lineas[-1]:<{W}}|")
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

SILABAS = ["la", "me", "ri", "to", "su", "na", "ve", "co", "pi", "ra",
           "lu", "de", "mo", "sa", "ti", "bre", "cal", "dor", "en", "mar"]


def generar_palabras(n, semilla):
    """n palabras inventadas, de una a cuatro sílabas."""
    d = generar(5 * n, semilla, 1000)
    palabras = []
    for i in range(n):
        silabas = 1 + d[5 * i] % 4
        palabras.append("".join(SILABAS[d[5 * i + 1 + s] % len(SILABAS)] for s in range(silabas)))
    return palabras


def leer_parrafo():
    """Lee el ancho y las palabras. Si la primera línea trae además n y una semilla, se generan."""
    primera = list(map(int, input().split()))
    if len(primera) == 3:
        return primera[0], generar_palabras(primera[1], primera[2])
    return primera[0], input().split()


def voraz(palabras):
    """El costo de poner en cada línea todas las palabras que caben."""
    costo = 0
    ancho = -1
    for p in palabras:
        if ancho + 1 + len(p) <= W:
            ancho += 1 + len(p)
        else:
            costo += (W - ancho) ** 2
            ancho = len(p)
    return costo                              # la última línea no se cobra


def optimo(palabras):
    """El menor costo, los pares (i, j) revisados y las llamadas que haría la recursión sin memoria."""
    n = len(palabras)
    mejor = [0] * (n + 1)
    llamadas = [1] * (n + 1)
    pares = 0
    for i in range(n - 1, -1, -1):
        mejor[i] = None
        ancho, j = -1, i
        while j < n and ancho + 1 + len(palabras[j]) <= W:
            ancho += 1 + len(palabras[j])
            j += 1
            pares += 1
            costo = (0 if j == n else (W - ancho) ** 2) + mejor[j]
            if mejor[i] is None or costo < mejor[i]:
                mejor[i] = costo
            llamadas[i] += llamadas[j]        # mejor(i) llama a mejor(j)
    return mejor[0], pares, llamadas[0]


W, n, semilla = map(int, input().split())
for tam in (n, 2 * n, 4 * n, 8 * n):
    palabras = generar_palabras(tam, semilla)
    v = voraz(palabras)
    o, pares, llamadas = optimo(palabras)
    if v == o:
        comparacion = "el voraz también es óptimo"
    else:
        comparacion = f"el voraz cuesta {100 * (v - o) // o} % más"
    print(f"{tam} palabras")
    print(f"  Voraz: {v}, óptimo: {o} ({comparacion})")
    print(f"  Pares revisados: {pares}, llamadas sin memoria: un número de {len(str(llamadas))} cifras")
```

<!-- explicacion -->
El voraz es rápido y fácil de programar, pero no es óptimo: llenar una línea al máximo puede dejar a la siguiente muy corta, y el cuadrado castiga mucho ese desequilibrio. En los párrafos generados suele costar entre un 10 y un 20 % más que el óptimo, y la diferencia no desaparece al alargar el párrafo. Con líneas anchas y párrafos cortos a veces acierta, pero nada lo garantiza.

Los pares revisados crecen linealmente con la cantidad de palabras, mientras que las llamadas sin memoria crecen exponencialmente: con unas pocas centenas de palabras ya son números de decenas o cientos de cifras. La cantidad de llamadas se calcula con la misma tabla, porque cumple la recurrencia c(n) = 1 y c(i) = 1 más la suma de los c(j) de cada primera línea posible: es un ejemplo de cómo un análisis también puede hacerse con programación dinámica.
