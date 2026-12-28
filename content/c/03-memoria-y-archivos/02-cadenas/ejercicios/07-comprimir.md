---
title: Comprimir repeticiones
difficulty: media
minutes: 15
tags:
  - cadenas
  - construir cadenas
summary: Comprime una palabra reemplazando cada grupo de letras iguales seguidas por la letra y su cantidad.
hints:
  - Recorre la palabra por grupos. Un segundo índice avanza mientras la letra siga siendo la misma.
  - text: Escribe la letra y después su cantidad en otro arreglo de char. Como la cantidad es una sola cifra, el carácter es '0' + cantidad.
    after: 2
  - text: No olvides poner '\0' al final de la cadena comprimida. Después compara los largos con strlen.
    after: 3
tests:
  - in: aaabccdddd
    out: |
      a3b1c2d4
      Caracteres ahorrados: 2
  - in: abc
    out: |
      a1b1c1
      No conviene comprimir
  - in: zzzzzzzzz
    hidden: true
    out: |
      z9
      Caracteres ahorrados: 7
  - in: aabb
    hidden: true
    out: |
      a2b2
      No conviene comprimir
  - in: x
    hidden: true
    out: |
      x1
      No conviene comprimir
  - in: aaa
    hidden: true
    out: |
      a3
      Caracteres ahorrados: 1
---

Una forma simple de comprimir texto es reemplazar cada grupo de letras iguales seguidas por la letra y la cantidad de veces que se repite. Así, `aaabccdddd` se vuelve `a3b1c2d4`.

Lee una palabra de hasta 100 letras, en la que ninguna letra se repite más de 9 veces seguidas, y muestra su versión comprimida. Después, si la comprimida es más corta, muestra cuántos caracteres se ahorran; si no, muestra `No conviene comprimir`.

Con la entrada `aaabccdddd`:

```output
a3b1c2d4
Caracteres ahorrados: 2
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char palabra[101];
    char comprimida[201];
    scanf("%100s", palabra);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char palabra[101];
    char comprimida[201];
    scanf("%100s", palabra);
    int k = 0;
    int i = 0;
    while (palabra[i] != '\0') {
        int j = i;
        while (palabra[j] == palabra[i]) {
            j++;
        }
        comprimida[k] = palabra[i];
        comprimida[k + 1] = '0' + (j - i);
        k += 2;
        i = j;
    }
    comprimida[k] = '\0';
    printf("%s\n", comprimida);
    int largo = strlen(palabra);
    int nuevo = strlen(comprimida);
    if (nuevo < largo) {
        printf("Caracteres ahorrados: %d\n", largo - nuevo);
    } else {
        printf("No conviene comprimir\n");
    }
    return 0;
}
```

<!-- explicacion -->
El `while` interno se detiene solo al llegar a una letra distinta, y el `'\0'` del final también cuenta como distinto, así que nunca se sale de la palabra. Los dígitos son caracteres consecutivos en la tabla, por eso `'0' + 3` es el carácter `'3'`. La cadena comprimida se arma a mano, de a dos caracteres por grupo, y recién el `'\0'` final la convierte en una cadena que `printf` y `strlen` pueden usar.

<!-- pasos -->
1. Parte en una letra y avanza mientras la siguiente sea la misma.
2. Escribe en el otro arreglo la letra y cuántas veces salió, convertida en carácter.
3. Sigue desde la primera letra distinta, hasta el final de la palabra.
4. Cierra el texto nuevo con el carácter nulo y muéstralo.
5. Compara los dos largos para elegir el segundo mensaje.

<!-- ojo -->
Una letra que aparece sola también lleva su cantidad.
