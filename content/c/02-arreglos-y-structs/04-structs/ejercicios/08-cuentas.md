---
title: Dos cuentas bancarias
difficulty: dificil
minutes: 18
tags:
  - struct
  - punteros a struct
summary: Procesa depósitos, giros y transferencias entre dos cuentas con funciones que reciben punteros a struct.
hints:
  - 'Las funciones reciben Cuenta * para poder cambiar el saldo de la cuenta original. Dentro, el campo se usa con flecha: c->saldo.'
  - text: transferir puede reutilizar girar y depositar. Si el giro desde la cuenta de origen falla, la transferencia también falla y no se deposita nada.
    after: 2
  - text: Para pasar la cuenta número c a una función, usa &cuentas[c - 1], porque las cuentas se numeran desde 1 y el arreglo desde 0.
    after: 3
tests:
  - in: |-
      Ana 10000
      Benja 5000
      D 1 2000
      G 2 8000
      T 1 2 7000
      G 2 11000
      F
    out: |
      Depósito en cuenta 1. Saldo: $12000
      Giro rechazado en cuenta 2
      Transferencia de cuenta 1 a cuenta 2
      Giro en cuenta 2. Saldo: $1000
      Ana: $5000
      Benja: $1000
  - in: |-
      Caro 0
      Diego 0
      T 2 1 1
      D 2 100
      T 2 1 100
      F
    out: |
      Transferencia rechazada
      Depósito en cuenta 2. Saldo: $100
      Transferencia de cuenta 2 a cuenta 1
      Caro: $100
      Diego: $0
  - in: |-
      X 1
      Y 1
      F
    hidden: true
    out: |
      X: $1
      Y: $1
  - in: |-
      Ema 500
      Fran 0
      G 1 500
      G 1 1
      D 2 300
      T 2 1 300
      T 1 2 301
      F
    hidden: true
    out: |
      Giro en cuenta 1. Saldo: $0
      Giro rechazado en cuenta 1
      Depósito en cuenta 2. Saldo: $300
      Transferencia de cuenta 2 a cuenta 1
      Transferencia rechazada
      Ema: $300
      Fran: $0
---

Un banco maneja dos cuentas, numeradas 1 y 2. Define el tipo `Cuenta`, con el nombre del titular (una palabra, de hasta 29 letras) y el saldo, y escribe estas funciones:

- `void depositar(Cuenta *c, int monto)`
- `int girar(Cuenta *c, int monto)`, que devuelve 1 si el saldo alcanza y 0 si no, sin cambiar nada en ese caso.
- `int transferir(Cuenta *origen, Cuenta *destino, int monto)`, que devuelve 1 o 0 de la misma forma.

Lee las dos cuentas y después las operaciones, hasta una línea con `F`:

| Operación | Qué hace |
| --- | --- |
| `D cuenta monto` | deposita |
| `G cuenta monto` | gira |
| `T origen destino monto` | transfiere |

Muestra el resultado de cada operación como en el ejemplo y, al final, el saldo de cada titular.

Con la entrada:

```
Ana 10000
Benja 5000
D 1 2000
G 2 8000
T 1 2 7000
G 2 11000
F
```

La salida es:

```output
Depósito en cuenta 1. Saldo: $12000
Giro rechazado en cuenta 2
Transferencia de cuenta 1 a cuenta 2
Giro en cuenta 2. Saldo: $1000
Ana: $5000
Benja: $1000
```

Si una transferencia no se puede hacer, muestra `Transferencia rechazada`.

<!-- plantilla -->
```c
#include <stdio.h>

typedef struct {
    char titular[30];
    int saldo;
} Cuenta;

void depositar(Cuenta *c, int monto) {

}

int girar(Cuenta *c, int monto) {

}

int transferir(Cuenta *origen, Cuenta *destino, int monto) {

}

int main(void) {
    Cuenta cuentas[2];

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

typedef struct {
    char titular[30];
    int saldo;
} Cuenta;

void depositar(Cuenta *c, int monto) {
    c->saldo += monto;
}

int girar(Cuenta *c, int monto) {
    if (monto > c->saldo) {
        return 0;
    }
    c->saldo -= monto;
    return 1;
}

int transferir(Cuenta *origen, Cuenta *destino, int monto) {
    if (!girar(origen, monto)) {
        return 0;
    }
    depositar(destino, monto);
    return 1;
}

int main(void) {
    Cuenta cuentas[2];
    for (int i = 0; i < 2; i++) {
        scanf("%29s %d", cuentas[i].titular, &cuentas[i].saldo);
    }
    char operacion;
    scanf(" %c", &operacion);
    while (operacion != 'F') {
        if (operacion == 'D') {
            int c, monto;
            scanf("%d %d", &c, &monto);
            depositar(&cuentas[c - 1], monto);
            printf("Depósito en cuenta %d. Saldo: $%d\n", c, cuentas[c - 1].saldo);
        } else if (operacion == 'G') {
            int c, monto;
            scanf("%d %d", &c, &monto);
            if (girar(&cuentas[c - 1], monto)) {
                printf("Giro en cuenta %d. Saldo: $%d\n", c, cuentas[c - 1].saldo);
            } else {
                printf("Giro rechazado en cuenta %d\n", c);
            }
        } else if (operacion == 'T') {
            int origen, destino, monto;
            scanf("%d %d %d", &origen, &destino, &monto);
            if (transferir(&cuentas[origen - 1], &cuentas[destino - 1], monto)) {
                printf("Transferencia de cuenta %d a cuenta %d\n", origen, destino);
            } else {
                printf("Transferencia rechazada\n");
            }
        }
        scanf(" %c", &operacion);
    }
    for (int i = 0; i < 2; i++) {
        printf("%s: $%d\n", cuentas[i].titular, cuentas[i].saldo);
    }
    return 0;
}
```

<!-- explicacion -->
Si las funciones recibieran un `Cuenta` por valor, trabajarían sobre una copia y los saldos de `main` nunca cambiarían. Con un puntero, `c->saldo` es el saldo de la cuenta original; la flecha es la forma corta de `(*c).saldo`. `transferir` no repite la lógica: si `girar` rechaza el monto, no se deposita nada y ninguna de las dos cuentas cambia.

<!-- pasos -->
1. Escribe las funciones que reciben un puntero y cambian el saldo de la cuenta apuntada.
2. La transferencia puede usar las otras dos: solo deposita si el giro resultó.
3. Lee la letra de la operación y repite hasta la que termina.
4. Según la letra, lee sus datos y llama a la función que corresponde.
5. Usa lo que devuelve para elegir el mensaje, y al final muestra los dos saldos.

<!-- ojo -->
Una operación rechazada no cambia ningún saldo. Y las cuentas 1 y 2 están en las posiciones 0 y 1 del arreglo.
