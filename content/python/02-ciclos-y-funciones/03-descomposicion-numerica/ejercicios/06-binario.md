---
title: De decimal a binario
difficulty: media
minutes: 12
tags:
  - dígitos
  - binario
summary: Convierte un número a binario con divisiones sucesivas por 2, armando el resultado con operaciones aritméticas.
hints:
  - El resto de dividir por 2 es el último bit. Dividir por 2 con // lo quita, igual que % 10 y // 10 con los dígitos decimales.
  - text: Los bits salen de derecha a izquierda. Para ponerlos en su lugar, multiplica cada uno por una potencia de 10 que crece en cada vuelta, 1, 10, 100...
    after: 2
  - text: Si el número es 0, el ciclo no se ejecuta y el resultado queda en 0, que es justo su binario.
    after: 3
tests:
  - in: '13'
    out: |
      13 en binario es 1101
  - in: '0'
    out: |
      0 en binario es 0
  - in: '1'
    hidden: true
    out: |
      1 en binario es 1
  - in: '255'
    hidden: true
    out: |
      255 en binario es 11111111
  - in: '1024'
    hidden: true
    out: |
      1024 en binario es 10000000000
---

Lee un entero mayor o igual a 0 y muestra su representación en binario. Hazlo con divisiones sucesivas por 2: cada resto es un bit, empezando por el de la derecha. Arma el resultado como un número cuyos dígitos son esos bits, sin convertir a texto.

Con la entrada `13`:

```output
13 en binario es 1101
```

<!-- plantilla -->
```python
n = int(input())
```

<!-- solucion -->
```python
n = int(input())
original = n
binario = 0
potencia = 1
while n > 0:
    bit = n % 2
    binario += bit * potencia
    potencia *= 10
    n //= 2
print(f"{original} en binario es {binario}")
```

<!-- explicacion -->
Con 13, los restos son 1, 0, 1 y 1, en ese orden, y cada uno va una posición más a la izquierda que el anterior: 1·1 + 0·10 + 1·100 + 1·1000 = 1101. El número que se obtiene se lee como binario, aunque Python lo guarda como un entero decimal cualquiera. El ciclo destruye `n`, así que antes se guarda una copia para mostrarlo al final.
