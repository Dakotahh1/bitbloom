---
title: Productos ordenados
difficulty: media
minutes: 12
tags:
  - Comparable
  - Comparator
summary: Ordena productos por precio con Comparable y por nombre con Comparator.
hints:
  - Producto implementa Comparable<Producto> y su compareTo compara precios. Si empatan, compara nombres.
  - text: Para el orden por nombre, usa lista.sort(Comparator.comparing(Producto::getNombre)).
    after: 2
tests:
  - in: |-
      Mochila 24990
      Lapiz 350
      Cuaderno 1990
      Agenda 1990
    out: |
      Por precio: [Lapiz $350, Agenda $1990, Cuaderno $1990, Mochila $24990]
      Por nombre: [Agenda $1990, Cuaderno $1990, Lapiz $350, Mochila $24990]
      Más caro: Mochila $24990
  - in: Goma 200
    out: |
      Por precio: [Goma $200]
      Por nombre: [Goma $200]
      Más caro: Goma $200
  - in: |-
      c 3
      b 2
      a 1
      d 2
    hidden: true
    out: |
      Por precio: [a $1, b $2, d $2, c $3]
      Por nombre: [a $1, b $2, c $3, d $2]
      Más caro: c $3
---

Escribe una clase `Producto`, con nombre y precio, que implemente `Comparable`: los productos se ordenan por precio, de menor a mayor, y si cuestan lo mismo, por nombre. Lee productos hasta que se acabe la entrada, cada uno con un nombre de una palabra y su precio. Muéstralos ordenados por precio, después ordenados por nombre, y al final el más caro.

Con esta entrada:

```text
Mochila 24990
Lapiz 350
Cuaderno 1990
Agenda 1990
```

la salida es:

```output
Por precio: [Lapiz $350, Agenda $1990, Cuaderno $1990, Mochila $24990]
Por nombre: [Agenda $1990, Cuaderno $1990, Lapiz $350, Mochila $24990]
Más caro: Mochila $24990
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Scanner;

class Producto implements Comparable<Producto> {
    private String nombre;
    private int precio;

    public Producto(String nombre, int precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    public String getNombre() {
        return nombre;
    }

    @Override
    public int compareTo(Producto otro) {
        if (precio != otro.precio) {
            return Integer.compare(precio, otro.precio);
        }
        return nombre.compareTo(otro.nombre);
    }

    @Override
    public String toString() {
        return nombre + " $" + precio;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Producto> lista = new ArrayList<>();
        while (sc.hasNext()) {
            lista.add(new Producto(sc.next(), sc.nextInt()));
        }
        Collections.sort(lista);
        System.out.println("Por precio: " + lista);
        lista.sort(Comparator.comparing(Producto::getNombre));
        System.out.println("Por nombre: " + lista);
        System.out.println("Más caro: " + Collections.max(lista));
    }
}
```

<!-- explicacion -->
`Collections.max` usa el `compareTo` de la clase, así que entrega el más caro aunque la lista esté ordenada por nombre en ese momento. El desempate por nombre dentro de `compareTo` hace que el orden por precio no dependa del orden de llegada.

<!-- pasos -->
1. El producto guarda nombre y precio, y promete que se puede comparar con otro producto.
2. Al comparar decide el precio y, si es igual, el nombre.
3. Lee todos en una lista y ordénala con su orden natural.
4. Para el orden por nombre, entrega un Comparator al ordenar.
5. El más caro es el máximo según el orden natural.

<!-- ojo -->
Al buscar el más caro, la lista ya está ordenada por nombre: no es el último.

<!-- pregunta -->
```quiz
question: Hay Te a $900, Sal a $300 y Pan a $900. ¿Cómo quedan por precio?
options:
  - Sal, Te, Pan
  - Sal, Pan, Te
  - Pan, Te, Sal
answer: 1
explain: Los dos que cuestan $900 se ordenan por nombre.
```
