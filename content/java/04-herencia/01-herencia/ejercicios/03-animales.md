---
title: Animales que hablan
difficulty: facil
minutes: 8
tags:
  - polimorfismo
  - sobrescritura
summary: Cada animal hace su propio sonido a través de una lista común.
hints:
  - Animal tiene un nombre y un método sonido() que devuelve "...". Perro, Gato y Vaca lo sobrescriben.
  - text: El método hablar() puede vivir en Animal y usar sonido(); así se escribe una sola vez.
    after: 2
tests:
  - in: perro Firulais gato Michi vaca Lola pez Nemo
    out: |
      Firulais dice guau
      Michi dice miau
      Lola dice muu
      Nemo dice ...
  - in: gato Garfield
    out: |
      Garfield dice miau
  - in: vaca A vaca B perro C
    hidden: true
    out: |
      A dice muu
      B dice muu
      C dice guau
---

Escribe una clase `Animal`, con nombre, y las subclases `Perro`, `Gato` y `Vaca`. Cada animal sabe hablar: muestra su nombre, `dice` y su sonido. Un perro dice `guau`, un gato `miau` y una vaca `muu`; cualquier otro animal dice `...`.

El diagrama de clases es:

```text
                       +--------------------+
                       | Animal             |
                       +--------------------+
                       | - nombre: String   |
                       +--------------------+
                       | + sonido(): String |
                       | + hablar(): String |
                       +--------------------+
                                  ^
                                  |
          +-----------------------+-----------------------+
          |                       |                       |
+--------------------+  +--------------------+  +--------------------+
| Perro              |  | Gato               |  | Vaca               |
+--------------------+  +--------------------+  +--------------------+
| + sonido(): String |  | + sonido(): String |  | + sonido(): String |
+--------------------+  +--------------------+  +--------------------+
```

Lee pares de tipo y nombre hasta que se acabe la entrada, guárdalos en una lista de `Animal` y después haz hablar a cada uno. Un tipo que no es `perro`, `gato` ni `vaca` se guarda como un `Animal` común.

Con la entrada `perro Firulais gato Michi vaca Lola pez Nemo`, la salida es:

```output
Firulais dice guau
Michi dice miau
Lola dice muu
Nemo dice ...
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Animal {
    private String nombre;

    public Animal(String nombre) {
        this.nombre = nombre;
    }

    public String sonido() {
        return "...";
    }

    public String hablar() {
        return nombre + " dice " + sonido();
    }
}

class Perro extends Animal {
    public Perro(String nombre) {
        super(nombre);
    }

    @Override
    public String sonido() {
        return "guau";
    }
}

class Gato extends Animal {
    public Gato(String nombre) {
        super(nombre);
    }

    @Override
    public String sonido() {
        return "miau";
    }
}

class Vaca extends Animal {
    public Vaca(String nombre) {
        super(nombre);
    }

    @Override
    public String sonido() {
        return "muu";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Animal> granja = new ArrayList<>();
        while (sc.hasNext()) {
            String tipo = sc.next();
            String nombre = sc.next();
            if (tipo.equals("perro")) {
                granja.add(new Perro(nombre));
            } else if (tipo.equals("gato")) {
                granja.add(new Gato(nombre));
            } else if (tipo.equals("vaca")) {
                granja.add(new Vaca(nombre));
            } else {
                granja.add(new Animal(nombre));
            }
        }
        for (Animal a : granja) {
            System.out.println(a.hablar());
        }
    }
}
```

<!-- explicacion -->
`hablar` está escrito una sola vez, en `Animal`, y llama a `sonido()`, que cada subclase reemplaza. Las subclases solo dicen lo que tienen de distinto. El único lugar donde importa el tipo es al crear cada animal; después, el ciclo los trata a todos igual.
