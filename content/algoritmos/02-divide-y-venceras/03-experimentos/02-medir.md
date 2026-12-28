---
title: Medir bien
minutes: 14
---

Medir parece fácil: miras la hora antes y después. Pero el tiempo de un programa varía de una ejecución a otra, y algunos detalles de cómo se mide pueden cambiar las conclusiones.

## Cronometrar con perf_counter

`time.perf_counter()` es el reloj de mayor precisión que ofrece Python. Lo importante es que el cronómetro mida solo lo que interesa: generar los datos va **antes** de empezar a medir.

```python run
import random
import time

def insertion_sort(a):
    for i in range(1, len(a)):
        clave, j = a[i], i - 1
        while j >= 0 and a[j] > clave:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = clave

datos = [random.Random(1).randrange(10**6) for _ in range(500)]

inicio = time.perf_counter()
insertion_sort(datos[:])          # la copia es parte de lo medido, pero es O(n)
fin = time.perf_counter()
print(f"{(fin - inicio) * 1000:.2f} ms")
```

Este ejemplo no muestra una salida fija porque el tiempo cambia en cada ejecución y en cada computador. Pruébalo varias veces.

```pip
idea: Mide solo lo que quieres comparar. Si imprimir o generar los datos queda adentro, estás midiendo otra cosa.
```

## Repetir y resumir

Una sola medición no sirve: el sistema operativo, otros programas o la memoria caché la desvían. La práctica habitual:

- **Repetir** cada medición entre 10 y 30 veces y reportar la **media** y la **desviación estándar**.
- Hacer un **calentamiento**: descartar las primeras ejecuciones, que suelen ser más lentas.
- **Alternar** el orden de los algoritmos, para que ninguno se beneficie siempre de ir después.
- Usar los **mismos datos** para todos los algoritmos en cada repetición.

```python run
import statistics

tiempos = [12.4, 11.9, 12.1, 15.8, 12.0, 12.2, 11.8, 12.3]
print(f"media {statistics.mean(tiempos):.2f}, desviación {statistics.stdev(tiempos):.2f}")
print(f"mediana {statistics.median(tiempos):.2f}")
```

```output
media 12.56, desviación 1.32
mediana 12.15
```

Una medición atípica, como el 15,8, sube la media y la desviación. La mediana es más resistente a esos valores, y conviene mirarla también.

```pip
idea: Antes de decir que uno es más rápido, compara la diferencia con la desviación. Si la diferencia es menor, todavía no lo sabes.
question: A tarda 10,2 ± 0,9 ms y B tarda 10,8 ± 1,1 ms. ¿Qué puedes decir?
options:
  - A es más rápido
  - B es más rápido
  - Con estos datos, nada seguro
answer: 2
explain: La diferencia es de 0,6 ms, menos de lo que varía cada uno entre repeticiones.
```

## Contar en vez de cronometrar

El tiempo depende del computador; la cantidad de operaciones no. Contar comparaciones, intercambios o accesos permite comparar algoritmos sin ruido y repetir el experimento en cualquier máquina. Es lo que hiciste en los primeros temas con InsertionSort y MergeSort.

Las dos métricas se complementan: el conteo verifica el análisis teórico y el tiempo muestra el efecto de lo que el conteo no ve, como el costo distinto de cada operación.

## Medir la memoria

Para la memoria, el módulo `tracemalloc` registra cuánta memoria pidió el programa:

```python
import tracemalloc

tracemalloc.start()
cuadrados = [i * i for i in range(100_000)]
actual, maximo = tracemalloc.get_traced_memory()
tracemalloc.stop()
print(f"memoria máxima: {maximo / 1e6:.1f} MB")
```

El valor exacto depende de la versión de Python y del computador, así que en un informe se reporta junto con el entorno en que se midió.

```quiz
question: Mides un algoritmo 20 veces y una de las mediciones es tres veces más lenta que las demás. ¿Qué conviene hacer?
options:
  - Reportar solo la medición más rápida
  - Reportar la media y la desviación, y mirar también la mediana, que no se deja arrastrar por un valor atípico
  - Repetir hasta que todas den lo mismo
answer: 1
explain: La variabilidad es parte del resultado. La media con su desviación la muestra, y la mediana da una idea del valor típico aunque haya mediciones atípicas.
```
