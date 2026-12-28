---
title: Frases palíndromas
difficulty: media
minutes: 12
tags:
  - cadenas
  - ctype
summary: Revisa si una frase se lee igual al derecho y al revés, ignorando espacios y mayúsculas.
hints:
  - Primero arma una cadena limpia, con solo las letras de la frase y en minúscula.
  - text: Después compara el primer carácter con el último, el segundo con el penúltimo, y así hasta llegar al centro.
    after: 2
tests:
  - in: Anita lava la tina
    out: |
      Es palíndromo
  - in: Hola mundo
    out: |
      No es palíndromo
  - in: Oso
    hidden: true
    out: |
      Es palíndromo
  - in: Ana lleva al oso la avellana
    hidden: true
    out: |
      Es palíndromo
  - in: abca
    hidden: true
    out: |
      No es palíndromo
---

Una frase palíndroma se lee igual de izquierda a derecha que de derecha a izquierda si se ignoran los espacios y las mayúsculas, como "Anita lava la tina".

Lee una línea (máximo 200 caracteres, solo letras sin tildes y espacios) y muestra `Es palíndromo` o `No es palíndromo`.

Con la entrada `Anita lava la tina`:

```output
Es palíndromo
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char linea[201];
    fgets(linea, sizeof(linea), stdin);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char linea[201], limpia[201];
    fgets(linea, sizeof(linea), stdin);

    int n = 0;
    for (int i = 0; linea[i] != '\0'; i++) {
        if (isalpha(linea[i])) {
            limpia[n] = tolower(linea[i]);
            n++;
        }
    }
    limpia[n] = '\0';

    int esPalindromo = 1;
    for (int i = 0; i < n / 2; i++) {
        if (limpia[i] != limpia[n - 1 - i]) {
            esPalindromo = 0;
            break;
        }
    }

    if (esPalindromo) {
        printf("Es palíndromo\n");
    } else {
        printf("No es palíndromo\n");
    }
    return 0;
}
```

<!-- explicacion -->
Separar el problema en dos pasos lo simplifica: primero normalizar el texto y después compararlo. Al copiar solo las letras, los espacios y el `'\n'` final desaparecen solos. Basta con recorrer hasta la mitad, porque cada comparación revisa dos posiciones a la vez.

<!-- pasos -->
1. Copia en otro arreglo solo las letras, en minúscula, y ciérralo con el carácter nulo.
2. Compara la primera con la última, la segunda con la penúltima, y así hasta la mitad.
3. Si alguna pareja no coincide, no es palíndromo.
4. Muestra el mensaje que corresponde.

<!-- ojo -->
Los espacios no cuentan, y una mayúscula vale igual que su minúscula.
