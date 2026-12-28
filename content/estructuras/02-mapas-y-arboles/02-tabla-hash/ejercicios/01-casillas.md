---
title: Cada palabra en su casilla
difficulty: facil
minutes: 12
tags:
  - hash
  - cadenas
summary: Programa la función hash de texto y cuenta las colisiones de un grupo de palabras.
hints:
  - La función parte en 5381 y, por cada carácter, hace h = h * 33 + (unsigned char) c, con h de tipo unsigned int.
  - text: Para saber si hay colisión, marca en el arreglo usada cada casilla que ya le tocó a una palabra.
    after: 2
tests:
  - in: |-
      13
      conejo pato oveja vaca cabra zorro mono
    out: |
      conejo -> 2
      pato -> 4
      oveja -> 9
      vaca -> 5
      cabra -> 4 (colision)
      zorro -> 0
      mono -> 9 (colision)
      Colisiones: 2
  - in: |-
      7
      conejo pato oveja vaca cabra zorro mono
    out: |
      conejo -> 6
      pato -> 0
      oveja -> 2
      vaca -> 0 (colision)
      cabra -> 6 (colision)
      zorro -> 4
      mono -> 1
      Colisiones: 2
  - in: |-
      101
      perro gato raton loro pez tortuga conejo pato oveja vaca cabra puma zorro lobo oso mono foca erizo tigre leon
    hidden: true
    out: |
      perro -> 12
      gato -> 0
      raton -> 3
      loro -> 36
      pez -> 55
      tortuga -> 55 (colision)
      conejo -> 42
      pato -> 31
      oveja -> 21
      vaca -> 49
      cabra -> 93
      puma -> 53
      zorro -> 16
      lobo -> 13
      oso -> 23
      mono -> 87
      foca -> 45
      erizo -> 54
      tigre -> 84
      leon -> 55 (colision)
      Colisiones: 2
  - in: |-
      2
      a b c d
    hidden: true
    out: |
      a -> 0
      b -> 1
      c -> 0 (colision)
      d -> 1 (colision)
      Colisiones: 2
---

Escribe la función `hash` de la lección: parte en 5381 y, por cada carácter, multiplica lo que lleva por 33 y le suma el carácter, en un `unsigned int`.

`main` lee la capacidad de la tabla y después palabras distintas hasta que se acabe la entrada. Para cada palabra muestra su casilla, `hash(palabra) % capacidad`, y avisa si es una **colisión**: si esa casilla ya le había tocado a alguna palabra anterior. Al final muestra cuántas colisiones hubo.

Con la entrada:

```
13
conejo pato oveja vaca cabra zorro mono
```

La salida es:

```output
conejo -> 2
pato -> 4
oveja -> 9
vaca -> 5
cabra -> 4 (colision)
zorro -> 0
mono -> 9 (colision)
Colisiones: 2
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

unsigned int hash(const char *clave) {
    return 0;
}

int main(void) {
    int capacidad;
    scanf("%d", &capacidad);
    int *usada = calloc(capacidad, sizeof(int));
    char palabra[31];
    while (scanf("%30s", palabra) == 1) {
    }
    free(usada);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

unsigned int hash(const char *clave) {
    unsigned int h = 5381;
    for (int i = 0; clave[i] != '\0'; i++) {
        h = h * 33 + (unsigned char) clave[i];
    }
    return h;
}

int main(void) {
    int capacidad;
    scanf("%d", &capacidad);
    int *usada = calloc(capacidad, sizeof(int));
    int colisiones = 0;
    char palabra[31];
    while (scanf("%30s", palabra) == 1) {
        int casilla = hash(palabra) % capacidad;
        if (usada[casilla]) {
            printf("%s -> %d (colision)\n", palabra, casilla);
            colisiones++;
        } else {
            printf("%s -> %d\n", palabra, casilla);
            usada[casilla] = 1;
        }
    }
    printf("Colisiones: %d\n", colisiones);
    free(usada);
    return 0;
}
```

<!-- explicacion -->
La función recorre la cadena hasta el `'\0'` y acumula el resultado en un `unsigned int`, que da la vuelta sin problemas cuando se pasa de su rango. Convertir cada carácter a `unsigned char` evita valores negativos si aparece una letra con tilde.

Con la misma lista de palabras, una capacidad de 7 produce otras colisiones que una de 13: la casilla depende de los dos, del hash y de la capacidad.

<!-- pasos -->
1. El hash parte en el número fijo. Por cada letra, multiplica lo que llevas por 33 y suma la letra.
2. El resto de dividir ese número por la capacidad es la casilla.
3. Mira si esa casilla ya le había tocado a otra palabra. Si es así, avisa y cuenta una colisión.
4. Si no, déjala marcada como usada.
5. Al terminar, muestra cuántas colisiones hubo.

<!-- ojo -->
El hash va en un entero sin signo. Con signo podría salir negativo, y esa casilla no existe.

<!-- pregunta -->
```quiz
question: Tres palabras caen en la misma casilla. ¿Cuántas colisiones se cuentan?
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: La primera la encontró libre. Las otras dos, no.
```
