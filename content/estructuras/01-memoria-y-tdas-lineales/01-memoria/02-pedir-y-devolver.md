---
title: Pedir y devolver memoria
minutes: 14
---

Las cuatro funciones del heap están en `stdlib.h`:

| Función                    | Qué hace                                                          |
| -------------------------- | ----------------------------------------------------------------- |
| `malloc(bytes)`            | Reserva esa cantidad de bytes. Su contenido inicial es basura.    |
| `calloc(cantidad, tamaño)` | Reserva `cantidad * tamaño` bytes y los deja todos en cero.       |
| `realloc(p, bytes)`        | Cambia el tamaño de un bloque, conservando lo que tenía.          |
| `free(p)`                  | Devuelve el bloque. Después de esto, `p` ya no se puede usar.     |

Las tres primeras devuelven `NULL` si no hay memoria.

```pip
idea: Cada bloque que pides necesita alguien que lo devuelva. Decide quién va a ser cuando lo pides, y no al final.
```

## calloc para contadores

Cuando necesitas un arreglo que parta en cero, como una tabla de contadores, `calloc` te ahorra el ciclo de inicialización:

```c run
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int numero = 7337251;
    int *veces = calloc(10, sizeof(int));
    if (veces == NULL) {
        return 1;
    }

    while (numero > 0) {
        veces[numero % 10]++;
        numero /= 10;
    }
    for (int d = 0; d < 10; d++) {
        if (veces[d] > 0) {
            printf("El %d aparece %d %s\n", d, veces[d], veces[d] == 1 ? "vez" : "veces");
        }
    }

    free(veces);
    return 0;
}
```

```output
El 1 aparece 1 vez
El 2 aparece 1 vez
El 3 aparece 2 veces
El 5 aparece 1 vez
El 7 aparece 2 veces
```

## realloc para crecer

`realloc` agranda un bloque. Si no hay espacio justo después, busca otro lugar, copia los datos y libera el bloque viejo. Por eso devuelve un puntero nuevo, que puede ser distinto del anterior:

```c run
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int capacidad = 2, cantidad = 0;
    int *v = malloc(capacidad * sizeof(int));
    if (v == NULL) {
        return 1;
    }

    for (int x = 1; x <= 9; x++) {
        if (cantidad == capacidad) {
            capacidad *= 2;
            int *nuevo = realloc(v, capacidad * sizeof(int));
            if (nuevo == NULL) {
                free(v);
                return 1;
            }
            v = nuevo;
            printf("Creció a %d\n", capacidad);
        }
        v[cantidad] = x * x;
        cantidad++;
    }

    for (int i = 0; i < cantidad; i++) {
        printf("%d ", v[i]);
    }
    printf("\n");
    free(v);
    return 0;
}
```

```output
Creció a 4
Creció a 8
Creció a 16
1 4 9 16 25 36 49 64 81
```

> [!IMPORTANT]
> Guarda el resultado de `realloc` en un puntero auxiliar. Si escribes `v = realloc(v, ...)` y falla, `v` queda en `NULL` y pierdes el bloque original.

```pip
idea: Duplicar la capacidad hace que crecer sea raro. Aunque llegue un millón de datos, el arreglo se agranda solo unas 20 veces.
question: El arreglo tiene capacidad 8, está lleno y hay que agrandarlo. ¿Cuántos datos puede tocar copiar?
options:
  - "1"
  - "8"
  - "16"
answer: 1
explain: Los que ya estaban guardados. Las casillas nuevas todavía no tienen nada.
```

## Los cuatro errores clásicos

1. **Fuga de memoria.** Pedir memoria y nunca liberarla. El programa funciona, pero consume cada vez más.
2. **Puntero colgante.** Usar un puntero después de `free`. A veces parece funcionar y a veces lee basura: es el peor tipo de error, porque no avisa.
3. **Doble free.** Liberar dos veces el mismo bloque. Desordena la contabilidad interna del heap.
4. **Desreferenciar `NULL`.** Usar `*p` o `p->campo` cuando `p` vale `NULL`. En tu computador termina en *Segmentation fault*.

El cuarto es el más fácil de reconocer. Ejecuta este programa:

```c run error
#include <stdio.h>

int main(void) {
    int *p = NULL;
    printf("Antes del error\n");
    *p = 5;
    printf("Esto no se alcanza a ver\n");
    return 0;
}
```

Bitbloom detiene el programa y te avisa que hubo un acceso inválido a memoria. En las estructuras enlazadas este error aparece cuando recorres una lista y te olvidas de revisar si llegaste al final.

> [!TIP]
> Después de `free(p)`, si el puntero va a seguir existiendo, asígnale `NULL`. Así, si lo usas por error, el programa falla de inmediato en vez de leer basura.

```quiz
question: ¿Qué diferencia a calloc de malloc?
options:
  - "calloc es más rápido"
  - "calloc deja la memoria en cero"
  - "calloc no necesita free"
answer: 1
explain: "Las dos reservan memoria en el heap y las dos se liberan con free. calloc, además, deja todos los bytes en cero."
```

```quiz
question: "¿Qué tiene de malo escribir v = realloc(v, nuevoTamano);?"
options:
  - "Nada, es la forma correcta"
  - "Si realloc falla, v queda en NULL y se pierde el bloque original"
  - "realloc no se puede usar con arreglos de int"
answer: 1
explain: "Cuando realloc no consigue memoria devuelve NULL y no toca el bloque original. Si lo guardas directo en v, ya no tienes cómo liberarlo ni usarlo."
```
