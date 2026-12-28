---
title: Promedio hasta el cero
difficulty: media
minutes: 10
tags:
  - while
  - centinela
  - acumulador
summary: Lee notas hasta que llegue un 0 y muestra cuántas fueron, su promedio y la más alta.
hints:
  - Lee la primera nota antes del ciclo y la siguiente al final de cada vuelta, como en el ejemplo del centinela.
  - text: Para la nota más alta, guarda en una variable la mayor vista hasta ahora y compárala con cada nota nueva.
    after: 2
  - text: Si la primera nota ya es 0, el ciclo no se ejecuta y la cantidad queda en 0. Revísalo antes de dividir.
    after: 3
tests:
  - in: 5.5 6.0 4.2 0
    out: |
      Notas: 3
      Promedio: 5.2
      Mayor: 6.0
  - in: '0'
    out: |
      Sin notas
  - in: 7.0 0
    hidden: true
    out: |
      Notas: 1
      Promedio: 7.0
      Mayor: 7.0
  - in: 3.9 2.5 6.8 6.8 5.1 0
    hidden: true
    out: |
      Notas: 5
      Promedio: 5.0
      Mayor: 6.8
---

Lee notas (números con decimales) hasta que se ingrese `0`. Al terminar, muestra cuántas notas se ingresaron, el promedio con un decimal y la nota más alta con un decimal. Si no se ingresó ninguna nota, muestra solo `Sin notas`.

Con la entrada `5.5 6.0 4.2 0`:

```output
Notas: 3
Promedio: 5.2
Mayor: 6.0
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    float nota;

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    float nota, suma = 0, mayor = 0;
    int cantidad = 0;

    scanf("%f", &nota);
    while (nota != 0) {
        suma += nota;
        cantidad++;
        if (nota > mayor) {
            mayor = nota;
        }
        scanf("%f", &nota);
    }

    if (cantidad == 0) {
        printf("Sin notas\n");
    } else {
        printf("Notas: %d\n", cantidad);
        printf("Promedio: %.1f\n", suma / cantidad);
        printf("Mayor: %.1f\n", mayor);
    }
    return 0;
}
```

<!-- explicacion -->
Hay un contador (`cantidad`), un acumulador (`suma`) y una variable que recuerda el máximo (`mayor`). Como las notas válidas siempre son positivas, `mayor` puede partir en 0. Antes de dividir se revisa que haya al menos una nota, porque dividir por cero no tiene sentido.

<!-- pasos -->
1. Prepara la suma, la cantidad y la nota más alta antes de empezar.
2. Lee una nota antes del ciclo y repite mientras no sea el cero.
3. En cada vuelta suma la nota, cuéntala y revisa si es la más alta hasta ahora.
4. Lee la siguiente al final de la vuelta.
5. Al terminar, revisa si hubo notas antes de calcular el promedio.

<!-- ojo -->
El cero marca el final: no es una nota más. Y puede ser lo único que llegue.
