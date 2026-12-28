---
title: Figuras y ejes
minutes: 15
---

Hasta ahora usaste funciones como `plt.plot` y `plt.title`, que dibujan sobre "el gráfico actual". Es cómodo para un gráfico, pero cuando quieres varios lado a lado conviene la otra forma de usar matplotlib, la que recomienda su documentación: pedir los objetos y darles órdenes directamente.

- La **figura** (`Figure`) es la imagen completa.
- Cada **eje** (`Axes`) es un gráfico dentro de la figura, con sus propios ejes x e y.

`plt.subplots()` crea las dos cosas:

```python run
import matplotlib.pyplot as plt

meses = ["ene", "feb", "mar", "abr"]
ventas = [120, 95, 140, 160]

fig, ax = plt.subplots()
ax.plot(meses, ventas, marker="o")
ax.set_title("Ventas")
ax.set_xlabel("Mes")
ax.set_ylabel("Millones de pesos")
plt.show()
```

Los métodos de un eje se llaman casi igual que las funciones de `plt`, pero los que cambian algo empiezan con `set_`: `ax.set_title` en vez de `plt.title`, `ax.set_xlabel` en vez de `plt.xlabel`.

```pip
idea: La figura es la hoja completa, y cada eje es un gráfico dibujado en ella. Lo que es de un solo gráfico se le pide a su eje.
question: Tienes fig y ax. ¿Cómo le pones nombre al eje x?
options:
  - ax.xlabel("Mes")
  - ax.set_xlabel("Mes")
  - fig.set_xlabel("Mes")
answer: 1
explain: En un eje, lo que cambia algo parte con set_.
```

## Varios gráficos en una figura

`plt.subplots(filas, columnas)` crea una grilla de ejes. Con una fila y dos columnas, entrega dos ejes:

```python run
import matplotlib.pyplot as plt

meses = ["ene", "feb", "mar", "abr"]
ventas = [120, 95, 140, 160]
locales = ["Centro", "Norte", "Sur"]
monto = [71, 49, 42]

fig, (izq, der) = plt.subplots(1, 2, figsize=(9, 3.5))
izq.plot(meses, ventas, marker="o")
izq.set_title("Ventas por mes")
der.bar(locales, monto, color="tab:green")
der.set_title("Ventas por local")
fig.suptitle("Primer trimestre")
fig.tight_layout()
plt.show()
```

`figsize` es el tamaño de la figura en pulgadas (ancho, alto), `fig.suptitle` pone un título sobre todos los gráficos y `fig.tight_layout()` acomoda los espacios para que los títulos no se pisen.

```pip
idea: Pon juntos los gráficos que se van a comparar. Si cada uno cuenta otra cosa, conviene mostrarlos por separado.
```

Con más de una fila, los ejes vienen en un arreglo de dos dimensiones y se eligen con `axs[fila, columna]`:

```python run
import matplotlib.pyplot as plt

fig, axs = plt.subplots(2, 2, figsize=(7, 5))
axs[0, 0].plot([1, 2, 3], [3, 1, 2])
axs[0, 1].bar(["a", "b"], [4, 7])
axs[1, 0].hist([1, 2, 2, 3, 3, 3, 4], bins=4)
axs[1, 1].scatter([1, 2, 3, 4], [4, 3, 5, 6])
for ax in axs.flat:
    ax.grid(alpha=0.3)
fig.tight_layout()
plt.show()
```

`axs.flat` recorre todos los ejes en orden, sin importar la forma de la grilla.

```quiz
question: Con fig, axs = plt.subplots(2, 3), ¿cómo eliges el gráfico de la segunda fila y la tercera columna?
options:
  - "axs[1, 2]"
  - "axs[2, 3]"
  - "axs[2][1]"
  - "axs[5]"
answer: 0
explain: axs es un arreglo de NumPy de forma (2, 3) y, como siempre, las posiciones cuentan desde 0.
```
