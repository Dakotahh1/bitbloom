---
title: Préstamos de la biblioteca
difficulty: facil
minutes: 12
tags:
  - filtrar
  - nlargest
summary: Resume los préstamos de una biblioteca y muestra los más largos.
tests:
  - files:
      prestamos.csv: |
        libro,socio,dias,devuelto
        Rayuela,S01,12,si
        Cien años de soledad,S02,30,no
        Ficciones,S03,5,si
        La tregua,S01,21,no
        Pedro Páramo,S04,8,si
        El túnel,S05,18,si
        Rayuela,S06,25,no
    out: |
      Préstamos: 7
      Sin devolver: 3
      Promedio de días: 17.0
      Los tres más largos:
                        libro  dias
      1  Cien años de soledad    30
      6               Rayuela    25
      3             La tregua    21
  - files:
      prestamos.csv: |
        libro,socio,dias,devuelto
        Marianela,S10,3,si
        Niebla,S11,9,si
        Carmen,S12,6,si
        Don Segundo Sombra,S13,14,no
    hidden: true
    out: |
      Préstamos: 4
      Sin devolver: 1
      Promedio de días: 8.0
      Los tres más largos:
                      libro  dias
      3  Don Segundo Sombra    14
      1              Niebla     9
      2              Carmen     6
check: tokens
---

`prestamos.csv` tiene los préstamos de una biblioteca: el libro, el socio, cuántos días lleva o duró el préstamo y si el libro ya se devolvió. Muestra cuántos préstamos hay, cuántos siguen sin devolver y el promedio de días con un decimal. Después muestra el libro y los días de los tres préstamos más largos, del más largo al más corto.

```csv file=prestamos.csv
libro,socio,dias,devuelto
Rayuela,S01,12,si
Cien años de soledad,S02,30,no
Ficciones,S03,5,si
La tregua,S01,21,no
Pedro Páramo,S04,8,si
El túnel,S05,18,si
Rayuela,S06,25,no
```

Con ese archivo:

```output
Préstamos: 7
Sin devolver: 3
Promedio de días: 17.0
Los tres más largos:
                  libro  dias
1  Cien años de soledad    30
6               Rayuela    25
3             La tregua    21
```

<!-- plantilla -->
```python
import pandas as pd

prestamos = pd.read_csv("prestamos.csv")

```

<!-- solucion -->
```python
import pandas as pd

prestamos = pd.read_csv("prestamos.csv")
print("Préstamos:", len(prestamos))
print("Sin devolver:", (prestamos["devuelto"] == "no").sum())
print(f"Promedio de días: {prestamos['dias'].mean():.1f}")
print("Los tres más largos:")
print(prestamos.nlargest(3, "dias")[["libro", "dias"]])
```

<!-- explicacion -->
Comparar la columna con `"no"` da una máscara, y sumarla cuenta los `True`. `nlargest(3, "dias")` ordena y corta en un paso; después se eligen las dos columnas que pide el enunciado.
