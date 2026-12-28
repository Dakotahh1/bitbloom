---
title: Dividir el problema en funciones
minutes: 12
---

Un problema grande se entiende mejor si lo divides en partes más simples. Esta estrategia se llama **descomposición** o **diseño descendente**: partes por la idea general y la vas refinando hasta llegar a tareas que se pueden programar directamente. Cada tarea se convierte en una función.

Por ejemplo, para saber si un número es perfecto (igual a la suma de sus divisores menores que él, como 28 = 1 + 2 + 4 + 7 + 14):

1. Una función que sume los divisores de un número.
2. Otra que use la anterior para decidir si es perfecto.
3. El programa principal, que recorre los números y muestra los perfectos.

```python run
def suma_divisores(n):
    suma = 0
    for d in range(1, n):
        if n % d == 0:
            suma += d
    return suma

def es_perfecto(n):
    return suma_divisores(n) == n

for i in range(2, 1000):
    if es_perfecto(i):
        print(i, "es perfecto")
```

Cada función es corta y se puede probar por separado. Si el resultado está mal, sabes dónde buscar.

## Variables locales

Las variables creadas dentro de una función son **locales**: existen solo mientras la función se ejecuta y no se ven desde afuera. Por eso dos funciones pueden usar el mismo nombre sin chocar.

```python run
def duplicar(x):
    x = x * 2
    print("Dentro de la función:", x)

valor = 5
duplicar(valor)
print("Afuera:", valor)
```

`valor` sigue valiendo 5. Dentro de la función, `x = x * 2` crea un resultado nuevo y lo asigna al nombre local `x`, sin tocar `valor`.

```pip
idea: Lo que nace dentro de una función desaparece cuando termina. Para sacar un resultado, devuélvelo.
question: Una función calcula total y no lo devuelve. ¿Puedes usar total en el programa principal?
options:
  - Sí, si ya llamaste a la función
  - No, fuera de la función no existe
  - Sí, pero vale 0
answer: 1
explain: Afuera ese nombre no existe, y Python da un NameError.
```

## Números, textos y listas

Con números y textos, que no se pueden modificar (son **inmutables**), una función nunca cambia la variable original. Con listas, que sí se pueden modificar, la cosa cambia: si una función modifica la lista que recibió, el cambio se ve afuera. Lo vas a ver en detalle en el tema de listas.

## Funciones que devuelven varios valores

Una función puede devolver varios valores separados por coma, y quien la llama los recibe en varias variables:

```python run
def dividir(a, b):
    return a // b, a % b

cociente, resto = dividir(17, 5)
print(cociente, resto)
```

> [!TIP]
> Una buena función hace una sola cosa, y su nombre lo dice: `suma_divisores`, `es_primo`, `mostrar_menu`. Si te cuesta ponerle nombre, probablemente está haciendo demasiadas cosas.

```quiz
question: Si una función recibe un número x y hace x = 0, ¿qué pasa con la variable original?
options:
  - "También queda en 0"
  - "No cambia"
  - "Python marca un error"
answer: 1
explain: "La asignación dentro de la función solo cambia el nombre local x. La variable de afuera sigue con su valor."
```
