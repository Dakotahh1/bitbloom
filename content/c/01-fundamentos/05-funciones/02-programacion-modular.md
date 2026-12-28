---
title: Pensar en módulos
minutes: 10
---

Un problema grande es difícil de resolver de una vez. La estrategia que usan los programadores es la **descomposición**: dividirlo en partes más pequeñas, resolver cada una por separado y después juntarlas. A esto se le llama también diseño descendente, porque vas de lo general a lo particular.

Por ejemplo, para saber si un número es "perfecto" (igual a la suma de sus divisores menores que él, como 6 = 1 + 2 + 3), puedes separar el problema así:

1. Una función que sume los divisores de un número.
2. Otra que use la anterior para decidir si es perfecto.
3. `main`, que lee los datos y muestra el resultado.

```c run
#include <stdio.h>

int sumaDivisores(int n) {
    int suma = 0;
    for (int d = 1; d < n; d++) {
        if (n % d == 0) {
            suma += d;
        }
    }
    return suma;
}

int esPerfecto(int n) {
    return sumaDivisores(n) == n;
}

int main(void) {
    for (int i = 2; i <= 500; i++) {
        if (esPerfecto(i)) {
            printf("%d es perfecto\n", i);
        }
    }
    return 0;
}
```

Cada función es corta y se puede probar por separado. Si algo falla, sabes dónde buscar.

## Variables locales

Las variables declaradas dentro de una función son **locales**: solo existen mientras esa función se ejecuta y nadie más las ve. Por eso dos funciones pueden tener variables con el mismo nombre sin chocar.

```c run
#include <stdio.h>

void cambiar(int x) {
    x = 100;
    printf("Dentro de cambiar: %d\n", x);
}

int main(void) {
    int x = 5;
    cambiar(x);
    printf("En main: %d\n", x);
    return 0;
}
```

La `x` de `main` sigue valiendo 5. Cuando llamas a `cambiar(x)`, la función recibe una **copia** del valor. Esto se llama **paso por valor**. Si necesitas que una función modifique una variable de quien la llama, vas a necesitar punteros, que vienen más adelante.

```pip
idea: Una función recibe copias. Para que su resultado llegue a quien la llamó, tiene que devolverlo, y tú tienes que guardarlo.
question: int n = 3; y en la línea siguiente cuadrado(n);, sin nada más. ¿Cuánto vale n?
options:
  - "3"
  - "9"
  - "0"
answer: 0
explain: La función trabajó con una copia y nadie guardó lo que devolvió. Para cambiarla hay que escribir n = cuadrado(n);
```

> [!TIP]
> Una buena función hace una sola cosa y su nombre lo dice: `sumaDivisores`, `esPerfecto`, `mostrarMenu`. Si te cuesta ponerle nombre, probablemente está haciendo demasiado.

```quiz
question: Si una función recibe int x y le asigna x = 0, ¿qué pasa con la variable original?
options:
  - "También queda en 0"
  - "No cambia, porque la función recibió una copia"
  - "El programa no compila"
answer: 1
explain: "En C los argumentos se pasan por valor: la función trabaja con una copia y la variable original no cambia."
```
