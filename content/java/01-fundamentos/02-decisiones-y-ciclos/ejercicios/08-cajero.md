---
title: Cajero automático
difficulty: dificil
minutes: 15
tags:
  - do-while
  - switch
summary: Atiende depósitos, giros y consultas hasta que se elige salir.
hints:
  - Repite con do-while hasta que la opción sea 0. Dentro, un switch decide qué hacer.
  - text: Declara int monto; antes del switch. Las opciones 1 y 2 leen el monto después de la opción.
    after: 2
  - text: Al girar, revisa primero que el monto no sea mayor que el saldo.
    after: 3
tests:
  - in: |-
      1 5000
      2 2000
      3
      2 9000
      0
    out: |
      Depósito: +5000
      Giro: -2000
      Saldo: 3000
      Saldo insuficiente
      Saldo final: 3000
  - in: '0'
    out: |
      Saldo final: 0
  - in: |-
      4
      1 100
      2 100
      3
      0
    hidden: true
    out: |
      Opción inválida
      Depósito: +100
      Giro: -100
      Saldo: 0
      Saldo final: 0
---

Un cajero parte con saldo $0 y lee opciones hasta que llega un 0:

- `1 monto`: deposita el monto y muestra `Depósito: +monto`.
- `2 monto`: gira el monto y muestra `Giro: -monto`, pero si el monto es mayor que el saldo, no gira y muestra `Saldo insuficiente`.
- `3`: muestra `Saldo: ` y el saldo.
- `0`: termina y muestra `Saldo final: ` y el saldo.
- Cualquier otro número muestra `Opción inválida`.

Con esta entrada:

```text
1 5000
2 2000
3
2 9000
0
```

la salida es:

```output
Depósito: +5000
Giro: -2000
Saldo: 3000
Saldo insuficiente
Saldo final: 3000
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int saldo = 0;
        int opcion;
        int monto;
        do {
            opcion = sc.nextInt();
            switch (opcion) {
                case 1:
                    monto = sc.nextInt();
                    saldo += monto;
                    System.out.println("Depósito: +" + monto);
                    break;
                case 2:
                    monto = sc.nextInt();
                    if (monto > saldo) {
                        System.out.println("Saldo insuficiente");
                    } else {
                        saldo -= monto;
                        System.out.println("Giro: -" + monto);
                    }
                    break;
                case 3:
                    System.out.println("Saldo: " + saldo);
                    break;
                case 0:
                    System.out.println("Saldo final: " + saldo);
                    break;
                default:
                    System.out.println("Opción inválida");
            }
        } while (opcion != 0);
    }
}
```

<!-- explicacion -->
`do-while` calza con un menú: siempre hay que leer al menos una opción. `opcion` y `monto` se declaran antes del ciclo: la primera porque la usa la condición del `while`, y la segunda porque dos `case` la ocupan y una variable no se puede declarar dos veces en el mismo `switch`.
