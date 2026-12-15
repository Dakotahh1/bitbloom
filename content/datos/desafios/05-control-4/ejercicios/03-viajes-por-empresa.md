---
title: Viajes por empresa
difficulty: media
minutes: 15
tags:
  - ggplot
  - facet_wrap
  - groupby
summary: Compara el precio por kilómetro de tres empresas y grafica cada una en su panel.
tests:
  - files:
      viajes.csv: |
        empresa,km,precio
        Rápido,3.2,3900
        Rápido,7.5,7600
        Rápido,12.0,11200
        Rápido,5.1,5500
        Taxi Sur,2.8,4200
        Taxi Sur,9.4,10900
        Taxi Sur,6.0,7700
        Taxi Sur,14.2,15800
        Vamos,4.4,4100
        Vamos,8.8,7300
        Vamos,11.5,9200
        Vamos,3.0,3300
    figures: 1
    out: |
      empresa
      Vamos        915.3
      Rápido      1061.0
      Taxi Sur    1263.9
      Name: precio_km, dtype: float64
      Más barata: Vamos
  - files:
      viajes.csv: |
        empresa,km,precio
        Azul,2.0,3000
        Azul,10.0,9000
        Verde,4.0,4400
        Verde,6.0,6000
    hidden: true
    figures: 1
    out: |
      empresa
      Verde    1050.0
      Azul     1200.0
      Name: precio_km, dtype: float64
      Más barata: Verde
check: tokens
---

`viajes.csv` tiene viajes de tres empresas de transporte: la empresa, los kilómetros y el precio. Agrega una columna con el precio por kilómetro de cada viaje. Muestra el promedio de esa columna para cada empresa, con un decimal y de la más barata a la más cara, y después cuál es la más barata.

Dibuja con plotnine un gráfico de puntos del precio según los kilómetros, con un panel por empresa, `Kilómetros` y `Precio` como nombres de los ejes y el título `Precio de los viajes`.

```csv file=viajes.csv
empresa,km,precio
Rápido,3.2,3900
Rápido,7.5,7600
Rápido,12.0,11200
Rápido,5.1,5500
Taxi Sur,2.8,4200
Taxi Sur,9.4,10900
Taxi Sur,6.0,7700
Taxi Sur,14.2,15800
Vamos,4.4,4100
Vamos,8.8,7300
Vamos,11.5,9200
Vamos,3.0,3300
```

Con ese archivo:

```output
empresa
Vamos        915.3
Rápido      1061.0
Taxi Sur    1263.9
Name: precio_km, dtype: float64
Más barata: Vamos
```

<!-- plantilla -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_point, facet_wrap, labs

viajes = pd.read_csv("viajes.csv")

```

<!-- solucion -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_point, facet_wrap, labs

viajes = pd.read_csv("viajes.csv")
viajes["precio_km"] = viajes["precio"] / viajes["km"]
por_km = viajes.groupby("empresa")["precio_km"].mean().round(1).sort_values()
print(por_km)
print("Más barata:", por_km.idxmin())

p = (
    ggplot(viajes, aes(x="km", y="precio"))
    + geom_point()
    + facet_wrap("empresa")
    + labs(x="Kilómetros", y="Precio", title="Precio de los viajes")
)
p.show()
```

<!-- explicacion -->
El precio por kilómetro se calcula viaje por viaje y después se promedia por empresa. `facet_wrap("empresa")` arma un panel por empresa con los mismos ejes, así que se ve de un vistazo cuál cobra más por la misma distancia.
