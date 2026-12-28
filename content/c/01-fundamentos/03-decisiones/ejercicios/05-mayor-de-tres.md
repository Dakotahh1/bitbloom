---
title: El mayor de tres
difficulty: facil
minutes: 5
tags:
  - if
  - comparaciones
summary: Lee tres números enteros y muestra el mayor.
hints:
  - Guarda el primero como el mayor provisional y compáralo con los otros dos.
  - text: Con dos if seguidos basta. Cada uno revisa si el número que mira supera al mayor que llevas hasta ese momento.
    after: 2
tests:
  - in: 3 9 4
    out: |
      El mayor es 9
  - in: -5 -2 -8
    out: |
      El mayor es -2
  - in: 7 7 7
    hidden: true
    out: |
      El mayor es 7
  - in: 10 2 10
    hidden: true
    out: |
      El mayor es 10
  - in: 1 2 3
    hidden: true
    out: |
      El mayor es 3
---

Lee tres números enteros y muestra el mayor de ellos. Si el mayor se repite, muéstralo una sola vez.

Con la entrada `3 9 4`:

```output
El mayor es 9
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    int mayor = a;
    if (b > mayor) {
        mayor = b;
    }
    if (c > mayor) {
        mayor = c;
    }
    printf("El mayor es %d\n", mayor);
    return 0;
}
```

<!-- explicacion -->
En vez de comparar todas las combinaciones, se parte suponiendo que el primero es el mayor y cada `if` corrige esa suposición si encuentra uno más grande. Los dos `if` van separados, no con `else`, porque hay que revisar los dos números siempre. La idea escala bien: con diez números serían nueve `if` iguales, o un ciclo.

<!-- pasos -->
1. Lee los tres números.
2. Supón que el primero es el mayor y guárdalo aparte.
3. Compara el segundo con ese: si lo supera, pasa a ser el mayor.
4. Haz lo mismo con el tercero y muestra el que quedó.

<!-- ojo -->
Los números pueden ser negativos, y el mayor puede repetirse.
