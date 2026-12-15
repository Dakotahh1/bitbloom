---
title: Zoológico
difficulty: media
minutes: 20
tags:
  - abstract
  - interfaces
  - instanceof
summary: Calcula la comida del día y ordena a los animales peligrosos.
tests:
  - in: |-
      leon Simba
      elefante Dumbo 4000
      serpiente Kaa 4
      serpiente Nagini 9
      leon Nala
    out: |
      Simba: 7 kg
      Dumbo: 200 kg
      Kaa: 4 kg
      Nagini: 9 kg
      Nala: 7 kg
      Total: 227 kg
      Peligrosos:
        Nagini (10)
        Nala (9)
        Simba (9)
        Kaa (7)
  - in: elefante Jumbo 5000
    out: |
      Jumbo: 250 kg
      Total: 250 kg
      Peligrosos: ninguno
  - in: |-
      serpiente B 6
      leon A
      serpiente C 7
    hidden: true
    out: |
      B: 6 kg
      A: 7 kg
      C: 7 kg
      Total: 20 kg
      Peligrosos:
        C (10)
        A (9)
        B (9)
---

Un zoológico tiene tres especies, y cada una come una cantidad distinta de kilos al día, con división entera:

- un león come 7 kilos y su nivel de peligro es 9;
- un elefante come el 5 % de su peso y no es peligroso;
- una serpiente come un kilo por cada metro de largo, y su peligro es 3 más su largo, sin pasar de 10.

Escribe una clase abstracta `Animal`, con nombre y un método abstracto para la comida, una interfaz `Peligroso` con un método `nivelPeligro()`, y una subclase por especie. Solo los leones y las serpientes implementan `Peligroso`.

El diagrama de clases es:

```text
                     +------------------------------------+
                     | Animal {abstracta}                 |
                     +------------------------------------+
                     | - nombre: String                   |
                     +------------------------------------+
                     | + getNombre(): String              |
                     | + kilosDeComida(): int {abstracto} |
                     +------------------------------------+
                                        ^
                                        |
            +---------------------------+---------------------------+
            |                           |                           |
+------------------------+  +------------------------+  +------------------------+
| Leon                   |  | Elefante               |  | Serpiente              |
+------------------------+  +------------------------+  +------------------------+
| + kilosDeComida(): int |  | - peso: int            |  | - metros: int          |
| + nivelPeligro(): int  |  +------------------------+  +------------------------+
+------------------------+  | + kilosDeComida(): int |  | + kilosDeComida(): int |
                            +------------------------+  | + nivelPeligro(): int  |
                                                        +------------------------+

+-----------------------+
| <<interfaz>>          |
| Peligroso             |
+-----------------------+
| + nivelPeligro(): int |
+-----------------------+
            ^
            :
     +......+.......+
     :              :
+----------+  +-----------+
| Leon     |  | Serpiente |
+----------+  +-----------+
```

Lee animales hasta que se acabe la entrada: `leon nombre`, `elefante nombre peso` o `serpiente nombre metros`. Muestra la comida de cada uno, el total, y los peligrosos del más peligroso al menos, por nombre si empatan. Si no hay peligrosos, muestra `Peligrosos: ninguno`.

Con esta entrada:

```text
leon Simba
elefante Dumbo 4000
serpiente Kaa 4
serpiente Nagini 9
leon Nala
```

la salida es:

```output
Simba: 7 kg
Dumbo: 200 kg
Kaa: 4 kg
Nagini: 9 kg
Nala: 7 kg
Total: 227 kg
Peligrosos:
  Nagini (10)
  Nala (9)
  Simba (9)
  Kaa (7)
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Scanner;

interface Peligroso {
    int nivelPeligro();
}

abstract class Animal {
    private String nombre;

    public Animal(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public abstract int kilosDeComida();
}

class Leon extends Animal implements Peligroso {
    public Leon(String nombre) {
        super(nombre);
    }

    @Override
    public int kilosDeComida() {
        return 7;
    }

    @Override
    public int nivelPeligro() {
        return 9;
    }
}

class Elefante extends Animal {
    private int peso;

    public Elefante(String nombre, int peso) {
        super(nombre);
        this.peso = peso;
    }

    @Override
    public int kilosDeComida() {
        return peso * 5 / 100;
    }
}

class Serpiente extends Animal implements Peligroso {
    private int metros;

    public Serpiente(String nombre, int metros) {
        super(nombre);
        this.metros = metros;
    }

    @Override
    public int kilosDeComida() {
        return metros;
    }

    @Override
    public int nivelPeligro() {
        return Math.min(10, 3 + metros);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Animal> zoo = new ArrayList<>();
        while (sc.hasNext()) {
            String especie = sc.next();
            String nombre = sc.next();
            if (especie.equals("leon")) {
                zoo.add(new Leon(nombre));
            } else if (especie.equals("elefante")) {
                zoo.add(new Elefante(nombre, sc.nextInt()));
            } else {
                zoo.add(new Serpiente(nombre, sc.nextInt()));
            }
        }
        int total = 0;
        ArrayList<Animal> peligrosos = new ArrayList<>();
        for (Animal a : zoo) {
            System.out.println(a.getNombre() + ": " + a.kilosDeComida() + " kg");
            total += a.kilosDeComida();
            if (a instanceof Peligroso) {
                peligrosos.add(a);
            }
        }
        System.out.println("Total: " + total + " kg");
        if (peligrosos.isEmpty()) {
            System.out.println("Peligrosos: ninguno");
        } else {
            peligrosos.sort(Comparator.comparing((Animal a) -> ((Peligroso) a).nivelPeligro()).reversed()
                    .thenComparing(Animal::getNombre));
            System.out.println("Peligrosos:");
            for (Animal a : peligrosos) {
                System.out.println("  " + a.getNombre() + " (" + ((Peligroso) a).nivelPeligro() + ")");
            }
        }
    }
}
```

<!-- explicacion -->
La lista de peligrosos guarda `Animal`, porque también hace falta el nombre, y la conversión a `Peligroso` es segura porque solo entraron los que pasaron el `instanceof`. En la lambda del comparador hay que escribir el tipo del parámetro, `(Animal a)`, porque `reversed()` impide que Java lo deduzca. Otra forma de ordenar es `sort` con una lambda que compare primero los niveles y después los nombres, como en el control anterior.
