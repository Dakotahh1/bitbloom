---
title: Productos con toString
difficulty: facil
minutes: 8
tags:
  - toString
summary: Escribe un toString que cambia según el stock.
hints:
  - toString devuelve un String y se escribe public String toString(), con @Override arriba.
  - text: 'Arma el final según el stock: "agotado" si es 0, "1 unidad" si es 1 y "N unidades" en otro caso.'
    after: 2
tests:
  - in: |-
      3
      Cuaderno 1990 30
      Agenda 4990 0
      Goma 200 1
    out: |
      Cuaderno: $1990 (30 unidades)
      Agenda: $4990 (agotado)
      Goma: $200 (1 unidad)
  - in: |-
      1
      Lapiz 350 2
    out: |
      Lapiz: $350 (2 unidades)
  - in: |-
      2
      Regla 500 0
      Tijera 1500 1
    hidden: true
    out: |
      Regla: $500 (agotado)
      Tijera: $1500 (1 unidad)
---

Escribe una clase `Producto` con nombre, precio y stock, privados, y un `toString` que entregue el nombre, el precio y el stock así: `Cuaderno: $1990 (30 unidades)`. Si el stock es 1, dice `(1 unidad)`, y si es 0, `(agotado)`. Lee `n` productos, cada uno con su nombre de una palabra, precio y stock, y muéstralos con `System.out.println(producto)`.

Con esta entrada:

```text
3
Cuaderno 1990 30
Agenda 4990 0
Goma 200 1
```

la salida es:

```output
Cuaderno: $1990 (30 unidades)
Agenda: $4990 (agotado)
Goma: $200 (1 unidad)
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Producto {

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

class Producto {
    private String nombre;
    private int precio;
    private int stock;

    public Producto(String nombre, int precio, int stock) {
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    @Override
    public String toString() {
        String detalle;
        if (stock == 0) {
            detalle = "agotado";
        } else if (stock == 1) {
            detalle = "1 unidad";
        } else {
            detalle = stock + " unidades";
        }
        return nombre + ": $" + precio + " (" + detalle + ")";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            Producto p = new Producto(sc.next(), sc.nextInt(), sc.nextInt());
            System.out.println(p);
        }
    }
}
```

<!-- explicacion -->
`println(p)` llama a `p.toString()` por ti. Como cada producto sabe mostrarse, el `main` no necesita getters ni conocer los atributos: solo pide que se muestre. Si mañana el formato cambia, se cambia en un solo lugar.

<!-- pasos -->
1. Guarda los tres datos en atributos privados, que llegan por el constructor.
2. En el método del texto, decide primero qué va en el paréntesis según el stock.
3. Arma la línea con el nombre, el precio y esa parte, y entrégala.
4. En el principal, lee cada producto y muéstralo directamente.

<!-- ojo -->
El stock tiene tres casos: ninguno, uno solo y varios.
