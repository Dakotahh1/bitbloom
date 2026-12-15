---
title: Ventas al mediodía
difficulty: dificil
minutes: 30
tags:
  - limpieza
  - between
  - nlargest
summary: Limpia los montos de una cafetería y analiza las ventas del almuerzo.
tests:
  - files:
      ventas.csv: |
        hora,producto,monto
        09:15,café,"$2.500"
        11:58,sándwich,4990
        12:05,almuerzo,"$6.990"
        12:40,café,2500
        13:10,almuerzo,6990
        13:55,jugo,
        14:20,sándwich,"$4.990"
        14:59,almuerzo,7490
        15:00,café,2500
        16:30,queque,1990
    out: |
      Ventas al almuerzo: 5
      Total: 28960
          hora  producto  monto
      7  14:59  almuerzo   7490
      2  12:05  almuerzo   6990
      4  13:10  almuerzo   6990
  - files:
      ventas.csv: |
        hora,producto,monto
        12:00,almuerzo,"$5.990"
        12:30,café,
        13:45,jugo,1990
        14:59,café,"$2.500"
    hidden: true
    out: |
      Ventas al almuerzo: 3
      Total: 10480
          hora  producto  monto
      0  12:00  almuerzo   5990
      3  14:59      café   2500
      2  13:45      jugo   1990
  - files:
      ventas.csv: |
        hora,producto,monto
        10:00,café,"$2.500"
        11:59,jugo,1990
        15:30,queque,1990
    hidden: true
    out: |
      Ventas al almuerzo: 0
      Total: 0
check: tokens
---

`ventas.csv` tiene las ventas de un día en una cafetería: la hora, el producto y el monto. Los montos se anotaron con y sin signo `$` y con punto de miles, y algunas ventas quedaron sin monto.

Convierte los montos a números enteros y deja fuera las ventas sin monto. Después, considera solo las ventas del horario de almuerzo, de 12:00 a 14:59, ambas incluidas. Muestra cuántas ventas hubo en ese horario y su total. Si hubo alguna, muestra también las tres mayores, con su hora, producto y monto, de la mayor a la menor. Si hay empate, va primero la más temprana.

```csv file=ventas.csv
hora,producto,monto
09:15,café,"$2.500"
11:58,sándwich,4990
12:05,almuerzo,"$6.990"
12:40,café,2500
13:10,almuerzo,6990
13:55,jugo,
14:20,sándwich,"$4.990"
14:59,almuerzo,7490
15:00,café,2500
16:30,queque,1990
```

Con ese archivo:

```output
Ventas al almuerzo: 5
Total: 28960
    hora  producto  monto
7  14:59  almuerzo   7490
2  12:05  almuerzo   6990
4  13:10  almuerzo   6990
```

<!-- plantilla -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")

```

<!-- solucion -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")
texto = ventas["monto"].str.replace("$", "").str.replace(".", "")
ventas["monto"] = pd.to_numeric(texto, errors="coerce")
ventas = ventas.dropna(subset=["monto"])
ventas["monto"] = ventas["monto"].astype(int)

almuerzo = ventas[ventas["hora"].between("12:00", "14:59")]
print("Ventas al almuerzo:", len(almuerzo))
print("Total:", almuerzo["monto"].sum())
if len(almuerzo) > 0:
    print(almuerzo.nlargest(3, "monto"))
```

<!-- explicacion -->
Las horas tienen siempre dos dígitos, así que compararlas como texto respeta el orden del reloj y `between` sirve para el rango. La columna `monto` es texto mientras tenga signos; después de `to_numeric` queda con decimales por los faltantes, y vuelve a entero con `astype(int)` una vez que se sacan.
