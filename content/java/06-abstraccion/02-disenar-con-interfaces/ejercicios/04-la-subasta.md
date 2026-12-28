---
title: La subasta
difficulty: media
minutes: 30
tags:
  - interface
  - estrategias
summary: Enfrenta a postores con estrategias distintas en una subasta.
hints:
  - 'La interfaz Postor tiene dos métodos: getNombre y ofrecer, que recibe el precio actual y devuelve la oferta, o 0 si se retira.'
  - text: En realizar, da vueltas por la lista mientras en la última vuelta alguien haya subido el precio. Al que va ganando no se le pregunta.
    after: 2
  - text: Una oferta vale solo si es mayor que el precio actual. Así no importa si una estrategia responde cualquier cosa.
    after: 3
tests:
  - in: |-
      10000
      cauto Ana 15000
      audaz Luis 30000
      redondo Sol 40000
    out: |
      Ana ofrece $11000
      Luis ofrece $22000
      Sol ofrece $30000
      Gana Sol con $30000
  - in: |-
      5000
      cauto Ana 4000
    out: |
      Nadie ofreció
  - in: |-
      1000
      cauto Eva 3000
      cauto Leo 5000
    out: |
      Eva ofrece $2000
      Leo ofrece $3000
      Gana Leo con $3000
  - in: |-
      7000
      redondo Teo 60000
      audaz Mia 50000
      cauto Raul 52000
      audaz Nora 21000
    hidden: true
    out: |
      Teo ofrece $10000
      Mia ofrece $20000
      Raul ofrece $21000
      Teo ofrece $30000
      Mia ofrece $50000
      Raul ofrece $51000
      Teo ofrece $60000
      Gana Teo con $60000
  - in: |-
      10000
      audaz A 10000
      redondo B 19999
      cauto C 11000
      cauto D 12000
    hidden: true
    out: |
      C ofrece $11000
      D ofrece $12000
      Gana D con $12000
---

En una subasta, el precio sube con cada oferta hasta que nadie quiere ofrecer más. La subasta no sabe cómo piensa cada postor. Solo le muestra el precio actual y le pregunta cuánto ofrece:

```uml
class Subasta
  + agregar(p: Postor)
  + realizar(base: int)

interface Postor
  + getNombre(): String
  + ofrecer(actual: int): int

class Cauto
class Audaz
class Redondo

Subasta --> "0..*" Postor
Postor <|.. Cauto
Postor <|.. Audaz
Postor <|.. Redondo
fila: Subasta
fila: Postor
fila: Cauto Audaz Redondo
```

Los tres se crean con su nombre y la plata que tienen, y `ofrecer` devuelve 0 cuando se retiran:

- `Cauto` ofrece $1000 más que el precio actual, si le alcanza.
- `Audaz` ofrece el doble del precio actual. Si no le alcanza, ofrece todo lo que tiene, siempre que sea más que el precio actual.
- `Redondo` ofrece el siguiente múltiplo de $10000 que sea mayor que el precio actual, si le alcanza.

`realizar` parte con el precio base y le pregunta a cada postor en el orden en que se agregaron, una y otra vez, saltándose al que va ganando. Cada oferta mayor que el precio actual se muestra y pasa a ser el precio. Termina cuando en una vuelta completa nadie ofrece, y muestra al ganador, o `Nadie ofreció`.

`Main` lee el precio base y los postores. Con esta entrada:

```text
10000
cauto Ana 15000
audaz Luis 30000
redondo Sol 40000
```

la salida es:

```output
Ana ofrece $11000
Luis ofrece $22000
Sol ofrece $30000
Gana Sol con $30000
```

Sol no paga más de $30000, porque nadie la obligó a subir.

<!-- plantilla -->
```java
import java.io.*;
import java.util.ArrayList;

interface Postor {

}

class Subasta {

}

class Cauto {

}

class Audaz {

}

class Redondo {

}

public class Main {
    static Postor crear(String[] p) {
        int plata = Integer.parseInt(p[2]);
        switch (p[0]) {
            case "cauto":
                return new Cauto(p[1], plata);
            case "audaz":
                return new Audaz(p[1], plata);
            default:
                return new Redondo(p[1], plata);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int base = Integer.parseInt(lector.readLine());
        Subasta subasta = new Subasta();
        String linea = lector.readLine();
        while (linea != null) {
            subasta.agregar(crear(linea.split(" ")));
            linea = lector.readLine();
        }
        subasta.realizar(base);
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.ArrayList;

interface Postor {
    String getNombre();

    /** Cuánto ofrece con ese precio actual, o 0 si se retira. */
    int ofrecer(int actual);
}

class Subasta {
    private ArrayList<Postor> postores = new ArrayList<>();

    public void agregar(Postor p) {
        postores.add(p);
    }

    public void realizar(int base) {
        int precio = base;
        Postor ganador = null;
        boolean subio = true;
        while (subio) {
            subio = false;
            for (Postor p : postores) {
                int oferta = p == ganador ? 0 : p.ofrecer(precio);
                if (oferta > precio) {
                    System.out.println(p.getNombre() + " ofrece $" + oferta);
                    precio = oferta;
                    ganador = p;
                    subio = true;
                }
            }
        }
        System.out.println(ganador == null ? "Nadie ofreció" : "Gana " + ganador.getNombre() + " con $" + precio);
    }
}

abstract class PostorConPlata implements Postor {
    private String nombre;
    protected int plata;

    public PostorConPlata(String nombre, int plata) {
        this.nombre = nombre;
        this.plata = plata;
    }

    @Override
    public String getNombre() {
        return nombre;
    }
}

class Cauto extends PostorConPlata {
    public Cauto(String nombre, int plata) {
        super(nombre, plata);
    }

    @Override
    public int ofrecer(int actual) {
        return actual + 1000 <= plata ? actual + 1000 : 0;
    }
}

class Audaz extends PostorConPlata {
    public Audaz(String nombre, int plata) {
        super(nombre, plata);
    }

    @Override
    public int ofrecer(int actual) {
        if (plata <= actual) {
            return 0;
        }
        return Math.min(2 * actual, plata);
    }
}

class Redondo extends PostorConPlata {
    public Redondo(String nombre, int plata) {
        super(nombre, plata);
    }

    @Override
    public int ofrecer(int actual) {
        int siguiente = (actual / 10000 + 1) * 10000;
        return siguiente <= plata ? siguiente : 0;
    }
}

public class Main {
    static Postor crear(String[] p) {
        int plata = Integer.parseInt(p[2]);
        switch (p[0]) {
            case "cauto":
                return new Cauto(p[1], plata);
            case "audaz":
                return new Audaz(p[1], plata);
            default:
                return new Redondo(p[1], plata);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int base = Integer.parseInt(lector.readLine());
        Subasta subasta = new Subasta();
        String linea = lector.readLine();
        while (linea != null) {
            subasta.agregar(crear(linea.split(" ")));
            linea = lector.readLine();
        }
        subasta.realizar(base);
    }
}
```

<!-- explicacion -->
La interfaz la define `Subasta`, que es quien pregunta. Los tres postores repetían el nombre y la plata, así que la solución agrega una clase abstracta entre la interfaz y ellos: la interfaz dice qué se pide, y `PostorConPlata` guarda lo común. Otro postor podría implementar `Postor` sin pasar por ella, por ejemplo uno sin límite de plata, y la subasta lo aceptaría igual.

<!-- pasos -->
1. La interfaz pide un nombre y cuánto ofrece con cierto precio.
2. Los tres guardan nombre y plata: eso puede ir en una clase abstracta entre medio.
3. Cada uno calcula lo que ofrecería, revisa si le alcanza y responde cero si se retira.
4. La subasta recuerda el precio y quién va ganando. En cada vuelta les pregunta a todos, menos a ese.
5. Si alguien subió el precio hay otra vuelta. Si nadie ofreció en una vuelta completa, terminó.

<!-- ojo -->
Si al audaz no le alcanza para el doble, ofrece todo, pero solo si es más que el precio actual.

<!-- pregunta -->
```quiz
question: El precio va en 20000. ¿Cuánto ofrece Sol, que es Redondo y tiene 40000?
options:
  - "20000"
  - "21000"
  - "30000"
answer: 2
explain: Tiene que ser un múltiplo de 10000 y mayor que el precio actual.
```
