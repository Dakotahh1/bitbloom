---
title: Voluntariado
difficulty: media
minutes: 25
tags:
  - clase de asociación
summary: Guarda las horas de cada persona en cada proyecto con una clase de asociación.
hints:
  - La lista de Voluntario y la de Proyecto guardan participaciones. Desde cada una se llega al otro lado con getProyecto o getVoluntario.
  - text: En trabajar, busca primero si ya hay una participación con ese proyecto. Si la hay, solo se le agregan horas.
    after: 2
  - text: Cuando se crea una participación nueva, el mismo objeto va a las dos listas. Por eso las horas que se agreguen después se ven desde los dos lados.
    after: 3
tests:
  - in: |-
      horas Ana Huerto 3
      horas Luis Huerto 4
      horas Ana Biblioteca 2
      horas Ana Huerto 2
      voluntario Ana
      proyecto Huerto
      destacado Huerto
      proyecto Biblioteca
    out: |
      Ana: Huerto 5 h, Biblioteca 2 h (total 7 h)
      Huerto: Ana 5 h, Luis 4 h (total 9 h)
      En Huerto destaca Ana
      Biblioteca: Ana 2 h (total 2 h)
  - in: |-
      voluntario Sol
      destacado Costanera
      horas Sol Costanera 1
      horas Leo Costanera 1
      destacado Costanera
      horas Leo Costanera 1
      destacado Costanera
    out: |
      Sol: sin horas
      En Costanera no destaca nadie
      En Costanera destaca Sol
      En Costanera destaca Leo
  - in: |-
      horas A X 1
      horas B X 2
      horas C X 3
      horas A Y 10
      horas A X 5
      horas B Y 10
      proyecto X
      proyecto Y
      destacado X
      destacado Y
      voluntario A
      voluntario B
      voluntario D
      proyecto Z
    hidden: true
    out: |
      X: A 6 h, B 2 h, C 3 h (total 11 h)
      Y: A 10 h, B 10 h (total 20 h)
      En X destaca A
      En Y destaca A
      A: X 6 h, Y 10 h (total 16 h)
      B: X 2 h, Y 10 h (total 12 h)
      D: sin horas
      Z: sin horas
---

Una fundación registra cuántas horas dedica cada voluntario a cada proyecto. Las horas no son del voluntario ni del proyecto, sino de los dos juntos:

```uml
class Voluntario
  - nombre: String
  + getNombre(): String
  + trabajar(p: Proyecto,
      horas: int)
  + toString(): String

class Proyecto
  - nombre: String
  + getNombre(): String
  + sumar(p: Participacion)
  + destacado(): Voluntario
  + toString(): String

class Participacion
  - horas: int
  + getVoluntario(): Voluntario
  + getProyecto(): Proyecto
  + getHoras(): int
  + agregar(horas: int)

Voluntario "0..*" -- "0..*" Proyecto
(Voluntario, Proyecto) .. Participacion
```

- El constructor de `Voluntario` y el de `Proyecto` reciben el nombre. El de `Participacion` recibe al voluntario y el proyecto que une.
- `trabajar` agrega horas de ese voluntario en ese proyecto. Por cada pareja hay un solo objeto `Participacion`, que se crea la primera vez.
- `destacado` devuelve al voluntario con más horas en el proyecto. Si hay empate, al que llegó primero, y si no hay nadie, `null`.
- `toString` muestra cada participación en el orden en que empezó, y el total: `Ana: Huerto 5 h, Biblioteca 2 h (total 7 h)`. Sin participaciones, `Ana: sin horas`. En `Proyecto` es igual, con los nombres de los voluntarios.

`Main` crea los voluntarios y los proyectos la primera vez que se nombran. Con esta entrada:

```text
horas Ana Huerto 3
horas Luis Huerto 4
horas Ana Biblioteca 2
horas Ana Huerto 2
voluntario Ana
proyecto Huerto
destacado Huerto
proyecto Biblioteca
```

la salida es:

```output
Ana: Huerto 5 h, Biblioteca 2 h (total 7 h)
Huerto: Ana 5 h, Luis 4 h (total 9 h)
En Huerto destaca Ana
Biblioteca: Ana 2 h (total 2 h)
```

<!-- plantilla -->
```java
import java.io.*;
import java.util.*;

class Voluntario {

}

class Proyecto {

}

class Participacion {

}

public class Main {
    static HashMap<String, Voluntario> voluntarios = new HashMap<>();
    static HashMap<String, Proyecto> proyectos = new HashMap<>();

    static Voluntario voluntario(String nombre) {
        if (!voluntarios.containsKey(nombre)) {
            voluntarios.put(nombre, new Voluntario(nombre));
        }
        return voluntarios.get(nombre);
    }

    static Proyecto proyecto(String nombre) {
        if (!proyectos.containsKey(nombre)) {
            proyectos.put(nombre, new Proyecto(nombre));
        }
        return proyectos.get(nombre);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("horas")) {
                voluntario(p[1]).trabajar(proyecto(p[2]), Integer.parseInt(p[3]));
            } else if (p[0].equals("voluntario")) {
                System.out.println(voluntario(p[1]));
            } else if (p[0].equals("proyecto")) {
                System.out.println(proyecto(p[1]));
            } else {
                Voluntario v = proyecto(p[1]).destacado();
                System.out.println("En " + p[1] + (v == null ? " no destaca nadie" : " destaca " + v.getNombre()));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.*;

class Voluntario {
    private String nombre;
    private ArrayList<Participacion> participaciones = new ArrayList<>();

    public Voluntario(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public void trabajar(Proyecto proyecto, int horas) {
        for (Participacion p : participaciones) {
            if (p.getProyecto() == proyecto) {
                p.agregar(horas);
                return;
            }
        }
        Participacion nueva = new Participacion(this, proyecto);
        nueva.agregar(horas);
        participaciones.add(nueva);
        proyecto.sumar(nueva);
    }

    @Override
    public String toString() {
        String texto = "";
        int total = 0;
        for (Participacion p : participaciones) {
            texto += (texto.isEmpty() ? "" : ", ") + p.getProyecto().getNombre() + " " + p.getHoras() + " h";
            total += p.getHoras();
        }
        return nombre + ": " + (texto.isEmpty() ? "sin horas" : texto + " (total " + total + " h)");
    }
}

class Proyecto {
    private String nombre;
    private ArrayList<Participacion> participaciones = new ArrayList<>();

    public Proyecto(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public void sumar(Participacion p) {
        participaciones.add(p);
    }

    public Voluntario destacado() {
        Participacion mejor = null;
        for (Participacion p : participaciones) {
            if (mejor == null || p.getHoras() > mejor.getHoras()) {
                mejor = p;
            }
        }
        return mejor == null ? null : mejor.getVoluntario();
    }

    @Override
    public String toString() {
        String texto = "";
        int total = 0;
        for (Participacion p : participaciones) {
            texto += (texto.isEmpty() ? "" : ", ") + p.getVoluntario().getNombre() + " " + p.getHoras() + " h";
            total += p.getHoras();
        }
        return nombre + ": " + (texto.isEmpty() ? "sin horas" : texto + " (total " + total + " h)");
    }
}

class Participacion {
    private Voluntario voluntario;
    private Proyecto proyecto;
    private int horas;

    public Participacion(Voluntario voluntario, Proyecto proyecto) {
        this.voluntario = voluntario;
        this.proyecto = proyecto;
    }

    public Voluntario getVoluntario() {
        return voluntario;
    }

    public Proyecto getProyecto() {
        return proyecto;
    }

    public int getHoras() {
        return horas;
    }

    public void agregar(int horas) {
        this.horas += horas;
    }
}

public class Main {
    static HashMap<String, Voluntario> voluntarios = new HashMap<>();
    static HashMap<String, Proyecto> proyectos = new HashMap<>();

    static Voluntario voluntario(String nombre) {
        if (!voluntarios.containsKey(nombre)) {
            voluntarios.put(nombre, new Voluntario(nombre));
        }
        return voluntarios.get(nombre);
    }

    static Proyecto proyecto(String nombre) {
        if (!proyectos.containsKey(nombre)) {
            proyectos.put(nombre, new Proyecto(nombre));
        }
        return proyectos.get(nombre);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("horas")) {
                voluntario(p[1]).trabajar(proyecto(p[2]), Integer.parseInt(p[3]));
            } else if (p[0].equals("voluntario")) {
                System.out.println(voluntario(p[1]));
            } else if (p[0].equals("proyecto")) {
                System.out.println(proyecto(p[1]));
            } else {
                Voluntario v = proyecto(p[1]).destacado();
                System.out.println("En " + p[1] + (v == null ? " no destaca nadie" : " destaca " + v.getNombre()));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Las dos listas guardan el **mismo** objeto `Participacion`, no copias. Cuando Ana suma dos horas más en el huerto, ese único objeto cambia, y tanto su resumen como el del proyecto muestran el valor nuevo. Si cada lado guardara su propio número de horas, habría que actualizar los dos y tarde o temprano no coincidirían.

<!-- pasos -->
1. La participación guarda a su voluntario, su proyecto y las horas, que parten en cero.
2. El voluntario y el proyecto guardan cada uno una lista de participaciones.
3. Al trabajar, busca entre las del voluntario una de ese proyecto. Si está, agrégale las horas.
4. Si no está, créala con sus horas y deja la misma en las dos listas.
5. Para el destacado, busca la participación con más horas del proyecto.
6. Los dos textos recorren su lista, juntan cada parte y suman el total.

<!-- ojo -->
Las dos listas guardan el mismo objeto, así que las horas se agregan una sola vez.
