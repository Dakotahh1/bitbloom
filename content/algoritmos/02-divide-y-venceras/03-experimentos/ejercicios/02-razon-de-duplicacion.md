---
title: El test de duplicación
difficulty: facil
minutes: 12
tags:
  - experimentos
  - test de duplicación
summary: Calcula las razones entre tiempos de tamaños que se duplican y decide si coinciden con la complejidad esperada.
hints:
  - Cada razón es el tiempo de un tamaño dividido por el del tamaño anterior. Hay una razón menos que mediciones.
  - text: El promedio usa solo las tres últimas razones, las de los tamaños más grandes, donde los costos fijos pesan menos.
    after: 2
tests:
  - in: |-
      n log n
      6
      1000 3.90
      2000 8.96
      4000 19.45
      8000 40.88
      16000 89.36
      32000 190.98
    out: |
      2000: 2.30
      4000: 2.17
      8000: 2.10
      16000: 2.19
      32000: 2.14
      Promedio de las últimas 3: 2.14
      Parece: lineal o n log n
      Coincide con lo esperado
  - in: |-
      n log n
      6
      1000 20.55
      2000 82.15
      4000 311.49
      8000 1248.12
      16000 5223.07
      32000 20769.96
    out: |
      2000: 4.00
      4000: 3.79
      8000: 4.01
      16000: 4.18
      32000: 3.98
      Promedio de las últimas 3: 4.06
      Parece: cuadrático
      No coincide con lo esperado
  - in: |-
      n^3
      5
      100 0.01
      200 0.08
      400 0.63
      800 5.17
      1600 41.47
    hidden: true
    out: |
      200: 8.00
      400: 7.88
      800: 8.21
      1600: 8.02
      Promedio de las últimas 3: 8.03
      Parece: cúbico o peor
      Coincide con lo esperado
  - in: |-
      n
      6
      1000 4.93
      2000 5.40
      4000 5.96
      8000 6.39
      16000 6.86
      32000 7.45
    hidden: true
    out: |
      2000: 1.10
      4000: 1.10
      8000: 1.07
      16000: 1.07
      32000: 1.09
      Promedio de las últimas 3: 1.08
      Parece: constante o logarítmico
      No coincide con lo esperado
  - in: |-
      n^2
      4
      500 25.12
      1000 100.97
      2000 404.72
      4000 1628.32
    hidden: true
    out: |
      1000: 4.02
      2000: 4.01
      4000: 4.02
      Promedio de las últimas 3: 4.02
      Parece: cuadrático
      Coincide con lo esperado
---

Un informe dice que un algoritmo es de cierta clase y trae sus tiempos medidos para tamaños que se duplican. La primera línea trae la clase esperada (`n`, `n log n`, `n^2` o `n^3`), la segunda cuántas mediciones hay, y cada medición es un tamaño y un tiempo en milisegundos.

Para cada tamaño desde el segundo, muestra la razón entre su tiempo y el del tamaño anterior, con dos decimales. Después muestra el promedio de las tres últimas razones y lo que parece según ese promedio r:

| Si r es | Parece |
| --- | --- |
| menor que 1,5 | `constante o logarítmico` |
| desde 1,5 y menor que 3 | `lineal o n log n` |
| desde 3 y menor que 6 | `cuadrático` |
| desde 6 | `cúbico o peor` |

Por último, muestra `Coincide con lo esperado` o `No coincide con lo esperado`: `n` y `n log n` esperan `lineal o n log n`, `n^2` espera `cuadrático` y `n^3` espera `cúbico o peor`. Con la entrada:

```
n log n
6
1000 3.90
2000 8.96
4000 19.45
8000 40.88
16000 89.36
32000 190.98
```

La salida es:

```output
2000: 2.30
4000: 2.17
8000: 2.10
16000: 2.19
32000: 2.14
Promedio de las últimas 3: 2.14
Parece: lineal o n log n
Coincide con lo esperado
```

Si un informe dice `n log n` pero las razones son cercanas a 4, como en la segunda prueba, algo anda mal en la implementación o en el análisis.

<!-- plantilla -->
```python
esperada = input()
m = int(input())
medidas = []
for _ in range(m):
    n, t = input().split()
    medidas.append((int(n), float(t)))
```

<!-- solucion -->
```python
esperada = input()
m = int(input())
medidas = []
for _ in range(m):
    n, t = input().split()
    medidas.append((int(n), float(t)))

razones = []
for i in range(1, m):
    r = medidas[i][1] / medidas[i - 1][1]
    razones.append(r)
    print(f"{medidas[i][0]}: {r:.2f}")

r = sum(razones[-3:]) / 3
print(f"Promedio de las últimas 3: {r:.2f}")
if r < 1.5:
    parece = "constante o logarítmico"
elif r < 3:
    parece = "lineal o n log n"
elif r < 6:
    parece = "cuadrático"
else:
    parece = "cúbico o peor"
print("Parece:", parece)

espera = {"n": "lineal o n log n", "n log n": "lineal o n log n", "n^2": "cuadrático", "n^3": "cúbico o peor"}
print("Coincide con lo esperado" if espera[esperada] == parece else "No coincide con lo esperado")
```

<!-- explicacion -->
Si t(n) ≈ c · nᵏ, entonces t(2n)/t(n) ≈ 2ᵏ: la constante c se cancela, y por eso el test funciona sin saber nada del computador. Con n log n la razón es 2 · log(2n)/log n, un poco más que 2, y se acerca a 2 a medida que n crece.

El test no distingue bien clases parecidas, como n y n log n, y con tamaños pequeños los costos fijos lo confunden. Pero detecta muy bien las contradicciones gruesas, como un supuesto O(n log n) que se comporta como O(n²).

<!-- pasos -->
1. Lee la línea completa de la clase, porque puede tener espacios.
2. Guarda las mediciones y calcula cada razón: el tiempo dividido por el anterior.
3. Promedia las tres últimas.
4. Con ese promedio, busca en la tabla lo que parece.
5. Compáralo con lo que se espera de la clase que dice el informe.

<!-- ojo -->
El promedio usa las razones completas, no las que redondeaste para mostrar.

<!-- pregunta -->
```quiz
question: Los tiempos son 5, 10, 21, 40 y 82 ms. ¿Qué parece el algoritmo?
options:
  - constante o logarítmico
  - lineal o n log n
  - cuadrático
answer: 1
explain: Cada vez que n se duplica, el tiempo queda cerca del doble.
```
