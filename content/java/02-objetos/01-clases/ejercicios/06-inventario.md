---
title: Inventario
difficulty: media
minutes: 12
tags:
  - arreglos de objetos
summary: Guarda productos en un arreglo y encuentra el de mayor valor.
hints:
  - Crea un arreglo Producto[] de tamaño n y, en cada vuelta, un objeto nuevo con new Producto(...).
  - text: Guarda en una variable el producto con mayor valor hasta ahora, partiendo por el primero, y cámbialo solo cuando encuentres uno mayor.
    after: 2
tests:
  - in: |-
      3
      Cuaderno 1990 30
      Lapiz 350 100
      Mochila 24990 2
    out: |
      Mayor valor: Cuaderno ($59700)
      Total: $144680
  - in: |-
      1
      Agenda 4990 0
    out: |
      Mayor valor: Agenda ($0)
      Total: $0
  - in: |-
      4
      Goma 200 50
      Regla 500 20
      Tijera 1500 10
      Cinta 1000 15
    hidden: true
    out: |
      Mayor valor: Tijera ($15000)
      Total: $50000
---

Escribe una clase `Producto` con nombre, precio y stock, un constructor y un método `int valor()` que entregue el precio por el stock. Lee `n` y después `n` productos, cada uno en una línea con el nombre (una palabra), el precio y el stock. Muestra el producto de mayor valor y el valor total del inventario. Si hay empate, el que llegó primero.

Con esta entrada:

```text
3
Cuaderno 1990 30
Lapiz 350 100
Mochila 24990 2
```

la salida es:

```output
Mayor valor: Cuaderno ($59700)
Total: $144680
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
    String nombre;
    int precio;
    int stock;

    Producto(String nombre, int precio, int stock) {
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    int valor() {
        return precio * stock;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Producto[] productos = new Producto[n];
        for (int i = 0; i < n; i++) {
            productos[i] = new Producto(sc.next(), sc.nextInt(), sc.nextInt());
        }
        Producto mayor = productos[0];
        int total = 0;
        for (Producto p : productos) {
            total += p.valor();
            if (p.valor() > mayor.valor()) {
                mayor = p;
            }
        }
        System.out.println("Mayor valor: " + mayor.nombre + " ($" + mayor.valor() + ")");
        System.out.println("Total: $" + total);
    }
}
```

<!-- explicacion -->
`mayor` no es una copia del producto: es otra flecha hacia uno de los objetos del arreglo. Por eso basta con cambiar a qué apunta cuando aparece uno de más valor. Usar `>` y no `>=` deja ganar al primero en un empate.

<!-- pasos -->
1. Guarda los tres datos en la clase y calcula el valor multiplicando precio y stock.
2. Crea un arreglo de productos y llénalo con lo que lees.
3. Parte suponiendo que el primero es el mayor.
4. Recorre todos: suma cada valor al total y, si uno supera al mayor, quédate con él.
5. Muestra el nombre y el valor del mayor, y después el total.

<!-- ojo -->
Si dos empatan, se queda el que llegó primero.

<!-- pregunta -->
```quiz
question: Hay 30 cuadernos de $2000 y 2 mochilas de $25000. ¿Cuál tiene mayor valor?
options:
  - El cuaderno
  - La mochila
  - Empatan
answer: 0
explain: "El valor es precio por stock: $60000 contra $50000."
```
