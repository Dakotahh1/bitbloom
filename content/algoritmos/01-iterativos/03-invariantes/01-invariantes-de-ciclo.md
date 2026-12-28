---
title: Invariantes de ciclo
minutes: 15
---

Probar un algoritmo con ejemplos sirve para encontrar errores, pero no demuestra que no los tenga: siempre puede haber una entrada que no probaste. Para demostrar que un algoritmo iterativo es correcto se usa un **invariante de ciclo**.

## Qué es un invariante

Un invariante es una afirmación sobre las variables del algoritmo que es verdadera **al comienzo de cada vuelta** del ciclo. Para usarlo hay que demostrar tres cosas:

1. **Inicialización:** es verdadera antes de la primera vuelta.
2. **Mantención:** si es verdadera al comienzo de una vuelta, sigue siéndolo al comienzo de la siguiente.
3. **Terminación:** cuando el ciclo termina, el invariante, junto con la condición que lo hizo terminar, dice que el resultado es correcto.

Las dos primeras funcionan como una cadena: la primera vuelta cumple el invariante, y cada vuelta se lo pasa a la siguiente. La tercera es la que conecta el invariante con lo que el algoritmo tenía que hacer.

```pip
idea: Un invariante describe lo que ya está hecho al comenzar cada vuelta, y no lo que esa vuelta va a hacer.
question: Un ciclo busca el mayor de una lista. ¿Cuál sirve como invariante?
options:
  - La vuelta compara el elemento con el mayor
  - El mayor guardado es el más grande de los ya revisados
  - Al final se conoce el mayor de la lista
answer: 1
explain: Es verdad al comienzo de cada vuelta. Cuando ya se revisaron todos, dice justo lo que querías.
```

## Ejemplo: búsqueda lineal

```python run
def buscar(a, x):
    i = 0
    # Invariante: x no está en a[0..i-1]
    while i < len(a) and a[i] != x:
        i += 1
    return i if i < len(a) else -1

print(buscar([4, 8, 15, 16], 15), buscar([4, 8, 15, 16], 5))
```

```output
2 -1
```

El invariante es «x no está en `a[0..i−1]`», es decir, en las posiciones ya revisadas.

- **Inicialización:** con i = 0, `a[0..−1]` está vacío, y x no está en una lista vacía.
- **Mantención:** si la vuelta se ejecuta, es porque `a[i] != x`. Como x tampoco estaba en `a[0..i−1]`, no está en `a[0..i]`, y eso es justo el invariante con el nuevo valor de i.
- **Terminación:** el ciclo termina por una de dos razones. Si `a[i] == x`, se devuelve una posición donde está x, y por el invariante es la primera. Si `i == len(a)`, el invariante dice que x no está en ninguna posición, y devolver −1 es correcto.

## Ejemplo: InsertionSort

Para InsertionSort, el invariante del ciclo externo es: «al comienzo de la vuelta i, `a[0..i−1]` tiene los mismos elementos que tenía al principio en esas posiciones, pero ordenados».

- **Inicialización:** con i = 1, `a[0..0]` tiene un solo elemento, y una lista de un elemento está ordenada.
- **Mantención:** la vuelta i corre a la derecha los elementos mayores que la clave y la deja en el hueco. Así `a[0..i]` queda ordenado y con los mismos elementos.
- **Terminación:** el ciclo termina con i = n. El invariante dice entonces que `a[0..n−1]`, la lista completa, está ordenada.

Fíjate en que la mantención de InsertionSort usa otro ciclo, el interno. Una demostración completa necesitaría otro invariante para él; en la práctica, se suele argumentar con palabras cuando ese paso es claro.

## Cómo encontrar un invariante

- Describe **lo que ya se procesó**: qué cumplen las posiciones o los datos que el ciclo ya revisó.
- Nombra las variables que cambian en cada vuelta (i, `lo`, `hi`, un acumulador) y relaciónalas con el objetivo.
- Revisa la terminación primero: el invariante, junto con la condición de salida, tiene que implicar el resultado. Si no lo hace, el invariante es demasiado débil.
- No olvides que el ciclo tiene que **terminar**. Para eso basta mostrar una cantidad que disminuye en cada vuelta y no puede bajar para siempre, como `len(a) − i`.

```pip
idea: Si te cuesta escribir el invariante, ejecuta dos o tres vueltas a mano y anota qué se cumple siempre al comenzar.
```

```quiz
question: "Un ciclo suma los elementos de una lista: total = 0, y para i desde 0 hasta n − 1, total += a[i]. ¿Cuál es un buen invariante?"
options:
  - total es positivo
  - Al comienzo de la vuelta i, total es la suma de a[0..i−1]
  - Al comienzo de la vuelta i, total es la suma de toda la lista
answer: 1
explain: Habla de lo ya procesado y se cumple al inicio (suma vacía = 0). Al terminar, con i = n, dice que total es la suma de a[0..n−1], que es lo pedido. La tercera opción es falsa al comienzo.
```

```quiz
question: ¿Qué paso de la demostración falla si un invariante es verdadero en todas las vueltas pero no implica el resultado?
options:
  - La inicialización
  - La mantención
  - La terminación
answer: 2
explain: La terminación es la que conecta el invariante con el objetivo. «La variable i es un entero» se mantiene siempre, pero no demuestra nada sobre el resultado.
```
