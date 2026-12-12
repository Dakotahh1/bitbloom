---
title: Repetir con while
minutes: 12
---

Imagina que tienes que mostrar los números del 1 al 100. Escribir cien `printf` no tiene sentido. Un **ciclo** repite un bloque de instrucciones mientras se cumpla una condición.

```c run
#include <stdio.h>

int main(void) {
    int i = 1;
    while (i <= 5) {
        printf("Vuelta %d\n", i);
        i++;
    }
    printf("Listo\n");
    return 0;
}
```

Así lo ejecuta el computador:

1. Revisa la condición `i <= 5`. Si es verdadera, entra al bloque.
2. Ejecuta el bloque completo, que muestra el número y suma 1 a `i`.
3. Vuelve al paso 1. Cuando `i` llega a 6, la condición es falsa y el programa sigue después del ciclo.

> [!WARNING]
> Si nada dentro del ciclo hace que la condición se vuelva falsa, el ciclo nunca termina. Es un **ciclo infinito**. En Bitbloom el programa se detiene solo después de unos segundos, y el mensaje te avisa que se acabó el tiempo.

## Contadores y acumuladores

Dos patrones aparecen en casi todos los ciclos:

- Un **contador** suma de a uno para saber cuántas veces pasó algo: `cantidad++`.
- Un **acumulador** va juntando valores, por ejemplo una suma: `total = total + precio`.

Los dos se inicializan antes del ciclo, casi siempre en cero.

```c run
#include <stdio.h>

int main(void) {
    int n = 1, suma = 0;
    while (n <= 10) {
        suma = suma + n;
        n++;
    }
    printf("La suma del 1 al 10 es %d\n", suma);
    return 0;
}
```

## Valor centinela

A veces no sabes cuántos datos vienen. Una forma común es pedir datos hasta que llegue un valor especial, el **centinela**, que indica el final. Por ejemplo, leer precios hasta que se ingrese 0:

```c run
#include <stdio.h>

int main(void) {
    int precio, total = 0, productos = 0;
    printf("Precios (0 para terminar): ");
    scanf("%d", &precio);
    while (precio != 0) {
        total += precio;
        productos++;
        scanf("%d", &precio);
    }
    printf("%d productos, total %d\n", productos, total);
    return 0;
}
```

Fíjate en la estructura: se lee un dato antes del ciclo y otro al final de cada vuelta. Así el centinela nunca se suma al total.

```quiz
question: "¿Cuántas veces se muestra Hola? int i = 0; while (i < 3) { printf(\"Hola\\n\"); i++; }"
options:
  - "2"
  - "3"
  - "4"
answer: 1
explain: "i toma los valores 0, 1 y 2. Cuando llega a 3, la condición i < 3 es falsa."
```
