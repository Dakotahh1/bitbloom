---
title: Medios de pago
difficulty: media
minutes: 15
tags:
  - subplots
  - hist
  - value_counts
summary: Resume los pagos de un día en una figura con dos gráficos.
tests:
  - files:
      pagos.csv: |
        hora,medio,monto
        09:12,débito,4500
        09:40,efectivo,2300
        10:05,crédito,12900
        10:30,débito,8700
        11:15,débito,3200
        11:50,efectivo,1500
        12:20,crédito,25400
        12:45,débito,6100
        13:10,transferencia,15000
        13:30,débito,2800
        14:05,débito,9900
        14:40,crédito,18300
    figures: 1
    out: |
      medio
      débito           6
      crédito          3
      efectivo         2
      transferencia    1
      Name: count, dtype: int64
      medio
      crédito          56600
      débito           35200
      transferencia    15000
      efectivo          3800
      Name: monto, dtype: int64
  - files:
      pagos.csv: |
        hora,medio,monto
        10:00,efectivo,1000
        10:30,débito,5000
        11:00,débito,7000
        12:00,crédito,20000
        12:30,débito,3000
    hidden: true
    figures: 1
    out: |
      medio
      débito      3
      efectivo    1
      crédito     1
      Name: count, dtype: int64
      medio
      crédito     20000
      débito      15000
      efectivo     1000
      Name: monto, dtype: int64
check: tokens
---

`pagos.csv` tiene los pagos de un día en un local: la hora, el medio de pago y el monto. Muestra cuántos pagos hubo con cada medio y el monto total de cada medio, de mayor a menor.

Después dibuja una figura con dos gráficos lado a lado: a la izquierda, un histograma de los montos con 5 intervalos y el título `Montos`; a la derecha, una barra por medio de pago con cuántos pagos hubo y el título `Pagos por medio`.

```csv file=pagos.csv
hora,medio,monto
09:12,débito,4500
09:40,efectivo,2300
10:05,crédito,12900
10:30,débito,8700
11:15,débito,3200
11:50,efectivo,1500
12:20,crédito,25400
12:45,débito,6100
13:10,transferencia,15000
13:30,débito,2800
14:05,débito,9900
14:40,crédito,18300
```

Con ese archivo:

```output
medio
débito           6
crédito          3
efectivo         2
transferencia    1
Name: count, dtype: int64
medio
crédito          56600
débito           35200
transferencia    15000
efectivo          3800
Name: monto, dtype: int64
```

<!-- plantilla -->
```python
import pandas as pd
import matplotlib.pyplot as plt

pagos = pd.read_csv("pagos.csv")

```

<!-- solucion -->
```python
import pandas as pd
import matplotlib.pyplot as plt

pagos = pd.read_csv("pagos.csv")
cuantos = pagos["medio"].value_counts()
print(cuantos)
print(pagos.groupby("medio")["monto"].sum().sort_values(ascending=False))

fig, (izq, der) = plt.subplots(1, 2)
izq.hist(pagos["monto"], bins=5)
izq.set_title("Montos")
cuantos.plot(kind="bar", ax=der, rot=0, title="Pagos por medio")
plt.show()
```

<!-- explicacion -->
`plt.subplots(1, 2)` crea una figura con dos ejes, y cada gráfico se dibuja en el suyo. La Series de `value_counts` sirve dos veces: se muestra y se grafica con `plot(kind="bar", ax=der)`.
