---
title: Leer los resultados
minutes: 16
---

Con las mediciones hechas, falta lo más importante: interpretarlas y contrastarlas con la teoría. Esta lección muestra las herramientas habituales.

## El test de duplicación

Si duplicas el tamaño de la entrada, ¿cuánto crece el tiempo? La razón t(2n)/t(n) delata la clase de complejidad:

| Razón t(2n)/t(n) | Sugiere |
| --- | --- |
| cerca de 1 | O(1) u O(log n) |
| cerca de 2 | O(n), o un poco más para O(n log n) |
| cerca de 4 | O(n²) |
| cerca de 8 | O(n³) |

```python run
def comparaciones_peor_caso(n):
    return n * (n - 1) // 2          # InsertionSort con la lista al revés

n = 1000
while n <= 16000:
    print(n, round(comparaciones_peor_caso(2 * n) / comparaciones_peor_caso(n), 3))
    n *= 2
```

```output
1000 4.002
2000 4.001
4000 4.001
8000 4.0
16000 4.0
```

Con tiempos reales las razones bailan más, sobre todo con n pequeños, donde los costos fijos pesan. Por eso se miran las razones de los tamaños más grandes.

```pip
idea: "La razón también sirve para predecir: si sabes la clase, una medición chica te dice cuánto va a tardar una grande."
question: Un algoritmo O(n²) tarda 3 segundos con n = 1000. ¿Cuánto tardará, más o menos, con n = 4000?
options:
  - "12 segundos"
  - "48 segundos"
  - "192 segundos"
answer: 1
explain: n se multiplica por 4, así que el tiempo se multiplica por 16.
```

## La escala logarítmica

Si t(n) ≈ c · nᵏ, entonces log t = log c + k · log n: en un gráfico con los dos ejes en escala logarítmica, los puntos quedan sobre una recta de pendiente k. Ajustar esa recta con mínimos cuadrados da una estimación del exponente:

```python run
import math

ns = [1000, 2000, 4000, 8000, 16000]
ts = [0.9, 3.7, 14.6, 59.0, 236.5]          # milisegundos medidos

xs = [math.log(n) for n in ns]
ys = [math.log(t) for t in ts]
mx, my = sum(xs) / len(xs), sum(ys) / len(ys)
pendiente = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)
print(f"pendiente {pendiente:.2f}")
```

```output
pendiente 2.01
```

Una pendiente cercana a 2 confirma un comportamiento cuadrático.

## Contrastar con la teoría

El resultado más valioso de un experimento a veces es una contradicción. Si implementaste MergeSort y el test de duplicación da razones cercanas a 4, algo está mal: quizás la mezcla copia listas completas en cada paso, o la división no parte por la mitad. Un experimento que no coincide con el análisis obliga a revisar el código, el análisis o el diseño del experimento.

## Puntos de cruce y tipos de entrada

Dos algoritmos con clases distintas se cruzan: con 3n² operaciones contra 50n log₂ n, el cuadrático gana hasta cerca de n = 100 y después pierde cada vez por más. Reportar ese **punto de cruce** es más útil que decir «el segundo es mejor».

Lo mismo pasa con los tipos de entrada: un resultado como «InsertionSort gana con listas casi ordenadas y pierde con aleatorias» vale más que un promedio sobre entradas mezcladas.

## Errores comunes

- Medir con un solo tamaño, o con tamaños tan chicos que domina el ruido.
- Incluir en el tiempo la generación de datos o la lectura de un archivo.
- Comparar implementaciones de calidad distinta.
- Declarar un ganador cuando la diferencia está dentro de la variabilidad.
- No anotar el computador, la versión de Python ni las semillas.

```pip
idea: Antes de entregar un informe, pregúntate si otra persona podría repetir tu experimento solo con lo que escribiste.
```

## El informe

Un informe experimental suele tener estas partes: **objetivo e hipótesis**, **diseño** (algoritmos, casos, tamaños, repeticiones), **entorno** (computador, versión del lenguaje), **resultados** (tablas y gráficos), **análisis** (contraste con la teoría, explicación de lo inesperado) y **conclusiones** (qué algoritmo conviene y para qué entradas).

```quiz
question: Duplicas n varias veces y el tiempo de tu MergeSort se multiplica por 4 cada vez. ¿Qué concluyes?
options:
  - Que MergeSort es O(n²)
  - Que la implementación probablemente tiene un error, porque MergeSort debería dar razones cercanas a 2
  - Que el computador es lento
answer: 1
explain: El análisis dice O(n log n), con razones apenas sobre 2. Una razón de 4 contradice la teoría, y lo más probable es que la implementación haga trabajo de más, como copiar listas completas en cada mezcla.
```
