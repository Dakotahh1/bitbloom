---
title: El mejor período
difficulty: dificil
minutes: 18
tags:
  - listas
  - ciclos anidados
summary: Encuentra los días seguidos en que un negocio acumuló la mayor ganancia.
hints:
  - Un período queda definido por su día de inicio y su día final. Prueba todos los inicios con un ciclo y todos los finales con otro.
  - text: Para cada inicio, ve sumando las ganancias a medida que alargas el período. Así no tienes que sumar todo de nuevo para cada final.
    after: 2
  - text: Empieza con el primer día como mejor período y reemplázalo solo cuando encuentres un total estrictamente mayor. Así, en un empate gana el que empieza antes y, entre esos, el más corto.
    after: 3
tests:
  - in: |-
      6
      -2
      3
      -1
      4
      -6
      2
    out: |
      Mejor período: días 2 a 4
      Total: 6
  - in: |-
      3
      -5
      -2
      -8
    out: |
      Mejor período: día 2
      Total: -2
  - in: |-
      3
      1
      2
      3
    hidden: true
    out: |
      Mejor período: días 1 a 3
      Total: 6
  - in: |-
      3
      4
      -4
      4
    hidden: true
    out: |
      Mejor período: día 1
      Total: 4
  - in: |-
      6
      2
      -1
      2
      -5
      3
      1
    hidden: true
    out: |
      Mejor período: días 5 a 6
      Total: 4
---

Un negocio anotó su ganancia de cada día, que puede ser negativa si perdió plata. Lee la cantidad de días `n` (al menos 1) y la ganancia de cada día, una por línea. Busca el período de días seguidos con el mayor total y muéstralo, con los días contados desde 1.

Si varios períodos empatan, elige el que empieza antes y, entre esos, el más corto. Si el período tiene un solo día, muéstralo como `Mejor período: día 2`.

Con la entrada:

```
6
-2
3
-1
4
-6
2
```

La salida es:

```output
Mejor período: días 2 a 4
Total: 6
```

<!-- plantilla -->
```python
n = int(input())
ganancias = []
for i in range(n):
    ganancias.append(int(input()))
```

<!-- solucion -->
```python
n = int(input())
ganancias = []
for i in range(n):
    ganancias.append(int(input()))

mejor = ganancias[0]
inicio = 0
fin = 0
for i in range(n):
    suma = 0
    for j in range(i, n):
        suma += ganancias[j]
        if suma > mejor:
            mejor = suma
            inicio = i
            fin = j

if inicio == fin:
    print(f"Mejor período: día {inicio + 1}")
else:
    print(f"Mejor período: días {inicio + 1} a {fin + 1}")
print(f"Total: {mejor}")
```

<!-- explicacion -->
Hay que revisar todos los períodos posibles, y cada uno se define por un inicio `i` y un final `j`. La clave es no volver a sumar desde cero: para un mismo inicio, alargar el período en un día solo agrega `ganancias[j]` a la suma que ya se tenía. El primer día sirve como punto de partida, y no 0, porque si todas las ganancias son negativas el mejor período sigue siendo el día que perdió menos. La comparación estricta respeta el desempate pedido.

<!-- pasos -->
1. Prueba cada día como el inicio del período.
2. Desde ahí, ve sumando los días que siguen y revisa el total en cada paso.
3. Si el total supera al mejor, guárdalo con su primer y su último día.
4. Muestra el período, distinguiendo si tiene un solo día.

<!-- ojo -->
Si todos los días hubo pérdidas, el mejor total es negativo.
