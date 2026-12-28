---
title: Ingreso promedio
difficulty: media
minutes: 12
tags:
  - to_numeric
  - fillna
  - median
summary: Convierte una columna de texto a números, rellena con la mediana y calcula el promedio.
hints:
  - pd.to_numeric(columna, errors="coerce") convierte lo que puede y deja NaN en lo demás.
  - text: Después de convertir, isna().sum() cuenta los ingresos que no sirven. Rellénalos con fillna(mediana).
    after: 2
  - text: 'Para mostrar el promedio con punto de miles: f"{promedio:,.0f}".replace(",", ".")'
    after: 3
tests:
  - files:
      encuesta.csv: |
        id,fecha,edad,comuna,ingreso,satisfaccion
        1,2026-04-01,23,Valparaíso,650000,4
        2,2026-04-01,,Viña del Mar,820000,5
        3,2026-04-02,31,Valparaíso,,3
        4,2026-04-03,45,Quilpué,1200000,
        5,2026-04-03,29,Viña del Mar,sin dato,4
        6,2026-04-05,38,Villa Alemana,980000,2
    out: |
      Ingresos que no sirven: 2
      Mediana: 900.000
      Promedio: 908.333
  - files:
      encuesta.csv: |
        id,fecha,edad,comuna,ingreso,satisfaccion
        1,2026-04-08,52,Concón,1500000,5
        2,2026-04-09,61,Concón,1100000,4
        3,2026-04-09,33,Concón,n/a,3
    hidden: true
    out: |
      Ingresos que no sirven: 1
      Mediana: 1.300.000
      Promedio: 1.300.000
  - files:
      encuesta.csv: |
        id,fecha,edad,comuna,ingreso,satisfaccion
        1,2026-04-10,27,Limache,700000,4
        2,2026-04-10,35,Limache,900000,3
    hidden: true
    out: |
      Ingresos que no sirven: 0
      Mediana: 800.000
      Promedio: 800.000
---

La columna `ingreso` de `encuesta.csv` tiene celdas vacías y textos que no son números. Conviértela a números, cuenta cuántos ingresos no sirven, rellénalos con la mediana de los que sí sirven y muestra la mediana y el promedio final, sin decimales y con punto de miles.

```csv file=encuesta.csv
id,fecha,edad,comuna,ingreso,satisfaccion
1,2026-04-01,23,Valparaíso,650000,4
2,2026-04-01,,Viña del Mar,820000,5
3,2026-04-02,31,Valparaíso,,3
4,2026-04-03,45,Quilpué,1200000,
5,2026-04-03,29,Viña del Mar,sin dato,4
6,2026-04-05,38,Villa Alemana,980000,2
```

Con ese archivo, la salida es:

```output
Ingresos que no sirven: 2
Mediana: 900.000
Promedio: 908.333
```

<!-- plantilla -->
```python
import pandas as pd

encuesta = pd.read_csv("encuesta.csv")

```

<!-- solucion -->
```python
import pandas as pd

encuesta = pd.read_csv("encuesta.csv")
ingreso = pd.to_numeric(encuesta["ingreso"], errors="coerce")
print("Ingresos que no sirven:", ingreso.isna().sum())

mediana = ingreso.median()
ingreso = ingreso.fillna(mediana)
print("Mediana:", f"{mediana:,.0f}".replace(",", "."))
print("Promedio:", f"{ingreso.mean():,.0f}".replace(",", "."))
```

<!-- explicacion -->
`errors="coerce"` hace dos cosas a la vez: convierte la columna en números y transforma lo que no se puede leer en `NaN`, que es lo que `fillna` sabe rellenar. El formato `,` agrega separadores de miles con coma, y `replace` los cambia por puntos, como se escriben en Chile.

<!-- pasos -->
1. Convierte la columna a números: lo que no sea un número queda como dato que falta.
2. Cuenta cuántos quedaron así.
3. Calcula la mediana de los que sirven y guárdala.
4. Rellena con ella los que faltan.
5. Muestra la mediana y el promedio, sin decimales y con punto de miles.

<!-- ojo -->
El promedio se calcula después de rellenar.

<!-- pregunta -->
```quiz
question: Los ingresos son 100, 300, 500 y «sin dato». ¿Con qué número se rellena?
options:
  - "0"
  - "300"
  - "225"
answer: 1
explain: La mediana se saca con los tres que sirven.
```
