---
title: Estadísticas de un texto
difficulty: dificil
minutes: 20
tags:
  - archivos
  - fgets
  - cadenas
summary: Cuenta las líneas, palabras y caracteres de un archivo de texto, y encuentra la línea más larga.
hints:
  - Lee el archivo línea por línea con fgets. Cada vuelta del ciclo es una línea.
  - text: Una palabra empieza cuando hay un carácter que no es espacio justo después de un espacio o al inicio de la línea. Cuenta esos comienzos.
    after: 2
  - text: Para los caracteres y la línea más larga, no cuentes el '\n' del final de cada línea.
    after: 3
tests:
  - files:
      texto.txt: |
        El mar estaba en calma
        Y el puerto dormia

        Fin
    out: |
      Líneas: 4
      Palabras: 10
      Caracteres: 43
      Línea más larga: 1
  - files:
      texto.txt: |
        una
    out: |
      Líneas: 1
      Palabras: 1
      Caracteres: 3
      Línea más larga: 1
  - files:
      texto.txt: |2
          espacios   al inicio y   al final  
        linea dos
        tres palabras aqui
    hidden: true
    out: |
      Líneas: 3
      Palabras: 11
      Caracteres: 64
      Línea más larga: 1
---

El archivo `texto.txt` tiene un texto de varias líneas (cada línea tiene como máximo 200 caracteres y no hay tildes). Por ejemplo:

```
El mar estaba en calma
Y el puerto dormia

Fin
```

Muestra la cantidad de líneas, de palabras (grupos de caracteres separados por espacios) y de caracteres sin contar los saltos de línea. Al final muestra el número de la línea más larga (si hay empate, la primera).

Para el archivo de arriba:

```output
Líneas: 4
Palabras: 10
Caracteres: 43
Línea más larga: 1
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    FILE *f = fopen("texto.txt", "r");
    if (f == NULL) {
        printf("No se pudo abrir texto.txt\n");
        return 1;
    }

    fclose(f);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    FILE *f = fopen("texto.txt", "r");
    if (f == NULL) {
        printf("No se pudo abrir texto.txt\n");
        return 1;
    }

    char linea[202];
    int lineas = 0, palabras = 0, caracteres = 0;
    int masLarga = 0, largoMax = -1;
    while (fgets(linea, sizeof(linea), f) != NULL) {
        linea[strcspn(linea, "\n")] = '\0';
        lineas++;

        int largo = strlen(linea);
        caracteres += largo;
        if (largo > largoMax) {
            largoMax = largo;
            masLarga = lineas;
        }

        for (int i = 0; linea[i] != '\0'; i++) {
            if (!isspace(linea[i]) && (i == 0 || isspace(linea[i - 1]))) {
                palabras++;
            }
        }
    }
    fclose(f);

    printf("Líneas: %d\n", lineas);
    printf("Palabras: %d\n", palabras);
    printf("Caracteres: %d\n", caracteres);
    printf("Línea más larga: %d\n", masLarga);
    return 0;
}
```

<!-- explicacion -->
Contar palabras como "comienzos" evita problemas con espacios repetidos o al inicio de la línea: una palabra empieza en un carácter que no es espacio cuando el anterior sí lo es, o cuando está en la posición 0. Quitar el `'\n'` al principio de cada vuelta simplifica el conteo de caracteres y el cálculo del largo.

<!-- pasos -->
1. Lee línea por línea, mientras queden.
2. Quita el salto de línea del final antes de medirla.
3. Suma su largo al total y revisa si es la más larga hasta ahora.
4. Cuenta sus palabras: cada una empieza donde hay un carácter que no es espacio y antes había un espacio, o nada.
5. Al terminar, muestra los cuatro resultados.

<!-- ojo -->
Una línea vacía también cuenta como línea, y puede haber varios espacios seguidos.

<!-- pregunta -->
```quiz
question: Una línea tiene tres espacios entre sol y mar. ¿Cuántas palabras son?
options:
  - "1"
  - "2"
  - "4"
answer: 1
explain: Las palabras son los grupos de caracteres. Que haya varios espacios seguidos no crea palabras nuevas.
```
