---
title: Tamaños de café
difficulty: media
minutes: 12
tags:
  - enum con atributos
summary: Un enum que guarda los mililitros y el precio de cada tamaño.
hints:
  - El enum declara cada valor con sus datos, CHICO(250, 1800), y tiene un constructor que los guarda en atributos final.
  - text: Para contar los pedidos por tamaño, un arreglo int[] de tamaño Tamano.values().length, indexado con ordinal(), sirve bien.
    after: 2
tests:
  - in: |-
      2 grande
      1 chico
      3 mediano
      1 grande
    out: |
      2 x GRANDE: $5600
      1 x CHICO: $1800
      3 x MEDIANO: $6900
      1 x GRANDE: $2800
      Total: 2710 ml, $17100
      Más vendido: MEDIANO
  - in: 1 chico
    out: |
      1 x CHICO: $1800
      Total: 250 ml, $1800
      Más vendido: CHICO
  - in: |-
      2 mediano
      2 chico
      1 grande
    hidden: true
    out: |
      2 x MEDIANO: $4600
      2 x CHICO: $3600
      1 x GRANDE: $2800
      Total: 1670 ml, $11000
      Más vendido: CHICO
---

Una cafetería vende tres tamaños: chico, de 250 ml a $1800; mediano, de 350 ml a $2300, y grande, de 470 ml a $2800. Escribe un `enum Tamano` con los mililitros y el precio de cada uno. Lee pedidos hasta que se acabe la entrada, cada uno con una cantidad y un tamaño en minúsculas. Muestra cada pedido con su subtotal, el total de mililitros y de dinero, y el tamaño que más tazas vendió; si hay empate, el más chico.

Con esta entrada:

```text
2 grande
1 chico
3 mediano
1 grande
```

la salida es:

```output
2 x GRANDE: $5600
1 x CHICO: $1800
3 x MEDIANO: $6900
1 x GRANDE: $2800
Total: 2710 ml, $17100
Más vendido: MEDIANO
```

<!-- solucion -->
```java
import java.util.Scanner;

enum Tamano {
    CHICO(250, 1800), MEDIANO(350, 2300), GRANDE(470, 2800);

    private final int mililitros;
    private final int precio;

    Tamano(int mililitros, int precio) {
        this.mililitros = mililitros;
        this.precio = precio;
    }

    public int getMililitros() {
        return mililitros;
    }

    public int getPrecio() {
        return precio;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[] tazas = new int[Tamano.values().length];
        int mililitros = 0;
        int dinero = 0;
        while (sc.hasNext()) {
            int cantidad = sc.nextInt();
            Tamano t = Tamano.valueOf(sc.next().toUpperCase());
            int subtotal = cantidad * t.getPrecio();
            System.out.println(cantidad + " x " + t + ": $" + subtotal);
            tazas[t.ordinal()] += cantidad;
            mililitros += cantidad * t.getMililitros();
            dinero += subtotal;
        }
        Tamano masVendido = Tamano.CHICO;
        for (Tamano t : Tamano.values()) {
            if (tazas[t.ordinal()] > tazas[masVendido.ordinal()]) {
                masVendido = t;
            }
        }
        System.out.println("Total: " + mililitros + " ml, $" + dinero);
        System.out.println("Más vendido: " + masVendido);
    }
}
```

<!-- explicacion -->
Los precios viven en un solo lugar, el enum, y no hay un `switch` repitiendo precios por el programa. Si mañana sube el café grande, se cambia una línea. El constructor de un enum no lleva `public`: solo Java lo usa, para crear los tres valores al principio.

<!-- pasos -->
1. El enum guarda los mililitros y el precio de cada tamaño, del más chico al más grande.
2. Lleva las tazas de cada tamaño en un arreglo, y usa la posición del valor para ubicarlo.
3. Por cada pedido, convierte la palabra en un tamaño, calcula el subtotal y muéstralo.
4. Suma los mililitros, el dinero y las tazas.
5. Al final, recorre los tamaños en orden y quédate con el que vendió más tazas.

<!-- ojo -->
El más vendido se decide por tazas, no por pedidos ni por dinero.

<!-- pregunta -->
```quiz
question: Se piden 2 grandes, 1 chico y después otro chico. ¿Cuál es el más vendido?
options:
  - GRANDE
  - CHICO
  - El que más dinero dejó
answer: 1
explain: Los dos vendieron 2 tazas, y en un empate gana el más chico.
```
