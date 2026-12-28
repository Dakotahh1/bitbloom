---
title: El segundo mayor
difficulty: media
minutes: 10
tags:
  - arreglos
  - máximos
summary: Encuentra el mayor de una lista y el segundo valor más grande, distinto del mayor.
hints:
  - Primero recorre el arreglo para encontrar el mayor.
  - text: En un segundo recorrido, busca el más grande entre los que son menores que el mayor. Usa una variable que diga si ya encontraste alguno.
    after: 2
tests:
  - in: |-
      6
      4 9 2 9 7 1
    out: |
      Mayor: 9
      Segundo mayor: 7
  - in: |-
      3
      5 5 5
    out: |
      Mayor: 5
      No hay segundo mayor
  - in: |-
      2
      -1 -2
    hidden: true
    out: |
      Mayor: -1
      Segundo mayor: -2
  - in: |-
      5
      1 2 3 4 5
    hidden: true
    out: |
      Mayor: 5
      Segundo mayor: 4
  - in: |-
      4
      8 8 3 8
    hidden: true
    out: |
      Mayor: 8
      Segundo mayor: 3
---

Lee `n` (entre 2 y 100) y una lista de `n` enteros. Muestra el mayor y el segundo mayor, que es el valor más grande de los que son **distintos** del mayor. Si todos los números son iguales, la segunda línea es `No hay segundo mayor`.

Con la entrada:

```
6
4 9 2 9 7 1
```

La salida es:

```output
Mayor: 9
Segundo mayor: 7
```

Fíjate en que el 9 se repite, pero el segundo mayor es 7.

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int v[100];
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int v[100];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }
    int mayor = v[0];
    for (int i = 1; i < n; i++) {
        if (v[i] > mayor) {
            mayor = v[i];
        }
    }
    int segundo = 0;
    int encontrado = 0;
    for (int i = 0; i < n; i++) {
        if (v[i] < mayor && (!encontrado || v[i] > segundo)) {
            segundo = v[i];
            encontrado = 1;
        }
    }
    printf("Mayor: %d\n", mayor);
    if (encontrado) {
        printf("Segundo mayor: %d\n", segundo);
    } else {
        printf("No hay segundo mayor\n");
    }
    return 0;
}
```

<!-- explicacion -->
El segundo recorrido solo mira los valores menores que el mayor, así que las repeticiones del 9 no cuentan. La variable `encontrado` resuelve un problema: no se puede partir `segundo` con un número cualquiera, porque la lista puede tener negativos. Mientras no se ha encontrado ninguno, el primer candidato se acepta sin compararlo; si al final sigue en 0, todos los números eran iguales.

<!-- pasos -->
1. Busca primero el mayor de todos.
2. Recorre la lista otra vez y fíjate solo en los que son distintos del mayor.
3. De esos, guarda el más grande y anota que encontraste alguno.
4. Si no encontraste ninguno, avisa.

<!-- ojo -->
El segundo mayor tiene que ser distinto del mayor, aunque el mayor se repita.
