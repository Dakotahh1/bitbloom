---
title: La primera y la última fecha
difficulty: facil
minutes: 8
tags:
  - tuplas
  - comparar tuplas
summary: Guarda fechas como tuplas ordenadas por año, mes y día para encontrar la más antigua y la más reciente.
hints:
  - split("/") separa el día, el mes y el año.
  - text: Si guardas cada fecha como (anio, mes, dia), las tuplas se comparan en orden cronológico y min y max funcionan directo.
    after: 2
tests:
  - in: |-
      4
      15/3/2024
      3/7/2021
      25/12/2024
      1/1/2022
    out: |
      Primera: 3/7/2021
      Última: 25/12/2024
  - in: |-
      2
      10/5/2023
      9/5/2023
    out: |
      Primera: 9/5/2023
      Última: 10/5/2023
  - in: |-
      1
      18/9/2010
    hidden: true
    out: |
      Primera: 18/9/2010
      Última: 18/9/2010
  - in: |-
      3
      1/12/2020
      30/1/2021
      31/12/2020
    hidden: true
    out: |
      Primera: 1/12/2020
      Última: 30/1/2021
---

Lee la cantidad de fechas `n` (al menos 1) y después las fechas, una por línea, en formato `día/mes/año`. Muestra la más antigua y la más reciente, en el mismo formato.

Con la entrada:

```
4
15/3/2024
3/7/2021
25/12/2024
1/1/2022
```

La salida es:

```output
Primera: 3/7/2021
Última: 25/12/2024
```

<!-- plantilla -->
```python
n = int(input())
fechas = []
```

<!-- solucion -->
```python
n = int(input())
fechas = []
for i in range(n):
    dia, mes, anio = input().split("/")
    fechas.append((int(anio), int(mes), int(dia)))

anio, mes, dia = min(fechas)
print(f"Primera: {dia}/{mes}/{anio}")
anio, mes, dia = max(fechas)
print(f"Última: {dia}/{mes}/{anio}")
```

<!-- explicacion -->
Las tuplas se comparan elemento por elemento, de izquierda a derecha. Con el año primero, dos fechas de años distintos se ordenan solo por el año; el mes desempata dentro del mismo año y el día dentro del mismo mes, que es justo el orden del calendario. Si se guardaran como (día, mes, año), se compararía primero el día, y el 1 de enero de 2022 saldría como la fecha más antigua solo por ser un día 1.

<!-- pasos -->
1. Separa cada fecha por las barras y convierte los tres datos en números.
2. Guárdala como una tupla que se pueda comparar: primero lo que más pesa.
3. Busca la menor y la mayor.
4. Muéstralas en el orden del enunciado.

<!-- ojo -->
El orden que sirve para comparar no es el mismo que se usa para mostrar.
