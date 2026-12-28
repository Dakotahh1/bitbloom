---
title: Tickets numerados
difficulty: facil
minutes: 8
tags:
  - static
  - final
summary: Numera los tickets de una fila con un contador compartido.
hints:
  - Un atributo private static int siguiente = 1; lo comparten todos los tickets.
  - text: 'En el constructor: numero = siguiente; siguiente++; El número de cada ticket es final, porque no cambia.'
    after: 2
tests:
  - in: Ana Luis Pip
    out: |
      Ticket 1: Ana
      Ticket 2: Luis
      Ticket 3: Pip
      Emitidos: 3
  - in: Martina
    out: |
      Ticket 1: Martina
      Emitidos: 1
  - in: a b c d e f g h i j k
    hidden: true
    out: |
      Ticket 1: a
      Ticket 2: b
      Ticket 3: c
      Ticket 4: d
      Ticket 5: e
      Ticket 6: f
      Ticket 7: g
      Ticket 8: h
      Ticket 9: i
      Ticket 10: j
      Ticket 11: k
      Emitidos: 11
---

El `main` ya está escrito. Completa la clase `Ticket`: cada ticket guarda el nombre del cliente y un número que se asigna solo, partiendo en 1, y la clase sabe cuántos tickets ha emitido.

- `Ticket(String cliente)`
- `int getNumero()` y `String getCliente()`
- `static int getEmitidos()`

Con la entrada `Ana Luis Pip`, la salida es:

```output
Ticket 1: Ana
Ticket 2: Luis
Ticket 3: Pip
Emitidos: 3
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Ticket {

}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        while (sc.hasNext()) {
            Ticket t = new Ticket(sc.next());
            System.out.println("Ticket " + t.getNumero() + ": " + t.getCliente());
        }
        System.out.println("Emitidos: " + Ticket.getEmitidos());
    }
}
```

<!-- solucion -->
```java
import java.util.Scanner;

class Ticket {
    private static int siguiente = 1;
    private final int numero;
    private final String cliente;

    public Ticket(String cliente) {
        this.cliente = cliente;
        this.numero = siguiente;
        siguiente++;
    }

    public int getNumero() {
        return numero;
    }

    public String getCliente() {
        return cliente;
    }

    public static int getEmitidos() {
        return siguiente - 1;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        while (sc.hasNext()) {
            Ticket t = new Ticket(sc.next());
            System.out.println("Ticket " + t.getNumero() + ": " + t.getCliente());
        }
        System.out.println("Emitidos: " + Ticket.getEmitidos());
    }
}
```

<!-- explicacion -->
Si `siguiente` no fuera `static`, cada ticket tendría su propio contador partiendo en 1 y todos saldrían con el número 1. `getEmitidos` es `static` porque responde algo de la clase completa, no de un ticket, y por eso se llama con `Ticket.getEmitidos()`.

<!-- pasos -->
1. Cada ticket guarda su cliente y su número.
2. La clase guarda cuál es el próximo número, una sola vez para todos.
3. Al crear un ticket, toma ese número y auméntalo para el que viene.
4. La cantidad emitida sale del mismo contador.

<!-- ojo -->
El constructor recibe solo al cliente. El número se asigna solo.

<!-- pregunta -->
```quiz
question: Si el contador de la clase no fuera static, ¿qué números tendrían los tickets?
options:
  - "1, 2, 3, como antes"
  - Todos el 1
  - Todos el 0
answer: 1
explain: Cada ticket tendría su propio contador, que siempre parte en 1.
```
