---
title: Puntos de fidelidad
difficulty: facil
minutes: 12
tags:
  - mapas de objetos
  - insertar en orden
summary: Acumula los puntos de los clientes de una tienda y ordénalos en un ranking.
tests:
  - in: |-
      Ana 15990
      Luis 8500
      Ana 4200
      Bruno 999
      Luis 12000
      Zoe 20000
    out: |
      1. Luis: 20 puntos
      2. Zoe: 20 puntos
      3. Ana: 19 puntos
      4. Bruno: 0 puntos
      Puntos entregados: 59
  - in: Pip 1500
    out: |
      1. Pip: 1 punto
      Puntos entregados: 1
  - in: |-
      a 999
      b 1000
      a 1001
      c 3000
    hidden: true
    out: |
      1. c: 3 puntos
      2. a: 1 punto
      3. b: 1 punto
      Puntos entregados: 5
  - in: |-
      Rosa 120000
      Ivan 60000
      Rosa 500
      Ivan 60500
    hidden: true
    out: |
      1. Ivan: 120 puntos
      2. Rosa: 120 puntos
      Puntos entregados: 240
---

Una tienda da 1 punto por cada $1000 completos de una compra: una de $15990 da 15 puntos. Lee compras hasta que se acabe la entrada, cada una con el nombre del cliente, una palabra, y el monto.

Escribe una clase `Cliente`, con su nombre y sus puntos, que sepa sumar los puntos de una compra, y una clase `Tienda` que guarde a sus clientes en un mapa, del nombre al `Cliente`. La tienda registra cada compra y entrega el ranking: una lista de clientes ordenada de más a menos puntos y, si empatan, por nombre.

El diagrama de clases es:

```text
+-----------------------------------------+          +-----------------------+
| Tienda                                  |          | Cliente               |
+-----------------------------------------+ 1      * +-----------------------+
| - clientes: TreeMap<String,Cliente>     |<>--------| - nombre: String      |
+-----------------------------------------+          | - puntos: int         |
| + registrar(nombre: String, monto: int) |          +-----------------------+
| + ranking(): ArrayList<Cliente>         |          | + comprar(monto: int) |
| + puntosEntregados(): int               |          | + getNombre(): String |
+-----------------------------------------+          | + getPuntos(): int    |
                                                     | + toString(): String  |
                                                     +-----------------------+
```

Muestra el ranking numerado, con `punto` o `puntos` según corresponda, y al final el total de puntos entregados.

Con esta entrada:

```text
Ana 15990
Luis 8500
Ana 4200
Bruno 999
Luis 12000
Zoe 20000
```

la salida es:

```output
1. Luis: 20 puntos
2. Zoe: 20 puntos
3. Ana: 19 puntos
4. Bruno: 0 puntos
Puntos entregados: 59
```

Con la entrada `Pip 1500`:

```output
1. Pip: 1 punto
Puntos entregados: 1
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;
import java.util.TreeMap;

class Cliente {
    private String nombre;
    private int puntos;

    public Cliente(String nombre) {
        this.nombre = nombre;
    }

    public void comprar(int monto) {
        puntos += monto / 1000;
    }

    public String getNombre() {
        return nombre;
    }

    public int getPuntos() {
        return puntos;
    }

    @Override
    public String toString() {
        return nombre + ": " + puntos + (puntos == 1 ? " punto" : " puntos");
    }
}

class Tienda {
    private TreeMap<String, Cliente> clientes = new TreeMap<>();

    public void registrar(String nombre, int monto) {
        if (!clientes.containsKey(nombre)) {
            clientes.put(nombre, new Cliente(nombre));
        }
        clientes.get(nombre).comprar(monto);
    }

    public ArrayList<Cliente> ranking() {
        ArrayList<Cliente> lista = new ArrayList<>();
        for (Cliente c : clientes.values()) {
            int i = 0;
            while (i < lista.size() && lista.get(i).getPuntos() >= c.getPuntos()) {
                i++;
            }
            lista.add(i, c);
        }
        return lista;
    }

    public int puntosEntregados() {
        int total = 0;
        for (Cliente c : clientes.values()) {
            total += c.getPuntos();
        }
        return total;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Tienda tienda = new Tienda();
        while (sc.hasNext()) {
            String nombre = sc.next();
            int monto = sc.nextInt();
            tienda.registrar(nombre, monto);
        }
        ArrayList<Cliente> ranking = tienda.ranking();
        for (int i = 0; i < ranking.size(); i++) {
            System.out.println((i + 1) + ". " + ranking.get(i));
        }
        System.out.println("Puntos entregados: " + tienda.puntosEntregados());
    }
}
```

<!-- explicacion -->
El mapa guarda objetos, no números: `clientes.get(nombre)` entrega el `Cliente` mismo, y `comprar` cambia sus puntos dentro del mapa sin volver a hacer `put`. El ranking es una lista nueva: recorre los clientes en el orden del `TreeMap`, que es por nombre, y mete a cada uno antes del primero que tenga menos puntos. Un empate queda detrás de los que ya estaban, así que los empatados siguen por nombre, y el mapa no cambia. `monto / 1000` es división entera, por eso los $999 de Bruno no dan puntos.
