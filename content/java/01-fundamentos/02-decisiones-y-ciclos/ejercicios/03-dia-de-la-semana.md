---
title: Día de la semana
difficulty: facil
minutes: 5
tags:
  - switch
summary: Traduce un número del 1 al 7 al nombre del día.
hints:
  - Usa un switch sobre el número, con un case por día y default para el resto.
  - text: Cada case termina en break; si no, la ejecución sigue en el siguiente.
    after: 2
tests:
  - in: '3'
    out: |
      Miércoles
  - in: '7'
    out: |
      Domingo
  - in: '0'
    hidden: true
    out: |
      Día inválido
  - in: '8'
    hidden: true
    out: |
      Día inválido
---

Lee un número y muestra el día de la semana que le corresponde, contando el lunes como 1. Si el número no está entre 1 y 7, muestra `Día inválido`.

Con la entrada `3`, la salida es:

```output
Miércoles
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        switch (n) {
            case 1:
                System.out.println("Lunes");
                break;
            case 2:
                System.out.println("Martes");
                break;
            case 3:
                System.out.println("Miércoles");
                break;
            case 4:
                System.out.println("Jueves");
                break;
            case 5:
                System.out.println("Viernes");
                break;
            case 6:
                System.out.println("Sábado");
                break;
            case 7:
                System.out.println("Domingo");
                break;
            default:
                System.out.println("Día inválido");
        }
    }
}
```

<!-- explicacion -->
`default` atrapa todo lo que no calzó con ningún `case`, así que cubre el 0, el 8 y los negativos de una vez. El último bloque no necesita `break` porque no hay nada más abajo.
