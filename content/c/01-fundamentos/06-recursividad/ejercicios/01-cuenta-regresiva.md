---
title: Cuenta regresiva recursiva
difficulty: facil
minutes: 6
tags:
  - recursividad
summary: Muestra una cuenta regresiva desde n hasta 1 con una función recursiva, sin ciclos.
hints:
  - Muestra n y después llama a la función con n - 1.
  - text: El caso base es cuando n llega a 0. Ahí ya no se muestra ningún número, se muestra el mensaje final.
    after: 2
tests:
  - in: '5'
    out: |
      5
      4
      3
      2
      1
      Despegue
  - in: '1'
    out: |
      1
      Despegue
  - in: '10'
    hidden: true
    out: |
      10
      9
      8
      7
      6
      5
      4
      3
      2
      1
      Despegue
---

Escribe la función recursiva `void cuentaRegresiva(int n)`, que muestra los números desde `n` hasta 1, uno por línea, y al final la palabra `Despegue`. No uses ningún ciclo.

Con la entrada `5`:

```output
5
4
3
2
1
Despegue
```

<!-- plantilla -->
```c
#include <stdio.h>

void cuentaRegresiva(int n) {

}

int main(void) {
    int n;
    scanf("%d", &n);
    cuentaRegresiva(n);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

void cuentaRegresiva(int n) {
    if (n == 0) {
        printf("Despegue\n");
        return;
    }
    printf("%d\n", n);
    cuentaRegresiva(n - 1);
}

int main(void) {
    int n;
    scanf("%d", &n);
    cuentaRegresiva(n);
    return 0;
}
```

<!-- explicacion -->
Cada llamada muestra su número y le pasa el resto del trabajo a la siguiente con `n - 1`. Cuando `n` llega a 0 se muestra el mensaje y el `return` corta la cadena. Si cambias el orden y pones el `printf` después de la llamada recursiva, la cuenta sale al revés: primero se llega al fondo y después se muestran los números mientras las llamadas "suben".

<!-- pasos -->
1. Decide cuál es el caso más simple: el número en que ya no queda nada que contar.
2. En ese caso muestra la palabra final y termina.
3. Si no, muestra el número.
4. Llama a la misma función con el número anterior.

<!-- ojo -->
La palabra final sale una sola vez, y la cuenta termina en 1.
