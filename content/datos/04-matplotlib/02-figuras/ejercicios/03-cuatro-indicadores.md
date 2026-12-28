---
title: Cuatro indicadores
difficulty: facil
minutes: 10
tags:
  - subplots
  - axs
summary: Arma un tablero de dos por dos con los indicadores de una tienda.
hints:
  - fig, axs = plt.subplots(2, 2) crea cuatro ejes, que se eligen con axs[fila, columna].
  - text: Cada eje tiene su set_title. Los reclamos van con ax.bar en vez de ax.plot.
    after: 2
tests:
  - files:
      tienda.csv: |
        mes,ventas,clientes,ticket,reclamos
        ene,12.4,820,15.1,14
        feb,11.8,790,14.9,11
        mar,13.9,880,15.8,9
        abr,14.6,905,16.1,12
        may,15.2,940,16.2,8
        jun,16.8,1010,16.6,7
    figures: 1
    out: |
      Más ventas: jun
      Más reclamos: ene
  - files:
      tienda.csv: |
        mes,ventas,clientes,ticket,reclamos
        jul,10.0,700,14.3,5
        ago,12.5,750,16.7,9
    hidden: true
    figures: 1
    out: |
      Más ventas: ago
      Más reclamos: ago
check: tokens
---

`tienda.csv` tiene cuatro indicadores mensuales de una tienda: ventas en millones de pesos, clientes, ticket promedio en miles de pesos y reclamos. Muestra el mes con más ventas y el mes con más reclamos.

Después arma una figura de dos por dos: arriba, las ventas y los clientes; abajo, el ticket promedio y los reclamos. Los tres primeros van con líneas y los reclamos con barras. Cada gráfico lleva como título el nombre de su indicador: `Ventas`, `Clientes`, `Ticket promedio` y `Reclamos`.

```csv file=tienda.csv
mes,ventas,clientes,ticket,reclamos
ene,12.4,820,15.1,14
feb,11.8,790,14.9,11
mar,13.9,880,15.8,9
abr,14.6,905,16.1,12
may,15.2,940,16.2,8
jun,16.8,1010,16.6,7
```

Con ese archivo:

```output
Más ventas: jun
Más reclamos: ene
```

<!-- plantilla -->
```python
import pandas as pd
import matplotlib.pyplot as plt

tienda = pd.read_csv("tienda.csv")

```

<!-- solucion -->
```python
import pandas as pd
import matplotlib.pyplot as plt

tienda = pd.read_csv("tienda.csv")
print("Más ventas:", tienda.loc[tienda["ventas"].idxmax(), "mes"])
print("Más reclamos:", tienda.loc[tienda["reclamos"].idxmax(), "mes"])

fig, axs = plt.subplots(2, 2)
axs[0, 0].plot(tienda["mes"], tienda["ventas"])
axs[0, 0].set_title("Ventas")
axs[0, 1].plot(tienda["mes"], tienda["clientes"])
axs[0, 1].set_title("Clientes")
axs[1, 0].plot(tienda["mes"], tienda["ticket"])
axs[1, 0].set_title("Ticket promedio")
axs[1, 1].bar(tienda["mes"], tienda["reclamos"])
axs[1, 1].set_title("Reclamos")
plt.show()
```

<!-- explicacion -->
Los cuatro indicadores tienen escalas muy distintas: en un solo gráfico, los clientes aplastarían a las ventas contra el eje. Con un eje para cada uno, cada indicador usa su propia escala y la figura completa se lee como un tablero.

<!-- pasos -->
1. Busca la fila con más ventas y muestra su mes. Haz lo mismo con los reclamos.
2. Crea una figura de dos filas y dos columnas.
3. Dibuja cada indicador en su lugar, con los meses en el eje x.
4. Los tres primeros son líneas, y los reclamos, barras.
5. Ponle a cada uno su título y muestra la figura.

<!-- ojo -->
Los títulos no son los nombres de las columnas: el de «ticket» es «Ticket promedio».

<!-- pregunta -->
```quiz
question: ¿Dónde va el gráfico de los reclamos?
options:
  - Arriba a la derecha
  - Abajo a la izquierda
  - Abajo a la derecha
answer: 2
explain: Abajo van el ticket promedio y los reclamos, en ese orden.
```
