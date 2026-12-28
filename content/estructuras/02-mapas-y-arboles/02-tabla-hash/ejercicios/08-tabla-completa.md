---
title: Una tabla hash completa
difficulty: dificil
minutes: 40
tags:
  - hash
  - sondeo lineal
  - factor de carga
summary: Arma un mapa de texto a entero con sondeo lineal, borrado con marca y crecimiento.
hints:
  - Empieza por buscar, que salta las marcas, y úsala en PONER, VER y QUITAR. Para la marca, usa la dirección de un Par global, como en la lección.
  - text: Al poner una clave nueva, usa la primera casilla vacía o marcada de su camino. Si era una marca, hay una marca menos.
    after: 2
  - text: 'Revisa el crecimiento después de cada clave nueva: si (tamano + marcas) * 10 > capacidad * 7, crece. Al crecer, las marcas no pasan a la tabla nueva.'
    after: 3
tests:
  - in: |-
      PONER perro 1
      PONER raton 2
      PONER loro 3
      QUITAR raton
      ESTADO
      VER loro
      PONER mono 4
      PONER gato 5
      PONER pez 6
      MOSTRAR
    out: |
      perro en casilla 1
      raton en casilla 2
      loro en casilla 3
      raton quitada
      Tamano 2, marcas 1, capacidad 7
      loro = 3
      mono en casilla 2
      gato en casilla 4
      pez en casilla 6
      Crece a 17
      5: pez = 6
      8: loro = 3
      11: mono = 4
      13: perro = 1
      14: gato = 5
  - in: |-
      PONER perro 1
      PONER raton 2
      QUITAR perro
      PONER raton 9
      VER raton
      QUITAR raton
      VER raton
      QUITAR raton
      ESTADO
      MOSTRAR
    out: |
      perro en casilla 1
      raton en casilla 2
      perro quitada
      raton actualizada
      raton = 9
      raton quitada
      raton no esta
      raton no esta
      Tamano 0, marcas 2, capacidad 7
      1: X
      2: X
  - in: |-
      PONER a 1
      PONER b 2
      PONER c 3
      PONER d 4
      QUITAR a
      QUITAR b
      ESTADO
      PONER e 5
      ESTADO
      VER c
      VER a
      MOSTRAR
    hidden: true
    out: |
      a en casilla 3
      b en casilla 4
      c en casilla 5
      d en casilla 6
      a quitada
      b quitada
      Tamano 2, marcas 2, capacidad 7
      e en casilla 0
      Crece a 17
      Tamano 3, marcas 0, capacidad 17
      c = 3
      a no esta
      5: c = 3
      6: d = 4
      7: e = 5
  - in: |-
      PONER uno 1
      PONER dos 2
      PONER tres 3
      PONER cuatro 4
      PONER cinco 5
      PONER seis 6
      PONER siete 7
      PONER ocho 8
      PONER nueve 9
      PONER diez 10
      PONER once 11
      PONER doce 12
      PONER trece 13
      QUITAR cinco
      PONER cinco 50
      VER cinco
      ESTADO
    hidden: true
    out: |
      uno en casilla 4
      dos en casilla 1
      tres en casilla 0
      cuatro en casilla 5
      cinco en casilla 6
      Crece a 17
      seis en casilla 4
      siete en casilla 5
      ocho en casilla 9
      nueve en casilla 2
      diez en casilla 0
      once en casilla 11
      doce en casilla 12
      Crece a 37
      trece en casilla 6
      cinco quitada
      cinco en casilla 5
      cinco = 50
      Tamano 13, marcas 0, capacidad 37
---

Arma un mapa de texto a entero como el de `map.h`, con sondeo lineal y borrado con marca. La tabla empieza con capacidad 7. Los comandos son:

| Comando             | Qué hace                                                                                       |
| ------------------- | ---------------------------------------------------------------------------------------------- |
| `PONER clave valor` | Si la clave está, cambia su valor y muestra `clave actualizada`. Si no, la deja en la primera casilla vacía o marcada de su camino y muestra `clave en casilla i`. |
| `VER clave`         | Muestra `clave = valor`, o `clave no esta`.                                                    |
| `QUITAR clave`      | Deja una marca en su casilla y muestra `clave quitada`, o `clave no esta`.                     |
| `ESTADO`            | Muestra `Tamano t, marcas m, capacidad c`.                                                     |
| `MOSTRAR`           | Muestra cada casilla ocupada con su par y cada casilla marcada con una `X`.                    |

Después de agregar una clave nueva, si los pares más las marcas ocupan más del 70 % de la tabla, la tabla crece: la capacidad nueva es el primer primo mayor o igual al doble de la actual, los pares se vuelven a ubicar recorriendo la tabla vieja desde la casilla 0, las marcas desaparecen y se muestra `Crece a C`.

Con la entrada:

```
PONER perro 1
PONER raton 2
PONER loro 3
QUITAR raton
ESTADO
VER loro
PONER mono 4
PONER gato 5
PONER pez 6
MOSTRAR
```

La salida es:

```output
perro en casilla 1
raton en casilla 2
loro en casilla 3
raton quitada
Tamano 2, marcas 1, capacidad 7
loro = 3
mono en casilla 2
gato en casilla 4
pez en casilla 6
Crece a 17
5: pez = 6
8: loro = 3
11: mono = 4
13: perro = 1
14: gato = 5
```

`perro`, `raton`, `loro` y `mono` caen en la casilla 1. `mono` reutiliza la marca que dejó `raton`, y con `pez` hay 5 casillas ocupadas de 7, más del 70 %.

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
    int tamano;         /* pares guardados */
    int marcas;         /* casillas marcadas como borradas */
} Tabla;

Par BORRADO;            /* su dirección marca las casillas borradas */

unsigned int hash(const char *clave) {
    unsigned int h = 5381;
    for (int i = 0; clave[i] != '\0'; i++) {
        h = h * 33 + (unsigned char) clave[i];
    }
    return h;
}

int esPrimo(int n) {
    if (n < 2) {
        return 0;
    }
    for (int d = 2; d * d <= n; d++) {
        if (n % d == 0) {
            return 0;
        }
    }
    return 1;
}

int siguientePrimo(int n) {
    while (!esPrimo(n)) {
        n++;
    }
    return n;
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
    T->tamano = 0;
    T->marcas = 0;
    return T;
}

int main(void) {
    Tabla *T = crearTabla(7);
    char comando[20], clave[31];
    int valor;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "PONER") == 0) {
            scanf("%30s %d", clave, &valor);
        } else if (strcmp(comando, "VER") == 0) {
            scanf("%30s", clave);
        } else if (strcmp(comando, "QUITAR") == 0) {
            scanf("%30s", clave);
        } else if (strcmp(comando, "ESTADO") == 0) {
            printf("Tamano %d, marcas %d, capacidad %d\n", T->tamano, T->marcas, T->capacidad);
        } else if (strcmp(comando, "MOSTRAR") == 0) {
        }
    }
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
    int tamano;         /* pares guardados */
    int marcas;         /* casillas marcadas como borradas */
} Tabla;

Par BORRADO;            /* su dirección marca las casillas borradas */

unsigned int hash(const char *clave) {
    unsigned int h = 5381;
    for (int i = 0; clave[i] != '\0'; i++) {
        h = h * 33 + (unsigned char) clave[i];
    }
    return h;
}

int esPrimo(int n) {
    if (n < 2) {
        return 0;
    }
    for (int d = 2; d * d <= n; d++) {
        if (n % d == 0) {
            return 0;
        }
    }
    return 1;
}

int siguientePrimo(int n) {
    while (!esPrimo(n)) {
        n++;
    }
    return n;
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
    T->tamano = 0;
    T->marcas = 0;
    return T;
}

/* Casilla de la clave, o -1 si no está. Las marcas no detienen la búsqueda. */
int buscar(Tabla *T, const char *clave) {
    int i = hash(clave) % T->capacidad;
    while (T->casillas[i] != NULL) {
        if (T->casillas[i] != &BORRADO && strcmp(T->casillas[i]->clave, clave) == 0) {
            return i;
        }
        i = (i + 1) % T->capacidad;
    }
    return -1;
}

void crecer(Tabla *T) {
    Par **viejas = T->casillas;
    int capacidadVieja = T->capacidad;
    T->capacidad = siguientePrimo(2 * capacidadVieja);
    T->casillas = calloc(T->capacidad, sizeof(Par *));
    for (int i = 0; i < capacidadVieja; i++) {
        if (viejas[i] != NULL && viejas[i] != &BORRADO) {
            int j = hash(viejas[i]->clave) % T->capacidad;
            while (T->casillas[j] != NULL) {
                j = (j + 1) % T->capacidad;
            }
            T->casillas[j] = viejas[i];
        }
    }
    free(viejas);
    T->marcas = 0;
    printf("Crece a %d\n", T->capacidad);
}

void poner(Tabla *T, const char *clave, int valor) {
    int i = buscar(T, clave);
    if (i >= 0) {
        T->casillas[i]->valor = valor;
        printf("%s actualizada\n", clave);
        return;
    }
    i = hash(clave) % T->capacidad;
    while (T->casillas[i] != NULL && T->casillas[i] != &BORRADO) {
        i = (i + 1) % T->capacidad;
    }
    if (T->casillas[i] == &BORRADO) {
        T->marcas--;
    }
    Par *par = malloc(sizeof(Par));
    par->clave = copiar(clave);
    par->valor = valor;
    T->casillas[i] = par;
    T->tamano++;
    printf("%s en casilla %d\n", clave, i);
    if ((T->tamano + T->marcas) * 10 > T->capacidad * 7) {
        crecer(T);
    }
}

void quitar(Tabla *T, const char *clave) {
    int i = buscar(T, clave);
    if (i < 0) {
        printf("%s no esta\n", clave);
        return;
    }
    free(T->casillas[i]->clave);
    free(T->casillas[i]);
    T->casillas[i] = &BORRADO;
    T->tamano--;
    T->marcas++;
    printf("%s quitada\n", clave);
}

void mostrar(Tabla *T) {
    for (int i = 0; i < T->capacidad; i++) {
        if (T->casillas[i] == &BORRADO) {
            printf("%d: X\n", i);
        } else if (T->casillas[i] != NULL) {
            printf("%d: %s = %d\n", i, T->casillas[i]->clave, T->casillas[i]->valor);
        }
    }
}

int main(void) {
    Tabla *T = crearTabla(7);
    char comando[20], clave[31];
    int valor;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "PONER") == 0) {
            scanf("%30s %d", clave, &valor);
            poner(T, clave, valor);
        } else if (strcmp(comando, "VER") == 0) {
            scanf("%30s", clave);
            int i = buscar(T, clave);
            if (i >= 0) {
                printf("%s = %d\n", clave, T->casillas[i]->valor);
            } else {
                printf("%s no esta\n", clave);
            }
        } else if (strcmp(comando, "QUITAR") == 0) {
            scanf("%30s", clave);
            quitar(T, clave);
        } else if (strcmp(comando, "ESTADO") == 0) {
            printf("Tamano %d, marcas %d, capacidad %d\n", T->tamano, T->marcas, T->capacidad);
        } else if (strcmp(comando, "MOSTRAR") == 0) {
            mostrar(T);
        }
    }

    for (int i = 0; i < T->capacidad; i++) {
        if (T->casillas[i] != NULL && T->casillas[i] != &BORRADO) {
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
Todo se apoya en `buscar`, que trata las marcas como casillas ocupadas. `PONER` busca primero para no duplicar una clave que esté más allá de una marca, y solo si no la encuentra recorre el camino de nuevo para usar el primer lugar libre, sea vacío o marcado.

Las cuentas de `tamano` y `marcas` cambian en tres lugares: una clave nueva suma un par y, si cayó sobre una marca, resta una marca; quitar cambia un par por una marca; y crecer borra todas las marcas. Que las marcas cuenten para crecer evita que una tabla con muchos borrados se llene de caminos largos sin que nadie lo note.

<!-- pasos -->
1. Buscar es la base: avanza desde su casilla, salta las marcas y se detiene en una vacía.
2. Para poner, si la clave está, cambia su valor. Si no, recorre de nuevo y usa la primera casilla vacía o marcada.
3. Si usaste una marcada, ahora hay una marca menos. Después revisa si toca crecer.
4. Para quitar, libera el par, deja la marca y corrige las dos cuentas.
5. Para crecer, ubica los pares en un arreglo nuevo. Las marcas no pasan.

<!-- ojo -->
La marca apunta a un par que no guarda nada: no leas su clave, y tampoco la liberes.

<!-- pregunta -->
```quiz
question: Una tabla de 7 casillas tiene 3 pares y 1 marca. Una clave nueva reutiliza esa marca. ¿Crece?
options:
  - Sí
  - "No"
answer: 1
explain: Quedan 4 pares y ninguna marca. Son 4 de 7 casillas, menos del 70 %.
```
