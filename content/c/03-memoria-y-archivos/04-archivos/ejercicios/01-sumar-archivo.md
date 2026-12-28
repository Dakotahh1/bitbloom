---
title: Sumar un archivo
difficulty: facil
minutes: 8
tags:
  - archivos
  - fscanf
summary: Lee todos los números de un archivo, sin saber cuántos son, y muestra su suma y su promedio.
hints:
  - Abre numeros.txt en modo "r" y revisa que no sea NULL.
  - text: Lee con while (fscanf(f, "%d", &x) == 1), contando y sumando en cada vuelta.
    after: 2
tests:
  - files:
      numeros.txt: |
        12 7 30
        5
        46
    out: |
      Cantidad: 5
      Suma: 100
      Promedio: 20.00
  - files:
      numeros.txt: |
        100
    out: |
      Cantidad: 1
      Suma: 100
      Promedio: 100.00
  - files:
      numeros.txt: |
        -3 8 -1 0 9 2 4 -6 1 5 7 3
    hidden: true
    out: |
      Cantidad: 12
      Suma: 29
      Promedio: 2.42
  - files:
      numeros.txt: ''
    hidden: true
    out: |
      Cantidad: 0
---

En la carpeta del ejercicio hay un archivo llamado `numeros.txt` con números enteros separados por espacios o saltos de línea. No se sabe cuántos son. Por ejemplo:

```
12 7 30
5
46
```

Muestra cuántos números tiene, su suma y su promedio con dos decimales. Si el archivo está vacío, muestra `Cantidad: 0` y nada más.

Para el archivo de arriba:

```output
Cantidad: 5
Suma: 100
Promedio: 20.00
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    FILE *f = fopen("numeros.txt", "r");
    if (f == NULL) {
        printf("No se pudo abrir numeros.txt\n");
        return 1;
    }

    fclose(f);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    FILE *f = fopen("numeros.txt", "r");
    if (f == NULL) {
        printf("No se pudo abrir numeros.txt\n");
        return 1;
    }

    int x, cantidad = 0, suma = 0;
    while (fscanf(f, "%d", &x) == 1) {
        cantidad++;
        suma += x;
    }
    fclose(f);

    printf("Cantidad: %d\n", cantidad);
    if (cantidad > 0) {
        printf("Suma: %d\n", suma);
        printf("Promedio: %.2f\n", (float)suma / cantidad);
    }
    return 0;
}
```

<!-- explicacion -->
A `fscanf` no le importa si los números están separados por espacios o por saltos de línea: ambos cuentan como separadores. El ciclo termina cuando ya no puede leer un número, sin necesidad de saber de antemano cuántos hay.

<!-- pasos -->
1. Lee un número del archivo y repite mientras la lectura resulte.
2. En cada vuelta, cuéntalo y súmalo.
3. Cierra el archivo y muestra la cantidad.
4. Si hubo al menos uno, muestra la suma y el promedio.

<!-- ojo -->
El archivo puede estar vacío, y el promedio lleva decimales.

<!-- pregunta -->
```quiz
question: ¿Qué se muestra si numeros.txt está vacío?
options:
  - Nada
  - "Solo Cantidad: 0"
  - "Cantidad: 0, Suma: 0 y Promedio: 0.00"
answer: 1
explain: Sin números no hay promedio que calcular, así que las otras dos líneas no salen.
```
