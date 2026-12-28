---
title: Horario con tabulaciones
difficulty: facil
minutes: 6
tags:
  - printf
  - escape
summary: Muestra un horario en columnas separadas por tabulaciones.
hints:
  - Dentro de las comillas, \t produce una tabulación.
  - text: Son cuatro líneas y cada una lleva dos tabulaciones, una entre cada par de columnas.
    after: 2
tests:
  - in: ''
    out: "Día\tRamo\tSala\nLunes\tCálculo\tA-12\nMartes\tFísica\tB-03\nJueves\tQuímica\tLab 2\n"
---

Un horario se lee mejor cuando sus columnas quedan alineadas. Muestra este horario separando las columnas con **una tabulación** (`\t`), no con espacios.

```output
Día	Ramo	Sala
Lunes	Cálculo	A-12
Martes	Física	B-03
Jueves	Química	Lab 2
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
    printf("Día\tRamo\tSala\n");
    printf("Lunes\tCálculo\tA-12\n");
    printf("Martes\tFísica\tB-03\n");
    printf("Jueves\tQuímica\tLab 2\n");
    return 0;
}
```

<!-- explicacion -->
La tabulación avanza hasta la siguiente columna fija de la consola, por eso los textos quedan alineados aunque tengan largos distintos. Si usaras espacios, tendrías que contar cuántos poner en cada línea; con `\t` basta uno entre cada par de columnas.

<!-- pasos -->
1. Escribe la línea de los títulos y pon una tabulación entre una columna y la siguiente.
2. Repite lo mismo para cada día: día, ramo y sala.
3. Termina cada línea con un salto.

<!-- ojo -->
La separación entre columnas es una tabulación. Con espacios se ve parecido, pero no es lo mismo.

<!-- pregunta -->
```quiz
question: ¿Qué va entre Lunes y Cálculo?
options:
  - Varios espacios, hasta que las columnas queden derechas
  - Una sola tabulación
  - Una tabulación y un espacio
answer: 1
explain: "El enunciado pide una tabulación entre columnas: es ella la que alinea el texto."
```
