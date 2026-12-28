---
title: Caminantes que cumplen
difficulty: media
minutes: 25
tags:
  - sustitución
  - contratos
summary: Escribe subclases que se portan distinto y aun así cumplen lo que promete la superclase.
hints:
  - recorrido es privado, así que la única forma de avanzar es llamar a super.caminar con los kilómetros que correspondan, y devolver lo que ella devuelve.
  - text: En los tres casos, lo que camina es el menor entre lo que le piden y lo que está dispuesto a caminar en ese tramo.
    after: 2
  - text: Para la cansada, guarda el máximo del próximo tramo. Baja de 2 en 2, pero Math.max(1, ...) evita que llegue a 0 y rompa la promesa.
    after: 3
tests:
  - in: |-
      24
      comun Sol
      tranquilo Luis
      fotografa Ana
      cansada Mia
    out: |
      Sol: 10 10 4
      Luis: 4 4 4 4 4 4
      Ana: 10 10 1 3
      Mia: 8 6 4 2 1 1 1 1
  - in: |-
      3
      tranquilo Leo
      cansada Eva
      fotografa Teo
    out: |
      Leo: 3
      Eva: 3
      Teo: 3
  - in: |-
      45
      fotografa A
      tranquilo B
      cansada C
      comun D
    hidden: true
    out: |
      A: 10 10 1 10 10 1 3
      B: 4 4 4 4 4 4 4 4 4 4 4 1
      C: 8 6 4 2 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
      D: 10 10 10 10 5
  - in: |-
      11
      cansada A
      fotografa B
      cansada C
    hidden: true
    out: |
      A: 8 3
      B: 10 1
      C: 8 3
---

El guía de una caminata le pide a cada persona que avance hasta 10 km por tramo, y le vuelve a pedir hasta que llega a la meta. Confía en lo que promete `Caminante`. Léelo con cuidado en la plantilla: es el contrato que tienen que cumplir todas las subclases.

Escribe tres:

- `Tranquilo` nunca camina más de 4 km en un tramo.
- `Fotografa` camina todo lo que le piden, pero cada tercer tramo se detiene a sacar fotos y camina **lo mínimo que permite el contrato**.
- `Cansada` camina hasta 8 km en su primer tramo, y en cada uno de los siguientes hasta 2 menos que en el anterior: 8, 6, 4, 2. Desde ahí sigue con lo mínimo.

```uml
class Caminante
  - nombre: String
  - recorrido: int
  + caminar(km: int): int
  + getNombre(): String
  + getRecorrido(): int

class Tranquilo
class Fotografa
class Cansada

Caminante <|-- Tranquilo
Caminante <|-- Fotografa
Caminante <|-- Cansada
```

No modifiques `Caminante` ni `Main`, que revisa la promesa en cada tramo. La primera línea es la meta en kilómetros. Con esta entrada:

```text
24
comun Sol
tranquilo Luis
fotografa Ana
cansada Mia
```

la salida es:

```output
Sol: 10 10 4
Luis: 4 4 4 4 4 4
Ana: 10 10 1 3
Mia: 8 6 4 2 1 1 1 1
```

Ana caminó 1 km en su tercer tramo, y Mia nunca bajó de 1. Con un 0, el guía podría quedarse pidiendo tramos para siempre.

<!-- plantilla -->
```java
import java.io.*;

class Caminante {
    private String nombre;
    private int recorrido;

    public Caminante(String nombre) {
        this.nombre = nombre;
    }

    /**
     * Camina un tramo: al menos 1 km, y a lo más los que le piden, que siempre son 1 o más.
     * Devuelve cuántos caminó, y en esa misma cantidad aumenta su recorrido.
     */
    public int caminar(int km) {
        recorrido += km;
        return km;
    }

    public String getNombre() {
        return nombre;
    }

    public int getRecorrido() {
        return recorrido;
    }
}

class Tranquilo {

}

class Fotografa {

}

class Cansada {

}

public class Main {
    /** El guía: pide tramos hasta llegar a la meta, y revisa la promesa en cada uno. */
    static void guiar(Caminante c, int meta) {
        String tramos = "";
        while (c.getRecorrido() < meta) {
            int antes = c.getRecorrido();
            int pide = Math.min(10, meta - antes);
            int camino = c.caminar(pide);
            if (camino < 1 || camino > pide || c.getRecorrido() != antes + camino) {
                System.out.println(c.getNombre() + " no cumplió: le pidieron " + pide + " y caminó " + camino);
                return;
            }
            tramos += " " + camino;
        }
        System.out.println(c.getNombre() + ":" + tramos);
    }

    static Caminante crear(String tipo, String nombre) {
        switch (tipo) {
            case "tranquilo":
                return new Tranquilo(nombre);
            case "fotografa":
                return new Fotografa(nombre);
            case "cansada":
                return new Cansada(nombre);
            default:
                return new Caminante(nombre);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int meta = Integer.parseInt(lector.readLine());
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            guiar(crear(p[0], p[1]), meta);
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Caminante {
    private String nombre;
    private int recorrido;

    public Caminante(String nombre) {
        this.nombre = nombre;
    }

    /**
     * Camina un tramo: al menos 1 km, y a lo más los que le piden, que siempre son 1 o más.
     * Devuelve cuántos caminó, y en esa misma cantidad aumenta su recorrido.
     */
    public int caminar(int km) {
        recorrido += km;
        return km;
    }

    public String getNombre() {
        return nombre;
    }

    public int getRecorrido() {
        return recorrido;
    }
}

class Tranquilo extends Caminante {
    public Tranquilo(String nombre) {
        super(nombre);
    }

    @Override
    public int caminar(int km) {
        return super.caminar(Math.min(km, 4));
    }
}

class Fotografa extends Caminante {
    private int tramos;

    public Fotografa(String nombre) {
        super(nombre);
    }

    @Override
    public int caminar(int km) {
        tramos++;
        return super.caminar(tramos % 3 == 0 ? 1 : km);
    }
}

class Cansada extends Caminante {
    private int maximo = 8;

    public Cansada(String nombre) {
        super(nombre);
    }

    @Override
    public int caminar(int km) {
        int camina = Math.min(km, maximo);
        maximo = Math.max(1, maximo - 2);
        return super.caminar(camina);
    }
}

public class Main {
    /** El guía: pide tramos hasta llegar a la meta, y revisa la promesa en cada uno. */
    static void guiar(Caminante c, int meta) {
        String tramos = "";
        while (c.getRecorrido() < meta) {
            int antes = c.getRecorrido();
            int pide = Math.min(10, meta - antes);
            int camino = c.caminar(pide);
            if (camino < 1 || camino > pide || c.getRecorrido() != antes + camino) {
                System.out.println(c.getNombre() + " no cumplió: le pidieron " + pide + " y caminó " + camino);
                return;
            }
            tramos += " " + camino;
        }
        System.out.println(c.getNombre() + ":" + tramos);
    }

    static Caminante crear(String tipo, String nombre) {
        switch (tipo) {
            case "tranquilo":
                return new Tranquilo(nombre);
            case "fotografa":
                return new Fotografa(nombre);
            case "cansada":
                return new Cansada(nombre);
            default:
                return new Caminante(nombre);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int meta = Integer.parseInt(lector.readLine());
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            guiar(crear(p[0], p[1]), meta);
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Ninguna subclase tocó `recorrido`, así que la parte del contrato que dice «aumenta en esa misma cantidad» se cumple sola. Que el atributo sea privado ayuda a que las subclases no puedan romper la promesa por accidente. Las otras dos condiciones, mínimo 1 y máximo lo pedido, sí dependían de ti. `guiar` funciona con los cuatro tipos y con cualquiera que venga después, siempre que cumpla.

<!-- pasos -->
1. Las tres extienden a Caminante y le pasan el nombre a su constructor.
2. Cada una decide cuántos kilómetros camina y se los pasa a la versión de la superclase, que ya lleva el recorrido.
3. Tranquilo elige el menor entre lo que le piden y 4.
4. Fotografa cuenta sus tramos, y en uno de cada tres camina lo mínimo.
5. Cansada guarda su máximo, que baja 2 después de cada tramo hasta quedar en lo mínimo.

<!-- ojo -->
El contrato está en el comentario de Caminante: dice cuánto se camina como mínimo y como máximo.

<!-- pregunta -->
```quiz
question: La meta son 22 km y parte una Fotografa. ¿Cuánto camina en cada tramo?
options:
  - "10 10 2"
  - "10 10 1 1"
  - "10 10 0 2"
answer: 1
explain: En el tercero se detiene a sacar fotos y camina 1. El que falta lo camina en el cuarto.
```
