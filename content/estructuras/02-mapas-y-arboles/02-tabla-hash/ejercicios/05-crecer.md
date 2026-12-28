---
title: Una tabla que crece
difficulty: media
minutes: 25
tags:
  - hash
  - sondeo lineal
  - factor de carga
summary: Cuenta palabras en una tabla hash que crece cuando se ocupa más del 70 %.
hints:
  - En contar, busca la palabra con sondeo lineal. Si aparece, suma 1 a sus veces. Si llegas a una casilla vacía, la palabra es nueva y va en esa casilla.
  - text: Después de agregar una palabra nueva, revisa si tamano * 10 > capacidad * 7. Comparar así evita los decimales.
    after: 2
  - text: Para crecer, guarda el arreglo viejo, reserva uno nuevo con calloc y ubica cada par del viejo, recorriéndolo desde la casilla 0. Los pares no se copian, se mueven sus punteros.
    after: 3
tests:
  - in: uno dos tres uno cuatro cinco seis dos siete ocho
    out: |
      Crece de 5 a 11
      Crece de 11 a 23
      1: cuatro = 1
      6: ocho = 1
      10: cinco = 1
      11: seis = 1
      13: dos = 2
      17: tres = 1
      18: siete = 1
      20: uno = 2
      Palabras: 8, capacidad: 23
  - in: hola hola hola
    out: |
      3: hola = 3
      Palabras: 1, capacidad: 5
  - in: a b c d e f g h i j k l m n o p q r s t
    hidden: true
    out: |
      Crece de 5 a 11
      Crece de 11 a 23
      Crece de 23 a 47
      10: a = 1
      11: b = 1
      12: c = 1
      13: d = 1
      14: e = 1
      15: f = 1
      16: g = 1
      17: h = 1
      18: i = 1
      19: j = 1
      20: k = 1
      21: l = 1
      22: m = 1
      23: n = 1
      24: o = 1
      25: p = 1
      26: q = 1
      27: r = 1
      28: s = 1
      29: t = 1
      Palabras: 20, capacidad: 47
  - in: el sol sale y el sol se pone y la luna sale
    hidden: true
    out: |
      Crece de 5 a 11
      Crece de 11 a 23
      1: se = 1
      2: pone = 1
      3: luna = 1
      6: el = 2
      11: sol = 2
      18: sale = 2
      19: y = 2
      20: la = 1
      Palabras: 8, capacidad: 23
---

Una tabla cuenta palabras con sondeo lineal. Empieza con capacidad 5 y, cada vez que se agrega una palabra nueva, revisa su ocupación: si tiene más del 70 % de las casillas ocupadas, **crece**. Para crecer:

1. La capacidad nueva es el primer primo mayor o igual al doble de la actual. La plantilla trae `siguientePrimo`.
2. Cada par se vuelve a ubicar en la tabla nueva con sondeo lineal, recorriendo la tabla vieja desde la casilla 0.
3. Se muestra `Crece de C1 a C2`.

Lee palabras hasta que se acabe la entrada. Al final muestra las casillas ocupadas con cada palabra y sus veces, y la cantidad de palabras distintas con la capacidad final.

Con la entrada:

```
uno dos tres uno cuatro cinco seis dos siete ocho
```

La salida es:

```output
Crece de 5 a 11
Crece de 11 a 23
1: cuatro = 1
6: ocho = 1
10: cinco = 1
11: seis = 1
13: dos = 2
17: tres = 1
18: siete = 1
20: uno = 2
Palabras: 8, capacidad: 23
```

Con la cuarta palabra distinta la tabla de 5 llega al 80 % y crece a 11. Con la octava, la de 11 llega al 73 % y crece a 23.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char *palabra;
    int veces;
} Par;

typedef struct {
    Par **casillas;     /* NULL es una casilla vacía */
    int capacidad;
    int tamano;
} Tabla;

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
    return T;
}

void contar(Tabla *T, const char *palabra) {
}

int main(void) {
    Tabla *T = crearTabla(5);
    char palabra[31];
    while (scanf("%30s", palabra) == 1) {
        contar(T, palabra);
    }

    for (int i = 0; i < T->capacidad; i++) {
        if (T->casillas[i] != NULL) {
            printf("%d: %s = %d\n", i, T->casillas[i]->palabra, T->casillas[i]->veces);
        }
    }
    printf("Palabras: %d, capacidad: %d\n", T->tamano, T->capacidad);

    for (int i = 0; i < T->capacidad; i++) {
        if (T->casillas[i] != NULL) {
            free(T->casillas[i]->palabra);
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
    char *palabra;
    int veces;
} Par;

typedef struct {
    Par **casillas;     /* NULL es una casilla vacía */
    int capacidad;
    int tamano;
} Tabla;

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
    return T;
}

/* Deja el par en la primera casilla vacía desde su posición. */
void ubicar(Tabla *T, Par *par) {
    int i = hash(par->palabra) % T->capacidad;
    while (T->casillas[i] != NULL) {
        i = (i + 1) % T->capacidad;
    }
    T->casillas[i] = par;
}

void crecer(Tabla *T) {
    Par **viejas = T->casillas;
    int capacidadVieja = T->capacidad;
    T->capacidad = siguientePrimo(2 * capacidadVieja);
    T->casillas = calloc(T->capacidad, sizeof(Par *));
    for (int i = 0; i < capacidadVieja; i++) {
        if (viejas[i] != NULL) {
            ubicar(T, viejas[i]);
        }
    }
    free(viejas);
    printf("Crece de %d a %d\n", capacidadVieja, T->capacidad);
}

void contar(Tabla *T, const char *palabra) {
    int i = hash(palabra) % T->capacidad;
    while (T->casillas[i] != NULL) {
        if (strcmp(T->casillas[i]->palabra, palabra) == 0) {
            T->casillas[i]->veces++;
            return;
        }
        i = (i + 1) % T->capacidad;
    }
    Par *par = malloc(sizeof(Par));
    par->palabra = copiar(palabra);
    par->veces = 1;
    T->casillas[i] = par;
    T->tamano++;
    if (T->tamano * 10 > T->capacidad * 7) {
        crecer(T);
    }
}

int main(void) {
    Tabla *T = crearTabla(5);
    char palabra[31];
    while (scanf("%30s", palabra) == 1) {
        contar(T, palabra);
    }

    for (int i = 0; i < T->capacidad; i++) {
        if (T->casillas[i] != NULL) {
            printf("%d: %s = %d\n", i, T->casillas[i]->palabra, T->casillas[i]->veces);
        }
    }
    printf("Palabras: %d, capacidad: %d\n", T->tamano, T->capacidad);

    for (int i = 0; i < T->capacidad; i++) {
        if (T->casillas[i] != NULL) {
            free(T->casillas[i]->palabra);
            free(T->casillas[i]);
        }
    }
    free(T->casillas);
    free(T);
    return 0;
}
```

<!-- explicacion -->
`contar` aprovecha que buscar e insertar recorren el mismo camino: si el recorrido llega a una casilla vacía sin encontrar la palabra, esa casilla es justo donde va la palabra nueva.

Al crecer, cada par se vuelve a ubicar porque su casilla depende de la capacidad. Los structs `Par` no se copian ni se liberan: solo cambian de arreglo sus punteros, y lo único que se libera es el arreglo viejo. La regla del 70 % mantiene los caminos cortos, y como cada crecimiento duplica la capacidad, pasa pocas veces.

<!-- pasos -->
1. Busca cada palabra con sondeo lineal. Si está, suma uno a sus veces.
2. Si no está, deja un par nuevo en la primera casilla vacía y cuenta una palabra más.
3. Después de agregar, revisa si se pasó del 70 %.
4. Para crecer, guarda el arreglo viejo, crea uno vacío con la capacidad nueva y vuelve a ubicar cada par.
5. Libera el arreglo viejo, pero no los pares: ahora están en el nuevo.

<!-- ojo -->
Una palabra repetida no ocupa otra casilla, así que nunca hace crecer la tabla.

<!-- pregunta -->
```quiz
question: La tabla tiene 23 casillas. ¿Con cuántas palabras distintas crece?
options:
  - "16"
  - "17"
  - "23"
answer: 1
explain: El 70 % de 23 es 16,1. Con 16 todavía no se pasa.
```
