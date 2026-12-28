---
title: Subarreglo máximo y multiplicación rápida
minutes: 16
---

Dos ejemplos más de divide y vencerás, en los que la parte interesante no es dividir sino combinar.

## El subarreglo de suma máxima

Dada una lista de enteros, positivos y negativos, se busca el tramo de posiciones consecutivas con la mayor suma. Probar todos los tramos es O(n²) en el mejor de los casos. Con divide y vencerás: si partes la lista por la mitad, el mejor tramo está en uno de tres lugares:

1. completamente en la mitad izquierda,
2. completamente en la mitad derecha, o
3. **cruzando** el medio: empieza en la izquierda y termina en la derecha.

Los dos primeros se resuelven recursivamente. El tercero se resuelve directo: un tramo que cruza es una parte final de la mitad izquierda pegada a una parte inicial de la derecha, y cada parte se elige por separado.

```python run
def cruzando(a, lo, medio, hi):
    mejor_izq, suma = a[medio], 0
    for i in range(medio, lo - 1, -1):      # tramos que terminan en medio
        suma += a[i]
        if suma > mejor_izq:
            mejor_izq = suma
    mejor_der, suma = a[medio + 1], 0
    for j in range(medio + 1, hi + 1):      # tramos que empiezan en medio + 1
        suma += a[j]
        if suma > mejor_der:
            mejor_der = suma
    return mejor_izq + mejor_der


def suma_maxima(a, lo, hi):
    if lo == hi:
        return a[lo]
    medio = (lo + hi) // 2
    return max(suma_maxima(a, lo, medio), suma_maxima(a, medio + 1, hi), cruzando(a, lo, medio, hi))


a = [2, -4, 3, -1, 5, -6, 1, 4]
print(suma_maxima(a, 0, len(a) - 1))
```

```output
7
```

El mejor tramo es [3, −1, 5], que cruza el medio. Combinar cuesta Θ(n), porque `cruzando` recorre cada mitad una vez, y hay dos subproblemas de la mitad de tamaño: la misma estructura que MergeSort, que en el próximo tema vas a ver que es O(n log n).

```pip
idea: Lo mejor hacia la izquierda y lo mejor hacia la derecha no dependen entre sí. Por eso basta recorrer cada mitad una vez.
question: El mejor final de la izquierda suma 6 y el mejor comienzo de la derecha suma -2. ¿Cuánto suma el mejor tramo que cruza?
options:
  - "6"
  - "4"
  - "8"
answer: 1
explain: Para cruzar hay que tomar de los dos lados, aunque uno reste.
```

## Multiplicar números enormes

Multiplicar dos números de n dígitos con el método del colegio hace n² multiplicaciones de un dígito. Con divide y vencerás, parte cada número en dos mitades de n/2 dígitos:

x = a · 10^(n/2) + b    y = c · 10^(n/2) + d

x · y = ac · 10ⁿ + (ad + bc) · 10^(n/2) + bd

Son cuatro multiplicaciones de la mitad del tamaño: ac, ad, bc y bd. Eso no mejora nada, y vas a ver por qué en el próximo tema. La idea de **Karatsuba** es que el término del medio se puede obtener con una sola multiplicación extra:

e = (a + b)(c + d) = ac + ad + bc + bd, así que ad + bc = e − ac − bd.

Con tres multiplicaciones en vez de cuatro, el algoritmo hace del orden de n^1,585 multiplicaciones de un dígito:

```python run
def karatsuba(x, y, cuenta):
    if x < 10 or y < 10:
        cuenta[0] += 1
        return x * y
    m = max(len(str(x)), len(str(y))) // 2
    a, b = divmod(x, 10 ** m)
    c, d = divmod(y, 10 ** m)
    ac = karatsuba(a, c, cuenta)
    bd = karatsuba(b, d, cuenta)
    e = karatsuba(a + b, c + d, cuenta)
    return ac * 10 ** (2 * m) + (e - ac - bd) * 10 ** m + bd


x = 31415926535897932384626433832795
y = 27182818284590452353602874713527
cuenta = [0]
print(karatsuba(x, y, cuenta) == x * y, cuenta[0], "multiplicaciones de un dígito en vez de", 32 * 32)
```

```output
True 337 multiplicaciones de un dígito en vez de 1024
```

La misma idea funciona con matrices: el algoritmo de Strassen multiplica matrices usando 7 productos de submatrices en vez de 8, y baja el costo de n³ a cerca de n^2,81. En los dos casos, ahorrar **una** llamada recursiva en cada nivel cambia la clase de complejidad.

```pip
idea: Karatsuba hace más sumas para ahorrar una multiplicación. Conviene, porque sumar números de n dígitos cuesta n, y multiplicarlos, mucho más.
```

```quiz
question: En el subarreglo máximo, ¿por qué el tramo que cruza el medio se calcula aparte y no recursivamente?
options:
  - Porque es más corto
  - Porque no está completamente en ninguna mitad, así que ninguna llamada recursiva lo considera
  - Porque siempre es el mejor
answer: 1
explain: Las llamadas recursivas solo ven su mitad. Un tramo que empieza en la izquierda y termina en la derecha escapa a las dos, así que la combinación tiene que revisarlo.
```
