---
title: Insertar y buscar con sondeo lineal
difficulty: media
minutes: 20
tags:
  - hash
  - sondeo lineal
summary: Programa la búsqueda y la inserción de una tabla hash con sondeo lineal, contando los pasos.
hints:
  - Las dos funciones parten en hash(clave) % capacidad y avanzan con i = (i + 1) % capacidad.
  - text: buscar avanza mientras la casilla no esté vacía. Cada casilla revisada es un paso, incluida la vacía donde se detiene.
    after: 2
  - text: insertar se llama solo con claves que no están. Avanza hasta la primera casilla vacía y deja ahí un par nuevo con una copia de la clave.
    after: 3
tests:
  - in: |-
      13
      PONER pato 1
      PONER cabra 2
      PONER vaca 3
      BUSCAR vaca
      PONER pato 10
      BUSCAR tigre
      MOSTRAR
    out: |
      pato -> casilla 4
      cabra -> casilla 5
      vaca -> casilla 6
      vaca = 3 (pasos: 2)
      pato actualizada
      tigre no esta (pasos: 4)
      4: pato = 10
      5: cabra = 2
      6: vaca = 3
  - in: |-
      7
      BUSCAR nada
      PONER perro 1
      PONER raton 2
      PONER loro 3
      PONER mono 4
      BUSCAR mono
      BUSCAR leon
      MOSTRAR
    out: |
      nada no esta (pasos: 1)
      perro -> casilla 1
      raton -> casilla 2
      loro -> casilla 3
      mono -> casilla 4
      mono = 4 (pasos: 4)
      leon no esta (pasos: 5)
      1: perro = 1
      2: raton = 2
      3: loro = 3
      4: mono = 4
  - in: |-
      5
      PONER a 1
      PONER b 2
      PONER c 3
      PONER d 4
      PONER b 20
      BUSCAR d
      BUSCAR e
      MOSTRAR
    hidden: true
    out: |
      a -> casilla 0
      b -> casilla 1
      c -> casilla 2
      d -> casilla 3
      b actualizada
      d = 4 (pasos: 1)
      e no esta (pasos: 1)
      0: a = 1
      1: b = 20
      2: c = 3
      3: d = 4
---

La tabla de este ejercicio tiene una capacidad fija, que viene en la primera línea, y nunca se llena. Completa dos funciones:

- `buscar(T, clave, &pasos)` devuelve la casilla de la clave, o -1 si no está, y deja en `pasos` cuántas casillas revisó.
- `insertar(T, clave, valor)` guarda una clave que no está, con sondeo lineal, y devuelve la casilla donde quedó.

`main` ya lee los comandos: `PONER clave valor` agrega la clave o actualiza su valor, `BUSCAR clave` la busca y `MOSTRAR` muestra las casillas ocupadas. Con la entrada:

```
13
PONER pato 1
PONER cabra 2
PONER vaca 3
BUSCAR vaca
PONER pato 10
BUSCAR tigre
MOSTRAR
```

La salida es:

```output
pato -> casilla 4
cabra -> casilla 5
vaca -> casilla 6
vaca = 3 (pasos: 2)
pato actualizada
tigre no esta (pasos: 4)
4: pato = 10
5: cabra = 2
6: vaca = 3
```

`cabra` debía ir en la 4, ocupada por `pato`, y `vaca` en la 5, ocupada por `cabra`. `tigre` también empieza en la 4 y no está: revisa la 4, la 5, la 6 y se detiene en la 7, vacía.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char *clave;
    int valor;
} Par;

typedef struct {
    Par **casillas;     /* NULL es una casilla vacía */
    int capacidad;
} Tabla;

unsigned int hash(const char *clave) {
    unsigned int h = 5381;
    for (int i = 0; clave[i] != '\0'; i++) {
        h = h * 33 + (unsigned char) clave[i];
    }
    return h;
}

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

Tabla *crearTabla(int capacidad) {
    Tabla *T = malloc(sizeof(Tabla));
    T->casillas = calloc(capacidad, sizeof(Par *));
    T->capacidad = capacidad;
    return T;
}

int buscar(Tabla *T, const char *clave, int *pasos) {
    *pasos = 0;
    return -1;
}

int insertar(Tabla *T, const char *clave, int valor) {
    return -1;
}

int main(void) {
    int capacidad;
    scanf("%d", &capacidad);
    Tabla *T = crearTabla(capacidad);
    char comando[20], clave[31];
    int valor, pasos;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "PONER") == 0) {
            scanf("%30s %d", clave, &valor);
            int i = buscar(T, clave, &pasos);
            if (i >= 0) {
                T->casillas[i]->valor = valor;
                printf("%s actualizada\n", clave);
            } else {
                i = insertar(T, clave, valor);
                printf("%s -> casilla %d\n", clave, i);
            }
        } else if (strcmp(comando, "BUSCAR") == 0) {
            scanf("%30s", clave);
            int i = buscar(T, clave, &pasos);
            if (i >= 0) {
                printf("%s = %d (pasos: %d)\n", clave, T->casillas[i]->valor, pasos);
            } else {
                printf("%s no esta (pasos: %d)\n", clave, pasos);
            }
        } else if (strcmp(comando, "MOSTRAR") == 0) {
            for (int i = 0; i < T->capacidad; i++) {
                if (T->casillas[i] != NULL) {
                    printf("%d: %s = %d\n", i, T->casillas[i]->clave, T->casillas[i]->valor);
                }
            }
        }
    }

    for (int i = 0; i < T->capacidad; i++) {
        if (T->casillas[i] != NULL) {
            free(T->casillas[i]->clave);
            free(T->casillas[i]);
        }
    }
    free(T->casillas);
    free(T);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char *clave;
    int valor;
} Par;

typedef struct {
    Par **casillas;     /* NULL es una casilla vacía */
    int capacidad;
} Tabla;

unsigned int hash(const char *clave) {
    unsigned int h = 5381;
    for (int i = 0; clave[i] != '\0'; i++) {
        h = h * 33 + (unsigned char) clave[i];
    }
    return h;
}

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

Tabla *crearTabla(int capacidad) {
    Tabla *T = malloc(sizeof(Tabla));
    T->casillas = calloc(capacidad, sizeof(Par *));
    T->capacidad = capacidad;
    return T;
}

int buscar(Tabla *T, const char *clave, int *pasos) {
    int i = hash(clave) % T->capacidad;
    *pasos = 1;
    while (T->casillas[i] != NULL) {
        if (strcmp(T->casillas[i]->clave, clave) == 0) {
            return i;
        }
        i = (i + 1) % T->capacidad;
        (*pasos)++;
    }
    return -1;
}

int insertar(Tabla *T, const char *clave, int valor) {
    int i = hash(clave) % T->capacidad;
    while (T->casillas[i] != NULL) {
        i = (i + 1) % T->capacidad;
    }
    Par *par = malloc(sizeof(Par));
    par->clave = copiar(clave);
    par->valor = valor;
    T->casillas[i] = par;
    return i;
}

int main(void) {
    int capacidad;
    scanf("%d", &capacidad);
    Tabla *T = crearTabla(capacidad);
    char comando[20], clave[31];
    int valor, pasos;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "PONER") == 0) {
            scanf("%30s %d", clave, &valor);
            int i = buscar(T, clave, &pasos);
            if (i >= 0) {
                T->casillas[i]->valor = valor;
                printf("%s actualizada\n", clave);
            } else {
                i = insertar(T, clave, valor);
                printf("%s -> casilla %d\n", clave, i);
            }
        } else if (strcmp(comando, "BUSCAR") == 0) {
            scanf("%30s", clave);
            int i = buscar(T, clave, &pasos);
            if (i >= 0) {
                printf("%s = %d (pasos: %d)\n", clave, T->casillas[i]->valor, pasos);
            } else {
                printf("%s no esta (pasos: %d)\n", clave, pasos);
            }
        } else if (strcmp(comando, "MOSTRAR") == 0) {
            for (int i = 0; i < T->capacidad; i++) {
                if (T->casillas[i] != NULL) {
                    printf("%d: %s = %d\n", i, T->casillas[i]->clave, T->casillas[i]->valor);
                }
            }
        }
    }

    for (int i = 0; i < T->capacidad; i++) {
        if (T->casillas[i] != NULL) {
            free(T->casillas[i]->clave);
            free(T->casillas[i]);
        }
    }
    free(T->casillas);
    free(T);
    return 0;
}
```

<!-- explicacion -->
Buscar e insertar recorren el mismo camino desde la casilla de la clave, y eso es lo que hace funcionar al sondeo lineal: si la clave existe, está antes de la primera casilla vacía del camino.

El `% capacidad` al avanzar hace que el camino dé la vuelta al llegar al final del arreglo. Como la tabla nunca se llena, siempre hay una casilla vacía donde detenerse. Los pasos muestran el costo real: cuando las claves se amontonan, buscar revisa varias casillas aunque la tabla tenga pocas claves.

<!-- pasos -->
1. Las dos funciones parten en la casilla que da el hash.
2. Para buscar, avanza mientras la casilla tenga algo. Si es la clave, esa es la respuesta.
3. Si llegas a una vacía, la clave no está.
4. Para insertar, avanza hasta la primera vacía.
5. Deja ahí un par nuevo, con una copia de la clave, y devuelve esa casilla.

<!-- ojo -->
La casilla vacía donde termina la búsqueda también se cuenta como un paso.

<!-- pregunta -->
```quiz
question: La capacidad es 7, y están ocupadas la 5 y la 6. Llega una clave que cae en la 5. ¿Dónde queda?
options:
  - En la 7
  - En la 0
  - No cabe
answer: 1
explain: Las casillas van de la 0 a la 6. Después de la última viene la primera.
```
