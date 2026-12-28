---
title: La subsecuencia creciente más larga
difficulty: media
minutes: 22
tags:
  - programación dinámica
  - LIS
  - reconstrucción
summary: Encuentra la subsecuencia estrictamente creciente más larga de una lista, con hasta 1200 números.
hints:
  - Define L[i] como el largo de la subsecuencia creciente más larga que termina exactamente en la posición i. Para calcularla, revisa todas las posiciones j < i con a[j] < a[i].
  - text: L[i] = 1 + máx L[j] entre esas posiciones, o 1 si no hay ninguna. La respuesta es el máximo de L, no necesariamente L[n − 1].
    after: 2
  - text: Para reconstruir, empieza en la primera posición que alcanza el máximo y retrocede buscando la primera j con a[j] < a[actual] y L[j] = L[actual] − 1.
    after: 3
tests:
  - in: 12 5
    out: |
      Datos: 992 773 234 405 375 411 619 909 90 824 955 434
      Largo: 6
      Subsecuencia: 234 405 411 619 909 955
  - in: 6 2
    out: |
      Datos: 740 882 456 504 295 699
      Largo: 3
      Subsecuencia: 456 504 699
  - in: 1200 7
    hidden: true
    out: |
      Largo: 63
      Subsecuencia: 75 98 133 152 165 178 183 200 205 254 273 309 361 383 389 420 430 442 456 496 505 522 527 534 559 602 616 617 639 644 670 679 682 694 698 701 706 710 727 740 742 773 779 783 788 789 794 801 824 826 848 857 859 861 872 877 894 905 915 918 929 982 998
  - in: 1 3
    hidden: true
    out: |
      Datos: 59
      Largo: 1
      Subsecuencia: 59
  - in: 20 11
    hidden: true
    out: |
      Datos: 496 851 143 208 534 483 353 122 740 763 675 707 968 651 109 827 984 267 753 477
      Largo: 7
      Subsecuencia: 143 208 534 740 763 968 984
---

Una subsecuencia es **estrictamente creciente** si cada número es mayor que el anterior. La entrada trae `n` y una semilla, la plantilla genera `n` números entre 0 y 999 y, si son 20 o menos, los muestra.

Muestra el largo de la subsecuencia creciente más larga y una de ellas, elegida así: termina en la primera posición donde se alcanza ese largo y, hacia atrás, cada elemento es el primero de la lista que puede ir antes del siguiente. Con la entrada `12 5`:

```output
Datos: 992 773 234 405 375 411 619 909 90 824 955 434
Largo: 6
Subsecuencia: 234 405 411 619 909 955
```

<!-- plantilla -->
```python
def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


n, semilla = map(int, input().split())
a = generar(n, semilla, 1000)
if n <= 20:
    print("Datos:", *a)
```

<!-- solucion -->
```python
def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


n, semilla = map(int, input().split())
a = generar(n, semilla, 1000)
if n <= 20:
    print("Datos:", *a)

L = [1] * n
for i in range(n):
    for j in range(i):
        if a[j] < a[i] and L[j] + 1 > L[i]:
            L[i] = L[j] + 1

largo = max(L)
actual = L.index(largo)
sub = [a[actual]]
while L[actual] > 1:
    for j in range(actual):
        if a[j] < a[actual] and L[j] == L[actual] - 1:
            actual = j
            break
    sub.append(a[actual])

print("Largo:", largo)
print("Subsecuencia:", *sub[::-1])
```

<!-- explicacion -->
El estado clave es «la subsecuencia más larga que termina en i»: fijar dónde termina permite saber qué puede venir después, porque basta comparar con a[i]. Una definición como «la más larga entre los primeros i números» no sirve, porque no dice con qué número termina.

Hay n subproblemas y cada uno revisa los anteriores: O(n²), unas 700 000 comparaciones con 1200 números. Existe un algoritmo de O(n log n) que mantiene, para cada largo, el menor final posible y lo actualiza con búsqueda binaria.

<!-- pasos -->
1. Para cada posición, calcula el largo de la mejor subsecuencia que termina justo ahí.
2. Para eso, mira las anteriores con un valor menor y suma uno a la más larga. Si no hay ninguna, vale 1.
3. El largo buscado es el mayor de todos. Parte en la primera posición que lo alcanza.
4. Hacia atrás, busca el primer elemento de la lista que sea menor y cuyo largo sea uno menos.
5. Cuando llegues a largo 1, da vuelta lo que juntaste.

<!-- ojo -->
Tiene que ser estrictamente creciente: dos números iguales no pueden ir los dos.

<!-- pregunta -->
```quiz
question: Los datos son 3 1 4 2 5. ¿Qué subsecuencia se muestra?
options:
  - "3 4 5"
  - "1 4 5"
  - "1 2 5"
answer: 0
explain: Las tres tienen largo 3. Hacia atrás se elige siempre el primero de la lista que sirve.
```
