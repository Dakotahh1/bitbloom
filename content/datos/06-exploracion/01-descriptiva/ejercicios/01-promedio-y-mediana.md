---
title: Promedio y mediana
difficulty: facil
minutes: 8
tags:
  - mean
  - median
summary: Compara el promedio con la mediana y di hacia dónde va la cola.
hints:
  - mean() y median() se aplican a la columna sueldo.
  - text: Compara los dos valores con if, elif y else para elegir la palabra.
    after: 2
tests:
  - files:
      sueldos.csv: |
        nombre,cargo,sueldo
        Andrea,vendedora,620000
        Bruno,vendedor,650000
        Carla,bodega,580000
        Daniel,administrativo,790000
        Eva,vendedora,640000
        Fabián,bodega,600000
        Gloria,gerenta,4800000
    out: |
      Promedio: 1240000
      Mediana: 640000
      Cola: derecha
  - files:
      sueldos.csv: |
        nombre,cargo,sueldo
        Iván,vendedor,500000
        Julia,vendedora,600000
        Kevin,bodega,700000
    hidden: true
    out: |
      Promedio: 600000
      Mediana: 600000
      Cola: ninguna
  - files:
      sueldos.csv: |
        nombre,cargo,sueldo
        Laura,practicante,90000
        Mario,vendedor,610000
        Nadia,vendedora,640000
        Óscar,bodega,650000
    hidden: true
    out: |
      Promedio: 497500
      Mediana: 625000
      Cola: izquierda
---

Con `sueldos.csv`, muestra el promedio y la mediana de la columna `sueldo`, sin decimales. Después muestra hacia dónde va la cola de la distribución: `derecha` si el promedio es mayor que la mediana, `izquierda` si es menor y `ninguna` si son iguales.

```csv file=sueldos.csv
nombre,cargo,sueldo
Andrea,vendedora,620000
Bruno,vendedor,650000
Carla,bodega,580000
Daniel,administrativo,790000
Eva,vendedora,640000
Fabián,bodega,600000
Gloria,gerenta,4800000
```

Con ese archivo:

```output
Promedio: 1240000
Mediana: 640000
Cola: derecha
```

<!-- plantilla -->
```python
import pandas as pd

sueldos = pd.read_csv("sueldos.csv")

```

<!-- solucion -->
```python
import pandas as pd

sueldos = pd.read_csv("sueldos.csv")
promedio = sueldos["sueldo"].mean()
mediana = sueldos["sueldo"].median()
print(f"Promedio: {promedio:.0f}")
print(f"Mediana: {mediana:.0f}")

if promedio > mediana:
    print("Cola: derecha")
elif promedio < mediana:
    print("Cola: izquierda")
else:
    print("Cola: ninguna")
```

<!-- explicacion -->
Un valor muy alto sube el promedio y deja la mediana en su lugar, así que el promedio queda sobre la mediana: la cola va a la derecha. Con un valor muy bajo, como el sueldo de práctica del caso oculto, pasa lo contrario.

<!-- pasos -->
1. Toma la columna del sueldo y calcula los dos números.
2. Muéstralos sin decimales.
3. Compara el promedio con la mediana. Hay tres casos.

<!-- ojo -->
Si los dos son iguales, también hay que mostrar la línea de la cola.

<!-- pregunta -->
```quiz
question: Los sueldos son 500, 600 y 1000. ¿Hacia dónde va la cola?
options:
  - derecha
  - izquierda
  - ninguna
answer: 0
explain: El promedio es 700, y la mediana, 600.
```
