---
title: Anagramas
difficulty: dificil
minutes: 15
tags:
  - cadenas
  - frecuencias
summary: Revisa si dos frases usan exactamente las mismas letras y, si no, indica la primera letra que no calza.
hints:
  - Cuenta cuántas veces aparece cada letra con un arreglo de 26 contadores. La letra c va en la posición tolower(c) - 'a'.
  - text: Escribe una función que llene los contadores de una frase y úsala con las dos. Ignora todo lo que no sea letra con isalpha.
    after: 2
  - text: Recorre los contadores de la a a la z. La primera posición en que difieren es la letra que hay que informar.
    after: 3
tests:
  - in: |-
      Roma
      amor
    out: |
      Son anagramas
  - in: |-
      Ana
      Nada
    out: |
      No son anagramas (letra d: 0 en la primera, 1 en la segunda)
  - in: |-
      El sol
      Los le
    hidden: true
    out: |
      Son anagramas
  - in: |-
      Mar
      Rama
    hidden: true
    out: |
      No son anagramas (letra a: 1 en la primera, 2 en la segunda)
  - in: |-
      Delira
      Lidera
    hidden: true
    out: |
      Son anagramas
---

Dos frases son anagramas si usan exactamente las mismas letras, la misma cantidad de veces, sin importar el orden, las mayúsculas ni los espacios. Por ejemplo, `Roma` y `amor`.

Lee dos líneas sin tildes ni eñes, de hasta 200 caracteres. Si son anagramas, muestra `Son anagramas`. Si no, muestra la primera letra del alfabeto que aparece una cantidad distinta de veces, con sus dos cantidades.

Con la entrada:

```
Ana
Nada
```

La salida es:

```output
No son anagramas (letra d: 0 en la primera, 1 en la segunda)
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <ctype.h>

void contar(char texto[], int cuenta[]) {

}

int main(void) {
    char a[201], b[201];
    int cuenta_a[26], cuenta_b[26];
    fgets(a, sizeof(a), stdin);
    fgets(b, sizeof(b), stdin);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <ctype.h>

void contar(char texto[], int cuenta[]) {
    for (int i = 0; i < 26; i++) {
        cuenta[i] = 0;
    }
    for (int i = 0; texto[i] != '\0'; i++) {
        if (isalpha(texto[i])) {
            cuenta[tolower(texto[i]) - 'a']++;
        }
    }
}

int main(void) {
    char a[201], b[201];
    int cuenta_a[26], cuenta_b[26];
    fgets(a, sizeof(a), stdin);
    fgets(b, sizeof(b), stdin);
    contar(a, cuenta_a);
    contar(b, cuenta_b);
    int distinta = -1;
    for (int i = 0; i < 26 && distinta == -1; i++) {
        if (cuenta_a[i] != cuenta_b[i]) {
            distinta = i;
        }
    }
    if (distinta == -1) {
        printf("Son anagramas\n");
    } else {
        printf("No son anagramas (letra %c: %d en la primera, %d en la segunda)\n",
               'a' + distinta, cuenta_a[distinta], cuenta_b[distinta]);
    }
    return 0;
}
```

<!-- explicacion -->
Comparar las frases letra por letra no sirve, porque el orden no importa. Contar sí: dos frases son anagramas cuando sus 26 contadores coinciden. `tolower(c) - 'a'` convierte cada letra en un número entre 0 y 25, y `'a' + distinta` hace el camino inverso para mostrar la letra. El salto de línea que deja `fgets` no molesta, porque `isalpha` lo descarta.

<!-- pasos -->
1. Escribe una función que cuente cuántas veces está cada letra del alfabeto en un texto.
2. Úsala con las dos líneas, cada una con su propio arreglo de contadores.
3. Recorre los contadores desde la a y detente en la primera letra con cantidades distintas.
4. Si no hay ninguna, son anagramas.

<!-- ojo -->
Se muestra la primera letra distinta según el alfabeto, no según el orden del texto.

<!-- pregunta -->
```quiz
question: Las líneas son casa y cosa. ¿Qué letra se muestra?
options:
  - La a
  - La o
  - Ninguna, son anagramas
answer: 0
explain: La a está 2 veces en casa y 1 en cosa. La o también es distinta, pero viene después en el alfabeto.
```
