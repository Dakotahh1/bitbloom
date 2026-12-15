---
title: Precios por limpiar
difficulty: media
minutes: 15
tags:
  - str
  - to_numeric
  - idxmax
summary: Convierte a número una columna de precios escrita de varias formas.
tests:
  - files:
      precios.csv: |
        producto,precio
        Arroz 1 kg,"$1.290"
        Aceite 1 L,2990
        Azúcar 1 kg, 1.150
        Café 250 g,consultar
        Té 100 bolsas,"$3.490"
        Harina 1 kg,
    out: |
      Sin precio: 2
      Precio promedio: 2230
      Más caro: Té 100 bolsas (3490)
  - files:
      precios.csv: |
        producto,precio
        Leche,"$990"
        Queso,"$4.590"
        Mantequilla,2.100
    hidden: true
    out: |
      Sin precio: 0
      Precio promedio: 2560
      Más caro: Queso (4590)
  - files:
      precios.csv: |
        producto,precio
        Pan,1200
        Huevos,sin stock
        Palta,"$5.990"
        Tomate, 1.490 
    hidden: true
    out: |
      Sin precio: 1
      Precio promedio: 2893
      Más caro: Palta (5990)
---

En `precios.csv`, los precios de un almacén se anotaron de varias formas: con o sin signo `$`, con punto de miles, con espacios, con textos como `consultar` o vacíos. Convierte la columna `precio` a número, de modo que lo que no sea un precio quede como faltante.

Muestra cuántos productos quedaron sin precio, el precio promedio de los demás sin decimales, y el producto más caro con su precio.

```csv file=precios.csv
producto,precio
Arroz 1 kg,"$1.290"
Aceite 1 L,2990
Azúcar 1 kg, 1.150
Café 250 g,consultar
Té 100 bolsas,"$3.490"
Harina 1 kg,
```

Con ese archivo:

```output
Sin precio: 2
Precio promedio: 2230
Más caro: Té 100 bolsas (3490)
```

<!-- plantilla -->
```python
import pandas as pd

precios = pd.read_csv("precios.csv")

```

<!-- solucion -->
```python
import pandas as pd

precios = pd.read_csv("precios.csv")
texto = precios["precio"].str.replace("$", "").str.replace(".", "").str.strip()
precios["precio"] = pd.to_numeric(texto, errors="coerce")

print("Sin precio:", precios["precio"].isna().sum())
print(f"Precio promedio: {precios['precio'].mean():.0f}")
fila = precios["precio"].idxmax()
print(f"Más caro: {precios.loc[fila, 'producto']} ({precios.loc[fila, 'precio']:.0f})")
```

<!-- explicacion -->
Primero se quitan el signo, el punto de miles y los espacios, y después `to_numeric` con `errors="coerce"` convierte lo que se pueda: `consultar` y la celda vacía quedan como `NaN`. `mean` e `idxmax` ignoran esos faltantes.
