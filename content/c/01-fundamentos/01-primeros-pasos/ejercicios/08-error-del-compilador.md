---
title: El mensaje del compilador
difficulty: dificil
minutes: 10
tags:
  - printf
  - escape
summary: Reproduce un mensaje de error del compilador, con comillas, barras y espacios exactos.
hints:
  - La segunda línea contiene comillas y una barra que se deben ver en pantalla. Escríbelas como \" y \\.
  - text: Para que se vea \n tal cual, escribe \\n dentro de las comillas.
    after: 2
  - text: Las dos últimas líneas tienen 20 espacios antes del símbolo. Cuéntalos con cuidado.
    after: 3
tests:
  - in: ''
    out: |
      main.c:4:21: error: expected ';' after expression
          printf("Hola\n")
                          ^
                          ;
---

Cuando falta un punto y coma, el compilador muestra un mensaje como este. Escribe un programa que lo muestre igual, carácter por carácter.

La segunda línea empieza con 4 espacios. La flecha `^` y el `;` de abajo están en la columna 21, justo después del paréntesis: van después de 20 espacios.

```output
main.c:4:21: error: expected ';' after expression
    printf("Hola\n")
                    ^
                    ;
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    printf("main.c:4:21: error: expected ';' after expression\n");
    printf("    printf(\"Hola\\n\")\n");
    printf("                    ^\n");
    printf("                    ;\n");
    return 0;
}
```

<!-- explicacion -->
Las comillas simples de `';'` no necesitan escape dentro de un texto con comillas dobles. En la segunda línea, cada `\"` muestra una comilla y `\\n` muestra los caracteres `\` y `n`, sin saltar de línea. Las dos últimas solo piden la cantidad exacta de espacios: `printf("Hola\n")` mide 16 caracteres y va después de 4 espacios, así que el símbolo cae en la columna 21.

<!-- pasos -->
1. Escribe la primera línea tal cual: solo lleva letras, números y signos normales.
2. En la segunda, pon los 4 espacios del principio y usa secuencias de escape para las comillas y para la barra que se ve.
3. En la tercera y la cuarta, pon 20 espacios y después el signo que corresponde.
4. Revisa que la flecha quede justo después del paréntesis de más arriba.

<!-- ojo -->
La segunda línea muestra una instrucción escrita: ahí la barra y la letra n se ven, no hacen un salto.

<!-- pregunta -->
```quiz
question: ¿Cuántos espacios van antes de la flecha?
options:
  - "4"
  - "20"
  - "21"
answer: 1
explain: Está en la columna 21, así que antes van 20 espacios. El punto y coma de abajo queda en la misma columna.
```
