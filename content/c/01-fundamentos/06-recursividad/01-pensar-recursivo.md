---
title: Pensar en forma recursiva
minutes: 14
---

Una función **recursiva** es una que se llama a sí misma. Suena raro, pero muchos problemas se describen naturalmente así. El factorial es el ejemplo clásico:

- 5! = 5 × 4 × 3 × 2 × 1
- pero también 5! = 5 × 4!

Es decir, el factorial de un número es ese número por el factorial del anterior. Y para que esto no siga para siempre, hay un punto donde la respuesta se sabe directamente: 0! = 1.

```c run
#include <stdio.h>

long long factorial(int n) {
    if (n == 0) {
        return 1;
    }
    return n * factorial(n - 1);
}

int main(void) {
    printf("5! = %lld\n", factorial(5));
    return 0;
}
```

## Las dos partes obligatorias

Toda función recursiva necesita:

1. **Caso base**: la situación más simple, que se responde sin volver a llamar a la función. Aquí, `n == 0`.
2. **Caso recursivo**: la función se llama a sí misma con un problema **más pequeño**, que se acerca al caso base. Aquí, `factorial(n - 1)`.

```pip
idea: Toda función recursiva necesita una respuesta directa para el caso más simple, y llamadas que se acerquen a él.
question: En factorial(n - 1), ¿para qué se le resta 1?
options:
  - Para que cada llamada esté más cerca del caso base
  - Para no contar el cero
  - Para que el resultado no sea tan grande
answer: 0
explain: Si el problema no se achica, nunca se llega al caso base y las llamadas no terminan.
```

> [!WARNING]
> Si falta el caso base, o si el problema no se achica en cada llamada, la función se llama infinitamente hasta que se acaba la memoria reservada para las llamadas. Ese error se conoce como *stack overflow*.

## Qué pasa por dentro

Cada llamada queda en espera hasta que la siguiente le entrega su resultado. Para `factorial(3)`:

```
factorial(3) = 3 * factorial(2)
                   factorial(2) = 2 * factorial(1)
                                      factorial(1) = 1 * factorial(0)
                                                         factorial(0) = 1
                                      factorial(1) = 1 * 1 = 1
                   factorial(2) = 2 * 1 = 2
factorial(3) = 3 * 2 = 6
```

Primero las llamadas "bajan" hasta el caso base, y después los resultados "suben" multiplicándose. Esa estructura de llamadas en espera se llama **pila de llamadas**.

```pip
idea: Cada llamada espera a la siguiente. Lo que escribes después de la llamada recursiva se ejecuta al volver, en orden inverso.
question: Una función se llama con n - 1 y recién después muestra n. ¿En qué orden salen los números?
options:
  - De mayor a menor
  - De menor a mayor
  - Sale solo el último
answer: 1
explain: "Cada llamada espera a las siguientes antes de mostrar lo suyo: la última en empezar es la primera en mostrar."
```

## Recursividad con dígitos

La descomposición numérica también se puede escribir de forma recursiva. La suma de los dígitos de 4721 es el último dígito (1) más la suma de los dígitos de 472:

```c run
#include <stdio.h>

int sumaDigitos(int n) {
    if (n < 10) {
        return n;
    }
    return n % 10 + sumaDigitos(n / 10);
}

int main(void) {
    printf("%d\n", sumaDigitos(4721));
    return 0;
}
```

## ¿Recursivo o con ciclos?

Todo lo que se resuelve con recursividad se puede resolver con ciclos, y al revés. Los ciclos suelen usar menos memoria. La recursividad brilla cuando el problema se divide naturalmente en versiones más pequeñas de sí mismo, como recorrer estructuras, las torres de Hanoi o algunos algoritmos de ordenamiento.

> [!TIP]
> Para escribir una función recursiva, no intentes seguir todas las llamadas en tu cabeza. Pregúntate: si ya tuviera la respuesta para el problema un poco más chico, ¿cómo la uso para resolver el actual? Y después: ¿cuál es el caso más simple?

```quiz
question: ¿Qué le falta a esta función? int f(int n) { return n + f(n - 1); }
options:
  - "Un caso base"
  - "Un parámetro más"
  - "Un ciclo for"
answer: 0
explain: "Sin un caso base que detenga las llamadas, f se llama a sí misma sin fin."
```
