---
title: Consumo eléctrico
difficulty: media
minutes: 25
tags:
  - dos dimensiones
  - axis
  - máscaras
summary: Analiza cuatro semanas de consumo eléctrico de una casa.
tests:
  - in: |
      9.8 10.2 11.5 10.9 12.4 15.1 14.3
      10.1 9.7 10.8 11.2 13.0 16.4 13.8
      11.0 10.5 12.1 10.4 12.8 14.9 15.2
      9.5 10.0 11.3 11.8 13.5 17.2 14.6
    out: |
      Semana 1: 84.2 kWh
      Semana 2: 85.0 kWh
      Semana 3: 86.9 kWh
      Semana 4: 87.9 kWh
      Día con más consumo en promedio: sáb
      Días sobre el promedio del mes: 12
  - in: |
      8 8 8 8 8 9 12
      7 8 8 9 8 10 13
      8 7 9 8 8 9 12
      9 8 8 8 9 10 11
    hidden: true
    out: |
      Semana 1: 61.0 kWh
      Semana 2: 63.0 kWh
      Semana 3: 61.0 kWh
      Semana 4: 63.0 kWh
      Día con más consumo en promedio: dom
      Días sobre el promedio del mes: 12
  - in: |
      14 10 10 10 10 10 10
      15 11 10 9 10 10 10
      13 10 11 10 10 9 10
      16 10 10 10 11 10 10
    hidden: true
    out: |
      Semana 1: 74.0 kWh
      Semana 2: 75.0 kWh
      Semana 3: 73.0 kWh
      Semana 4: 77.0 kWh
      Día con más consumo en promedio: lun
      Días sobre el promedio del mes: 7
---

La entrada trae cuatro líneas, una por semana, con el consumo eléctrico de una casa en kWh para cada día, de lunes a domingo.

Muestra el consumo total de cada semana con un decimal. Después muestra qué día de la semana tiene el mayor consumo promedio en las cuatro semanas, con su abreviatura (`lun`, `mar`, `mié`, `jue`, `vie`, `sáb` o `dom`), y cuántos días del mes consumieron más que el promedio de todo el mes. Si hay empate, vale el primer día de la semana.

Con la entrada:

```
9.8 10.2 11.5 10.9 12.4 15.1 14.3
10.1 9.7 10.8 11.2 13.0 16.4 13.8
11.0 10.5 12.1 10.4 12.8 14.9 15.2
9.5 10.0 11.3 11.8 13.5 17.2 14.6
```

```output
Semana 1: 84.2 kWh
Semana 2: 85.0 kWh
Semana 3: 86.9 kWh
Semana 4: 87.9 kWh
Día con más consumo en promedio: sáb
Días sobre el promedio del mes: 12
```

<!-- plantilla -->
```python
import numpy as np

consumo = np.array([input().split() for _ in range(4)], dtype=float)
dias = np.array(["lun", "mar", "mié", "jue", "vie", "sáb", "dom"])

```

<!-- solucion -->
```python
import numpy as np

consumo = np.array([input().split() for _ in range(4)], dtype=float)
dias = np.array(["lun", "mar", "mié", "jue", "vie", "sáb", "dom"])

semanas = consumo.sum(axis=1)
for i in range(4):
    print(f"Semana {i + 1}: {semanas[i]:.1f} kWh")
print("Día con más consumo en promedio:", dias[consumo.mean(axis=0).argmax()])
print("Días sobre el promedio del mes:", (consumo > consumo.mean()).sum())
```

<!-- explicacion -->
La tabla tiene una fila por semana y una columna por día. Sumar con `axis=1` junta los días de cada semana; promediar con `axis=0` junta las semanas de cada día de la semana. `consumo.mean()` sin eje es el promedio de los 28 días, y la máscara se compara contra él.
