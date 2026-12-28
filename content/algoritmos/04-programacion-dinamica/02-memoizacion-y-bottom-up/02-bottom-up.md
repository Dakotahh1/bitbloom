---
title: Bottom-up
minutes: 16
---

La memoización mantiene la recursión y guarda los resultados. La alternativa es dar vuelta el cálculo: resolver primero los subproblemas más chicos, en un orden en que cada uno encuentre listos los que necesita, y guardarlos en una **tabla**. Esta forma se llama **bottom-up**, de abajo hacia arriba.

## Una tabla para la varilla

r(n) depende de r(0), …, r(n − 1), así que basta llenar la tabla en orden creciente:

```python run
precio = [0, 2, 5, 7, 10, 11, 14, 16, 20]
n = 8
r = [0] * (n + 1)
for largo in range(1, n + 1):
    r[largo] = max(precio[i] + r[largo - i] for i in range(1, largo + 1))
print(r)
```

```output
[0, 2, 5, 7, 10, 12, 15, 17, 20]
```

No hay recursión ni límite de recursión, y los ciclos muestran el costo a simple vista: dos ciclos anidados de hasta n vueltas, O(n²).

## La mochila, a mano

En la mochila, V[i][c] es el mejor valor con los objetos i, …, n − 1 y capacidad c. Cada fila depende de la siguiente, así que la tabla se llena desde la última fila hacia arriba. La fila n son los casos base: sin objetos, el valor es 0.

```python run
peso = [1, 3, 4]
valor = [12, 20, 29]
W = 4
n = len(peso)
V = [[0] * (W + 1) for _ in range(n + 1)]
for i in range(n - 1, -1, -1):
    for c in range(W + 1):
        V[i][c] = V[i + 1][c]                          # sin el objeto i
        if peso[i] <= c:
            V[i][c] = max(V[i][c], valor[i] + V[i + 1][c - peso[i]])
for i, fila in enumerate(V):
    print(i, fila)
```

```output
0 [0, 12, 12, 20, 32]
1 [0, 0, 0, 20, 29]
2 [0, 0, 0, 0, 29]
3 [0, 0, 0, 0, 0]
```

La respuesta es V[0][4] = 32: los objetos 0 y 1. Llevar el objeto más valioso, el 2, da solo 29. Vale la pena llenar una tabla así a mano una vez, celda por celda: cada celda mira la de abajo y la de abajo a la izquierda, desplazada en el peso del objeto.

```pip
idea: Antes de escribir los ciclos, elige una celda y mira de cuáles depende. Esas tienen que estar listas primero, y eso decide el sentido del recorrido.
question: T[f][c] depende de T[f - 1][c] y de T[f][c - 1]. ¿Cómo se llena la tabla?
options:
  - De arriba hacia abajo y de izquierda a derecha
  - De abajo hacia arriba y de derecha a izquierda
  - En cualquier orden
answer: 0
explain: Así, la celda de arriba y la de la izquierda ya están calculadas.
```

## Ahorrar memoria

Cada fila usa solo la siguiente, así que basta guardar una. El detalle es el sentido del recorrido: las capacidades se recorren de mayor a menor, para que `mejor[c - peso[i]]` siga teniendo el valor sin el objeto i cuando se usa.

```python run
peso = [1, 3, 4]
valor = [12, 20, 29]
W = 4
mejor = [0] * (W + 1)
for i in range(len(peso)):
    for c in range(W, peso[i] - 1, -1):      # de mayor a menor
        mejor[c] = max(mejor[c], valor[i] + mejor[c - peso[i]])
print(mejor[W])
```

```output
32
```

Si las capacidades se recorrieran de menor a mayor, `mejor[c - peso[i]]` ya podría incluir el objeto i, y el mismo objeto se usaría varias veces. Eso resuelve otro problema: la mochila con objetos ilimitados.

## Por qué la tabla es correcta

La correctitud se argumenta como un invariante del ciclo que llena la tabla:

- **Inicialización:** antes del ciclo, las celdas de los casos base tienen su valor correcto.
- **Mantención:** cuando se calcula una celda, todas las celdas de las que depende ya están calculadas y, por el invariante, son correctas; como la recurrencia es correcta, la nueva celda también lo es.
- **Terminación:** al final, la celda de la respuesta tiene el óptimo.

El punto delicado es el orden: si una celda se calcula antes que alguna de las que necesita, el invariante se rompe.

```pip
idea: Llena a mano la tabla de un ejemplo chico y compárala con la que muestra tu programa. La primera celda distinta te dice dónde está el error.
```

## Memoización o bottom-up

| | Memoización | Bottom-up |
| --- | --- | --- |
| Orden de cálculo | Lo decide la recursión | Hay que elegirlo |
| Subproblemas que resuelve | Solo los que se necesitan | Todos los de la tabla |
| Recursión | Sí, con su límite | No |
| Ahorrar memoria | Difícil | Fácil cuando cada fila usa solo la anterior |

```quiz
question: En la mochila con una sola fila, ¿qué pasa si recorres las capacidades de menor a mayor?
options:
  - Nada, el orden no importa
  - Un mismo objeto se puede usar varias veces, porque mejor[c − peso] ya podría incluirlo
  - La tabla queda con valores negativos
answer: 1
explain: Al subir, mejor[c − peso[i]] ya se actualizó en esta misma vuelta y puede contener el objeto i. Sumarlo otra vez equivale a llevarlo dos veces.
```
