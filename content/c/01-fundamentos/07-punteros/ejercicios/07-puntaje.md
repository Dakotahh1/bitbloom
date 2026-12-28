---
title: Puntaje de un videojuego
difficulty: media
minutes: 12
tags:
  - punteros
  - switch
summary: Lleva el puntaje y las vidas de un juego con una función que los modifica a través de punteros.
hints:
  - La función recibe el evento y las direcciones de puntos y vidas. Dentro, un switch decide qué cambiar.
  - text: En main, repite mientras queden vidas. Lee el evento con " %c" y, si es F, termina el ciclo con break.
    after: 2
  - text: Al salir del ciclo, si las vidas llegaron a 0 el mensaje es distinto. Revísalo con un if.
    after: 3
tests:
  - in: M M E S M F
    out: |
      Puntos: 80
      Vidas: 2
  - in: E M E E M M F
    out: |
      Te quedaste sin vidas
      Puntos: 10
  - in: F
    hidden: true
    out: |
      Puntos: 0
      Vidas: 3
  - in: V V E S F
    hidden: true
    out: |
      Puntos: 50
      Vidas: 4
  - in: E E V E E M F
    hidden: true
    out: |
      Te quedaste sin vidas
      Puntos: 0
---

En un juego, el personaje parte con 0 puntos y 3 vidas. Cada evento cambia su estado:

| Evento | Efecto |
| --- | --- |
| `M` | una moneda: suma 10 puntos |
| `S` | una estrella: suma 50 puntos |
| `E` | un enemigo: resta una vida |
| `V` | una vida extra: suma una vida |

Escribe la función `void registrar(char evento, int *puntos, int *vidas)`, que aplica un evento. En `main`, lee los eventos hasta encontrar `F`. Si el personaje se queda sin vidas, el juego termina ahí, aunque queden eventos: muestra `Te quedaste sin vidas` y los puntos. Si llega a la `F` con vidas, muestra los puntos y las vidas.

Con la entrada `M M E S M F`:

```output
Puntos: 80
Vidas: 2
```

<!-- plantilla -->
```c
#include <stdio.h>

void registrar(char evento, int *puntos, int *vidas) {

}

int main(void) {
    int puntos = 0, vidas = 3;
    char evento;

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

void registrar(char evento, int *puntos, int *vidas) {
    switch (evento) {
        case 'M':
            *puntos += 10;
            break;
        case 'S':
            *puntos += 50;
            break;
        case 'E':
            *vidas -= 1;
            break;
        case 'V':
            *vidas += 1;
            break;
    }
}

int main(void) {
    int puntos = 0, vidas = 3;
    char evento;
    while (vidas > 0) {
        scanf(" %c", &evento);
        if (evento == 'F') {
            break;
        }
        registrar(evento, &puntos, &vidas);
    }
    if (vidas == 0) {
        printf("Te quedaste sin vidas\n");
        printf("Puntos: %d\n", puntos);
    } else {
        printf("Puntos: %d\n", puntos);
        printf("Vidas: %d\n", vidas);
    }
    return 0;
}
```

<!-- explicacion -->
`registrar` cambia dos variables de `main` a la vez, algo que no se puede hacer con un solo `return`. El ciclo tiene dos formas de terminar: la condición `vidas > 0` lo corta cuando el personaje pierde, y el `break` cuando llega la `F`. Por eso, al salir, hay que mirar las vidas para saber cuál de las dos ocurrió.

<!-- pasos -->
1. En la función, según la letra del evento, cambia los puntos o las vidas apuntadas.
2. En la función principal, parte con 0 puntos y 3 vidas.
3. Repite mientras queden vidas: lee un evento, termina si es el de cierre y, si no, regístralo.
4. Al salir del ciclo, revisa por qué terminó y muestra lo que corresponde.

<!-- ojo -->
Cuando se acaban las vidas, los eventos que quedan ya no cuentan.
