---
title: Contar operaciones
minutes: 14
---

Medir cuántos segundos tarda un programa sirve, pero la respuesta depende del computador, del lenguaje y de lo que estaba haciendo la máquina en ese momento. Para comparar **algoritmos** se cuenta otra cosa: cuántas veces se ejecuta su operación básica, en función del tamaño de la entrada, que llamamos **n**.

## La operación básica

La operación básica es la que más se repite y de la que depende el trabajo total. En un ordenamiento suele ser la comparación entre elementos; en una suma de una lista, cada suma.

Este InsertionSort cuenta sus comparaciones `a[j] > clave`:

```python run
def comparaciones_insertion(a):
    a = a[:]
    cuenta = 0
    for i in range(1, len(a)):
        clave = a[i]
        j = i - 1
        while j >= 0:
            cuenta += 1
            if a[j] <= clave:
                break
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = clave
    return cuenta


n = 8
print("ordenado:", comparaciones_insertion(list(range(n))))
print("al revés:", comparaciones_insertion(list(range(n, 0, -1))))
```

```output
ordenado: 7
al revés: 28
```

Con el arreglo ya ordenado, cada elemento se compara una sola vez con su vecino: n − 1 comparaciones. Con el arreglo al revés, el elemento de la posición i se compara con los i anteriores, y el total es:

1 + 2 + … + (n − 1) = n(n − 1) / 2

Para n = 8 eso da 28. El mismo algoritmo hace 7 comparaciones o 28 según la entrada: por eso se habla del **mejor caso** y del **peor caso**.

```pip
idea: "El mejor caso no es «cuando n es chico». Se comparan entradas del mismo tamaño: cuál de ellas da menos trabajo."
question: Buscas un valor en una lista de 100 elementos, desde el comienzo. ¿Cuál es el mejor caso?
options:
  - Que la lista tenga un solo elemento
  - Que esté en la primera posición
  - Que no esté
answer: 1
explain: "El tamaño no cambia: son 100 elementos, y lo encuentras en el primer intento."
```

## La receta de la O grande

Cuando n crece, lo que importa es la forma de la función, no sus detalles. La receta tiene dos pasos:

1. Expresa la cantidad de operaciones como una función de n.
2. Quédate con el término que más crece y bótale la constante que lo multiplica.

n(n − 1) / 2 = n²/2 − n/2. El término dominante es n²/2, y sin la constante queda n². Se escribe **O(n²)**: en el peor caso, InsertionSort crece como n².

Botar las constantes no es descuido. Si un algoritmo hace 3n² operaciones y otro 50n log n, para n pequeños puede ganar el primero, pero desde cierto n el segundo gana siempre, y por mucho. La notación O describe ese comportamiento a largo plazo.

## Formas que se repiten

```python run
def contar(n):
    a = sum(1 for i in range(n))                          # un ciclo
    b = sum(1 for i in range(n) for j in range(n))        # dos ciclos anidados
    c = 0
    i = n
    while i > 1:                                          # se divide por 2 cada vuelta
        i //= 2
        c += 1
    d = 0
    for k in range(n):                                    # un ciclo que contiene al anterior
        i = n
        while i > 1:
            i //= 2
            d += 1
    return a, b, c, d


for n in [16, 1024]:
    print(n, contar(n))
```

```output
16 (16, 256, 4, 64)
1024 (1024, 1048576, 10, 10240)
```

| Forma | Vueltas | Notación |
| --- | --- | --- |
| Un ciclo de 0 a n | n | O(n) |
| Dos ciclos anidados de 0 a n | n² | O(n²) |
| Dividir por 2 hasta llegar a 1 | log₂ n | O(log n) |
| Un ciclo de n vueltas con uno logarítmico adentro | n log₂ n | O(n log n) |

Cuando n pasa de 16 a 1024 (64 veces más), el ciclo logarítmico pasa de 4 a 10 vueltas y el cuadrático, de 256 a más de un millón.

```pip
idea: Las vueltas de un ciclo dentro de otro se multiplican. Las de un ciclo después de otro se suman, y manda el mayor.
question: Un ciclo de n vueltas, y después dos ciclos anidados de n vueltas cada uno. ¿Cuál es su O?
options:
  - O(n³)
  - O(n²)
  - O(n)
answer: 1
explain: Son n + n² vueltas, y el término que más crece es n².
```

```quiz
question: "¿Cuántas vueltas da este ciclo, en notación O? i = 1, y mientras i < n se hace i = i * 3"
options:
  - O(n)
  - O(log n)
  - O(n / 3)
answer: 1
explain: i toma los valores 1, 3, 9, 27…, así que llega a n después de log₃ n vueltas. La base del logaritmo es una constante y no cambia la clase, así que es O(log n).
```

```quiz
question: Un algoritmo hace 4n³ + 100n² + 7 operaciones. ¿Cuál es su O?
options:
  - O(4n³)
  - O(n³)
  - O(n³ + n²)
answer: 1
explain: El término dominante es 4n³; sin la constante queda n³. Los términos menores no se escriben.
```
