---
title: Carro de compras
difficulty: media
minutes: 15
tags:
  - composición
  - arreglos de objetos
summary: Un carro que junta productos repetidos y calcula su total.
hints:
  - Item guarda nombre, precio y cantidad, con un método subtotal(). Carro guarda un Item[] y cuántos hay.
  - text: Antes de agregar un ítem nuevo, busca en el carro uno con el mismo nombre. Si existe, súmale la cantidad en vez de ocupar otra posición.
    after: 2
  - text: Para sumar cantidad a un Item existente, dale un método void sumar(int cantidad).
    after: 3
tests:
  - in: |-
      Cuaderno 1990 2
      Lapiz 350 5
      Cuaderno 1990 1
      fin
    out: |
      3 x Cuaderno = $5970
      5 x Lapiz = $1750
      Total: $7720
  - in: fin
    out: |
      Carro vacío
  - in: |-
      Agenda 4990 1
      Goma 200 10
      Regla 500 2
      Goma 200 5
      Agenda 4990 1
      fin
    hidden: true
    out: |
      2 x Agenda = $9980
      15 x Goma = $3000
      2 x Regla = $1000
      Total: $13980
---

Escribe dos clases. `Item` guarda el nombre de un producto, su precio y la cantidad, y calcula su subtotal. `Carro` guarda hasta 20 ítems: si llega un producto que ya está, le suma la cantidad en vez de agregar otro ítem. El carro calcula su total y tiene un `toString` con una línea por ítem, en el orden en que llegaron.

Lee productos con su nombre de una palabra, precio y cantidad hasta `fin`, y muestra el carro y el total. Si no hay productos, muestra `Carro vacío`.

Con esta entrada:

```text
Cuaderno 1990 2
Lapiz 350 5
Cuaderno 1990 1
fin
```

la salida es:

```output
3 x Cuaderno = $5970
5 x Lapiz = $1750
Total: $7720
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Item {

}

class Carro {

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

class Item {
    private String nombre;
    private int precio;
    private int cantidad;

    public Item(String nombre, int precio, int cantidad) {
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
    }

    public String getNombre() {
        return nombre;
    }

    public void sumar(int mas) {
        cantidad += mas;
    }

    public int subtotal() {
        return precio * cantidad;
    }

    @Override
    public String toString() {
        return cantidad + " x " + nombre + " = $" + subtotal();
    }
}

class Carro {
    private Item[] items = new Item[20];
    private int cantidad;

    public void agregar(String nombre, int precio, int unidades) {
        for (int i = 0; i < cantidad; i++) {
            if (items[i].getNombre().equals(nombre)) {
                items[i].sumar(unidades);
                return;
            }
        }
        items[cantidad] = new Item(nombre, precio, unidades);
        cantidad++;
    }

    public boolean estaVacio() {
        return cantidad == 0;
    }

    public int total() {
        int total = 0;
        for (int i = 0; i < cantidad; i++) {
            total += items[i].subtotal();
        }
        return total;
    }

    @Override
    public String toString() {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < cantidad; i++) {
            sb.append(items[i]).append("\n");
        }
        sb.append("Total: $").append(total());
        return sb.toString();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Carro carro = new Carro();
        String nombre = sc.next();
        while (!nombre.equals("fin")) {
            carro.agregar(nombre, sc.nextInt(), sc.nextInt());
            nombre = sc.next();
        }
        if (carro.estaVacio()) {
            System.out.println("Carro vacío");
        } else {
            System.out.println(carro);
        }
    }
}
```

<!-- explicacion -->
Cada clase hace su parte: `Item` sabe calcular su subtotal y mostrarse, y `Carro` sabe juntar ítems y sumar. El `return` dentro del ciclo de `agregar` termina el método apenas encuentra el producto repetido, así que la parte que crea un ítem nuevo solo se ejecuta si no lo encontró. `sb.append(items[i])` usa el `toString` de cada ítem.

<!-- pasos -->
1. Cada ítem guarda su nombre, su precio y su cantidad, y calcula su subtotal.
2. El carro guarda un arreglo de ítems y cuántos lleva.
3. Al agregar, busca primero si el producto ya está. Si está, súmale la cantidad.
4. Si no está, crea un ítem en la primera posición libre.
5. El total suma los subtotales, y el texto junta una línea por ítem.

<!-- ojo -->
Los nombres son textos: hay que comparar lo que dicen.

<!-- pregunta -->
```quiz
question: Agregas 2 de Cuaderno, 5 de Lapiz y otra vez 1 de Cuaderno. ¿Cuántos ítems hay en el carro?
options:
  - "3"
  - "2"
  - "8"
answer: 1
explain: El último se suma al Cuaderno que ya estaba, que queda en 3.
```
