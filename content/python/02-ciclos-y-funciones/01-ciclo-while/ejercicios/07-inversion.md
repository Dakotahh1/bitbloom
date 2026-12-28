---
title: ¿Cuándo se duplica?
difficulty: media
minutes: 10
tags:
  - while
  - interés compuesto
summary: Aplica interés compuesto año a año hasta que una inversión se duplique.
hints:
  - Guarda el capital inicial en otra variable antes del ciclo, porque el capital va a ir cambiando.
  - text: Cada año, el capital se multiplica por 1 + tasa / 100.
    after: 2
  - text: El ciclo sigue mientras el capital sea menor que el doble del inicial.
    after: 3
tests:
  - in: |-
      1000
      10
    out: |
      Año 1: $1100.00
      Año 2: $1210.00
      Año 3: $1331.00
      Año 4: $1464.10
      Año 5: $1610.51
      Año 6: $1771.56
      Año 7: $1948.72
      Año 8: $2143.59
      Años para duplicarse: 8
  - in: |-
      500
      50
    out: |
      Año 1: $750.00
      Año 2: $1125.00
      Años para duplicarse: 2
  - in: |-
      100
      100
    hidden: true
    out: |
      Año 1: $200.00
      Años para duplicarse: 1
  - in: |-
      2500
      7.5
    hidden: true
    out: |
      Año 1: $2687.50
      Año 2: $2889.06
      Año 3: $3105.74
      Año 4: $3338.67
      Año 5: $3589.07
      Año 6: $3858.25
      Año 7: $4147.62
      Año 8: $4458.69
      Año 9: $4793.10
      Año 10: $5152.58
      Años para duplicarse: 10
---

Lee el capital que inviertes y la tasa de interés anual en porcentaje; los dos pueden tener decimales. Cada año el capital crece según la tasa, y el interés se suma al capital para el año siguiente. Muestra el capital al terminar cada año, con dos decimales, hasta que llegue al doble del inicial o lo pase, y después cuántos años tardó.

Con la entrada:

```
500
50
```

La salida es:

```output
Año 1: $750.00
Año 2: $1125.00
Años para duplicarse: 2
```

<!-- plantilla -->
```python
capital = float(input())
tasa = float(input())
```

<!-- solucion -->
```python
capital = float(input())
tasa = float(input())
inicial = capital
anios = 0
while capital < 2 * inicial:
    capital *= 1 + tasa / 100
    anios += 1
    print(f"Año {anios}: ${capital:.2f}")
print(f"Años para duplicarse: {anios}")
```

<!-- explicacion -->
Como el capital cambia en cada vuelta, el valor inicial se guarda antes del ciclo para poder compararlo con el doble. Multiplicar por `1 + tasa / 100` suma el interés en una sola operación: con 10%, el capital se multiplica por 1.1. El interés compuesto hace que el crecimiento se acelere, por eso con 10% anual el capital se duplica en 8 años y no en 10.

<!-- pasos -->
1. Guarda el capital inicial: lo necesitas para saber cuándo se duplicó.
2. Mientras no llegues al doble, haz crecer el capital según la tasa y cuenta un año.
3. Muestra el capital de ese año.
4. Al final muestra cuántos años pasaron.

<!-- ojo -->
La tasa viene en porcentaje: un 50 quiere decir la mitad del capital.

<!-- pregunta -->
```quiz
question: Inviertes 100 al 50%. ¿Cuánto tienes al terminar el segundo año?
options:
  - "$200.00"
  - "$225.00"
  - "$150.00"
answer: 1
explain: Al terminar el primero hay 150, y el interés del segundo se calcula sobre esos 150.
```
