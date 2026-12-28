---
title: string.h y ctype.h
minutes: 12
---

Con las cadenas no funcionan los operadores de siempre. Si comparas con `==`, comparas las direcciones de los arreglos y no el texto. Y si asignas con `=` a un arreglo que ya declaraste, el programa ni siquiera compila. Para eso existen las funciones de `string.h`.

| Función | Hace |
| --- | --- |
| `strlen(s)` | largo de `s` |
| `strcpy(destino, origen)` | copia `origen` en `destino` |
| `strcat(destino, origen)` | agrega `origen` al final de `destino` |
| `strcmp(a, b)` | compara dos cadenas |
| `strchr(s, c)` | busca el carácter `c` en `s` y devuelve un puntero a su primera aparición, o `NULL` si no está |

```c run
#include <stdio.h>
#include <string.h>

int main(void) {
    char nombre[40];
    strcpy(nombre, "Ignacio");
    strcat(nombre, " Soto");
    printf("%s tiene %zu caracteres\n", nombre, strlen(nombre));

    if (strcmp(nombre, "Ignacio Soto") == 0) {
        printf("Son iguales\n");
    }
    return 0;
}
```

## Comparar con strcmp

`strcmp(a, b)` devuelve:

- `0` si las cadenas son iguales,
- un número negativo si `a` va antes que `b` en orden alfabético,
- un número positivo si `a` va después.

Es justo lo que necesita una función de comparación para `qsort`, así que ordenar nombres resulta muy directo. Ojo: compara según los códigos de los caracteres, así que las mayúsculas van antes que las minúsculas (`"Zapato"` va antes que `"auto"`).

```pip
idea: "`strcmp` devuelve 0 cuando los textos son iguales. Ese 0 no quiere decir falso: quiere decir que no hay diferencia."
question: ¿Cuándo entra el programa a un if (strcmp(a, b))?
options:
  - Cuando los textos son iguales
  - Cuando los textos son distintos
  - Siempre
answer: 1
explain: Con textos iguales devuelve 0, que en una condición es falso. Por eso conviene escribir strcmp(a, b) == 0.
```

> [!WARNING]
> `strcpy` y `strcat` no revisan si el destino tiene espacio suficiente. Si no lo tiene, escriben fuera del arreglo. Asegúrate de que el destino sea lo bastante grande.

## Analizar caracteres con ctype.h

`ctype.h` trae funciones para preguntar por un carácter o transformarlo:

| Función | Pregunta o hace |
| --- | --- |
| `isalpha(c)` | ¿es una letra? |
| `isdigit(c)` | ¿es un dígito? |
| `isspace(c)` | ¿es un espacio, tabulación o salto de línea? |
| `isupper(c)` / `islower(c)` | ¿es mayúscula? / ¿minúscula? |
| `toupper(c)` / `tolower(c)` | devuelve la versión en mayúscula / minúscula |

```c run
#include <stdio.h>
#include <ctype.h>

int main(void) {
    char texto[] = "Clave2025, segura?";
    int letras = 0, digitos = 0;
    for (int i = 0; texto[i] != '\0'; i++) {
        if (isalpha(texto[i])) letras++;
        if (isdigit(texto[i])) digitos++;
        texto[i] = toupper(texto[i]);
    }
    printf("%s\n", texto);
    printf("%d letras, %d dígitos\n", letras, digitos);
    return 0;
}
```

## De carácter a número

Los dígitos `'0'` a `'9'` tienen códigos seguidos. Por eso, para convertir un carácter dígito en su valor numérico basta restarle `'0'`: `'7' - '0'` vale `7`. Al revés, `3 + '0'` es el carácter `'3'`.

```pip
idea: "El carácter `'7'` no vale 7: es un símbolo con su propio código. Para obtener el número se le resta `'0'`."
question: ¿Cuánto vale '5' - '2'?
options:
  - "3"
  - "52"
  - "'3'"
answer: 0
explain: Los códigos de los dígitos son seguidos, así que entre dos de ellos hay la misma distancia que entre sus números.
```

> [!NOTE]
> Las letras con tilde y la ñ ocupan más de un `char` en el formato UTF-8 que usa Bitbloom, y `ctype.h` no las reconoce como letras. En los ejercicios de este tema, el texto viene sin tildes. Si tu programa puede recibirlas, escribe `isalpha((unsigned char)c)`: estas funciones no aceptan un `char` negativo, y los de las tildes lo son.

```quiz
question: ¿Qué devuelve strcmp("pera", "pera")?
options:
  - "1"
  - "0"
  - "4"
answer: 1
explain: "strcmp devuelve 0 cuando las dos cadenas son iguales."
```
