---
title: La talla más pedida
difficulty: facil
minutes: 8
tags:
  - mode
  - value_counts
summary: Encuentra la moda de una columna de texto, aunque haya empate.
hints:
  - mode() entrega una Series con todas las modas, ordenadas. Con len() sabes si hay empate.
  - text: Para contar cuántos pedidos tiene una talla, (pedidos["talla"] == talla).sum().
    after: 2
  - text: ', ".join(modas) une los nombres con coma y espacio.'
    after: 3
tests:
  - files:
      pedidos.csv: |
        pedido,talla
        1,M
        2,L
        3,M
        4,S
        5,M
        6,XL
        7,L
        8,M
        9,S
        10,M
    out: |
      Talla más pedida: M
      Pedidos: 5
  - files:
      pedidos.csv: |
        pedido,talla
        1,L
        2,M
        3,L
        4,M
        5,S
    hidden: true
    out: |
      Tallas más pedidas: L, M
      Pedidos: 2
---

`pedidos.csv` tiene la talla de cada polera que se vendió en una tienda. Muestra la talla más pedida y cuántos pedidos tuvo. Si hay empate, muéstralas todas en orden alfabético, separadas por coma, con el título en plural.

```csv file=pedidos.csv
pedido,talla
1,M
2,L
3,M
4,S
5,M
6,XL
7,L
8,M
9,S
10,M
```

Con ese archivo:

```output
Talla más pedida: M
Pedidos: 5
```

Si la L y la M tuvieran 2 pedidos cada una, se mostraría:

```output
Tallas más pedidas: L, M
Pedidos: 2
```

<!-- plantilla -->
```python
import pandas as pd

pedidos = pd.read_csv("pedidos.csv")

```

<!-- solucion -->
```python
import pandas as pd

pedidos = pd.read_csv("pedidos.csv")
modas = pedidos["talla"].mode()
if len(modas) == 1:
    print("Talla más pedida:", modas[0])
else:
    print("Tallas más pedidas:", ", ".join(modas))
print("Pedidos:", (pedidos["talla"] == modas[0]).sum())
```

<!-- explicacion -->
`mode()` devuelve una Series y no un valor, justamente porque puede haber empate. Todas las modas tienen la misma cantidad de pedidos, así que basta contar la primera.

<!-- pasos -->
1. Pide el valor más frecuente. Puede venir más de uno.
2. Si es uno solo, muéstralo con el título en singular.
3. Si son varios, júntalos con una coma y usa el título en plural.
4. Cuenta cuántos pedidos tiene una de esas tallas.

<!-- ojo -->
Con empate cambia también el título: «Tallas más pedidas».

<!-- pregunta -->
```quiz
question: Piden 3 poleras S, 3 poleras M y 1 polera L. ¿Qué número va en «Pedidos»?
options:
  - "6"
  - "3"
  - "7"
answer: 1
explain: Es lo que tiene cada una de las que empatan, y no la suma.
```
