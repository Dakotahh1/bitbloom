---
title: La constante de Kaprekar
difficulty: dificil
minutes: 35
tags:
  - descomposición
  - funciones
  - ciclos anidados
summary: Ordena las cifras de un número sin listas ni cadenas y sigue la rutina de Kaprekar hasta 6174.
tests:
  - in: |-
      3524
    out: |
      3524: 5432 - 2345 = 3087
      3087: 8730 - 378 = 8352
      8352: 8532 - 2358 = 6174
      Pasos: 3
  - in: |-
      2111
    out: |
      2111: 2111 - 1112 = 999
      999: 9990 - 999 = 8991
      8991: 9981 - 1899 = 8082
      8082: 8820 - 288 = 8532
      8532: 8532 - 2358 = 6174
      Pasos: 5
  - in: |-
      7777
    out: |
      Todas las cifras son iguales
  - in: |-
      123
    hidden: true
    out: |
      Debe tener cuatro cifras
  - in: |-
      6174
    hidden: true
    out: |
      Pasos: 0
  - in: |-
      1000
    hidden: true
    out: |
      1000: 1000 - 1 = 999
      999: 9990 - 999 = 8991
      8991: 9981 - 1899 = 8082
      8082: 8820 - 288 = 8532
      8532: 8532 - 2358 = 6174
      Pasos: 5
  - in: |-
      9998
    hidden: true
    out: |
      9998: 9998 - 8999 = 999
      999: 9990 - 999 = 8991
      8991: 9981 - 1899 = 8082
      8082: 8820 - 288 = 8532
      8532: 8532 - 2358 = 6174
      Pasos: 5
  - in: |-
      10000
    hidden: true
    out: |
      Debe tener cuatro cifras
  - in: |-
      5200
    hidden: true
    out: |
      5200: 5200 - 25 = 5175
      5175: 7551 - 1557 = 5994
      5994: 9954 - 4599 = 5355
      5355: 5553 - 3555 = 1998
      1998: 9981 - 1899 = 8082
      8082: 8820 - 288 = 8532
      8532: 8532 - 2358 = 6174
      Pasos: 7
---

Toma un número de cuatro cifras que no tenga todas sus cifras iguales, ordena sus cifras de mayor a menor y de menor a mayor, y resta los dos números. Si repites el proceso con el resultado, en a lo más siete pasos llegas a 6174, la constante de Kaprekar:

```text
3524: 5432 - 2345 = 3087
3087: 8730 - 378 = 8352
8352: 8532 - 2358 = 6174
```

Si un resultado tiene menos de cuatro cifras, se completa con ceros a la izquierda: 999 se trata como 0999. Los números se muestran sin esos ceros, como el 378 del ejemplo, que viene de 0378.

Define `mayor_orden(n)` y `menor_orden(n)`, que devuelven las cuatro cifras de `n` ordenadas de mayor a menor y de menor a mayor. Sin listas ni cadenas: puedes contar cuántas veces aparece cada cifra del 9 al 0.

Lee un número. Si no tiene cuatro cifras, muestra `Debe tener cuatro cifras`, y si todas sus cifras son iguales, `Todas las cifras son iguales`. Si no, muestra cada paso como en el ejemplo y al final cuántos pasos fueron. Si el número ya es 6174, muestra solo `Pasos: 0`.

Con la entrada:

```
2111
```

La salida es:

```output
2111: 2111 - 1112 = 999
999: 9990 - 999 = 8991
8991: 9981 - 1899 = 8082
8082: 8820 - 288 = 8532
8532: 8532 - 2358 = 6174
Pasos: 5
```

<!-- plantilla -->
```python
def mayor_orden(n):
    pass


def menor_orden(n):
    pass


# programa principal
n = int(input())

```

<!-- solucion -->
```python
def contar(n, cifra):
    veces = 0
    for i in range(4):
        if n % 10 == cifra:
            veces += 1
        n //= 10
    return veces


def mayor_orden(n):
    resultado = 0
    for cifra in range(9, -1, -1):
        for i in range(contar(n, cifra)):
            resultado = resultado * 10 + cifra
    return resultado


def menor_orden(n):
    resultado = 0
    for cifra in range(10):
        for i in range(contar(n, cifra)):
            resultado = resultado * 10 + cifra
    return resultado


# programa principal
n = int(input())
if n < 1000 or n > 9999:
    print("Debe tener cuatro cifras")
elif mayor_orden(n) == menor_orden(n):
    print("Todas las cifras son iguales")
else:
    pasos = 0
    while n != 6174:
        grande = mayor_orden(n)
        chico = menor_orden(n)
        print(f"{n}: {grande} - {chico} = {grande - chico}")
        n = grande - chico
        pasos += 1
    print(f"Pasos: {pasos}")
```

<!-- explicacion -->
Contar cuántas veces aparece cada cifra permite ordenarlas sin listas: para el mayor se recorren las cifras del 9 al 0 y se agrega cada una tantas veces como aparece; para el menor, del 0 al 9. `contar` mira siempre cuatro cifras, así que un número como 999 aporta su cero a la izquierda. Si las cuatro cifras son iguales, el mayor y el menor coinciden y la resta daría 0 para siempre.
