---
title: Arreglos dinámicos de structs
minutes: 14
---

En este tema se juntan varias piezas que ya conoces: structs, cadenas, memoria dinámica, `qsort` y `bsearch`. Con ellas puedes construir algo parecido a una pequeña base de datos: una agenda, un inventario o el registro de un curso.

## Pedir memoria para n registros

`malloc` funciona igual con structs: se multiplica la cantidad por `sizeof` del tipo.

```c run
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    char nombre[30];
    int edad;
} Persona;

int main(void) {
    int n = 3;
    Persona *grupo = malloc(n * sizeof(Persona));
    if (grupo == NULL) return 1;

    Persona datos[3] = {{"Florencia", 21}, {"Joaquín", 19}, {"Renata", 24}};
    for (int i = 0; i < n; i++) {
        grupo[i] = datos[i];
    }
    for (int i = 0; i < n; i++) {
        printf("%s, %d años\n", grupo[i].nombre, grupo[i].edad);
    }
    free(grupo);
    return 0;
}
```

`grupo[i]` es un `Persona` y `grupo[i].nombre` su cadena. Que la memoria venga de `malloc` no cambia nada en la forma de usarla.

## Leer nombres con espacios

`scanf("%s", ...)` corta en el primer espacio, así que no sirve para "María José". Una alternativa es el formato `%[^\n]`, que lee todo hasta el fin de línea:

```c
scanf(" %29[^\n]", p.nombre);
```

- El espacio inicial salta los saltos de línea pendientes.
- `[^\n]` significa "cualquier carácter que no sea salto de línea".
- El `29` limita la cantidad de caracteres para que quepan en `nombre[30]`.

## Ordenar por nombre

Para `qsort`, la comparación por nombre se resuelve con `strcmp`, que ya devuelve negativo, cero o positivo:

```c run
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char nombre[30];
    int anexo;
} Contacto;

int porNombre(const void *a, const void *b) {
    const Contacto *x = a;
    const Contacto *y = b;
    return strcmp(x->nombre, y->nombre);
}

int main(void) {
    Contacto agenda[4] = {{"Sebastian", 204}, {"Agustina", 117}, {"Maximiliano", 330}, {"Emilia", 152}};
    qsort(agenda, 4, sizeof(Contacto), porNombre);
    for (int i = 0; i < 4; i++) {
        printf("%-12s %d\n", agenda[i].nombre, agenda[i].anexo);
    }
    return 0;
}
```

El formato `%-12s` reserva 12 espacios para el texto y lo alinea a la izquierda, útil para mostrar columnas.

## Buscar por nombre

Con el arreglo ordenado por nombre, `bsearch` encuentra un contacto en pocas comparaciones. La clave es un struct con solo el nombre lleno:

```c
Contacto clave;
strcpy(clave.nombre, "Emilia");
Contacto *c = bsearch(&clave, agenda, 4, sizeof(Contacto), porNombre);
if (c != NULL) {
    printf("Anexo: %d\n", c->anexo);
}
```

> [!TIP]
> Cuando tengas que resolver un problema de este tipo, define primero el struct con todos los campos que necesitas. El resto del programa se ordena solo alrededor de esa decisión.

```quiz
question: ¿Por qué strcmp sirve directamente como resultado de una comparación para qsort?
options:
  - "Porque devuelve 1 o 0"
  - "Porque devuelve negativo, cero o positivo según el orden alfabético"
  - "Porque ordena la cadena"
answer: 1
explain: "qsort espera negativo, cero o positivo, que es exactamente lo que devuelve strcmp al comparar dos cadenas."
```
