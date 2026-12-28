---
title: Una exposición con cupo
difficulty: media
minutes: 20
tags:
  - multiplicidad
  - ArrayList
summary: Programa dos clases asociadas y respeta la multiplicidad que indica su diagrama.
hints:
  - 'El 0..4 del diagrama es una regla: colgar devuelve false cuando ya hay 4 obras.'
  - text: Un método privado buscar(titulo) sirve para colgar, que no acepta títulos repetidos, y para descolgar.
    after: 2
  - text: deAutor entrega un ArrayList nuevo, creado dentro del método. Si no hay ninguna obra, va vacío y no null.
    after: 3
tests:
  - in: |-
      colgar Marea Vidal 80 60
      colgar Cerro Soto 40 50
      colgar Marea Soto 10 10
      colgar Puente Vidal 100 100
      colgar Niebla Rojas 30 30
      colgar Faro Soto 20 20
      mayor
      autor Vidal
      autor Pinto
      descolgar Puente
      descolgar Puente
      mayor
      colgar Faro Soto 20 20
      fin
    out: |
      Marea colgada
      Cerro colgada
      No se pudo colgar Marea
      Puente colgada
      Niebla colgada
      No se pudo colgar Faro
      La más grande es Puente (10000 cm2)
      De Vidal: Marea, Puente
      De Pinto: ninguna
      Puente descolgada
      No está Puente
      La más grande es Marea (4800 cm2)
      Faro colgada
  - in: |-
      mayor
      descolgar X
      colgar X Ana 5 5
      mayor
      fin
    out: |
      No hay obras
      No está X
      X colgada
      La más grande es X (25 cm2)
  - in: |-
      colgar A P 10 10
      colgar B P 20 5
      colgar C Q 100 1
      colgar D P 1 1
      colgar E P 50 50
      mayor
      descolgar A
      mayor
      autor P
      descolgar B
      descolgar C
      descolgar D
      mayor
      autor P
      fin
    hidden: true
    out: |
      A colgada
      B colgada
      C colgada
      D colgada
      No se pudo colgar E
      La más grande es A (100 cm2)
      A descolgada
      La más grande es B (100 cm2)
      De P: B, D
      B descolgada
      C descolgada
      D descolgada
      No hay obras
      De P: ninguna
---

Una sala de arte cuelga obras en sus paredes, pero solo caben cuatro. Escribe las dos clases de este diagrama:

```uml
class Exposicion
  - obras: ArrayList<Obra>
  + colgar(obra: Obra): boolean
  + descolgar(titulo: String): Obra
  + mayor(): Obra
  + deAutor(autor: String): ArrayList<Obra>

class Obra
  - titulo: String
  - autor: String
  - ancho: int
  - alto: int
  + Obra(titulo: String, autor: String, ancho: int, alto: int)
  + getTitulo(): String
  + getAutor(): String
  + superficie(): int

Exposicion "1" -- "0..4" Obra
```

- El número `0..4` junto a `Obra` dice cuántas puede tener una exposición: desde ninguna hasta cuatro.
- `colgar` devuelve `false` si no hay espacio o si ya hay una obra con ese título.
- `descolgar` la saca y la devuelve, o devuelve `null` si no está.
- `mayor` devuelve la de más superficie, o `null` si no hay obras. Si hay empate, la que se colgó antes.
- `deAutor` devuelve una lista nueva con las obras de ese autor, vacía si no hay ninguna.

`Main` ya está escrito y lee órdenes hasta `fin`. Con esta entrada:

```text
colgar Marea Vidal 80 60
colgar Cerro Soto 40 50
colgar Marea Soto 10 10
colgar Puente Vidal 100 100
colgar Niebla Rojas 30 30
colgar Faro Soto 20 20
mayor
autor Vidal
autor Pinto
descolgar Puente
descolgar Puente
mayor
colgar Faro Soto 20 20
fin
```

la salida es:

```output
Marea colgada
Cerro colgada
No se pudo colgar Marea
Puente colgada
Niebla colgada
No se pudo colgar Faro
La más grande es Puente (10000 cm2)
De Vidal: Marea, Puente
De Pinto: ninguna
Puente descolgada
No está Puente
La más grande es Marea (4800 cm2)
Faro colgada
```

<!-- plantilla -->
```java
import java.io.*;
import java.util.ArrayList;

class Obra {

}

class Exposicion {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Exposicion expo = new Exposicion();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("colgar")) {
                Obra o = new Obra(p[1], p[2], Integer.parseInt(p[3]), Integer.parseInt(p[4]));
                System.out.println(expo.colgar(o) ? p[1] + " colgada" : "No se pudo colgar " + p[1]);
            } else if (p[0].equals("descolgar")) {
                System.out.println(expo.descolgar(p[1]) == null ? "No está " + p[1] : p[1] + " descolgada");
            } else if (p[0].equals("mayor")) {
                Obra o = expo.mayor();
                if (o == null) {
                    System.out.println("No hay obras");
                } else {
                    System.out.println("La más grande es " + o.getTitulo() + " (" + o.superficie() + " cm2)");
                }
            } else {
                String titulos = "";
                for (Obra o : expo.deAutor(p[1])) {
                    titulos += (titulos.isEmpty() ? "" : ", ") + o.getTitulo();
                }
                System.out.println("De " + p[1] + ": " + (titulos.isEmpty() ? "ninguna" : titulos));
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

class Obra {
    private String titulo;
    private String autor;
    private int ancho;
    private int alto;

    public Obra(String titulo, String autor, int ancho, int alto) {
        this.titulo = titulo;
        this.autor = autor;
        this.ancho = ancho;
        this.alto = alto;
    }

    public String getTitulo() {
        return titulo;
    }

    public String getAutor() {
        return autor;
    }

    public int superficie() {
        return ancho * alto;
    }
}

class Exposicion {
    private static final int CUPO = 4;
    private ArrayList<Obra> obras = new ArrayList<>();

    private Obra buscar(String titulo) {
        for (Obra o : obras) {
            if (o.getTitulo().equals(titulo)) {
                return o;
            }
        }
        return null;
    }

    public boolean colgar(Obra obra) {
        if (obras.size() == CUPO || buscar(obra.getTitulo()) != null) {
            return false;
        }
        return obras.add(obra);
    }

    public Obra descolgar(String titulo) {
        Obra o = buscar(titulo);
        obras.remove(o);
        return o;
    }

    public Obra mayor() {
        Obra mayor = null;
        for (Obra o : obras) {
            if (mayor == null || o.superficie() > mayor.superficie()) {
                mayor = o;
            }
        }
        return mayor;
    }

    public ArrayList<Obra> deAutor(String autor) {
        ArrayList<Obra> suyas = new ArrayList<>();
        for (Obra o : obras) {
            if (o.getAutor().equals(autor)) {
                suyas.add(o);
            }
        }
        return suyas;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Exposicion expo = new Exposicion();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("colgar")) {
                Obra o = new Obra(p[1], p[2], Integer.parseInt(p[3]), Integer.parseInt(p[4]));
                System.out.println(expo.colgar(o) ? p[1] + " colgada" : "No se pudo colgar " + p[1]);
            } else if (p[0].equals("descolgar")) {
                System.out.println(expo.descolgar(p[1]) == null ? "No está " + p[1] : p[1] + " descolgada");
            } else if (p[0].equals("mayor")) {
                Obra o = expo.mayor();
                if (o == null) {
                    System.out.println("No hay obras");
                } else {
                    System.out.println("La más grande es " + o.getTitulo() + " (" + o.superficie() + " cm2)");
                }
            } else {
                String titulos = "";
                for (Obra o : expo.deAutor(p[1])) {
                    titulos += (titulos.isEmpty() ? "" : ", ") + o.getTitulo();
                }
                System.out.println("De " + p[1] + ": " + (titulos.isEmpty() ? "ninguna" : titulos));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
La multiplicidad es parte del diseño y tiene que aparecer en el código: aquí es la constante `CUPO` y la condición de `colgar`. La colección no la conoce, un `ArrayList` acepta cuantas obras le den, así que la clase es la que debe cuidarla. En `descolgar` no hace falta un `if`: si `buscar` entrega `null`, `obras.remove(null)` no encuentra nada que sacar y el método devuelve ese mismo `null`.

<!-- pasos -->
1. La obra guarda sus datos y calcula su superficie.
2. En la exposición, escribe una búsqueda por título.
3. Al colgar, revisa el espacio y que el título no esté. Al descolgar, búscala, sácala y entrégala.
4. Para la mayor, parte sin ninguna y cámbiala solo por una más grande.
5. Las de un autor van en una lista nueva.

<!-- ojo -->
Mira qué entrega cada método cuando no hay nada: en uno es null y en otro, una lista vacía.
