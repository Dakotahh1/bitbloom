---
title: Fotografía de objetos
difficulty: dificil
minutes: 40
tags:
  - diagrama de objetos
  - multiplicidad
summary: Comprueba si un diagrama de objetos respeta su diagrama de clases.
hints:
  - 'Dos clases ayudan mucho: Objeto, con su nombre, su clase y sus enlaces, y Asociacion, con las dos clases y las dos multiplicidades.'
  - text: Revisa cada enlace al leerlo. Si alguna asociación une esas clases, anótalo en los dos objetos; si no, muestra el error y no lo anotes.
    after: 2
  - text: Para un objeto de la clase de la izquierda, cuenta sus enlaces con objetos de la derecha y compáralos con la multiplicidad de la derecha. Para uno de la derecha es al revés.
    after: 3
tests:
  - in: |-
      Puerto 1 0..* Barco
      Barco 0..1 1 Capitan
      ---
      quintero Puerto
      gaviota Barco
      albatros Barco
      ana Capitan
      ---
      gaviota quintero
      ana gaviota
      ana quintero
      albatros ana
    out: |
      ana y quintero: el diagrama no une Capitan con Puerto
      albatros: tiene 0 de Puerto y debe tener 1
      ana: tiene 2 de Barco y debe tener 0..1
  - in: |-
      Equipo 0..* 2..3 Ciclista
      ---
      club Equipo
      ana Ciclista
      luis Ciclista
      eva Ciclista
      ---
      club ana
      luis club
    out: |
      La fotografía respeta el diagrama
  - in: |-
      Sala 1 1..* Butaca
      Funcion 0..* 1 Sala
      Funcion * 0..2 Actor
      ---
      grande Sala
      f1 Funcion
      b1 Butaca
      b2 Butaca
      chica Sala
      a Actor
      b Actor
      c Actor
      suelto Critico
      ---
      b1 grande
      f1 grande
      f1 chica
      a f1
      f1 b
      c f1
      b1 f1
      suelto a
      b2 b1
    hidden: true
    out: |
      b1 y f1: el diagrama no une Butaca con Funcion
      suelto y a: el diagrama no une Critico con Actor
      b2 y b1: el diagrama no une Butaca con Butaca
      b2: tiene 0 de Sala y debe tener 1
      chica: tiene 0 de Butaca y debe tener 1..*
      f1: tiene 2 de Sala y debe tener 1
      f1: tiene 3 de Actor y debe tener 0..2
  - in: |-
      A 0..1 0..1 B
      ---
      ---
    hidden: true
    out: |
      La fotografía respeta el diagrama
---

Escribe un programa que reciba un diagrama de clases y una fotografía de los objetos, y muestre en qué no calzan. La entrada tiene tres partes separadas por `---`:

1. Las asociaciones del diagrama. `Puerto 1 0..* Barco` es la línea `Puerto "1" -- "0..*" Barco`: un barco tiene 1 puerto, y un puerto 0 o más barcos.
2. Los objetos, con su nombre y su clase.
3. Los enlaces entre objetos, por sus nombres. El orden de los dos da lo mismo.

Con esta entrada:

```text
Puerto 1 0..* Barco
Barco 0..1 1 Capitan
---
quintero Puerto
gaviota Barco
albatros Barco
ana Capitan
---
gaviota quintero
ana gaviota
ana quintero
albatros ana
```

la salida es:

```output
ana y quintero: el diagrama no une Capitan con Puerto
albatros: tiene 0 de Puerto y debe tener 1
ana: tiene 2 de Barco y debe tener 0..1
```

- Primero revisa los enlaces, en orden. Si ninguna asociación une las clases de los dos objetos, muestra el error, con los nombres en el orden en que venían. Ese enlace no cuenta para lo demás.
- Después revisa las multiplicidades: para cada asociación, en orden, recorre todos los objetos en el orden en que se leyeron y muestra los que tienen una cantidad de enlaces que no se permite.
- Si no hay errores, muestra `La fotografía respeta el diagrama`.

Una asociación siempre une dos clases distintas, entre dos clases hay a lo más una y ningún enlace se repite. `Multiplicidad` ya está escrita.

<!-- plantilla -->
```java
import java.io.*;
import java.util.*;

class Multiplicidad {
    private static final int SIN_LIMITE = -1;

    private int minimo;
    private int maximo;

    public Multiplicidad(String texto) {
        int puntos = texto.indexOf("..");
        String desde = puntos == -1 ? texto : texto.substring(0, puntos);
        String hasta = puntos == -1 ? texto : texto.substring(puntos + 2);
        minimo = desde.equals("*") ? 0 : Integer.parseInt(desde);
        maximo = hasta.equals("*") ? SIN_LIMITE : Integer.parseInt(hasta);
    }

    public boolean permite(int cantidad) {
        return cantidad >= minimo && (maximo == SIN_LIMITE || cantidad <= maximo);
    }

    @Override
    public String toString() {
        if (maximo == SIN_LIMITE) {
            return minimo == 0 ? "*" : minimo + "..*";
        }
        return minimo == maximo ? "" + minimo : minimo + ".." + maximo;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));

    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.*;

class Multiplicidad {
    private static final int SIN_LIMITE = -1;

    private int minimo;
    private int maximo;

    public Multiplicidad(String texto) {
        int puntos = texto.indexOf("..");
        String desde = puntos == -1 ? texto : texto.substring(0, puntos);
        String hasta = puntos == -1 ? texto : texto.substring(puntos + 2);
        minimo = desde.equals("*") ? 0 : Integer.parseInt(desde);
        maximo = hasta.equals("*") ? SIN_LIMITE : Integer.parseInt(hasta);
    }

    public boolean permite(int cantidad) {
        return cantidad >= minimo && (maximo == SIN_LIMITE || cantidad <= maximo);
    }

    @Override
    public String toString() {
        if (maximo == SIN_LIMITE) {
            return minimo == 0 ? "*" : minimo + "..*";
        }
        return minimo == maximo ? "" + minimo : minimo + ".." + maximo;
    }
}

class Objeto {
    private String nombre;
    private String clase;
    private ArrayList<Objeto> enlaces = new ArrayList<>();

    public Objeto(String nombre, String clase) {
        this.nombre = nombre;
        this.clase = clase;
    }

    public String getNombre() {
        return nombre;
    }

    public String getClase() {
        return clase;
    }

    public void enlazar(Objeto otro) {
        enlaces.add(otro);
        otro.enlaces.add(this);
    }

    public int cuantosDe(String clase) {
        int cuantos = 0;
        for (Objeto o : enlaces) {
            if (o.clase.equals(clase)) {
                cuantos++;
            }
        }
        return cuantos;
    }
}

class Asociacion {
    private String izquierda;
    private String derecha;
    private Multiplicidad enIzquierda;
    private Multiplicidad enDerecha;

    public Asociacion(String linea) {
        String[] p = linea.split(" ");
        izquierda = p[0];
        enIzquierda = new Multiplicidad(p[1]);
        enDerecha = new Multiplicidad(p[2]);
        derecha = p[3];
    }

    public boolean une(Objeto a, Objeto b) {
        return a.getClase().equals(izquierda) && b.getClase().equals(derecha)
                || a.getClase().equals(derecha) && b.getClase().equals(izquierda);
    }

    /** El error de ese objeto en esta asociación, o null si no tiene. */
    public String error(Objeto o) {
        if (o.getClase().equals(izquierda)) {
            return comparar(o, derecha, enDerecha);
        }
        return o.getClase().equals(derecha) ? comparar(o, izquierda, enIzquierda) : null;
    }

    private static String comparar(Objeto o, String otra, Multiplicidad m) {
        int cuantos = o.cuantosDe(otra);
        if (m.permite(cuantos)) {
            return null;
        }
        return o.getNombre() + ": tiene " + cuantos + " de " + otra + " y debe tener " + m;
    }
}

public class Main {
    static boolean permitido(ArrayList<Asociacion> diagrama, Objeto a, Objeto b) {
        for (Asociacion x : diagrama) {
            if (x.une(a, b)) {
                return true;
            }
        }
        return false;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        ArrayList<Asociacion> diagrama = new ArrayList<>();
        LinkedHashMap<String, Objeto> objetos = new LinkedHashMap<>();
        int errores = 0;

        String linea = lector.readLine();
        while (!linea.equals("---")) {
            diagrama.add(new Asociacion(linea));
            linea = lector.readLine();
        }
        linea = lector.readLine();
        while (!linea.equals("---")) {
            String[] p = linea.split(" ");
            objetos.put(p[0], new Objeto(p[0], p[1]));
            linea = lector.readLine();
        }
        linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            Objeto a = objetos.get(p[0]);
            Objeto b = objetos.get(p[1]);
            if (permitido(diagrama, a, b)) {
                a.enlazar(b);
            } else {
                System.out.println(p[0] + " y " + p[1] + ": el diagrama no une " + a.getClase() + " con " + b.getClase());
                errores++;
            }
            linea = lector.readLine();
        }

        for (Asociacion x : diagrama) {
            for (Objeto o : objetos.values()) {
                String error = x.error(o);
                if (error != null) {
                    System.out.println(error);
                    errores++;
                }
            }
        }
        if (errores == 0) {
            System.out.println("La fotografía respeta el diagrama");
        }
    }
}
```

<!-- explicacion -->
El programa trata a las clases y a las asociaciones como objetos: `Asociacion` es una línea del diagrama y `Objeto` una caja de la fotografía. `enlazar` anota las dos puntas a la vez, así que da lo mismo en qué orden vengan los nombres. En `error` está la regla que más se confunde: a un objeto de la izquierda se le exige la multiplicidad que está escrita a la derecha.

<!-- pasos -->
1. Guarda cada asociación con sus dos clases y sus dos multiplicidades.
2. Guarda cada objeto por su nombre, en el orden en que llega, con su clase y una lista de enlaces.
3. Por cada enlace, busca una asociación entre esas dos clases. Si no hay, muestra el error y no lo anotes.
4. Si hay, enlaza los dos objetos, uno con el otro.
5. Por cada asociación recorre los objetos. Si uno es de sus clases, cuenta sus enlaces con la otra clase y revisa si esa cantidad se permite.

<!-- ojo -->
Un enlace puede venir al revés que su asociación: «gaviota quintero» es de Puerto con Barco.

<!-- pregunta -->
```quiz
question: El diagrama dice Equipo 0..* 2..3 Ciclista. Hay un equipo con un solo ciclista. ¿Qué está mal?
options:
  - Nada
  - El equipo, que debe tener 2..3 de Ciclista
  - El ciclista, que debe tener 2..3 de Equipo
answer: 1
explain: El número junto a Ciclista dice cuántos ciclistas puede tener un equipo.
```
