---
title: Numerar las líneas
difficulty: facil
minutes: 10
tags:
  - archivos
  - fgets
summary: Copia un archivo de texto agregando el número de cada línea al comienzo.
hints:
  - Abre texto.txt para leer y numerado.txt para escribir, y revisa que ninguno sea NULL.
  - text: 'Lee línea por línea con fgets. La línea ya trae su salto de línea, así que escríbela con fprintf(salida, "%d: %s", ...) sin agregar otro.'
    after: 2
tests:
  - files:
      texto.txt: |
        Erase una vez
        un programa en C
        que leia archivos.
    expectedFiles:
      numerado.txt: |
        1: Erase una vez
        2: un programa en C
        3: que leia archivos.
    out: |
      Líneas numeradas: 3
  - files:
      texto.txt: |
        una sola linea
    expectedFiles:
      numerado.txt: |
        1: una sola linea
    out: |
      Líneas numeradas: 1
  - files:
      texto.txt: |
        int main(void) {
            printf("hola\n");
            return 0;
        }
    expectedFiles:
      numerado.txt: |
        1: int main(void) {
        2:     printf("hola\n");
        3:     return 0;
        4: }
    hidden: true
    out: |
      Líneas numeradas: 4
---

Escribe un programa que lea el archivo `texto.txt` y escriba `numerado.txt` con las mismas líneas, cada una precedida por su número y dos puntos. Al terminar, muestra cuántas líneas se numeraron. Las líneas tienen menos de 200 caracteres.

Si `texto.txt` contiene:

```
Erase una vez
un programa en C
que leia archivos.
```

`numerado.txt` debe quedar así:

```
1: Erase una vez
2: un programa en C
3: que leia archivos.
```

Y en la consola se muestra:

```output
Líneas numeradas: 3
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    FILE *entrada = fopen("texto.txt", "r");
    FILE *salida = fopen("numerado.txt", "w");
    if (entrada == NULL || salida == NULL) {
        printf("Error al abrir los archivos\n");
        return 1;
    }

    fclose(entrada);
    fclose(salida);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    FILE *entrada = fopen("texto.txt", "r");
    FILE *salida = fopen("numerado.txt", "w");
    if (entrada == NULL || salida == NULL) {
        printf("Error al abrir los archivos\n");
        return 1;
    }
    char linea[201];
    int n = 0;
    while (fgets(linea, sizeof(linea), entrada) != NULL) {
        n++;
        fprintf(salida, "%d: %s", n, linea);
    }
    fclose(entrada);
    fclose(salida);
    printf("Líneas numeradas: %d\n", n);
    return 0;
}
```

<!-- explicacion -->
`fgets` devuelve `NULL` cuando ya no quedan líneas, así que sirve directamente como condición del ciclo. Cada línea leída conserva su `\n` del final, por eso el formato de `fprintf` termina en `%s` y no agrega otro salto: si lo hiciera, el archivo quedaría con una línea vacía entre cada par.

<!-- pasos -->
1. Lee una línea de la entrada y repite mientras queden.
2. Suma uno al contador.
3. Escribe en la salida el número, los dos puntos, un espacio y la línea.
4. Cierra los archivos y muestra cuántas fueron.

<!-- ojo -->
La línea que lees ya trae su propio salto de línea.

<!-- pregunta -->
```quiz
question: Lees cada línea con fgets y, al escribirla, agregas otro salto de línea. ¿Cómo queda el archivo?
options:
  - Igual que en el ejemplo
  - Con una línea vacía después de cada una
  - Con todo en una sola línea
answer: 1
explain: La línea leída ya termina con un salto. El que agregas es el segundo.
```
