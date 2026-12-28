---
title: El cuadro de honor
difficulty: media
minutes: 25
tags:
  - interface
  - colección ordenada
summary: Escribe una colección que guarda solo los mejores, sean de lo que sean.
hints:
  - El cuadro no compara nada por su cuenta. Le pregunta al nuevo si supera a cada uno de los que ya están.
  - text: Pon al nuevo en su lugar aunque el cuadro quede con uno de más, y después quita el último si se pasó del cupo. Ese es el que queda fuera, que puede ser el mismo que acaba de llegar.
    after: 2
  - text: En superaA recibes un Puntuable. Conviértelo a Salto o a Carrera para mirar sus marcas.
    after: 3
tests:
  - in: |-
      2
      salto Ana 512 3
      salto Luis 498 1
      salto Sol 512 2
      salto Teo 480 1
      carrera Ana 13.4
      carrera Luis 12.9
      ver
    out: |
      Ana entra
      Luis entra
      Sol entra y sale Luis
      Teo no alcanza
      Ana entra
      Luis entra
      Saltos: Sol 512 cm, Ana 512 cm
      Carreras: Luis 12.9 s, Ana 13.4 s
  - in: |-
      1
      ver
      carrera Eva 10.5
      carrera Leo 10.5
      carrera Mia 10.4
      ver
    out: |
      Saltos: nadie
      Carreras: nadie
      Eva entra
      Leo no alcanza
      Mia entra y sale Eva
      Saltos: nadie
      Carreras: Mia 10.4 s
  - in: |-
      3
      salto A 100 1
      salto B 100 1
      salto C 100 1
      salto D 100 1
      salto E 101 9
      salto F 100 0
      carrera G 9.99
      carrera H 60.0
      carrera I 9.98
      carrera J 10.0
      ver
    hidden: true
    out: |
      A entra
      B entra
      C entra
      D no alcanza
      E entra y sale C
      F entra y sale B
      G entra
      H entra
      I entra
      J entra y sale H
      Saltos: E 101 cm, F 100 cm, A 100 cm
      Carreras: I 9.98 s, G 9.99 s, J 10.0 s
---

En un campeonato se publica un cuadro con las mejores marcas de cada prueba. El cuadro tiene un cupo fijo, y tiene que servir para cualquier prueba, incluso para una que todavía no existe:

```uml
class CuadroDeHonor
  - cupo: int
  - mejores: ArrayList<Puntuable>
  + CuadroDeHonor(cupo: int)
  + postular(nuevo: Puntuable): Puntuable
  + toString(): String

interface Puntuable
  + superaA(otro: Puntuable): boolean

class Salto
class Carrera

CuadroDeHonor --> "0..*" Puntuable
Puntuable <|.. Salto
Puntuable <|.. Carrera
fila: CuadroDeHonor
fila: Puntuable
fila: Salto Carrera
```

- `postular` pone la marca nueva en su lugar, de la mejor a la peor. Si con eso se pasa del cupo, sale la última, y el método devuelve la que quedó fuera. Si nadie quedó fuera, devuelve `null`.
- Entre dos marcas iguales, va primero la que llegó antes.
- `Salto` guarda nombre, centímetros e intentos. Gana el más largo y, si empatan, el que se logró en menos intentos. Su texto es `Ana 512 cm`.
- `Carrera` guarda nombre y segundos. Gana el tiempo más bajo. Su texto es `Luis 12.9 s`.
- `CuadroDeHonor.toString` une los textos con coma y espacio, o devuelve `nadie`.

`Main` lee el cupo y después las marcas, con un cuadro para cada prueba. Las dos clases necesitan un `getNombre`. Con esta entrada:

```text
2
salto Ana 512 3
salto Luis 498 1
salto Sol 512 2
salto Teo 480 1
carrera Ana 13.4
carrera Luis 12.9
ver
```

la salida es:

```output
Ana entra
Luis entra
Sol entra y sale Luis
Teo no alcanza
Ana entra
Luis entra
Saltos: Sol 512 cm, Ana 512 cm
Carreras: Luis 12.9 s, Ana 13.4 s
```

<!-- plantilla -->
```java
import java.io.*;
import java.util.ArrayList;

interface Puntuable {
    String getNombre();

    /** Si esta marca es mejor que la otra. Si son iguales, false. */
    boolean superaA(Puntuable otro);
}

class CuadroDeHonor {

}

class Salto {

}

class Carrera {

}

public class Main {
    static String resultado(Puntuable nuevo, Puntuable fuera) {
        if (fuera == null) {
            return nuevo.getNombre() + " entra";
        }
        if (fuera == nuevo) {
            return nuevo.getNombre() + " no alcanza";
        }
        return nuevo.getNombre() + " entra y sale " + fuera.getNombre();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int cupo = Integer.parseInt(lector.readLine());
        CuadroDeHonor saltos = new CuadroDeHonor(cupo);
        CuadroDeHonor carreras = new CuadroDeHonor(cupo);
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("salto")) {
                Salto s = new Salto(p[1], Integer.parseInt(p[2]), Integer.parseInt(p[3]));
                System.out.println(resultado(s, saltos.postular(s)));
            } else if (p[0].equals("carrera")) {
                Carrera c = new Carrera(p[1], Double.parseDouble(p[2]));
                System.out.println(resultado(c, carreras.postular(c)));
            } else {
                System.out.println("Saltos: " + saltos);
                System.out.println("Carreras: " + carreras);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.ArrayList;

interface Puntuable {
    String getNombre();

    /** Si esta marca es mejor que la otra. Si son iguales, false. */
    boolean superaA(Puntuable otro);
}

class CuadroDeHonor {
    private int cupo;
    private ArrayList<Puntuable> mejores = new ArrayList<>();

    public CuadroDeHonor(int cupo) {
        this.cupo = cupo;
    }

    public Puntuable postular(Puntuable nuevo) {
        int i = 0;
        while (i < mejores.size() && !nuevo.superaA(mejores.get(i))) {
            i++;
        }
        mejores.add(i, nuevo);
        return mejores.size() > cupo ? mejores.remove(cupo) : null;
    }

    @Override
    public String toString() {
        String texto = "";
        for (Puntuable p : mejores) {
            texto += (texto.isEmpty() ? "" : ", ") + p;
        }
        return texto.isEmpty() ? "nadie" : texto;
    }
}

class Salto implements Puntuable {
    private String nombre;
    private int centimetros;
    private int intentos;

    public Salto(String nombre, int centimetros, int intentos) {
        this.nombre = nombre;
        this.centimetros = centimetros;
        this.intentos = intentos;
    }

    @Override
    public String getNombre() {
        return nombre;
    }

    @Override
    public boolean superaA(Puntuable otro) {
        Salto s = (Salto) otro;
        if (centimetros != s.centimetros) {
            return centimetros > s.centimetros;
        }
        return intentos < s.intentos;
    }

    @Override
    public String toString() {
        return nombre + " " + centimetros + " cm";
    }
}

class Carrera implements Puntuable {
    private String nombre;
    private double segundos;

    public Carrera(String nombre, double segundos) {
        this.nombre = nombre;
        this.segundos = segundos;
    }

    @Override
    public String getNombre() {
        return nombre;
    }

    @Override
    public boolean superaA(Puntuable otro) {
        return segundos < ((Carrera) otro).segundos;
    }

    @Override
    public String toString() {
        return nombre + " " + segundos + " s";
    }
}

public class Main {
    static String resultado(Puntuable nuevo, Puntuable fuera) {
        if (fuera == null) {
            return nuevo.getNombre() + " entra";
        }
        if (fuera == nuevo) {
            return nuevo.getNombre() + " no alcanza";
        }
        return nuevo.getNombre() + " entra y sale " + fuera.getNombre();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int cupo = Integer.parseInt(lector.readLine());
        CuadroDeHonor saltos = new CuadroDeHonor(cupo);
        CuadroDeHonor carreras = new CuadroDeHonor(cupo);
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("salto")) {
                Salto s = new Salto(p[1], Integer.parseInt(p[2]), Integer.parseInt(p[3]));
                System.out.println(resultado(s, saltos.postular(s)));
            } else if (p[0].equals("carrera")) {
                Carrera c = new Carrera(p[1], Double.parseDouble(p[2]));
                System.out.println(resultado(c, carreras.postular(c)));
            } else {
                System.out.println("Saltos: " + saltos);
                System.out.println("Carreras: " + carreras);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
`CuadroDeHonor` no sabe si más es mejor o si menos es mejor. En un salto gana el número grande y en una carrera el chico, y cada clase lo resuelve en su `superaA`. Agregar primero y recortar después evita un caso especial para el que no alcanza: si su lugar es el último, es él mismo quien sale. `Main` lo reconoce comparando con `==`, porque pregunta si es el mismo objeto.

<!-- pasos -->
1. El cuadro no sabe de saltos ni de carreras: solo pregunta si una marca supera a otra.
2. Al postular, avanza mientras la nueva no supere a la que está. Ponla donde te detienes.
3. Si quedaron más que el cupo, saca la última y entrégala.
4. El salto convierte al otro en un salto, y compara centímetros. Si empatan, compara intentos.
5. La carrera supera a otra si tiene menos segundos.

<!-- ojo -->
En los intentos gana el que tiene menos, al revés que en los centímetros.
