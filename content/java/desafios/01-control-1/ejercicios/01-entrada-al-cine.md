---
title: Entrada al cine
difficulty: facil
minutes: 8
tags:
  - if
  - equals
summary: Calcula el precio de una entrada según la edad y el día.
tests:
  - in: 30 martes
    out: |
      Precio: $5000
  - in: 8 sabado
    out: |
      Precio: $3000
  - in: 70 miercoles
    out: |
      Precio: $2500
  - in: 12 domingo
    hidden: true
    out: |
      Precio: $5000
  - in: 65 lunes
    hidden: true
    out: |
      Precio: $3000
  - in: 11 miercoles
    hidden: true
    out: |
      Precio: $2500
---

Un cine cobra $5.000 por entrada. Los menores de 12 años y las personas de 65 o más pagan $3.000. Los miércoles, todos pagan $2.500. Lee la edad y el día, escrito en minúsculas y sin tildes, y muestra el precio.

Con la entrada `30 martes`, la salida es:

```output
Precio: $5000
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int edad = sc.nextInt();
        String dia = sc.next();
        int precio;
        if (dia.equals("miercoles")) {
            precio = 2500;
        } else if (edad < 12 || edad >= 65) {
            precio = 3000;
        } else {
            precio = 5000;
        }
        System.out.println("Precio: $" + precio);
    }
}
```

<!-- explicacion -->
El miércoles se revisa primero porque gana sobre la edad: un niño paga $2.500 ese día, no $3.000. El día se compara con `equals`; con `==` el programa compilaría, pero la condición daría `false` con lo que se lee del teclado.
