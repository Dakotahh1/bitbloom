---
title: De la decisión a la recurrencia
minutes: 18
---

La subestructura óptima se convierte en un algoritmo escribiéndola como una **relación de recurrencia**: una fórmula que define el valor óptimo de un problema a partir de los valores óptimos de problemas más chicos. Se arma en cuatro pasos.

1. **Definir la función.** Decide qué variables identifican un subproblema, su **estado**, y qué devuelve la función. Para las monedas: f(M) es la menor cantidad de monedas que suman M.
2. **Identificar la decisión.** ¿Qué moneda se usa primero?
3. **Escribir la relación.** Cada alternativa deja un subproblema: si la primera moneda es c, falta pagar M − c. Entonces f(M) = 1 + mín { f(M − c) : c ≤ M }.
4. **Fijar los casos base.** f(0) = 0. Si ninguna moneda cabe, el monto no se puede pagar y f vale infinito.

```python run
INF = float("inf")

def monedas(m, valores):
    """Menor cantidad de monedas de los valores dados que suman m."""
    if m == 0:
        return 0
    mejor = INF
    for c in valores:
        if c <= m:
            mejor = min(mejor, monedas(m - c, valores) + 1)
    return mejor

print(monedas(15, [1, 5, 12]))
print(monedas(7, [3, 5]))
```

```output
3
inf
```

El infinito hace el trabajo de marcar lo imposible: sumarle 1 sigue dando infinito, y el mínimo lo descarta apenas aparece una alternativa posible.

```pip
idea: "Antes de escribir código, completa esta frase con palabras: «f(n) es…». Si no te sale, la recurrencia todavía no está lista."
```

## Cortar una varilla

Una varilla de largo n se puede vender entera o cortada en trozos de largo entero, y un trozo de largo i se vende a `precio[i]`. ¿Cómo cortarla para ganar lo más posible? La decisión es el largo del primer trozo:

r(n) = máx { precio[i] + r(n − i) : 1 ≤ i ≤ n }, con r(0) = 0.

```python run
def varilla(n, precio):
    """Mayor ganancia vendiendo una varilla de largo n."""
    if n == 0:
        return 0
    return max(precio[i] + varilla(n - i, precio) for i in range(1, n + 1))

precio = [0, 2, 5, 7, 10, 11, 14, 16, 20]
for n in range(1, 9):
    print(n, varilla(n, precio))
```

```output
1 2
2 5
3 7
4 10
5 12
6 15
7 17
8 20
```

## La mochila

Aquí un subproblema necesita dos variables de estado: desde qué objeto se decide y cuánta capacidad queda. V(i, c) es el mayor valor que se logra con los objetos i, i + 1, …, n − 1 y capacidad c. La decisión es si llevar el objeto i:

V(i, c) = máx { V(i + 1, c), valor[i] + V(i + 1, c − peso[i]) }, donde la segunda opción existe solo si peso[i] ≤ c, y V(n, c) = 0.

```pip
idea: El estado es lo que necesitas saber para seguir decidiendo, y nada más.
question: Ya decidiste sobre algunos objetos de la mochila. ¿Qué **no** hace falta recordar?
options:
  - Cuánta capacidad queda
  - Qué objeto sigue
  - Cuáles elegiste
answer: 2
explain: Para decidir lo que falta solo importa el espacio que dejaron.
```

```python run
def mochila(i, c, peso, valor):
    if i == len(peso):
        return 0
    sin = mochila(i + 1, c, peso, valor)
    if peso[i] > c:
        return sin
    con = valor[i] + mochila(i + 1, c - peso[i], peso, valor)
    return max(sin, con)

print(mochila(0, 4, [2, 3, 4], [4, 5, 7]))
print(mochila(0, 5, [2, 3, 4], [4, 5, 7]))
```

```output
7
9
```

## Por qué es correcta

Se demuestra por inducción sobre el tamaño del estado. Si la función devuelve el óptimo para todos los estados más chicos, devuelve el óptimo para el actual, siempre que se cumplan dos condiciones:

- cada alternativa que se prueba es **válida**: lleva a soluciones factibles;
- las alternativas **cubren todas las posibilidades**: cualquier solución empieza con alguna de ellas.

Si falta una alternativa, la función puede perderse la solución óptima; si sobra una inválida, puede devolver algo que no es una solución.

## El precio de recalcular

Estas funciones son correctas, pero lentas. Cuenta cuántas veces se llama `varilla`:

```python run
llamadas = 0

def varilla(n, precio):
    global llamadas
    llamadas += 1
    if n == 0:
        return 0
    return max(precio[i] + varilla(n - i, precio) for i in range(1, n + 1))

precio = list(range(17))
for n in [4, 8, 12, 16]:
    llamadas = 0
    varilla(n, precio)
    print(n, llamadas)
```

```output
4 16
8 256
12 4096
16 65536
```

Son exactamente 2ⁿ llamadas: `varilla(n)` llama a `varilla(n − 1)`, `varilla(n − 2)` y todas las demás, y cada una vuelve a resolver desde cero subproblemas que ya se habían resuelto. El próximo tema arregla eso guardando cada respuesta la primera vez que se calcula.

```quiz
question: En la recurrencia de las monedas, ¿qué pasaría si la relación solo probara la moneda más grande que cabe?
options:
  - Nada, porque la moneda más grande siempre conviene
  - Dejaría de cubrir todas las posibilidades, y podría perderse la solución óptima, como pasa al pagar 15 con monedas de 1, 5 y 12
  - Sería incorrecta solo cuando hay monedas repetidas
answer: 1
explain: Probar una sola alternativa es la decisión voraz. Para que la recurrencia sea correcta, sus alternativas tienen que cubrir todas las formas posibles de empezar una solución.
```
