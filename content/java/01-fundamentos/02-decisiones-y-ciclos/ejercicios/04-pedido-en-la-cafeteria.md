---
title: Pedido en la cafetería
difficulty: media
minutes: 12
tags:
  - switch con String
  - while
  - acumulador
summary: Suma un pedido con un switch sobre el nombre de cada producto.
hints:
  - Lee una línea antes del ciclo y otra al final de cada vuelta, como en un ciclo con centinela. El centinela es listo.
  - text: Dentro del ciclo, un switch sobre el producto elige el precio. El default es el producto que no está en la carta.
    after: 2
  - text: El descuento es el 10 % del total con división entera, total / 10, y solo se aplica con 3 productos o más.
    after: 3
tests:
  - in: |-
      cafe
      jugo
      sandwich
      queque
      listo
    out: |
      No tenemos jugo
      Productos: 3
      Descuento: $550
      Total: $4950
  - in: |-
      te
      te
      listo
    out: |
      Productos: 2
      Total: $2000
  - in: listo
    hidden: true
    out: |
      Productos: 0
      Total: $0
  - in: |-
      cafe
      te
      queque
      sandwich
      cafe
      empanada
      listo
    hidden: true
    out: |
      No tenemos empanada
      Productos: 5
      Descuento: $800
      Total: $7200
---

La cafetería vende estos productos:

| Producto | Precio |
| --- | --- |
| `cafe` | $1500 |
| `te` | $1000 |
| `sandwich` | $2800 |
| `queque` | $1200 |

Lee los productos de un pedido, uno por línea, hasta `listo`. Por cada producto que no esté en la carta, muestra `No tenemos` y el producto, y no lo cuentes. Al final, muestra cuántos productos se pidieron y el total. Si el pedido tiene 3 productos o más, antes del total muestra un descuento del 10 %, calculado con división entera.

Con esta entrada:

```text
cafe
jugo
sandwich
queque
listo
```

la salida es:

```output
No tenemos jugo
Productos: 3
Descuento: $550
Total: $4950
```

Con dos `te` y `listo`:

```output
Productos: 2
Total: $2000
```

<!-- solucion -->
```java
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int productos = 0;
        int total = 0;
        String producto = lector.readLine();
        while (!producto.equals("listo")) {
            int precio = 0;
            switch (producto) {
                case "cafe":
                    precio = 1500;
                    break;
                case "te":
                    precio = 1000;
                    break;
                case "sandwich":
                    precio = 2800;
                    break;
                case "queque":
                    precio = 1200;
                    break;
                default:
                    System.out.println("No tenemos " + producto);
            }
            if (precio > 0) {
                productos++;
                total += precio;
            }
            producto = lector.readLine();
        }
        System.out.println("Productos: " + productos);
        if (productos >= 3) {
            int descuento = total / 10;
            System.out.println("Descuento: $" + descuento);
            total -= descuento;
        }
        System.out.println("Total: $" + total);
    }
}
```

<!-- explicacion -->
El `switch` solo decide el precio, y el `if` que viene después lo suma. Así el producto desconocido, que deja `precio` en 0, no se cuenta sin tener que repetir la suma en cada `case`. La palabra `listo` se compara con `equals`: con `!=` el ciclo no se detendría en `listo`, porque cada texto que entrega `readLine` es un objeto nuevo.
