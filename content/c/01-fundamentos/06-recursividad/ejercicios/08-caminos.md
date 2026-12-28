---
title: Caminos en una cuadrícula
difficulty: dificil
minutes: 15
tags:
  - recursividad
  - conteo
summary: Cuenta de cuántas formas se puede cruzar una cuadrícula avanzando solo hacia la derecha o hacia abajo.
hints:
  - Si estás en la misma fila o en la misma columna que el destino, hay un único camino posible.
  - text: Desde cualquier otra esquina, el primer paso es hacia la derecha o hacia abajo. Los caminos totales son los que quedan después de cada uno de esos pasos, sumados.
    after: 2
  - text: 'Con f cuadras hacia abajo y c hacia la derecha: caminos(f, c) = caminos(f - 1, c) + caminos(f, c - 1), y vale 1 cuando f o c es 0.'
    after: 3
tests:
  - in: 2 2
    out: |
      Caminos posibles: 6
  - in: 1 5
    out: |
      Caminos posibles: 6
  - in: 0 7
    hidden: true
    out: |
      Caminos posibles: 1
  - in: 3 3
    hidden: true
    out: |
      Caminos posibles: 20
  - in: 10 10
    hidden: true
    out: |
      Caminos posibles: 184756
  - in: 4 6
    hidden: true
    out: |
      Caminos posibles: 210
---

Una ciudad tiene sus calles en cuadrícula. Para llegar a la biblioteca hay que avanzar `f` cuadras hacia abajo y `c` cuadras hacia la derecha, en cualquier orden, sin retroceder nunca. ¿Cuántos caminos distintos hay?

Escribe la función recursiva `int caminos(int f, int c)`, que cuenta esos caminos. Lee `f` y `c` (entre 0 y 10) y muestra el resultado.

Con la entrada `2 2` hay 6 caminos: por ejemplo, abajo-abajo-derecha-derecha o derecha-abajo-derecha-abajo.

```output
Caminos posibles: 6
```

<!-- plantilla -->
```c
#include <stdio.h>

int caminos(int f, int c) {

}

int main(void) {
    int f, c;
    scanf("%d %d", &f, &c);
    printf("Caminos posibles: %d\n", caminos(f, c));
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int caminos(int f, int c) {
    if (f == 0 || c == 0) {
        return 1;
    }
    return caminos(f - 1, c) + caminos(f, c - 1);
}

int main(void) {
    int f, c;
    scanf("%d %d", &f, &c);
    printf("Caminos posibles: %d\n", caminos(f, c));
    return 0;
}
```

<!-- explicacion -->
Todo camino empieza con un paso hacia abajo o con uno hacia la derecha, y esos dos grupos no se repiten entre sí. Por eso el total es la suma de los caminos que quedan después de cada primer paso, y cada uno de esos es el mismo problema con una cuadra menos. Cuando ya no quedan cuadras en una dirección, solo se puede seguir en línea recta: un único camino.

<!-- pasos -->
1. Piensa en el caso más simple: cuando solo queda avanzar en una dirección.
2. Si quedan cuadras en las dos, el primer paso puede ser hacia abajo o hacia la derecha.
3. Pide a la misma función cuántos caminos hay después de cada una de esas dos opciones.
4. Suma las dos cantidades.

<!-- ojo -->
Fíjate en el borde: piensa qué opciones quedan cuando ya no hay nada que avanzar en una dirección.

<!-- pregunta -->
```quiz
question: Si f es 0 y c es 5, ¿cuántos caminos hay?
options:
  - "0"
  - "1"
  - "5"
answer: 1
explain: Solo se puede avanzar hacia la derecha, así que hay un único camino.
```
