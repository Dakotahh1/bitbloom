---
title: Lista de espera del restaurante
difficulty: media
minutes: 15
tags:
  - listas de objetos
  - diagrama de clases
summary: Implementa dos clases desde un diagrama para sentar grupos según el tamaño de cada mesa.
hints:
  - llegar agrega el grupo al final y devuelve grupos.size(), que es su lugar en la fila.
  - text: sentar recorre la lista en orden y, con el primer grupo que cabe, devuelve grupos.remove(i), que quita el grupo y lo entrega. Si nadie cabe, devuelve null.
    after: 2
  - text: Para el toString de la lista, arma el texto con un StringBuilder y agrega ", " antes de cada grupo menos el primero.
    after: 3
tests:
  - in: |-
      llega Rojas 4
      llega Soto 2
      llega Pérez 6
      mesa 3
      mesa 5
      se-va Pérez
      mesa 2
      fin
    out: |
      Rojas espera en el lugar 1
      Soto espera en el lugar 2
      Pérez espera en el lugar 3
      Pasa Soto (2)
      Pasa Rojas (4)
      Pérez se fue
      Nadie cabe en una mesa de 2
      No queda nadie
  - in: |-
      llega Ana 2
      llega Luis 3
      se-va Marta
      mesa 1
      fin
    out: |
      Ana espera en el lugar 1
      Luis espera en el lugar 2
      Marta no está
      Nadie cabe en una mesa de 1
      Quedan: Ana (2), Luis (3)
  - in: |-
      llega A 2
      llega B 2
      llega C 8
      se-va A
      llega D 1
      mesa 8
      mesa 1
      fin
    hidden: true
    out: |
      A espera en el lugar 1
      B espera en el lugar 2
      C espera en el lugar 3
      A se fue
      D espera en el lugar 3
      Pasa B (2)
      Pasa D (1)
      Quedan: C (8)
---

Un restaurante anota a los grupos que esperan mesa. Cuando se desocupa una, pasa el primer grupo de la fila que quepa en ella, aunque no sea el primero en llegar. Implementa este diagrama:

```text
+---------------------------------+          +------------------------+
| ListaDeEspera                   |          | Grupo                  |
+---------------------------------+ 1      * +------------------------+
| - grupos: ArrayList<Grupo>      |<>--------| - nombre: String       |
+---------------------------------+          | - personas: int        |
| + llegar(g: Grupo): int         |          +------------------------+
| + sentar(capacidad: int): Grupo |          | + getNombre(): String  |
| + irse(nombre: String): boolean |          | + getPersonas(): int   |
| + estaVacia(): boolean          |          | + toString(): String   |
| + toString(): String            |          +------------------------+
+---------------------------------+
```

`llegar` devuelve el lugar del grupo en la fila, `sentar` devuelve el grupo que pasa o `null`, e `irse` devuelve si el grupo estaba. Un grupo se muestra como `nombre (personas)`, y la lista, con sus grupos separados por coma. Los nombres no se repiten.

Lee órdenes hasta `fin`:

- `llega nombre personas`: muestra `nombre espera en el lugar` y su lugar;
- `mesa capacidad`: muestra `Pasa` y el grupo, o `Nadie cabe en una mesa de` y la capacidad;
- `se-va nombre`: muestra `nombre se fue` o `nombre no está`.

Al terminar, muestra `Quedan:` y la lista, o `No queda nadie`.

Con esta entrada:

```text
llega Rojas 4
llega Soto 2
llega Pérez 6
mesa 3
mesa 5
se-va Pérez
mesa 2
fin
```

la salida es:

```output
Rojas espera en el lugar 1
Soto espera en el lugar 2
Pérez espera en el lugar 3
Pasa Soto (2)
Pasa Rojas (4)
Pérez se fue
Nadie cabe en una mesa de 2
No queda nadie
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Grupo {
    private String nombre;
    private int personas;

    public Grupo(String nombre, int personas) {
        this.nombre = nombre;
        this.personas = personas;
    }

    public String getNombre() {
        return nombre;
    }

    public int getPersonas() {
        return personas;
    }

    @Override
    public String toString() {
        return nombre + " (" + personas + ")";
    }
}

class ListaDeEspera {
    private ArrayList<Grupo> grupos = new ArrayList<>();

    public int llegar(Grupo g) {
        grupos.add(g);
        return grupos.size();
    }

    public Grupo sentar(int capacidad) {
        for (int i = 0; i < grupos.size(); i++) {
            if (grupos.get(i).getPersonas() <= capacidad) {
                return grupos.remove(i);
            }
        }
        return null;
    }

    public boolean irse(String nombre) {
        for (int i = 0; i < grupos.size(); i++) {
            if (grupos.get(i).getNombre().equals(nombre)) {
                grupos.remove(i);
                return true;
            }
        }
        return false;
    }

    public boolean estaVacia() {
        return grupos.isEmpty();
    }

    @Override
    public String toString() {
        StringBuilder sb = new StringBuilder();
        for (Grupo g : grupos) {
            if (sb.length() > 0) {
                sb.append(", ");
            }
            sb.append(g);
        }
        return sb.toString();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ListaDeEspera lista = new ListaDeEspera();
        String orden = sc.next();
        while (!orden.equals("fin")) {
            if (orden.equals("llega")) {
                String nombre = sc.next();
                int personas = sc.nextInt();
                int lugar = lista.llegar(new Grupo(nombre, personas));
                System.out.println(nombre + " espera en el lugar " + lugar);
            } else if (orden.equals("mesa")) {
                int capacidad = sc.nextInt();
                Grupo g = lista.sentar(capacidad);
                if (g == null) {
                    System.out.println("Nadie cabe en una mesa de " + capacidad);
                } else {
                    System.out.println("Pasa " + g);
                }
            } else {
                String nombre = sc.next();
                if (lista.irse(nombre)) {
                    System.out.println(nombre + " se fue");
                } else {
                    System.out.println(nombre + " no está");
                }
            }
            orden = sc.next();
        }
        if (lista.estaVacia()) {
            System.out.println("No queda nadie");
        } else {
            System.out.println("Quedan: " + lista);
        }
    }
}
```

<!-- explicacion -->
En el diagrama, el rombo del lado de `ListaDeEspera` dice que la lista contiene a sus grupos, y el `1` y el `*`, que una lista tiene muchos. `remove(i)` devuelve el elemento que quitó, así que `sentar` saca al grupo de la fila y se lo entrega al `main` en el mismo paso. Que `sentar` devuelva `null` cuando nadie cabe deja la decisión del mensaje en el `main`: la clase solo maneja la fila.
