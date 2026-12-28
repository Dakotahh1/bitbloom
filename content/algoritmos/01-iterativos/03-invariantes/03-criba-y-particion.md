---
title: La criba y la partición
minutes: 15
---

Dos algoritmos más con invariantes interesantes: uno que encuentra todos los primos hasta n, y otro que es la pieza central de Quicksort.

## La criba de Eratóstenes

Para saber qué números hasta n son primos, en vez de probar divisores para cada uno, la criba tacha los múltiplos: parte con todos marcados como posibles primos y, para cada primo p, tacha 2p, 3p, 4p…

```python run
def criba(n):
    es_primo = [True] * (n + 1)
    es_primo[0] = es_primo[1] = False
    p = 2
    while p * p <= n:
        if es_primo[p]:
            for multiplo in range(p * p, n + 1, p):
                es_primo[multiplo] = False
        p += 1
    return [i for i in range(n + 1) if es_primo[i]]

print(criba(50))
```

```output
[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
```

El invariante del ciclo externo es: **al comienzo de la vuelta de p, los múltiplos de todos los primos menores que p están tachados, y ningún primo está tachado**.

- **Inicialización:** con p = 2 no hay primos menores, así que no hay nada que deba estar tachado, y solo se tacharon el 0 y el 1, que no son primos.
- **Mantención:** si p sigue marcado, ningún primo menor lo divide, así que p es primo; la vuelta tacha sus múltiplos, que son compuestos. Si p está tachado, es compuesto: no aparece un primo nuevo y no hay nada que tachar.
- **Terminación:** el ciclo termina cuando p · p > n. Todo compuesto m ≤ n tiene un factor primo menor o igual que √m < p, y por el invariante ya está tachado. Lo que queda marcado son exactamente los primos.

Ese mismo argumento explica dos detalles: se puede empezar a tachar en p · p, porque los múltiplos menores tienen un factor primo más chico, y el ciclo externo puede parar en √n. La criba es O(n log log n), casi lineal.

```pip
idea: "La criba no pregunta si cada número es primo. Lo mira al revés: tacha los que seguro no lo son."
question: ¿Con qué primos basta tachar para encontrar todos los primos hasta 30?
options:
  - "2, 3 y 5"
  - "2, 3, 5 y 7"
  - Todos los primos hasta 30
answer: 0
explain: "7 · 7 es 49 y ya pasa de 30. Todo compuesto hasta 30 tiene un factor 2, 3 o 5."
```

## La partición

Partition reordena una parte de la lista, `a[lo..hi]`, alrededor de un **pivote**: deja a la izquierda los elementos menores o iguales que él, después el pivote y a la derecha los mayores. Esta versión, la de Lomuto, usa como pivote el último elemento:

```python run
def partition(a, lo, hi):
    pivote = a[hi]
    i = lo - 1
    for j in range(lo, hi):
        if a[j] <= pivote:
            i += 1
            a[i], a[j] = a[j], a[i]
    a[i + 1], a[hi] = a[hi], a[i + 1]
    return i + 1

a = [7, 2, 9, 4, 1, 8, 5]
p = partition(a, 0, len(a) - 1)
print(a, "pivote en", p)
```

```output
[2, 4, 1, 5, 9, 8, 7] pivote en 3
```

Al comienzo de cada vuelta de j, la lista tiene cuatro zonas:

| Zona | Contiene |
| --- | --- |
| `a[lo..i]` | elementos menores o iguales que el pivote |
| `a[i+1..j−1]` | elementos mayores que el pivote |
| `a[j..hi−1]` | elementos que todavía no se revisan |
| `a[hi]` | el pivote |

- **Inicialización:** con i = lo − 1 y j = lo, las dos primeras zonas están vacías.
- **Mantención:** si `a[j]` es mayor que el pivote, basta avanzar j: la segunda zona crece. Si es menor o igual, se intercambia con el primer elemento de la zona de mayores y se avanza i: la primera zona crece y la segunda se corre un lugar.
- **Terminación:** con j = hi no quedan elementos sin revisar. El último intercambio pone el pivote entre las dos zonas, en la posición i + 1, que es su lugar definitivo en la lista ordenada.

```pip
idea: "Con las zonas bien definidas, cada vuelta responde una sola pregunta: a qué zona va el elemento que toca revisar."
```

Partition recorre la parte una vez: es Θ(n). En el próximo módulo vas a ver cómo Quicksort la usa para ordenar.

```quiz
question: "¿Por qué la criba puede empezar a tachar los múltiplos de p desde p · p?"
options:
  - Porque p · p es el primer múltiplo de p
  - Porque los múltiplos menores, como 2p o 3p, tienen un factor primo menor que p y ya están tachados
  - Porque es más rápido, aunque a veces falla
answer: 1
explain: k · p con k < p tiene un factor primo de k, que es menor que p. Por el invariante, ese número ya se tachó cuando se procesó ese primo.
```
