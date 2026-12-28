---
title: Productos sin stock
difficulty: media
minutes: 12
tags:
  - listas de objetos
  - quitar recorriendo
summary: Quita de una lista de objetos los productos agotados.
hints:
  - Guarda los productos en un ArrayList<Producto> mientras los lees.
  - text: Para quitar mientras recorres, usa un for con índice desde size() - 1 hasta 0.
    after: 2
  - text: Guarda los nombres de los quitados en otra lista para mostrarlos después, en el orden original.
    after: 3
tests:
  - in: |-
      Cuaderno 30
      Agenda 0
      Goma 12
      Regla 0
      fin
    out: |
      Agotados: Agenda Regla
      Disponibles: Cuaderno Goma
  - in: |-
      Lapiz 0
      fin
    out: |
      Agotados: Lapiz
      Disponibles: ninguno
  - in: |-
      A 1
      B 0
      C 0
      D 2
      E 0
      fin
    hidden: true
    out: |
      Agotados: B C E
      Disponibles: A D
---

Escribe una clase `Producto` con nombre y stock. Lee productos, cada uno con un nombre de una palabra y su stock, hasta `fin`. Quita de la lista los que tienen stock 0 y muestra los que se quitaron y los que quedan, cada grupo en el orden en que llegaron. Si un grupo queda vacío, muestra `ninguno`.

Con esta entrada:

```text
Cuaderno 30
Agenda 0
Goma 12
Regla 0
fin
```

la salida es:

```output
Agotados: Agenda Regla
Disponibles: Cuaderno Goma
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Producto {
    private String nombre;
    private int stock;

    public Producto(String nombre, int stock) {
        this.nombre = nombre;
        this.stock = stock;
    }

    public String getNombre() {
        return nombre;
    }

    public int getStock() {
        return stock;
    }
}

public class Main {
    static String nombres(ArrayList<String> lista) {
        if (lista.isEmpty()) {
            return "ninguno";
        }
        return String.join(" ", lista);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Producto> productos = new ArrayList<>();
        String nombre = sc.next();
        while (!nombre.equals("fin")) {
            productos.add(new Producto(nombre, sc.nextInt()));
            nombre = sc.next();
        }
        ArrayList<String> agotados = new ArrayList<>();
        for (int i = productos.size() - 1; i >= 0; i--) {
            if (productos.get(i).getStock() == 0) {
                agotados.add(0, productos.get(i).getNombre());
                productos.remove(i);
            }
        }
        ArrayList<String> disponibles = new ArrayList<>();
        for (Producto p : productos) {
            disponibles.add(p.getNombre());
        }
        System.out.println("Agotados: " + nombres(agotados));
        System.out.println("Disponibles: " + nombres(disponibles));
    }
}
```

<!-- explicacion -->
Como el ciclo va desde el final, los agotados aparecen al revés; `add(0, ...)` los agrega al principio y así quedan en el orden original. `String.join(" ", lista)` une los textos de una lista con un espacio entre cada uno; con un ciclo y un `StringBuilder` también se puede.

<!-- pasos -->
1. Lee los productos y guárdalos en una lista hasta la palabra de término.
2. Recórrela desde el final y quita los que no tienen stock, anotando sus nombres en otra lista.
3. Como vas al revés, pon cada nombre al comienzo de los agotados.
4. Junta los nombres de los que quedaron.
5. Muestra cada grupo con espacios, o el mensaje del enunciado si está vacío.

<!-- ojo -->
Los dos grupos van en el orden en que llegaron los productos.
