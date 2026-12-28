---
title: Leer y escribir archivos
minutes: 15
---

Cuando un programa termina, sus variables desaparecen. Para que los datos sobrevivan, o para trabajar con datos que ya existen, se usan **archivos**. En C, un archivo se maneja a través de un puntero de tipo `FILE *`.

## Abrir y cerrar

```c
FILE *f = fopen("datos.txt", "r");
if (f == NULL) {
    printf("No se pudo abrir el archivo\n");
    return 1;
}
// ... usar el archivo ...
fclose(f);
```

El segundo argumento de `fopen` es el **modo**:

| Modo | Para qué | Si el archivo no existe |
| --- | --- | --- |
| `"r"` | leer | `fopen` devuelve `NULL` |
| `"w"` | escribir desde cero (borra lo que había) | lo crea |
| `"a"` | agregar al final | lo crea |

> [!IMPORTANT]
> Revisa siempre que `fopen` no haya devuelto `NULL` antes de usar el archivo, y ciérralo con `fclose` al terminar. Lo que escribes puede quedar en memoria y no llegar al archivo hasta que lo cierras.

```pip
idea: Abrir un archivo puede fallar, y `fopen` lo avisa devolviendo `NULL`. Si no lo revisas, el programa se cae más adelante, al usar ese puntero.
question: Abres con "r" un archivo que no existe. ¿Qué pasa?
options:
  - Se crea vacío
  - fopen devuelve NULL
  - fopen devuelve 0 datos leídos
answer: 1
explain: Para leer, el archivo ya tiene que existir. Los que lo crean son los modos "w" y "a".
```

## Escribir con fprintf

`fprintf` es igual a `printf`, pero recibe primero el archivo donde escribir:

```c run
#include <stdio.h>

int main(void) {
    FILE *f = fopen("tabla.txt", "w");
    if (f == NULL) return 1;
    for (int i = 1; i <= 5; i++) {
        fprintf(f, "%d x 7 = %d\n", i, i * 7);
    }
    fclose(f);
    printf("Listo, revisa el archivo creado\n");
    return 0;
}
```

En Bitbloom, cada programa corre en su propia carpeta virtual. Los archivos que crea o modifica aparecen debajo de la salida, con su contenido, para que puedas revisarlos.

## Leer con fscanf

`fscanf` es como `scanf`, pero lee desde un archivo. Devuelve cuántos datos logró leer, y eso sirve para saber cuándo se acabó el archivo:

```c
int numero, suma = 0;
while (fscanf(f, "%d", &numero) == 1) {
    suma += numero;
}
```

El ciclo sigue mientras `fscanf` consiga leer un número. Al llegar al final devuelve `EOF` (un valor negativo), y el ciclo termina. Es la forma de leer un archivo cuando no sabes cuántos datos tiene.

Si cada línea tiene varios datos, comparas con la cantidad esperada:

```c
char nombre[30];
float nota;
while (fscanf(f, "%29s %f", nombre, &nota) == 2) {
    printf("%s: %.1f\n", nombre, nota);
}
```

```pip
idea: "`fscanf` devuelve cuántos datos logró leer. Compara ese número con los que esperabas y sabrás cuándo se acabó el archivo."
question: Cada línea tiene un nombre y dos notas. ¿Con qué número comparas lo que devuelve fscanf?
options:
  - "1"
  - "2"
  - "3"
answer: 2
explain: "Son tres datos por línea: el nombre y las dos notas."
```

## Leer línea por línea con fgets

Para procesar texto, `fgets` lee una línea completa. Devuelve `NULL` cuando no quedan líneas:

```c
char linea[200];
int numero = 0;
while (fgets(linea, sizeof(linea), f) != NULL) {
    numero++;
    printf("%d: %s", numero, linea);
}
```

La línea leída incluye el `'\n'` del final, por eso el `printf` de arriba no agrega uno.

## Un ejemplo completo

Este programa suma los montos de `ventas.txt`. Los ejemplos de las lecciones corren en una carpeta vacía, así que al ejecutarlo vas a ver el mensaje de error. Eso es justo lo que debe pasar cuando un archivo no existe: el programa avisa y termina en orden, en vez de fallar al usar un puntero `NULL`.

```c run error
#include <stdio.h>

int main(void) {
    FILE *f = fopen("ventas.txt", "r");
    if (f == NULL) {
        printf("No encontré ventas.txt\n");
        return 1;
    }
    int monto, total = 0;
    while (fscanf(f, "%d", &monto) == 1) {
        total += monto;
    }
    fclose(f);
    printf("Total: %d\n", total);
    return 0;
}
```

En los ejercicios de este tema, los archivos que necesitas ya están en la carpeta del ejercicio, y el enunciado te muestra qué contienen.

```quiz
question: ¿Qué pasa si abres con "w" un archivo que ya tiene datos?
options:
  - "Los datos nuevos se agregan al final"
  - "Se borra su contenido y se escribe desde cero"
  - "fopen devuelve NULL"
answer: 1
explain: "El modo w crea el archivo vacío, borrando lo que tuviera. Para agregar al final se usa el modo a."
```
