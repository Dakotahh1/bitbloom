---
title: Gastos del mes
difficulty: facil
minutes: 8
tags:
  - barh
  - argmax
summary: Muestra en qué se fue el dinero del mes con un gráfico de barras horizontales.
hints:
  - plt.barh(categorias, montos) dibuja una barra horizontal por categoría.
  - text: argmax entrega la posición del mayor monto, que sirve también para buscar su categoría.
    after: 2
tests:
  - in: |
      arriendo comida transporte cuentas ocio
      350000 180000 45000 62000 38000
    figures: 1
    out: |
      Total: 675000
      Mayor gasto: arriendo (51.9 %)
  - in: |
      luz agua gas
      25000 12000 18000
    hidden: true
    figures: 1
    out: |
      Total: 55000
      Mayor gasto: luz (45.5 %)
check: tokens
---

La primera línea de la entrada trae las categorías de gasto de un mes, y la segunda el monto de cada una. Muestra el total y la categoría con el mayor gasto, con el porcentaje del total que representa, con un decimal. Después dibuja un gráfico de barras horizontales con el título `Gastos del mes` y `Pesos` como nombre del eje x.

Con la entrada:

```
arriendo comida transporte cuentas ocio
350000 180000 45000 62000 38000
```

```output
Total: 675000
Mayor gasto: arriendo (51.9 %)
```

<!-- plantilla -->
```python
import numpy as np
import matplotlib.pyplot as plt

categorias = input().split()
montos = np.array(input().split(), dtype=int)

```

<!-- solucion -->
```python
import numpy as np
import matplotlib.pyplot as plt

categorias = input().split()
montos = np.array(input().split(), dtype=int)

total = montos.sum()
print("Total:", total)
mayor = montos.argmax()
print(f"Mayor gasto: {categorias[mayor]} ({montos[mayor] / total * 100:.1f} %)")

plt.barh(categorias, montos)
plt.title("Gastos del mes")
plt.xlabel("Pesos")
plt.show()
```

<!-- explicacion -->
Con nombres de categoría, las barras horizontales se leen mejor que las verticales: los textos quedan derechos aunque sean largos. La posición que entrega `argmax` sirve en las dos listas, porque las categorías y los montos van en el mismo orden.
