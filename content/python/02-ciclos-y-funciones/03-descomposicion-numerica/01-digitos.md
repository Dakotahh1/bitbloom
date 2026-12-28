---
title: Separar un número en sus dígitos
minutes: 14
---

Muchos problemas piden trabajar con los dígitos de un número: sumarlos, contarlos, invertirlos, buscar el mayor. En Fundamentos de Algoritmos esto se resuelve con **descomposición numérica**, usando solo operaciones aritméticas, sin convertir el número a texto.

## Las dos operaciones clave

Con un número como 4725:

- `4725 % 10` es `5`: el resto de dividir por 10 es **el último dígito**.
- `4725 // 10` es `472`: la división entera por 10 **quita el último dígito**.

Si repites las dos operaciones, vas sacando los dígitos de derecha a izquierda hasta que el número llega a 0:

```python run
n = 4725
while n > 0:
    digito = n % 10
    print("Dígito:", digito)
    n = n // 10
```

| Vuelta | n al comenzar | n % 10 | n // 10 |
| --- | --- | --- | --- |
| 1 | 4725 | 5 | 472 |
| 2 | 472 | 2 | 47 |
| 3 | 47 | 7 | 4 |
| 4 | 4 | 4 | 0 |

Este es el esqueleto de todos los problemas de este tema. Lo que cambia es qué haces con cada dígito.

```pip
idea: Con `% 10` miras el último dígito y con `// 10` lo quitas. Repetir las dos cosas recorre el número de derecha a izquierda.
question: El número es 836. ¿Cuál es el segundo dígito que obtienes?
options:
  - "8"
  - "3"
  - "6"
answer: 1
explain: Primero sale el 6 y queda 83. Después sale el 3 y queda 8.
```

## Contar y sumar dígitos

```python run
n = 90817
cantidad = 0
suma = 0
while n > 0:
    suma += n % 10
    cantidad += 1
    n //= 10
print("Dígitos:", cantidad, "Suma:", suma)
```

> [!WARNING]
> El ciclo destruye el número: al terminar, `n` vale 0. Si después lo necesitas, guarda antes una copia: `original = n`.

## Invertir un número

Para armar un número con los dígitos al revés, cada dígito nuevo se agrega a la derecha del resultado parcial: se multiplica lo que llevas por 10 y se suma el dígito.

```python run
n = 1234
invertido = 0
while n > 0:
    invertido = invertido * 10 + n % 10
    n //= 10
print(invertido)
```

El resultado pasa por 4, 43, 432 y 4321.

```pip
idea: Multiplicar por 10 abre un lugar a la derecha, y el dígito nuevo lo ocupa.
question: Llevas 57 y el dígito que sigue es 1. ¿Cuánto queda?
options:
  - "58"
  - "157"
  - "571"
answer: 2
explain: "57 × 10 es 570, más 1."
```

## El caso del cero

Con `while n > 0`, si el número es 0 el ciclo no se ejecuta y la cantidad de dígitos queda en 0, aunque 0 tiene un dígito. Si tu problema acepta el 0 como entrada, trátalo aparte o usa un ciclo que se ejecute al menos una vez.

> [!TIP]
> Si el número puede ser negativo, trabaja con `abs(n)`. En Python, `-4725 % 10` da `5` y `-4725 // 10` da `-473`, porque la división entera redondea hacia abajo, lo que complica el recorrido.

```quiz
question: ¿Qué valor queda en n después de n = 3071 // 10?
options:
  - "1"
  - "307"
  - "307.1"
answer: 1
explain: "La división entera por 10 quita el último dígito: 3071 pasa a 307."
```
