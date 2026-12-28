---
title: Un corrector ortográfico
difficulty: media
minutes: 22
tags:
  - programación dinámica
  - distancia de edición
  - secuencias
summary: Sugiere la palabra del diccionario más cercana a cada palabra mal escrita usando la distancia de edición.
hints:
  - Escribe la recurrencia de la distancia de edición de la lección y calcúlala entre la palabra consultada y cada palabra del diccionario.
  - text: 'Para elegir la sugerencia, compara pares (distancia, palabra) con `min`: gana la menor distancia y, si empatan, la palabra que va primero en orden alfabético.'
    after: 2
tests:
  - in: |-
      8
      casa cosa gato perro pato raton mesa silla
      4
      caza
      gatto
      mesa
      rton
    out: |
      caza: ¿quisiste decir casa? (distancia 1)
      gatto: ¿quisiste decir gato? (distancia 1)
      mesa: correcta
      rton: ¿quisiste decir raton? (distancia 1)
  - in: |-
      3
      uno dos tres
      2
      tes
      do
    out: |
      tes: ¿quisiste decir tres? (distancia 1)
      do: ¿quisiste decir dos? (distancia 1)
  - in: |-
      10
      arbol barco nube luna sol mar rio monte lago playa
      6
      arbo
      varco
      nubes
      zol
      ryo
      mote
    hidden: true
    out: |
      arbo: ¿quisiste decir arbol? (distancia 1)
      varco: ¿quisiste decir barco? (distancia 1)
      nubes: ¿quisiste decir nube? (distancia 1)
      zol: ¿quisiste decir sol? (distancia 1)
      ryo: ¿quisiste decir rio? (distancia 1)
      mote: ¿quisiste decir monte? (distancia 1)
  - in: |-
      2
      a b
      1
      c
    hidden: true
    out: |
      c: ¿quisiste decir a? (distancia 1)
---

Un corrector tiene un diccionario y, para cada palabra que revisa, sugiere la palabra del diccionario a menor **distancia de edición**: la menor cantidad de inserciones, borrados o cambios de un carácter para convertir una en otra. Si hay empate, sugiere la que va primero en orden alfabético.

La entrada trae la cantidad de palabras del diccionario, una línea con ellas, la cantidad de consultas y una consulta por línea. Para cada consulta, muestra `correcta` si está en el diccionario, o la sugerencia y su distancia. Con la entrada:

```
8
casa cosa gato perro pato raton mesa silla
4
caza
gatto
mesa
rton
```

La salida es:

```output
caza: ¿quisiste decir casa? (distancia 1)
gatto: ¿quisiste decir gato? (distancia 1)
mesa: correcta
rton: ¿quisiste decir raton? (distancia 1)
```

Las palabras son cortas, de a lo más 6 letras.

<!-- plantilla -->
```python
k = int(input())
diccionario = input().split()
q = int(input())
for _ in range(q):
    palabra = input()
```

<!-- solucion -->
```python
def edicion(x, y, i, j):
    if i == 0:
        return j
    if j == 0:
        return i
    if x[i - 1] == y[j - 1]:
        return edicion(x, y, i - 1, j - 1)
    return 1 + min(edicion(x, y, i - 1, j), edicion(x, y, i, j - 1), edicion(x, y, i - 1, j - 1))


k = int(input())
diccionario = input().split()
q = int(input())
for _ in range(q):
    palabra = input()
    if palabra in diccionario:
        print(f"{palabra}: correcta")
        continue
    d, sugerida = min((edicion(palabra, w, len(palabra), len(w)), w) for w in diccionario)
    print(f"{palabra}: ¿quisiste decir {sugerida}? (distancia {d})")
```

<!-- explicacion -->
La distancia de edición formaliza la idea de «se parece»: cada error típico al escribir, una letra de más, una de menos o una cambiada, cuesta 1. «caza» queda a distancia 1 de «casa», con un solo cambio, y a distancia 2 de «cosa». El corrector solo necesita comparar con todas las palabras y quedarse con la más cercana.

Un corrector real tiene cientos de miles de palabras y no puede calcular la distancia con todas; usa índices para descartar la mayoría antes. Y la recursión directa es exponencial: para palabras largas, la versión con tabla del próximo tema es indispensable.

<!-- pasos -->
1. Si la palabra está en el diccionario, es correcta y no hay nada más que hacer.
2. Si no está, calcula su distancia a cada palabra del diccionario y quédate con la menor.
3. Para la distancia, compara las últimas letras. Si son iguales, no cuestan nada, y sigues con el resto.
4. Si son distintas, prueba borrar, insertar y cambiar. La mejor de las tres cuesta una operación más.
5. Si una de las dos se acaba, faltan tantas operaciones como letras le quedan a la otra.

<!-- ojo -->
El diccionario no viene en orden alfabético, y eso importa en los empates.

<!-- pregunta -->
```quiz
question: El diccionario tiene «perro», «pera» y «pata», y la palabra es «pero». ¿Qué se sugiere?
options:
  - perro
  - pera
  - pata
answer: 1
explain: perro y pera quedan a distancia 1, y pera va primero en orden alfabético.
```
