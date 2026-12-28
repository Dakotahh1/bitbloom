---
title: Mochila con capacidad
difficulty: facil
minutes: 10
tags:
  - ArrayList en atributos
  - contains
  - remove
summary: Completa una mochila que guarda sus objetos en un ArrayList privado.
hints:
  - tiene devuelve objetos.contains(objeto).
  - text: guardar revisa si objetos.size() ya llegó a la capacidad. Si queda espacio, agrega con add y devuelve true.
    after: 2
  - text: 'remove(objeto) quita la primera aparición y devuelve si la encontró, justo lo que sacar tiene que devolver. toString puede unir el texto con la lista: "Mochila (" + objetos.size() + "/" + capacidad + "): " + objetos.'
    after: 3
tests:
  - in: |-
      3
      guardar agua
      guardar linterna
      guardar agua
      guardar mapa
      guardar chaqueta
      sacar linterna
      guardar chaqueta
      sacar paraguas
      ver
      fin
    out: |
      Guardaste agua
      Guardaste linterna
      Ya llevas agua
      Guardaste mapa
      No cabe chaqueta
      Sacaste linterna
      Guardaste chaqueta
      No llevas paraguas
      Mochila (3/3): [agua, mapa, chaqueta]
  - in: |-
      1
      ver
      guardar pan
      guardar pan
      ver
      fin
    out: |
      Mochila (0/1): []
      Guardaste pan
      Ya llevas pan
      Mochila (1/1): [pan]
  - in: |-
      2
      sacar llave
      guardar llave
      sacar llave
      sacar llave
      ver
      fin
    hidden: true
    out: |
      No llevas llave
      Guardaste llave
      Sacaste llave
      No llevas llave
      Mochila (0/2): []
---

El `main` ya está escrito. Completa la clase `Mochila`, que guarda los nombres de sus objetos en un `ArrayList` privado y tiene una capacidad máxima:

- `tiene(objeto)` dice si el objeto ya está en la mochila;
- `guardar(objeto)` lo agrega al final si queda espacio y devuelve si pudo;
- `sacar(objeto)` lo quita y devuelve si estaba;
- `toString()` entrega `Mochila (cantidad/capacidad):` seguido de la lista, con el formato de `println` de un `ArrayList`.

Con esta entrada, donde el primer número es la capacidad:

```text
3
guardar agua
guardar linterna
guardar agua
guardar mapa
guardar chaqueta
sacar linterna
guardar chaqueta
sacar paraguas
ver
fin
```

la salida es:

```output
Guardaste agua
Guardaste linterna
Ya llevas agua
Guardaste mapa
No cabe chaqueta
Sacaste linterna
Guardaste chaqueta
No llevas paraguas
Mochila (3/3): [agua, mapa, chaqueta]
```

<!-- plantilla -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Mochila {
    private ArrayList<String> objetos = new ArrayList<>();
    private int capacidad;

    public Mochila(int capacidad) {
        this.capacidad = capacidad;
    }

    public boolean tiene(String objeto) {
        return false;
    }

    public boolean guardar(String objeto) {
        return false;
    }

    public boolean sacar(String objeto) {
        return false;
    }

    @Override
    public String toString() {
        return "";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Mochila mochila = new Mochila(sc.nextInt());
        String orden = sc.next();
        while (!orden.equals("fin")) {
            if (orden.equals("ver")) {
                System.out.println(mochila);
            } else {
                String objeto = sc.next();
                if (orden.equals("guardar")) {
                    if (mochila.tiene(objeto)) {
                        System.out.println("Ya llevas " + objeto);
                    } else if (mochila.guardar(objeto)) {
                        System.out.println("Guardaste " + objeto);
                    } else {
                        System.out.println("No cabe " + objeto);
                    }
                } else if (mochila.sacar(objeto)) {
                    System.out.println("Sacaste " + objeto);
                } else {
                    System.out.println("No llevas " + objeto);
                }
            }
            orden = sc.next();
        }
    }
}
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Mochila {
    private ArrayList<String> objetos = new ArrayList<>();
    private int capacidad;

    public Mochila(int capacidad) {
        this.capacidad = capacidad;
    }

    public boolean tiene(String objeto) {
        return objetos.contains(objeto);
    }

    public boolean guardar(String objeto) {
        if (objetos.size() == capacidad) {
            return false;
        }
        objetos.add(objeto);
        return true;
    }

    public boolean sacar(String objeto) {
        return objetos.remove(objeto);
    }

    @Override
    public String toString() {
        return "Mochila (" + objetos.size() + "/" + capacidad + "): " + objetos;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Mochila mochila = new Mochila(sc.nextInt());
        String orden = sc.next();
        while (!orden.equals("fin")) {
            if (orden.equals("ver")) {
                System.out.println(mochila);
            } else {
                String objeto = sc.next();
                if (orden.equals("guardar")) {
                    if (mochila.tiene(objeto)) {
                        System.out.println("Ya llevas " + objeto);
                    } else if (mochila.guardar(objeto)) {
                        System.out.println("Guardaste " + objeto);
                    } else {
                        System.out.println("No cabe " + objeto);
                    }
                } else if (mochila.sacar(objeto)) {
                    System.out.println("Sacaste " + objeto);
                } else {
                    System.out.println("No llevas " + objeto);
                }
            }
            orden = sc.next();
        }
    }
}
```

<!-- explicacion -->
La lista es privada: el `main` no puede agregar objetos sin pasar por `guardar`, así que nadie se salta la capacidad. Con un arreglo habrías necesitado un contador aparte y correr los elementos al sacar uno; el `ArrayList` lleva su propio `size()` y cierra el hueco solo. `remove` con un `String` busca con `equals` y devuelve un `boolean`, así que `sacar` cabe en una línea. Al unir la lista con un texto, se usa su `toString`, que ya trae los corchetes y las comas.

<!-- pasos -->
1. Para saber si tiene un objeto, pregúntaselo a la lista.
2. Al guardar, compara cuántos hay con la capacidad. Si está llena, responde que no.
3. Si queda espacio, agrégalo al final y responde que sí.
4. Al sacar, la propia lista lo quita y te dice si estaba.
5. El texto junta la cantidad, la capacidad y la lista.

<!-- ojo -->
La capacidad va en el texto después de la cantidad que hay, no al revés.
