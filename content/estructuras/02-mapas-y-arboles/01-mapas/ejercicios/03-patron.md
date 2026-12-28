---
title: Sigue el patrón
difficulty: media
minutes: 20
tags:
  - map.h
  - cadenas
summary: Revisa si una frase sigue un patrón de letras, con una letra para cada palabra y una palabra para cada letra.
hints:
  - Hay que revisar las dos direcciones. Para las letras basta un arreglo de 26 punteros; para las palabras, un mapa que diga cuáles ya tienen letra.
  - text: Si la letra no tiene palabra y la palabra no tiene letra, se asignan juntas. Si solo una de las dos está asignada, no se sigue el patrón.
    after: 2
  - text: Si las dos están asignadas, la palabra de esa letra tiene que ser la palabra actual.
    after: 3
tests:
  - in: |-
      4
      abba 4 perro gato gato perro
      abba 4 perro gato gato pez
      abba 4 perro perro perro perro
      abc 2 sol luna
    out: |
      Sigue
      No sigue
      No sigue
      No sigue
  - in: |-
      3
      a 1 hola
      aaa 3 si si si
      abc 3 uno dos uno
    out: |
      Sigue
      Sigue
      No sigue
  - in: |-
      4
      abcabc 6 x y z x y z
      abab 4 sol sol luna luna
      ab 2 mar mar
      xyzx 4 la el los la
    hidden: true
    out: |
      Sigue
      No sigue
      No sigue
      Sigue
---

Una frase **sigue un patrón** como `abba` si cada letra corresponde siempre a la misma palabra y letras distintas corresponden a palabras distintas. `perro gato gato perro` sigue `abba`, pero `perro gato gato pez` no, porque la `a` sería `perro` y `pez` a la vez. Tampoco lo sigue `perro perro perro perro`, porque la `a` y la `b` serían la misma palabra.

La entrada trae primero la cantidad de casos. Cada caso es un patrón de letras minúsculas, la cantidad de palabras `n` y las `n` palabras. Si la cantidad de palabras no es el largo del patrón, la frase no lo sigue. Para cada caso muestra `Sigue` o `No sigue`.

Con la entrada:

```
4
abba 4 perro gato gato perro
abba 4 perro gato gato pez
abba 4 perro perro perro perro
abc 2 sol luna
```

La salida es:

```output
Sigue
No sigue
No sigue
No sigue
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "map.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int sigue(const char *patron, char **palabras, int n) {
    return 0;
}

int main(void) {
    int casos;
    scanf("%d", &casos);
    for (int c = 0; c < casos; c++) {
        char patron[31], palabra[31];
        int n;
        scanf("%30s %d", patron, &n);
        char **palabras = malloc(n * sizeof(char *));
        for (int i = 0; i < n; i++) {
            scanf("%30s", palabra);
            palabras[i] = copiar(palabra);
        }

        printf(sigue(patron, palabras, n) ? "Sigue\n" : "No sigue\n");

        for (int i = 0; i < n; i++) {
            free(palabras[i]);
        }
        free(palabras);
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "map.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int sigue(const char *patron, char **palabras, int n) {
    if ((int) strlen(patron) != n) {
        return 0;
    }
    char *deLetra[26] = {NULL};                                   /* letra -> palabra */
    Map *conLetra = map_create(hash_string, equal_string);        /* palabras que ya tienen letra */
    int ok = 1;
    for (int i = 0; i < n && ok; i++) {
        int letra = patron[i] - 'a';
        int palabraAsignada = map_search(conLetra, palabras[i]) != NULL;
        if (deLetra[letra] == NULL && !palabraAsignada) {
            deLetra[letra] = palabras[i];
            map_insert(conLetra, palabras[i], NULL);
        } else if (deLetra[letra] == NULL || !palabraAsignada) {
            ok = 0;
        } else if (strcmp(deLetra[letra], palabras[i]) != 0) {
            ok = 0;
        }
    }
    map_destroy(conLetra);
    return ok;
}

int main(void) {
    int casos;
    scanf("%d", &casos);
    for (int c = 0; c < casos; c++) {
        char patron[31], palabra[31];
        int n;
        scanf("%30s %d", patron, &n);
        char **palabras = malloc(n * sizeof(char *));
        for (int i = 0; i < n; i++) {
            scanf("%30s", palabra);
            palabras[i] = copiar(palabra);
        }

        printf(sigue(patron, palabras, n) ? "Sigue\n" : "No sigue\n");

        for (int i = 0; i < n; i++) {
            free(palabras[i]);
        }
        free(palabras);
    }
    return 0;
}
```

<!-- explicacion -->
La correspondencia tiene que funcionar en las dos direcciones. Como las letras son solo 26, un arreglo basta para saber la palabra de cada letra. Las palabras pueden ser cualquiera, así que un mapa usado como conjunto dice cuáles ya tienen letra.

En cada posición hay tres casos: las dos libres se asignan juntas; una asignada y la otra no rompe el patrón; y si las dos están asignadas, la palabra de la letra tiene que ser la actual. En ese último caso basta revisar esa dirección, porque las asignaciones siempre se hacen en pares.

<!-- pasos -->
1. Si la cantidad de palabras no es el largo del patrón, ya tienes la respuesta.
2. Recuerda qué palabra le tocó a cada letra, y también qué palabras ya tienen una letra.
3. Avanza por las letras y las palabras a la par. Si las dos son nuevas, anótalas juntas.
4. Si solo una de las dos es nueva, la frase no sigue el patrón.
5. Si ninguna es nueva, la palabra tiene que ser la misma que esa letra ya tenía.

<!-- ojo -->
Hay que revisarlo en los dos sentidos: dos letras distintas tampoco pueden compartir una palabra.
