---
title: Cajero automático
difficulty: media
minutes: 12
tags:
  - do-while
  - switch
summary: Simula un cajero que atiende depósitos, giros y consultas hasta que se elige salir.
hints:
  - Un do-while encaja bien con un menú, porque siempre se lee al menos una opción.
  - text: Dentro del ciclo, usa un switch sobre la opción. Solo las opciones 1 y 2 leen un monto.
    after: 2
  - text: El ciclo se repite mientras la opción sea distinta de 0. El saldo final se muestra después del ciclo.
    after: 3
tests:
  - in: |-
      50000
      1 20000
      2 100000
      2 30000
      3
      0
    out: |
      Depósito realizado. Saldo: $70000
      Saldo insuficiente
      Giro realizado. Saldo: $40000
      Saldo: $40000
      Saldo final: $40000
  - in: |-
      10000
      2 10000
      4
      1 500
      0
    out: |
      Giro realizado. Saldo: $0
      Opción no válida
      Depósito realizado. Saldo: $500
      Saldo final: $500
  - in: |-
      0
      0
    hidden: true
    out: |
      Saldo final: $0
  - in: |-
      1000
      2 1001
      2 1000
      3
      0
    hidden: true
    out: |
      Saldo insuficiente
      Giro realizado. Saldo: $0
      Saldo: $0
      Saldo final: $0
---

Escribe un cajero automático. Primero lee el saldo inicial de la cuenta y después, una tras otra, las opciones que elige el cliente:

| Opción | Qué hace |
| --- | --- |
| `1 monto` | deposita el monto |
| `2 monto` | gira el monto, si el saldo alcanza |
| `3` | muestra el saldo |
| `0` | termina |

Cualquier otra opción muestra `Opción no válida`. Si un giro supera el saldo, muestra `Saldo insuficiente` y no cambia nada. Al terminar, muestra el saldo final. La entrada siempre termina con la opción `0`.

Con la entrada:

```
50000
1 20000
2 100000
2 30000
3
0
```

La salida es:

```output
Depósito realizado. Saldo: $70000
Saldo insuficiente
Giro realizado. Saldo: $40000
Saldo: $40000
Saldo final: $40000
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int saldo, opcion, monto;
    scanf("%d", &saldo);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int saldo, opcion, monto;
    scanf("%d", &saldo);
    do {
        scanf("%d", &opcion);
        switch (opcion) {
            case 1:
                scanf("%d", &monto);
                saldo += monto;
                printf("Depósito realizado. Saldo: $%d\n", saldo);
                break;
            case 2:
                scanf("%d", &monto);
                if (monto > saldo) {
                    printf("Saldo insuficiente\n");
                } else {
                    saldo -= monto;
                    printf("Giro realizado. Saldo: $%d\n", saldo);
                }
                break;
            case 3:
                printf("Saldo: $%d\n", saldo);
                break;
            case 0:
                break;
            default:
                printf("Opción no válida\n");
        }
    } while (opcion != 0);
    printf("Saldo final: $%d\n", saldo);
    return 0;
}
```

<!-- explicacion -->
El `do-while` lee y atiende una opción en cada vuelta, y revisa la condición al final, cuando la opción ya se conoce. El `case 0` existe solo para que el 0 no caiga en `default` y muestre `Opción no válida`. Leer el monto dentro de los casos 1 y 2, y no antes del `switch`, es lo que permite que la opción 3 venga sola en su línea.

<!-- pasos -->
1. Lee el saldo inicial.
2. Repite: lee una opción y decide qué hacer con ella, hasta que llegue el cero.
3. Solo el depósito y el giro traen un monto: léelo dentro de esas opciones.
4. Antes de girar, compara el monto con el saldo.
5. Después del ciclo, muestra el saldo final.

<!-- ojo -->
Un giro se rechaza solo si supera el saldo, y una opción desconocida no trae monto.
