---
title: Buscar sin mirar todo
difficulty: facil
minutes: 12
tags:
  - búsqueda binaria
  - invariantes
summary: Responde miles de búsquedas en una lista ordenada con búsqueda binaria.
forbid:
  - bisect
  - buscar
hints:
  - 'Usa la versión con intervalo cerrado de la lección. El invariante es: si x está en la lista, está en lista[lo..hi].'
  - text: 'Recuerda que la posición que se pide cuenta desde 1: si la búsqueda devuelve el índice i, suma i + 1.'
    after: 2
tests:
  - in: 10 5 12
    out: |
      Lista: 6 7 10 13 19 27 37 46 51 53
      Buscados: 46 47 22 6 13
      Encontrados: 3
      Suma de posiciones: 13
  - in: 15 8 9
    out: |
      Lista: 4 6 9 10 16 24 33 41 51 53 59 65 70 73 77
      Buscados: 82 31 65 37 41 31 84 64
      Encontrados: 2
      Suma de posiciones: 20
  - in: 100000 50000 5
    hidden: true
    out: |
      Encontrados: 8932
      Suma de posiciones: 449338490
  - in: 1 3 2
    hidden: true
    out: |
      Lista: 1
      Buscados: 9 5 1
      Encontrados: 1
      Suma de posiciones: 1
  - in: 100000 1 7
    hidden: true
    out: |
      Encontrados: 1
      Suma de posiciones: 57819
---

La entrada trae `n`, `q` y una semilla. La plantilla genera una lista de `n` enteros distintos ordenados de menor a mayor, y `q` valores a buscar. Si `n` es 20 o menos, la plantilla los muestra.

Busca cada valor en la lista y muestra cuántos se encontraron y la suma de sus posiciones, contando desde 1. Con la entrada `10 5 12`:

```output
Lista: 6 7 10 13 19 27 37 46 51 53
Buscados: 46 47 22 6 13
Encontrados: 3
Suma de posiciones: 13
```

En las pruebas grandes la lista tiene 100 000 elementos y hay 50 000 búsquedas: revisar la lista completa en cada una no termina a tiempo. La búsqueda es el ejercicio, así que no se puede usar `bisect` ni `index`.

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


n, q, semilla = map(int, input().split())
saltos = generar(n, semilla, 10)
lista = []
valor = 0
for s in saltos:
    valor += s + 1
    lista.append(valor)
buscados = generar(q, semilla + 1, valor + 10)
if n <= 20:
    print("Lista:", *lista)
    print("Buscados:", *buscados)

encontrados = 0
suma = 0
# Busca cada valor de buscados en lista.

print("Encontrados:", encontrados)
print("Suma de posiciones:", suma)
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


n, q, semilla = map(int, input().split())
saltos = generar(n, semilla, 10)
lista = []
valor = 0
for s in saltos:
    valor += s + 1
    lista.append(valor)
buscados = generar(q, semilla + 1, valor + 10)
if n <= 20:
    print("Lista:", *lista)
    print("Buscados:", *buscados)


def busqueda_binaria(a, x):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        medio = (lo + hi) // 2
        if a[medio] == x:
            return medio
        if a[medio] < x:
            lo = medio + 1
        else:
            hi = medio - 1
    return -1


encontrados = 0
suma = 0
for x in buscados:
    i = busqueda_binaria(lista, x)
    if i != -1:
        encontrados += 1
        suma += i + 1

print("Encontrados:", encontrados)
print("Suma de posiciones:", suma)
```

<!-- explicacion -->
Cada búsqueda da a lo más ⌊log₂ n⌋ + 1 vueltas, unas 17 con cien mil elementos, así que las 50 000 búsquedas cuestan menos de un millón de pasos. Con búsqueda lineal serían miles de millones.

Un diccionario que guarde la posición de cada valor también resolvería este problema, en O(n + q). La búsqueda binaria tiene dos ventajas: no necesita memoria extra y sirve para preguntas que un diccionario no responde, como cuántos elementos hay entre dos valores.

<!-- pasos -->
1. Guarda los extremos del tramo donde puede estar el valor. Al comienzo es la lista completa.
2. Mira el elemento del medio. Si es el buscado, terminaste.
3. Si es menor que el buscado, sigue con la mitad derecha. Si es mayor, con la izquierda.
4. Si el tramo queda vacío, el valor no está.
5. Repite con cada valor, cuenta los encontrados y suma sus posiciones.

<!-- ojo -->
La suma usa posiciones contadas desde 1, pero la lista parte en 0.

<!-- pregunta -->
```quiz
question: La lista es 4 9 16 25 36 y buscas el 10. ¿Cuántos elementos miras antes de saber que no está?
options:
  - "2"
  - "3"
  - "5"
answer: 1
explain: El 16, después el 4 y después el 9. Ahí ya no queda ninguno.
```
