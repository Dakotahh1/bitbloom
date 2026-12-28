---
title: El programa adivina
difficulty: dificil
minutes: 15
tags:
  - while
  - búsqueda
summary: El programa adivina un número del 1 al 100 partiendo el rango por la mitad en cada intento.
hints:
  - Guarda el rango posible en dos variables, menor y mayor, que parten en 1 y 100.
  - text: En cada intento, prueba con el número del medio, (menor + mayor) / 2. Lee la respuesta con " %c" para saltarte los espacios y saltos de línea.
    after: 2
  - text: Si la respuesta es >, el número está por encima del intento, así que menor pasa a ser intento + 1. Si es <, mayor pasa a ser intento - 1.
    after: 3
tests:
  - in: < > =
    out: |
      Intento 1: 50
      Intento 2: 25
      Intento 3: 37
      Lo encontré en el intento 3
  - in: '> > > > > > ='
    out: |
      Intento 1: 50
      Intento 2: 75
      Intento 3: 88
      Intento 4: 94
      Intento 5: 97
      Intento 6: 99
      Intento 7: 100
      Lo encontré en el intento 7
  - in: '='
    hidden: true
    out: |
      Intento 1: 50
      Lo encontré en el intento 1
  - in: < < < < < =
    hidden: true
    out: |
      Intento 1: 50
      Intento 2: 25
      Intento 3: 12
      Intento 4: 6
      Intento 5: 3
      Intento 6: 1
      Lo encontré en el intento 6
  - in: '> < > < < ='
    hidden: true
    out: |
      Intento 1: 50
      Intento 2: 75
      Intento 3: 62
      Intento 4: 68
      Intento 5: 65
      Intento 6: 63
      Lo encontré en el intento 6
---

Alguien piensa un número del 1 al 100 y el programa trata de adivinarlo. En cada intento, el programa prueba con el número que está justo al medio del rango que todavía es posible, y lee la respuesta:

- `>` si el número pensado es mayor que el intento,
- `<` si es menor,
- `=` si acertó.

Con cada respuesta, el rango se achica a la mitad. Muestra cada intento y, al acertar, en qué intento lo encontró. El número del medio es `(menor + mayor) / 2`, con división entera. Las respuestas siempre son coherentes y terminan con `=`.

Si el número pensado es 37, las respuestas son `< > =` y la salida es:

```output
Intento 1: 50
Intento 2: 25
Intento 3: 37
Lo encontré en el intento 3
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int menor = 1, mayor = 100;
    char respuesta;

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int menor = 1, mayor = 100;
    char respuesta;
    int intentos = 0;
    int intento;
    do {
        intento = (menor + mayor) / 2;
        intentos++;
        printf("Intento %d: %d\n", intentos, intento);
        scanf(" %c", &respuesta);
        if (respuesta == '>') {
            menor = intento + 1;
        } else if (respuesta == '<') {
            mayor = intento - 1;
        }
    } while (respuesta != '=');
    printf("Lo encontré en el intento %d\n", intentos);
    return 0;
}
```

<!-- explicacion -->
Cada respuesta descarta la mitad del rango: si el número es mayor que el intento, nada desde `menor` hasta el intento puede ser la respuesta, así que `menor` salta a `intento + 1`. Por eso nunca hacen falta más de 7 intentos para 100 números. El espacio en `" %c"` hace que `scanf` ignore los espacios y saltos de línea entre respuestas. Esta misma idea es la búsqueda binaria que vas a ver con los arreglos.

<!-- pasos -->
1. Guarda los dos extremos del rango posible, que al principio son 1 y 100.
2. En cada vuelta calcula el número del medio, cuéntalo como intento y muéstralo.
3. Lee la respuesta y mueve uno de los extremos, dejando fuera el número que ya probaste.
4. Repite mientras la respuesta no sea el signo igual.
5. Muestra en qué intento lo encontró.

<!-- ojo -->
El número que falló ya no puede ser: el extremo nuevo queda justo después o justo antes de él.

<!-- pregunta -->
```quiz
question: El primer intento es 50 y la respuesta es >. ¿Cuál es el segundo?
options:
  - "75"
  - "76"
  - "51"
answer: 0
explain: Ahora el rango va de 51 a 100. La mitad de 151, con división entera, es 75.
```
