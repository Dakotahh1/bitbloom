---
title: El árbol de búsqueda óptimo
difficulty: dificil
minutes: 35
tags:
  - programación dinámica
  - árboles de búsqueda
  - intervalos
summary: Arma el árbol binario de búsqueda que minimiza las comparaciones totales, conociendo cuántas veces se busca cada palabra.
hints:
  - Ordena las palabras. Un subárbol contiene siempre un tramo consecutivo de palabras, de la i a la j, así que el estado es el par (i, j).
  - text: 'Si la raíz del tramo es r, cada búsqueda del tramo compara con ella, y las demás bajan a un subárbol: C(i, j) = suma de frecuencias de i a j + mín sobre r de C(i, r − 1) + C(r + 1, j), con C vacío = 0.'
    after: 2
  - text: 'Llena la tabla por largo de tramo creciente: primero los de una palabra, después los de dos, y así. Guarda la raíz elegida para cada tramo y arma el preorden desde la raíz del tramo completo.'
    after: 3
tests:
  - in: |-
      7
      lima 12
      arica 8
      talca 20
      quito 5
      bogota 15
      cusco 9
      salta 6
    out: |
      Comparaciones totales: 171
      Promedio por búsqueda: 2.28
      Preorden: lima bogota arica cusco talca salta quito
  - in: |-
      3
      b 1
      a 1
      c 1
    out: |
      Comparaciones totales: 5
      Promedio por búsqueda: 1.67
      Preorden: b a c
  - in: |-
      40
      queso 18
      hielo 31
      piano 55
      mono 17
      bote 12
      nube 43
      casa 22
      abeja 52
      jarra 40
      faro 8
      arbol 17
      mesa 41
      duna 21
      taza 12
      flor 8
      gato 19
      rana 2
      oso 33
      vaca 13
      lobo 50
      pera 1
      nido 35
      barco 21
      isla 36
      yate 54
      dedal 53
      sol 32
      roca 54
      tigre 51
      uva 53
      cabra 13
      gota 6
      vela 33
      hoja 36
      cielo 13
      campo 16
      lago 16
      mango 36
      luna 10
      zorro 25
    hidden: true
    out: |
      Comparaciones totales: 4492
      Promedio por búsqueda: 4.05
      Preorden: lobo dedal barco abeja arbol casa cabra bote campo cielo hoja gato duna faro flor hielo gota jarra isla lago roca nube mesa mango luna nido mono piano oso pera queso rana uva tigre sol taza yate vela vaca zorro
  - in: |-
      1
      solo 7
    hidden: true
    out: |
      Comparaciones totales: 7
      Promedio por búsqueda: 1.00
      Preorden: solo
  - in: |-
      6
      a 1
      b 2
      c 3
      d 4
      e 5
      f 6
    hidden: true
    out: |
      Comparaciones totales: 45
      Promedio por búsqueda: 2.14
      Preorden: e c b a d f
---

Un diccionario guarda palabras en un árbol binario de búsqueda: a la izquierda de cada nodo van las palabras menores en orden alfabético y a la derecha las mayores. Buscar una palabra cuesta una comparación por cada nodo del camino desde la raíz hasta ella. Si se sabe cuántas veces se busca cada palabra, ¿qué árbol minimiza las comparaciones totales?

La entrada trae `n` y una línea por palabra con su frecuencia, en cualquier orden. Muestra las comparaciones totales del árbol óptimo, el promedio por búsqueda con dos decimales y el árbol en preorden: la raíz, después el subárbol izquierdo y después el derecho. Si varias raíces logran el óptimo para un tramo, usa la menor alfabéticamente. Con la entrada:

```
7
lima 12
arica 8
talca 20
quito 5
bogota 15
cusco 9
salta 6
```

La salida es:

```output
Comparaciones totales: 171
Promedio por búsqueda: 2.28
Preorden: lima bogota arica cusco talca salta quito
```

Hay hasta 40 palabras.

<!-- plantilla -->
```python
n = int(input())
palabras = []
for _ in range(n):
    p, f = input().split()
    palabras.append((p, int(f)))
palabras.sort()
```

<!-- solucion -->
```python
n = int(input())
palabras = []
for _ in range(n):
    p, f = input().split()
    palabras.append((p, int(f)))
palabras.sort()
frec = [f for _, f in palabras]

acum = [0]
for f in frec:
    acum.append(acum[-1] + f)

C = [[0] * (n + 1) for _ in range(n + 1)]      # C[i][j] para el tramo i..j-1
raiz = [[0] * (n + 1) for _ in range(n + 1)]
for largo in range(1, n + 1):
    for i in range(n - largo + 1):
        j = i + largo
        mejor = None
        for r in range(i, j):
            costo = C[i][r] + C[r + 1][j]
            if mejor is None or costo < mejor:
                mejor, raiz[i][j] = costo, r
        C[i][j] = mejor + acum[j] - acum[i]


def preorden(i, j, salida):
    if i == j:
        return
    r = raiz[i][j]
    salida.append(palabras[r][0])
    preorden(i, r, salida)
    preorden(r + 1, j, salida)


orden = []
preorden(0, n, orden)
print("Comparaciones totales:", C[0][n])
print(f"Promedio por búsqueda: {C[0][n] / acum[n]:.2f}")
print("Preorden:", *orden)
```

<!-- explicacion -->
Elegir la raíz de un tramo parte el problema en dos tramos independientes, y cada búsqueda del tramo paga una comparación con la raíz más lo que cueste en su lado. Hay O(n²) tramos y cada uno prueba O(n) raíces: O(n³). Como un tramo depende de tramos más cortos, la tabla se llena por largo creciente, no fila por fila.

Poner la palabra más buscada en la raíz parece natural pero no siempre es óptimo: si está en un extremo del orden alfabético, deja todo el resto en un solo lado. La PD equilibra las dos cosas.

<!-- pasos -->
1. Ordena las palabras. Cada subárbol tiene un tramo de palabras seguidas en ese orden.
2. En cada tramo, prueba cada palabra como raíz: a cada lado queda un tramo más chico.
3. El costo es el de los dos lados, más todas las búsquedas del tramo, porque cada una pasa por la raíz.
4. Calcula los tramos del más corto al más largo, y guarda la mejor raíz de cada uno.
5. Con esas raíces, recorre el árbol en preorden.

<!-- ojo -->
El promedio es por búsqueda, no por palabra: las que más se buscan pesan más.
