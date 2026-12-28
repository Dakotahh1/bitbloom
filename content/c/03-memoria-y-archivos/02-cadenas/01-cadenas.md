---
title: Texto como arreglo de caracteres
minutes: 14
---

C no tiene un tipo especial para el texto. Una **cadena** es un arreglo de `char` que termina con un carácter especial, el `'\0'` (carácter nulo), que marca dónde se acaba el texto.

```c run
#include <stdio.h>

int main(void) {
    char saludo[10] = "Hola";

    printf("%s\n", saludo);
    for (int i = 0; saludo[i] != '\0'; i++) {
        printf("Posición %d: %c\n", i, saludo[i]);
    }
    return 0;
}
```

En memoria, `saludo` queda así: `'H' 'o' 'l' 'a' '\0'` y cinco casillas sin usar. El `'\0'` lo agrega C automáticamente cuando escribes un texto entre comillas dobles.

```pip
idea: El texto termina donde está el `'\0'`, no donde termina el arreglo. Por eso se recorre hasta encontrarlo.
question: Guardas "sol" en un arreglo de 10 caracteres. ¿Cuántas letras visita un ciclo que avanza hasta el '\0'?
options:
  - "3"
  - "4"
  - "10"
answer: 0
explain: Se detiene al llegar al '\0', que está justo después de la l. Las casillas que sobran no se visitan.
```

> [!IMPORTANT]
> Una cadena siempre necesita una casilla extra para el `'\0'`. Para guardar una palabra de 8 letras, el arreglo debe tener al menos 9.

## Recorrer una cadena

No hace falta saber el largo de antemano: se avanza hasta encontrar el `'\0'`. Este es el patrón básico para contar, buscar o transformar caracteres:

```c run
#include <stdio.h>

int main(void) {
    char palabra[] = "programacion";
    int letrasA = 0;
    for (int i = 0; palabra[i] != '\0'; i++) {
        if (palabra[i] == 'a') {
            letrasA++;
        }
    }
    printf("La palabra tiene %d letras a\n", letrasA);
    return 0;
}
```

Si declaras `char palabra[] = "..."` sin tamaño, C usa el justo: el largo del texto más uno.

## Leer texto

`scanf("%19s", nombre)` lee **una sola palabra**: se detiene en el primer espacio. Fíjate que no lleva `&`, porque el nombre de un arreglo ya es una dirección.

El 19 es la cantidad máxima de letras que se leen para un `char nombre[20]`: siempre una menos que el tamaño, para dejar lugar al `'\0'`. Si escribes `%s` sin número, una palabra más larga que el arreglo se guarda fuera de él.

Para leer una línea completa, con espacios, se usa `fgets`:

```c run
#include <stdio.h>
#include <string.h>

int main(void) {
    char frase[100];
    printf("Escribe una frase: ");
    fgets(frase, sizeof(frase), stdin);
    frase[strcspn(frase, "\n")] = '\0';
    printf("Leí: [%s]\n", frase);
    return 0;
}
```

- `fgets(destino, tamaño, stdin)` lee hasta el fin de línea o hasta llenar el arreglo, así que nunca se pasa del tamaño.
- `fgets` guarda también el salto de línea `'\n'` del final. La línea con `strcspn` lo busca y lo reemplaza por `'\0'`.

> [!WARNING]
> Si antes de `fgets` usaste `scanf("%d", ...)`, el Enter de esa línea queda pendiente y `fgets` lo lee como una línea vacía. Para evitarlo, escribe `getchar();` después del `scanf`: lee ese Enter y lo descarta. También puedes usar `fgets` para todo.

## El largo con strlen

`strlen` (de `string.h`) cuenta los caracteres antes del `'\0'`:

```c
char nombre[50] = "Catalina";
printf("%zu\n", strlen(nombre));   // 8, no 50
```

`strlen` devuelve un tipo `size_t`, que se muestra con `%zu`. Si lo guardas en un `int`, se muestra con `%d` como siempre.

```pip
idea: "`fgets` guarda también el Enter del final. Quítalo antes de medir el texto o de compararlo."
question: Escribes hola, lo lees con fgets y no quitas el Enter. ¿Cuánto da strlen?
options:
  - "4"
  - "5"
  - "6"
answer: 1
explain: Son las cuatro letras más el salto de línea. El '\0' no se cuenta.
```

```quiz
question: ¿Cuántos char ocupa como mínimo la cadena "casa"?
options:
  - "4"
  - "5"
  - "8"
answer: 1
explain: "Cuatro letras más el carácter nulo '\\0' que marca el final: 5."
```
