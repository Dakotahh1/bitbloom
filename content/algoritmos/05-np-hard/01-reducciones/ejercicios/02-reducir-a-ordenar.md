---
title: Todo se reduce a ordenar
difficulty: facil
minutes: 14
tags:
  - reducciones
  - ordenamiento
summary: Resuelve cuatro problemas distintos con un solo ordenamiento como subrutina.
hints:
  - Ordena una sola vez. En la lista ordenada, los valores iguales quedan juntos y los más cercanos quedan uno al lado del otro.
  - text: 'Después de ordenar, cada respuesta sale de una pasada: la mediana está en la posición (n − 1) // 2, y la menor diferencia es la menor entre vecinos distintos.'
    after: 2
tests:
  - in: 10 10
    out: |
      Datos: 29 22 33 24 24 29 5 45 16 6
      Mediana: 24
      Menor repetido: 24
      Menor diferencia: 1
      Distintos: 8
  - in: 12 9
    out: |
      Datos: 23 21 32 20 55 47 8 7 39 1 35 35
      Mediana: 23
      Menor repetido: 35
      Menor diferencia: 1
      Distintos: 11
  - in: 200000 7
    hidden: true
    out: |
      Mediana: 501527
      Menor repetido: 2
      Menor diferencia: 1
      Distintos: 181270
  - in: 2 5
    hidden: true
    out: |
      Datos: 2 3
      Mediana: 2
      Menor repetido: ninguno
      Menor diferencia: 1
      Distintos: 2
  - in: 2 13
    hidden: true
    out: |
      Datos: 1 1
      Mediana: 1
      Menor repetido: 1
      Menor diferencia: ninguna
      Distintos: 1
  - in: 3000 2
    hidden: true
    out: |
      Mediana: 7409
      Menor repetido: 77
      Menor diferencia: 1
      Distintos: 2715
---

La entrada trae `n`, al menos 2, y una semilla, y la plantilla genera `n` números entre 0 y 5n − 1; si son 20 o menos, los muestra. Resuelve estos cuatro problemas:

- la **mediana**: el elemento en la posición (n − 1) // 2 de la lista ordenada;
- el **menor valor repetido**, o `ninguno`;
- la **menor diferencia** entre dos valores distintos;
- cuántos **valores distintos** hay.

Con la entrada `10 4`:

```output
Datos: 29 22 33 24 24 29 5 45 16 6
Mediana: 24
Menor repetido: 24
Menor diferencia: 1
Distintos: 8
```

Si todos los valores son iguales, no hay dos valores distintos: muestra `ninguna`. Las pruebas grandes tienen 200 000 números, y comparar todos los pares no termina.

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
datos = generar(n, semilla, 5 * n)
if n <= 20:
    print("Datos:", *datos)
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
datos = generar(n, semilla, 5 * n)
if n <= 20:
    print("Datos:", *datos)

orden = sorted(datos)
print("Mediana:", orden[(n - 1) // 2])

repetido = next((orden[i] for i in range(1, n) if orden[i] == orden[i - 1]), None)
print("Menor repetido:", "ninguno" if repetido is None else repetido)

difs = [orden[i] - orden[i - 1] for i in range(1, n) if orden[i] != orden[i - 1]]
print("Menor diferencia:", min(difs) if difs else "ninguna")
print("Distintos:", 1 + sum(1 for i in range(1, n) if orden[i] != orden[i - 1]))
```

<!-- explicacion -->
Las cuatro preguntas se reducen a ordenar: el preproceso no hace nada, la subrutina ordena en O(n log n) y cada postproceso es una pasada de O(n). La clave es que ordenar deja juntos los valores iguales y vecinos los valores cercanos: la menor diferencia siempre está entre dos elementos consecutivos de la lista ordenada.

Sin ordenar, la menor diferencia exigiría comparar todos los pares, O(n²). Saber a qué problema conocido se reduce uno nuevo es muchas veces la forma más rápida de resolverlo.

<!-- pasos -->
1. Ordena los datos una sola vez. Las cuatro respuestas salen de esa lista.
2. La mediana está en la posición que dice el enunciado.
3. Al ordenar, los iguales quedan juntos. El primer par de vecinos iguales es el menor repetido.
4. La menor diferencia siempre está entre dos vecinos. Sáltate los que son iguales.
5. Para contar los distintos, mira cuántas veces cambia el valor.

<!-- ojo -->
Las dos respuestas para «no hay» no se escriben igual: una es ninguno y la otra es ninguna.

<!-- pregunta -->
```quiz
question: Los datos son 9 4 7 4 12. ¿Cuál es la menor diferencia?
options:
  - "0"
  - "2"
  - "3"
answer: 1
explain: Se comparan valores distintos, así que los dos 4 no cuentan. Queda 9 - 7.
```
