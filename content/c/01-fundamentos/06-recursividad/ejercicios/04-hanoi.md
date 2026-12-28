---
title: Torres de Hanoi
difficulty: dificil
minutes: 20
tags:
  - recursividad
summary: Muestra los movimientos para pasar n discos de una torre a otra siguiendo las reglas de Hanoi.
hints:
  - 'Para mover n discos de A a C usando B: primero mueve n - 1 discos de A a B, después el disco más grande de A a C, y al final los n - 1 discos de B a C.'
  - text: El caso base es un solo disco, que se mueve directo. También puedes usar n == 0 como caso base sin hacer nada.
    after: 2
  - text: 'La función recibe cuatro parámetros: la cantidad de discos y los nombres de las torres de origen, auxiliar y destino, como char. Devuelve los movimientos de la primera pila, más uno, más los de la segunda.'
    after: 3
tests:
  - in: '2'
    out: |
      Disco 1 de A a B
      Disco 2 de A a C
      Disco 1 de B a C
      Movimientos: 3
  - in: '3'
    out: |
      Disco 1 de A a C
      Disco 2 de A a B
      Disco 1 de C a B
      Disco 3 de A a C
      Disco 1 de B a A
      Disco 2 de B a C
      Disco 1 de A a C
      Movimientos: 7
  - in: '1'
    hidden: true
    out: |
      Disco 1 de A a C
      Movimientos: 1
  - in: '4'
    hidden: true
    out: |
      Disco 1 de A a B
      Disco 2 de A a C
      Disco 1 de B a C
      Disco 3 de A a B
      Disco 1 de C a A
      Disco 2 de C a B
      Disco 1 de A a B
      Disco 4 de A a C
      Disco 1 de B a C
      Disco 2 de B a A
      Disco 1 de C a A
      Disco 3 de B a C
      Disco 1 de A a B
      Disco 2 de A a C
      Disco 1 de B a C
      Movimientos: 15
---

Hay tres torres, A, B y C. En la torre A hay `n` discos de distinto tamaño, apilados del más grande (abajo) al más chico (arriba). Hay que pasarlos todos a la torre C cumpliendo dos reglas:

- Solo se mueve un disco a la vez, el de más arriba de una torre.
- Nunca puede quedar un disco grande sobre uno más chico.

Escribe la función recursiva `int hanoi(int n, char origen, char auxiliar, char destino)`, que muestra cada movimiento en orden y devuelve cuántos hizo.

Lee `n` (entre 1 y 10), llama a la función y muestra al final la cantidad total de movimientos. Los discos se numeran desde 1 (el más chico).

Con la entrada `2`:

```output
Disco 1 de A a B
Disco 2 de A a C
Disco 1 de B a C
Movimientos: 3
```

<!-- plantilla -->
```c
#include <stdio.h>

int hanoi(int n, char origen, char auxiliar, char destino) {

}

int main(void) {
    int n;
    scanf("%d", &n);
    int movimientos = hanoi(n, 'A', 'B', 'C');
    printf("Movimientos: %d\n", movimientos);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int hanoi(int n, char origen, char auxiliar, char destino) {
    if (n == 0) {
        return 0;
    }
    int antes = hanoi(n - 1, origen, destino, auxiliar);
    printf("Disco %d de %c a %c\n", n, origen, destino);
    int despues = hanoi(n - 1, auxiliar, origen, destino);
    return antes + 1 + despues;
}

int main(void) {
    int n;
    scanf("%d", &n);
    int movimientos = hanoi(n, 'A', 'B', 'C');
    printf("Movimientos: %d\n", movimientos);
    return 0;
}
```

<!-- explicacion -->
La idea recursiva resuelve todo: para mover `n` discos, mueves los `n - 1` de arriba a la torre auxiliar, mueves el más grande a su destino y vuelves a poner los `n - 1` encima. Cada paso usa el mismo procedimiento con un disco menos. Cada llamada devuelve los movimientos que hizo: los de la primera pila, el del disco grande y los de la segunda. La cantidad total siempre es 2 elevado a `n`, menos 1.

<!-- pasos -->
1. Si no quedan discos, no hay nada que mover y la cuenta es cero.
2. Para mover una pila, pasa primero todos los discos menos el de más abajo a la torre auxiliar.
3. Mueve el disco grande a su destino y muestra el movimiento.
4. Pasa la pila que quedó en la auxiliar encima del disco grande.
5. Devuelve los movimientos de las dos pilas más el del disco grande.

<!-- ojo -->
En cada llamada las torres cambian de papel: la que antes era el destino puede ser ahora la auxiliar.

<!-- pregunta -->
```quiz
question: Con 3 discos, ¿a qué torre va primero el disco 1?
options:
  - A la B
  - A la C
answer: 1
explain: Los discos 1 y 2 tienen que quedar en la B para liberar el 3. Para que el 2 llegue a la B, el 1 espera en la C.
```
