---
title: Tu primer programa en C
minutes: 8
---

Un programa en C es un archivo de texto con instrucciones. Antes de ejecutarlo, un **compilador** lo traduce a código que la máquina entiende. Si el compilador encuentra algo que no puede traducir, se detiene y te muestra un error con el número de línea. En Bitbloom usas Clang, el compilador de macOS, que también se usa en Linux y en Windows. Aquí corre dentro de tu navegador. Si en tu computador tienes otro, como GCC, los programas se escriben igual.

## La estructura mínima

Este es el programa más pequeño que muestra algo en pantalla. Pruébalo con el botón de ejecutar:

```c run
#include <stdio.h>

int main(void) {
    printf("Hola, mundo\n");
    return 0;
}
```

Vamos línea por línea:

- `#include <stdio.h>` trae las funciones de entrada y salida estándar. Sin esta línea, `printf` no existe para el compilador.
- `int main(void)` es donde empieza tu programa. Siempre se ejecuta primero la función `main`.
- Las llaves `{` y `}` encierran el cuerpo de `main`.
- `printf("Hola, mundo\n");` muestra el texto que va entre comillas.
- `return 0;` le avisa al sistema que el programa terminó bien.

> [!IMPORTANT]
> Cada instrucción termina en punto y coma. Olvidarlo es el error más común al empezar, y el compilador te lo va a decir así: `expected ';'`.

## Saltos de línea

`printf` no salta de línea por su cuenta. Para eso existe `\n`, que se escribe dentro de las comillas:

```c run
#include <stdio.h>

int main(void) {
    printf("Primera parte, ");
    printf("misma línea.\n");
    printf("Esta va abajo.\n");
    return 0;
}
```

```output
Primera parte, misma línea.
Esta va abajo.
```

```pip
idea: 'El salto de línea lo pones tú: sin `\n`, lo próximo que muestres sale pegado al texto anterior.'
question: Dos printf seguidos y ninguno lleva \n. ¿Dónde queda el segundo texto?
options:
  - En la misma línea, pegado al primero
  - En la línea de abajo
  - En la misma línea, separado por un espacio
answer: 0
explain: "printf no agrega nada por su cuenta: ni saltos ni espacios."
```

A `\n` se le llama **secuencia de escape**. Hay otras que vas a usar seguido:

| Secuencia | Qué muestra |
| --- | --- |
| `\n` | salto de línea |
| `\t` | tabulación |
| `\"` | comillas dobles |
| `\\` | una barra invertida |

## Comentarios

Un comentario es texto que el compilador ignora. Sirve para explicar el código a quien lo lea después, incluido tú en dos semanas.

```c
// Comentario de una línea

/* Comentario
   de varias líneas */
```

```quiz
question: ¿Qué muestra printf("A\nB");?
options:
  - "A\\nB en una sola línea"
  - "A y B en líneas distintas"
  - "Un error de compilación"
answer: 1
explain: "\\n es un salto de línea, así que B aparece en la línea siguiente."
```

> [!TIP]
> Cuando el compilador marque un error, empieza por la línea que indica. Si ahí todo se ve bien, revisa las de arriba: una llave `{` que nunca se cerró, por ejemplo, hace que el error aparezca recién al final del archivo.

```pip
idea: "Si aparecen varios errores, arregla primero el de más arriba y vuelve a ejecutar: muchas veces los demás eran consecuencia de ese."
```

