---
title: Cifrado César
difficulty: media
minutes: 15
tags:
  - cadenas
  - aritmética de caracteres
summary: Cifra un mensaje desplazando cada letra k posiciones en el alfabeto.
hints:
  - Para una minúscula c, su posición en el alfabeto es c - 'a', un número de 0 a 25.
  - text: La letra cifrada es 'a' + (posición + k) % 26. Para mayúsculas, lo mismo con 'A'.
    after: 2
  - text: Los caracteres que no son letras se copian sin cambios. Recuerda quitar el '\n' que deja fgets o simplemente no modificarlo.
    after: 3
tests:
  - in: |-
      3
      Hola Mundo
    out: |
      Krod Pxqgr
  - in: |-
      1
      zZ az
    out: |
      aA ba
  - in: |-
      13
      Programar en C, version 2
    hidden: true
    out: |
      Cebtenzne ra P, irefvba 2
  - in: |-
      25
      abc XYZ
    hidden: true
    out: |
      zab WXY
---

El cifrado César reemplaza cada letra por la que está `k` posiciones más adelante en el alfabeto inglés (26 letras). Si se pasa de la `z`, vuelve a empezar desde la `a`. Con `k = 3`, la `a` se convierte en `d`, la `x` en `a` y la `z` en `c`. Las mayúsculas siguen siendo mayúsculas y lo que no es letra no cambia.

Lee `k` (entre 1 y 25) en la primera línea y el mensaje en la segunda (máximo 200 caracteres, sin tildes ni ñ). Muestra el mensaje cifrado.

Con la entrada:

```
3
Hola Mundo
```

La salida es:

```output
Krod Pxqgr
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    int k;
    char mensaje[201];
    scanf("%d", &k);
    while (getchar() != '\n');
    fgets(mensaje, sizeof(mensaje), stdin);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

char cifrar(char c, int k) {
    if (islower(c)) {
        return 'a' + (c - 'a' + k) % 26;
    }
    if (isupper(c)) {
        return 'A' + (c - 'A' + k) % 26;
    }
    return c;
}

int main(void) {
    int k;
    char mensaje[201];
    scanf("%d", &k);
    while (getchar() != '\n');
    fgets(mensaje, sizeof(mensaje), stdin);
    mensaje[strcspn(mensaje, "\n")] = '\0';

    for (int i = 0; mensaje[i] != '\0'; i++) {
        mensaje[i] = cifrar(mensaje[i], k);
    }
    printf("%s\n", mensaje);
    return 0;
}
```

<!-- explicacion -->
Restar `'a'` convierte la letra en un número de 0 a 25, el módulo 26 hace que la cuenta dé la vuelta al llegar al final y sumar `'a'` la vuelve a convertir en letra. La línea `while (getchar() != '\n');` descarta el Enter que quedó después de leer `k`, para que `fgets` lea el mensaje y no una línea vacía.

<!-- pasos -->
1. Recorre el mensaje y mira qué es cada carácter: minúscula, mayúscula u otra cosa.
2. Si es letra, averigua su lugar en el alfabeto, contando desde cero.
3. Súmale el desplazamiento y usa el resto al dividir por 26, para volver al comienzo si se pasa.
4. Convierte ese lugar otra vez en letra, desde la a o desde la A.
5. Lo que no es letra queda igual.

<!-- ojo -->
Las mayúsculas siguen siendo mayúsculas, y los espacios y los signos no cambian.
