---
title: Pila y cola en un arreglo
minutes: 15
---

Los TDAs Pila y Cola no dicen cómo guardar los datos. Hasta ahora los usaste con nodos enlazados por dentro, pero también se pueden implementar con un arreglo. El arreglo no necesita un puntero por dato y sus casillas están juntas en memoria, lo que lo hace rápido de recorrer. A cambio, tiene una capacidad fija.

## Una pila en un arreglo

Basta con el arreglo y un número, `tope`, que cuenta cuántos datos hay. Los datos ocupan las casillas `0` a `tope - 1`, y el dato del tope de la pila está en la casilla `tope - 1`.

```text
push(5), push(8), push(3):

casilla:  0    1    2    3    4
datos:   [5]  [8]  [3]  [ ]  [ ]      tope = 3
                    ^
              tope de la pila
```

`push` escribe en `datos[tope]` y suma 1; `pop` resta 1 y lee `datos[tope]`. Ningún otro dato se mueve.

```c run
#include <stdio.h>

#define CAP 4

typedef struct {
    int datos[CAP];
    int tope;                     /* cuántos datos hay */
} Pila;

int push(Pila *P, int x) {
    if (P->tope == CAP) {
        return 0;                 /* llena */
    }
    P->datos[P->tope] = x;
    P->tope++;
    return 1;
}

int pop(Pila *P, int *x) {
    if (P->tope == 0) {
        return 0;                 /* vacía */
    }
    P->tope--;
    *x = P->datos[P->tope];
    return 1;
}

int main(void) {
    Pila P;
    P.tope = 0;
    for (int i = 1; i <= 5; i++) {
        if (!push(&P, i * 10)) {
            printf("No cabe el %d\n", i * 10);
        }
    }
    int x;
    while (pop(&P, &x)) {
        printf("Sale %d\n", x);
    }
    return 0;
}
```

```output
No cabe el 50
Sale 40
Sale 30
Sale 20
Sale 10
```

Como los datos son `int`, no hay un valor como `NULL` para avisar que la pila está vacía. Por eso `pop` devuelve 1 o 0 y deja el dato en `*x`, un patrón muy común en C.

```pip
idea: Fíjate en qué significa cada número. El tope cuenta los datos, y por eso también dice cuál es la próxima casilla libre.
question: ¿Cuánto vale tope cuando la pila está vacía?
options:
  - "-1"
  - "0"
  - "1"
answer: 1
explain: No hay ningún dato, y el próximo va en la casilla 0.
```

## Una cola en un arreglo

La idea directa sería encolar al final y desencolar desde la casilla 0, corriendo todos los datos un lugar hacia adelante. Funciona, pero cada `desencolar` mueve la cola entera.

La solución es no mover los datos, sino el frente. Se guardan dos números: `frente`, la casilla del primer dato, y `cantidad`. Cuando un índice pasa la última casilla, vuelve a la 0 con el operador `%`, como si el arreglo fuera un círculo:

- **Encolar**: el dato va en la casilla `(frente + cantidad) % CAP` y `cantidad` sube en 1.
- **Desencolar**: el dato sale de `frente`, `frente` pasa a `(frente + 1) % CAP` y `cantidad` baja en 1.

```text
CAP = 5. Se encola 1, 2, 3, 4 y 5, se desencola tres veces y se encola 6 y 7:

casilla:  0    1    2    3    4
datos:   [6]  [7]  [ ]  [4]  [5]      frente = 3, cantidad = 4
                         ^
                       frente

orden de la cola: 4 5 6 7
```

El 6 quedó en la casilla `(3 + 2) % 5 = 0`: dio la vuelta. A esto se le llama **arreglo circular**, y con él las dos operaciones hacen siempre el mismo trabajo, sin importar cuántos datos haya.

```pip
idea: En un arreglo circular los datos no se mueven nunca. Lo único que se mueve es el frente.
question: CAP es 4 y el frente está en la casilla 3. Sale un dato. ¿Dónde queda el frente?
options:
  - En la 0
  - En la 2
  - En la 4
answer: 0
explain: "Después de la última casilla viene la primera: (3 + 1) % 4 es 0."
```

```quiz
question: "En una pila en arreglo con tope = 3, ¿en qué casilla está el dato del tope?"
options:
  - "En la casilla 2"
  - "En la casilla 3"
  - "En la casilla 0"
answer: 0
explain: "tope cuenta los datos, que ocupan las casillas 0, 1 y 2. El último que entró está en tope - 1."
```

```quiz
question: "Una cola circular tiene CAP = 5, frente = 3 y cantidad = 4. ¿En qué casilla se guarda el próximo dato?"
options:
  - "En la casilla 7"
  - "En la casilla 2"
  - "No cabe"
answer: 1
explain: "(frente + cantidad) % CAP = (3 + 4) % 5 = 2. Con 4 datos de 5 casillas todavía queda una libre."
```
