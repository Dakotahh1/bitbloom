---
title: Pedidos de la cocina
difficulty: facil
minutes: 10
tags:
  - TreeMap en atributos
  - getOrDefault
summary: Completa una cocina que cuenta en un mapa cuántas veces se pidió cada plato.
hints:
  - getOrDefault(plato, 0) entrega lo que lleva el plato, o 0 si nunca se pidió. Súmale la cantidad y guárdalo con put.
  - text: Para el total, recorre pedidos.values(). Para el más pedido, recorre las claves y quédate con el plato de cantidad más alta.
    after: 2
  - text: El TreeMap entrega las claves en orden alfabético, así que si cambias al plato solo cuando su cantidad es mayor, el empate lo gana el primero.
    after: 3
tests:
  - in: |-
      pedir completo 2
      pedir sopaipilla 5
      pedir completo 1
      consultar completo
      consultar empanada
      pedir empanada 3
      cierre
    out: |
      Pedidos de completo: 3
      Pedidos de empanada: 0
      completo: 3
      empanada: 3
      sopaipilla: 5
      Total: 11
      Más pedido: sopaipilla
  - in: |-
      consultar pan
      cierre
    out: |
      Pedidos de pan: 0
      Sin pedidos
  - in: |-
      pedir te 2
      pedir cafe 2
      pedir agua 1
      cierre
    hidden: true
    out: |
      agua: 1
      cafe: 2
      te: 2
      Total: 5
      Más pedido: cafe
  - in: |-
      pedir pan 1
      pedir pan 1
      consultar pan
      pedir pan 10
      cierre
    hidden: true
    out: |
      Pedidos de pan: 2
      pan: 12
      Total: 12
      Más pedido: pan
---

El `main` ya está escrito. Completa la clase `Cocina`, que guarda en un `TreeMap` privado cuántas veces se pidió cada plato:

- `pedir(plato, cantidad)` suma esa cantidad al plato;
- `pedidosDe(plato)` dice cuántas veces se ha pedido, 0 si nunca;
- `sinPedidos()` dice si todavía no se pide nada;
- `total()` suma los pedidos de todos los platos;
- `masPedido()` entrega el plato con más pedidos; si hay empate, el primero en orden alfabético;
- `mostrar()` muestra cada plato con su cantidad, en orden alfabético.

Las cantidades son de al menos 1. Con esta entrada:

```text
pedir completo 2
pedir sopaipilla 5
pedir completo 1
consultar completo
consultar empanada
pedir empanada 3
cierre
```

la salida es:

```output
Pedidos de completo: 3
Pedidos de empanada: 0
completo: 3
empanada: 3
sopaipilla: 5
Total: 11
Más pedido: sopaipilla
```

<!-- plantilla -->
```java
import java.util.Scanner;
import java.util.TreeMap;

class Cocina {
    private TreeMap<String, Integer> pedidos = new TreeMap<>();

    public void pedir(String plato, int cantidad) {
    }

    public int pedidosDe(String plato) {
        return 0;
    }

    public boolean sinPedidos() {
        return true;
    }

    public int total() {
        return 0;
    }

    public String masPedido() {
        return "";
    }

    public void mostrar() {
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Cocina cocina = new Cocina();
        String orden = sc.next();
        while (!orden.equals("cierre")) {
            String plato = sc.next();
            if (orden.equals("pedir")) {
                cocina.pedir(plato, sc.nextInt());
            } else {
                System.out.println("Pedidos de " + plato + ": " + cocina.pedidosDe(plato));
            }
            orden = sc.next();
        }
        if (cocina.sinPedidos()) {
            System.out.println("Sin pedidos");
        } else {
            cocina.mostrar();
            System.out.println("Total: " + cocina.total());
            System.out.println("Más pedido: " + cocina.masPedido());
        }
    }
}
```

<!-- solucion -->
```java
import java.util.Scanner;
import java.util.TreeMap;

class Cocina {
    private TreeMap<String, Integer> pedidos = new TreeMap<>();

    public void pedir(String plato, int cantidad) {
        pedidos.put(plato, pedidos.getOrDefault(plato, 0) + cantidad);
    }

    public int pedidosDe(String plato) {
        return pedidos.getOrDefault(plato, 0);
    }

    public boolean sinPedidos() {
        return pedidos.isEmpty();
    }

    public int total() {
        int suma = 0;
        for (int n : pedidos.values()) {
            suma += n;
        }
        return suma;
    }

    public String masPedido() {
        String mejor = "";
        int maximo = 0;
        for (String plato : pedidos.keySet()) {
            if (pedidos.get(plato) > maximo) {
                mejor = plato;
                maximo = pedidos.get(plato);
            }
        }
        return mejor;
    }

    public void mostrar() {
        for (String plato : pedidos.keySet()) {
            System.out.println(plato + ": " + pedidos.get(plato));
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Cocina cocina = new Cocina();
        String orden = sc.next();
        while (!orden.equals("cierre")) {
            String plato = sc.next();
            if (orden.equals("pedir")) {
                cocina.pedir(plato, sc.nextInt());
            } else {
                System.out.println("Pedidos de " + plato + ": " + cocina.pedidosDe(plato));
            }
            orden = sc.next();
        }
        if (cocina.sinPedidos()) {
            System.out.println("Sin pedidos");
        } else {
            cocina.mostrar();
            System.out.println("Total: " + cocina.total());
            System.out.println("Más pedido: " + cocina.masPedido());
        }
    }
}
```

<!-- explicacion -->
`getOrDefault` evita preguntar con `containsKey` si el plato ya estaba: la primera vez parte de 0. Consultar un plato que nunca se pidió no lo agrega al mapa, porque solo `put` agrega claves, así que `empanada` no aparece en el cierre hasta que alguien la pide. El `main` no sabe que hay un mapa: si mañana la cocina guardara los pedidos de otra forma, solo cambiaría la clase.

<!-- pasos -->
1. Al pedir, toma lo que lleva ese plato, o cero si es nuevo, súmale la cantidad y guárdalo.
2. Para consultar, entrega lo que lleva, o cero si no está.
3. El total suma los valores del mapa.
4. Para el más pedido, recorre los platos y cambia el mejor solo cuando otro lo supera.
5. Para mostrar, recorre los platos: el mapa ya los tiene en orden alfabético.

<!-- ojo -->
Consultar un plato que nadie pidió no lo agrega a la carta.

<!-- pregunta -->
```quiz
question: Hay 5 pedidos de completo y 5 de sopaipilla. ¿Cuál es el más pedido?
options:
  - completo
  - sopaipilla
  - Los dos
answer: 0
explain: Si empatan, gana el primero en orden alfabético.
```
