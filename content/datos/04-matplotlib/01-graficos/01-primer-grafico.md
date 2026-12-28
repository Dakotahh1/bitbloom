---
title: Tu primer gráfico
minutes: 15
---

Una tabla con cien filas no se lee de una mirada; un gráfico sí. **matplotlib** es la librería de gráficos más usada de Python, y sobre ella se construyen muchas otras, incluidos los gráficos de pandas. Su módulo `pyplot` se importa como `plt`:

```python run
import matplotlib.pyplot as plt

meses = ["ene", "feb", "mar", "abr", "may", "jun"]
ventas = [120, 95, 140, 160, 152, 171]

plt.plot(meses, ventas)
plt.title("Ventas del semestre")
plt.xlabel("Mes")
plt.ylabel("Millones de pesos")
plt.show()
```

`plt.plot(x, y)` dibuja una línea que une los puntos, y `plt.show()` muestra el gráfico. Aquí aparece justo donde lo llamas, entre lo que imprime el programa. En tu computador, `plt.show()` abre una ventana; en un cuaderno de Jupyter o Colab, el gráfico aparece solo al terminar la celda.

```pip
idea: "Un gráfico se arma por partes: primero los datos, después el título y los ejes, y al final plt.show()."
question: ¿Qué pasa si escribes plt.title después de plt.show()?
options:
  - Le pone título al gráfico que ya salió
  - El título queda en otro gráfico, vacío
  - Da un error
answer: 1
explain: show cierra el gráfico. Lo que viene después ya es para uno nuevo.
```

> [!TIP]
> Ponle siempre título y nombre a los ejes, con sus unidades. Un gráfico sin unidades obliga a quien lo lee a adivinar si son pesos, miles o millones.

## Estilo de la línea

`plot` acepta parámetros para el estilo: `marker` marca cada punto, `linestyle` cambia el trazo y `color` el color.

```python run
import matplotlib.pyplot as plt

dias = [1, 2, 3, 4, 5, 6, 7]
maxima = [24.1, 26.3, 22.8, 21.0, 25.5, 28.2, 27.4]

plt.plot(dias, maxima, marker="o", linestyle="--", color="tab:orange")
plt.title("Temperatura máxima")
plt.xlabel("Día de la semana")
plt.ylabel("°C")
plt.show()
```

Los colores `tab:blue`, `tab:orange`, `tab:green` y compañía son la paleta por defecto de matplotlib, pensada para distinguirse bien entre sí.

## Varias líneas y una leyenda

Cada `plot` agrega una línea al mismo gráfico. Con `label` le pones nombre, y `plt.legend()` muestra la leyenda:

```python run
import matplotlib.pyplot as plt

meses = ["ene", "feb", "mar", "abr", "may", "jun"]
ingresos = [120, 95, 140, 160, 152, 171]
gastos = [80, 90, 85, 100, 98, 104]

plt.plot(meses, ingresos, marker="o", label="Ingresos")
plt.plot(meses, gastos, marker="s", label="Gastos")
plt.title("Ingresos y gastos")
plt.ylabel("Millones de pesos")
plt.legend()
plt.grid(alpha=0.3)
plt.show()
```

```pip
idea: "Todo lo que dibujas antes de show va al mismo gráfico. La leyenda sale de los label: si a una línea le falta, no aparece ahí."
question: Llamas dos veces a plt.plot y una vez a plt.show(). ¿Cuántos gráficos salen?
options:
  - Dos
  - Uno, con dos líneas
  - Uno, solo con la última línea
answer: 1
explain: Se separan solo si pones un show entre los dos.
```

`plt.grid(alpha=0.3)` agrega una grilla suave, que ayuda a leer los valores.

## Barras

Para comparar categorías se usan barras. `plt.bar` las dibuja verticales y `plt.barh`, horizontales, que funcionan mejor cuando los nombres son largos:

```python run
import matplotlib.pyplot as plt

comunas = ["Valparaíso", "Viña del Mar", "Quilpué", "Villa Alemana"]
inscritos = [142, 128, 61, 47]

plt.barh(comunas, inscritos, color="tab:green")
plt.title("Inscritos por comuna")
plt.xlabel("Personas")
plt.show()
```

> [!NOTE]
> Si un programa termina con gráficos dibujados que nunca mostró, la app los muestra igual al final, como un cuaderno. Aun así, acostúmbrate a llamar a `plt.show()`: en un script de tu computador, sin él no aparece nada.

```quiz
question: Quieres comparar las ventas de 12 sucursales con nombres largos. ¿Qué gráfico conviene?
options:
  - Barras horizontales
  - Una línea
  - Un histograma
answer: 0
explain: Las barras comparan categorías, y en horizontal los nombres largos se leen sin girarlos. Una línea sugiere un orden o una evolución que las sucursales no tienen.
```
