---
title: Quitar un dígito
difficulty: dificil
minutes: 15
tags:
  - dígitos
  - armar números
summary: Elimina todas las apariciones de un dígito en un número y arma el número que queda.
hints:
  - Recorre los dígitos de derecha a izquierda. Los que no son el dígito a quitar se agregan al resultado.
  - text: Para que cada dígito conservado quede a la izquierda de los anteriores, multiplícalo por una potencia de 10 que solo crece cuando conservas un dígito.
    after: 2
  - text: Cuenta cuántos dígitos conservaste. Si son 0, no queda ningún número que mostrar.
    after: 3
tests:
  - in: |-
      12321
      2
    out: |
      Resultado: 131
  - in: |-
      1002
      1
    out: |
      Resultado: 2
  - in: |-
      5555
      5
    hidden: true
    out: |
      No queda ningún dígito
  - in: |-
      908070
      0
    hidden: true
    out: |
      Resultado: 987
  - in: |-
      123
      7
    hidden: true
    out: |
      Resultado: 123
  - in: |-
      10
      0
    hidden: true
    out: |
      Resultado: 1
---

Lee un entero positivo y un dígito, cada uno en su línea. Muestra el número que queda al eliminar todas las apariciones de ese dígito, sin convertir a texto. Si se eliminan todos los dígitos, muestra `No queda ningún dígito`. Como el resultado es un número, los ceros que queden a la izquierda no se muestran.

Con la entrada:

```
12321
2
```

La salida es:

```output
Resultado: 131
```

<!-- plantilla -->
```python
n = int(input())
quitar = int(input())
```

<!-- solucion -->
```python
n = int(input())
quitar = int(input())
resultado = 0
potencia = 1
conservados = 0
while n > 0:
    digito = n % 10
    if digito != quitar:
        resultado += digito * potencia
        potencia *= 10
        conservados += 1
    n //= 10

if conservados == 0:
    print("No queda ningún dígito")
else:
    print(f"Resultado: {resultado}")
```

<!-- explicacion -->
A diferencia de invertir un número, aquí los dígitos conservan su orden: cada uno que se queda se multiplica por la potencia que le toca y se suma, como armando el número desde la derecha. La potencia solo avanza cuando un dígito se conserva, para que no queden huecos donde estaba el eliminado. Con 1002 y el dígito 1, se conservan 2, 0 y 0, y el resultado es simplemente 2. El contador distingue ese caso del de 5555 sin cincos, donde no queda nada.

<!-- pasos -->
1. Saca los dígitos de derecha a izquierda.
2. Si no es el que hay que quitar, súmalo al resultado en el lugar que le toca.
3. Pasa al lugar siguiente (1, 10, 100) solo cuando conservas un dígito.
4. Cuenta cuántos conservaste, para saber si quedó alguno.

<!-- ojo -->
Un resultado de 0 no es lo mismo que no haber conservado ningún dígito.
