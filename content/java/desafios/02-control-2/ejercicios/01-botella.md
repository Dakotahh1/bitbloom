---
title: Botella de agua
difficulty: facil
minutes: 10
tags:
  - encapsulamiento
  - toString
summary: Una botella que nunca tiene más agua que su capacidad.
tests:
  - in: |-
      500
      llenar 300
      llenar 250
      beber 120
      beber 1000
      fin
    out: |
      300/500 ml
      Se derramaron 50 ml
      500/500 ml
      Bebiste 120 ml
      380/500 ml
      Bebiste 380 ml
      0/500 ml
  - in: |-
      1000
      beber 10
      fin
    out: |
      Bebiste 0 ml
      0/1000 ml
  - in: |-
      750
      llenar 750
      llenar 1
      beber 749
      llenar 100
      fin
    hidden: true
    out: |
      750/750 ml
      Se derramaron 1 ml
      750/750 ml
      Bebiste 749 ml
      1/750 ml
      101/750 ml
---

Escribe una clase `Botella` con su capacidad y el agua que contiene, en mililitros, ambas privadas. Una botella nueva está vacía.

- `int llenar(int ml)` agrega agua hasta la capacidad y devuelve lo que no cupo.
- `int beber(int ml)` saca hasta `ml`, sin pasar de lo que hay, y devuelve lo que de verdad se bebió.
- `toString` entrega el contenido y la capacidad, como `300/500 ml`.

Lee la capacidad y después órdenes hasta `fin`. Después de cada orden, muestra la botella. Antes, si al llenar se derramó agua, muestra `Se derramaron X ml`, y al beber, `Bebiste X ml`.

Con esta entrada:

```text
500
llenar 300
llenar 250
beber 120
beber 1000
fin
```

la salida es:

```output
300/500 ml
Se derramaron 50 ml
500/500 ml
Bebiste 120 ml
380/500 ml
Bebiste 380 ml
0/500 ml
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Botella {

}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

    }
}
```

<!-- solucion -->
```java
import java.util.Scanner;

class Botella {
    private final int capacidad;
    private int contenido;

    public Botella(int capacidad) {
        this.capacidad = capacidad;
    }

    public int llenar(int ml) {
        int cabe = Math.min(ml, capacidad - contenido);
        contenido += cabe;
        return ml - cabe;
    }

    public int beber(int ml) {
        int bebido = Math.min(ml, contenido);
        contenido -= bebido;
        return bebido;
    }

    @Override
    public String toString() {
        return contenido + "/" + capacidad + " ml";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Botella b = new Botella(sc.nextInt());
        String orden = sc.next();
        while (!orden.equals("fin")) {
            int ml = sc.nextInt();
            if (orden.equals("llenar")) {
                int sobra = b.llenar(ml);
                if (sobra > 0) {
                    System.out.println("Se derramaron " + sobra + " ml");
                }
            } else {
                System.out.println("Bebiste " + b.beber(ml) + " ml");
            }
            System.out.println(b);
            orden = sc.next();
        }
    }
}
```

<!-- explicacion -->
`Math.min` resuelve los dos límites en una línea: al llenar, cabe lo pedido o lo que falta para llenar, lo que sea menor; al beber, lo pedido o lo que hay. Como el contenido es privado y solo cambia en estos dos métodos, la botella nunca puede quedar con más agua que su capacidad ni con agua negativa.
