---
title: 'Parte 2: programación dinámica'
difficulty: media
minutes: 50
tags:
  - programación dinámica
  - bottom-up
  - reconstrucción
summary: Calcula el menor costo con una tabla y reconstruye el párrafo, eligiendo entre los empates la división con las primeras líneas más largas.
tests:
  - in: |-
      20
      el agua del río baja despacio entre las piedras y lleva hojas secas hasta el mar
    out: |
      Costo mínimo: 27
      Líneas: 5
      |el agua del río     |
      |baja despacio entre |
      |las piedras y lleva |
      |hojas secas hasta el|
      |mar                 |
  - in: |-
      8
      un gato gris duerme junto a la estufa
    out: |
      Costo mínimo: 46
      Líneas: 6
      |un gato |
      |gris    |
      |duerme  |
      |junto   |
      |a la    |
      |estufa  |
  - in: 30 20000 7
    hidden: true
    out: |
      Costo mínimo: 70510
      Líneas: 4714
      Primera: |desasa susumarve bremolara    |
      Última: |vemosamo                      |
  - in: 45 5000 3
    hidden: true
    out: |
      Costo mínimo: 11330
      Líneas: 767
      Primera: |tobreensu brenarara ricalraen marmar vede    |
      Última: |tilusu todorrador velu                       |
  - in: 16 40 5
    hidden: true
    out: |
      Costo mínimo: 203
      Líneas: 18
      |sa marralusu    |
      |tipidesa pito   |
      |supiri metira   |
      |rabresa nara    |
      |enlusu ti la    |
      |dedorme nati    |
      |molubre mopirade|
      |mo brecome cori |
      |ve dortivebre   |
      |tora titibreen  |
      |copi rabre      |
      |risusabre sa    |
      |ri mobresuco    |
      |brelu luri      |
      |toratimo mepito |
      |de calrasa deto |
      |marsu sasume lu |
      |tolubrena sa    |
  - in: |-
      10
      nada
    hidden: true
    out: |
      Costo mínimo: 0
      Líneas: 1
      |nada      |
  - in: |-
      40
      la sopa del dia
    hidden: true
    out: |
      Costo mínimo: 0
      Líneas: 1
      |la sopa del dia                         |
  - in: |-
      7
      aaa bb cc ddd
    hidden: true
    out: |
      Costo mínimo: 1
      Líneas: 2
      |aaa bb |
      |cc ddd |
---

Un editor reparte un párrafo en líneas de ancho `W`: las palabras van en su orden, separadas por un espacio, y ninguna línea puede medir más de `W` caracteres. A cada línea le **sobran** los caracteres que le faltan para medir `W`, y cuesta el cuadrado de lo que le sobra; la última línea no se cobra. Elevar al cuadrado castiga las líneas muy cortas: dos líneas a las que les sobran 3 caracteres cuestan 9 + 9 = 18, mientras que una completa y otra a la que le sobran 6 cuestan 0 + 36 = 36.

La plantilla es la solución de la parte 1. Cámbiala para calcular `mejor` con una **tabla**, desde la última palabra hacia la primera, y guarda también dónde termina la primera línea en la mejor división desde cada palabra. Con eso, reconstruye el párrafo. Si varias divisiones tienen el menor costo, se elige la que pone más palabras en la primera línea; si siguen empatadas, la que pone más en la segunda, y así sucesivamente.

Muestra el menor costo, la cantidad de líneas y, si hay a lo más 40 palabras, cada línea entre barras y completada con espacios hasta medir `W`; si hay más, solo la primera y la última. Con la entrada:

```
20
el agua del río baja despacio entre las piedras y lleva hojas secas hasta el mar
```

La salida es:

```output
Costo mínimo: 27
Líneas: 5
|el agua del río     |
|baja despacio entre |
|las piedras y lleva |
|hojas secas hasta el|
|mar                 |
```

Con la entrada:

```
8
un gato gris duerme junto a la estufa
```

la salida es:

```output
Costo mínimo: 46
Líneas: 6
|un gato |
|gris    |
|duerme  |
|junto   |
|a la    |
|estufa  |
```

Llenar cada línea con todas las palabras que caben costaría 58 en este segundo caso. Las pruebas grandes tienen 20 000 palabras.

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


llamadas = 0


def mejor(i):
    """El menor costo de repartir las palabras desde la i hasta el final."""
    global llamadas
    llamadas += 1
    if i == n:
        return 0
    menor = None
    ancho, j = -1, i
    while j < n and ancho + 1 + len(palabras[j]) <= W:
        ancho += 1 + len(palabras[j])         # la primera línea lleva las palabras i a j
        j += 1
        costo = (0 if j == n else (W - ancho) ** 2) + mejor(j)
        if menor is None or costo < menor:
            menor = costo
    return menor


W, palabras = leer_parrafo()
n = len(palabras)
print("Costo mínimo:", mejor(0))
print("Llamadas:", llamadas)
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

<!-- explicacion -->
La tabla se llena desde el final porque m(i) depende de los m(j) con j > i. Cada casilla prueba a lo más tantas primeras líneas como palabras caben en una línea, L, así que todo cuesta O(n · L) en tiempo y O(n) en memoria: con 20 000 palabras, unas pocas centenas de miles de pasos.

Para el desempate, en cada casilla se recorren las primeras líneas de la más corta a la más larga y se reemplaza el mínimo también cuando el costo es igual, con `<=`: así `corte[i]` queda en la primera línea más larga entre las que logran el mínimo. Como la reconstrucción sigue esos cortes desde la palabra 0, primero se maximiza la primera línea, después la segunda entre las divisiones que quedan, y así sucesivamente.
