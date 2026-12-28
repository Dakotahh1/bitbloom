---
title: El atlas de estrellas
difficulty: media
minutes: 35
tags:
  - Estante
  - insertar en orden
  - colección de colecciones
summary: Guarda constelaciones con sus estrellas ordenadas por brillo, búscalas en todo el atlas y muévelas de una a otra.
forbid:
  - listas
  - mapas
tests:
  - in: |-
      constelacion Crux
      constelacion Centauro
      constelacion Crux
      estrella Crux Mimosa 1.25
      estrella Crux Acrux 0.77
      estrella Crux Gacrux 1.64
      estrella Centauro Rigil -0.27
      estrella Crux Hadar 0.61
      estrella Lira Vega 0.03
      estrella Centauro Acrux 0.77
      visibles 1.5
      mover Hadar Centauro
      visibles 1.5
      buscar Hadar
      buscar Vega
      fin
    out: |
      Crux entra al atlas
      Centauro entra al atlas
      Crux ya está en el atlas
      Mimosa anotada en Crux
      Acrux anotada en Crux
      Gacrux anotada en Crux
      Rigil anotada en Centauro
      Hadar anotada en Crux
      No se pudo anotar Vega
      No se pudo anotar Acrux
      Visibles: Hadar (0.61), Acrux (0.77), Mimosa (1.25), Rigil (-0.27)
      Hadar pasa a Centauro
      Visibles: Acrux (0.77), Mimosa (1.25), Rigil (-0.27), Hadar (0.61)
      Hadar tiene magnitud 0.61
      Vega no está en el atlas
  - in: |-
      visibles 6
      buscar Vega
      mover Vega Lira
      constelacion Lira
      visibles 6
      estrella Lira Vega 0.03
      mover Vega Lira
      mover Vega Cisne
      buscar Vega
      visibles 0.03
      visibles 0.02
      fin
    out: |
      Ninguna estrella visible
      Vega no está en el atlas
      No se pudo mover Vega
      Lira entra al atlas
      Ninguna estrella visible
      Vega anotada en Lira
      No se pudo mover Vega
      No se pudo mover Vega
      Vega tiene magnitud 0.03
      Visibles: Vega (0.03)
      Ninguna estrella visible
  - in: |-
      constelacion A
      constelacion B
      constelacion C
      estrella A a1 3
      estrella A a2 1
      estrella A a3 2
      estrella A a4 1
      estrella B b1 1
      estrella B b2 5
      estrella C c1 0
      visibles 9
      mover c1 A
      mover a4 B
      mover b2 C
      visibles 9
      visibles 1
      mover a1 C
      mover a2 C
      mover a3 C
      visibles 9
      fin
    hidden: true
    out: |
      A entra al atlas
      B entra al atlas
      C entra al atlas
      a1 anotada en A
      a2 anotada en A
      a3 anotada en A
      a4 anotada en A
      b1 anotada en B
      b2 anotada en B
      c1 anotada en C
      Visibles: a2 (1.0), a4 (1.0), a3 (2.0), a1 (3.0), b1 (1.0), b2 (5.0), c1 (0.0)
      c1 pasa a A
      a4 pasa a B
      b2 pasa a C
      Visibles: c1 (0.0), a2 (1.0), a3 (2.0), a1 (3.0), b1 (1.0), a4 (1.0), b2 (5.0)
      Visibles: c1 (0.0), a2 (1.0), b1 (1.0), a4 (1.0)
      a1 pasa a C
      a2 pasa a C
      a3 pasa a C
      Visibles: c1 (0.0), b1 (1.0), a4 (1.0), a2 (1.0), a3 (2.0), a1 (3.0), b2 (5.0)
  - in: |-
      constelacion Tauro
      constelacion Escorpio
      estrella Tauro Aldebaran 0.86
      estrella Tauro Elnath 1.65
      estrella Tauro Alcyone 2.87
      estrella Tauro Atlas 3.62
      estrella Tauro Electra 3.7
      estrella Tauro Maia 3.87
      estrella Tauro Merope 4.14
      estrella Tauro Taygeta 4.29
      estrella Tauro Pleione 5.05
      estrella Tauro Antares 1.06
      mover Antares Leo
      buscar Antares
      visibles 1.1
      mover Antares Escorpio
      mover Pleione Escorpio
      mover Pleione Tauro
      visibles 5.05
      estrella Escorpio Shaula 1.62
      estrella Escorpio Sargas 1.86
      visibles 1.9
      fin
    hidden: true
    out: |
      Tauro entra al atlas
      Escorpio entra al atlas
      Aldebaran anotada en Tauro
      Elnath anotada en Tauro
      Alcyone anotada en Tauro
      Atlas anotada en Tauro
      Electra anotada en Tauro
      Maia anotada en Tauro
      Merope anotada en Tauro
      Taygeta anotada en Tauro
      Pleione anotada en Tauro
      Antares anotada en Tauro
      No se pudo mover Antares
      Antares tiene magnitud 1.06
      Visibles: Aldebaran (0.86), Antares (1.06)
      Antares pasa a Escorpio
      Pleione pasa a Escorpio
      Pleione pasa a Tauro
      Visibles: Aldebaran (0.86), Elnath (1.65), Alcyone (2.87), Atlas (3.62), Electra (3.7), Maia (3.87), Merope (4.14), Taygeta (4.29), Pleione (5.05), Antares (1.06)
      Shaula anotada en Escorpio
      Sargas anotada en Escorpio
      Visibles: Aldebaran (0.86), Elnath (1.65), Antares (1.06), Shaula (1.62), Sargas (1.86)
---

Un club de astronomía lleva un atlas en el que cada constelación guarda sus estrellas **de la más brillante a la más tenue**. El brillo se mide con la magnitud, que va al revés de lo que uno espera: mientras más baja es, más brilla la estrella. La clase `Estrella` ya está escrita. Escribe `Constelacion` y `Atlas`:

```uml
class Atlas
  - constelaciones: Estante
  + agregarConstelacion(nombre: String): boolean
  + agregarEstrella(donde: String, e: Estrella): boolean
  + buscarEstrella(nombre: String): Estrella
  + mover(estrella: String, destino: String): boolean
  + visibles(limite: double): Bolsa

class Constelacion
  - nombre: String
  - estrellas: Estante
  + Constelacion(nombre: String)
  + getNombre(): String
  + agregar(e: Estrella)
  + buscar(nombre: String): Estrella
  + quitar(nombre: String): Estrella
  + visibles(limite: double): Bolsa

class Estrella
  - nombre: String
  - magnitud: double
  + getNombre(): String
  + getMagnitud(): double

Atlas "1" *-- "*" Constelacion
Constelacion "1" o-- "*" Estrella
```

En `Constelacion`:

- `agregar` pone la estrella en el lugar que le toca según su magnitud. Si empata con otra, queda después de la que ya estaba.
- `buscar` devuelve la estrella de ese nombre y `quitar` además la saca. Las dos devuelven `null` si no está.
- `visibles` devuelve una `Bolsa` con las estrellas de magnitud menor o igual que `limite`, en orden. Si no hay, la `Bolsa` va vacía.

En `Atlas`:

- `agregarConstelacion` la crea y la agrega al final. Devuelve `false` si ya hay una con ese nombre.
- `agregarEstrella` devuelve `false` si la constelación no existe o si la estrella ya está en cualquiera del atlas.
- `buscarEstrella` la busca en todas las constelaciones y devuelve `null` si no está.
- `mover` corrige una estrella anotada en la constelación equivocada: la pasa a la de destino. Devuelve `false`, sin cambiar nada, si la estrella no está en el atlas, si el destino no existe o si ya estaba ahí.
- `visibles` junta las de todas las constelaciones, en el orden en que entraron al atlas. Usa el método de `Constelacion` y devuelve `null` si no hay ninguna.

Dispones de dos colecciones que ya existen:

| `Estante` | Qué hace |
| --- | --- |
| `void poner(Object o)` | agrega el objeto al final |
| `void ponerEn(int lugar, Object o)` | lo pone en ese lugar, contando desde 1, y corre los que siguen |
| `int largo()` | cuántos objetos hay |
| `void ir(int lugar)` | el actual pasa a ser el de ese lugar |
| `Object aqui()` | entrega el actual, o `null` si ese lugar no existe |
| `Object retirar()` | saca y entrega el actual; los que siguen se corren |

| `Bolsa` | Qué hace |
| --- | --- |
| `void meter(Object o)` | agrega el objeto al final |
| `Object ver(int i)` | entrega el de la posición `i`, contando desde 0 |
| `Object sacar(int i)` | saca y entrega el de la posición `i`; los que siguen se corren |
| `int cuantos()` | cuántos objetos hay |

Como en una cátedra, usa las colecciones solo a través de sus métodos, sin escribirlas ni agregarles nada. Tampoco entregues a otra clase una colección guardada en un atributo: si un método devuelve una, tiene que ser nueva.

`Main` ya está escrito y lee órdenes hasta `fin`. Con esta entrada:

```text
constelacion Crux
constelacion Centauro
constelacion Crux
estrella Crux Mimosa 1.25
estrella Crux Acrux 0.77
estrella Crux Gacrux 1.64
estrella Centauro Rigil -0.27
estrella Crux Hadar 0.61
estrella Lira Vega 0.03
estrella Centauro Acrux 0.77
visibles 1.5
mover Hadar Centauro
visibles 1.5
buscar Hadar
buscar Vega
fin
```

la salida es:

```output
Crux entra al atlas
Centauro entra al atlas
Crux ya está en el atlas
Mimosa anotada en Crux
Acrux anotada en Crux
Gacrux anotada en Crux
Rigil anotada en Centauro
Hadar anotada en Crux
No se pudo anotar Vega
No se pudo anotar Acrux
Visibles: Hadar (0.61), Acrux (0.77), Mimosa (1.25), Rigil (-0.27)
Hadar pasa a Centauro
Visibles: Acrux (0.77), Mimosa (1.25), Rigil (-0.27), Hadar (0.61)
Hadar tiene magnitud 0.61
Vega no está en el atlas
```

<!-- plantilla -->
```java
import java.io.*;

class Estrella {
    private String nombre;
    private double magnitud;

    public Estrella(String nombre, double magnitud) {
        this.nombre = nombre;
        this.magnitud = magnitud;
    }

    public String getNombre() {
        return nombre;
    }

    public double getMagnitud() {
        return magnitud;
    }
}

class Constelacion {

}

class Atlas {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Atlas atlas = new Atlas();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("constelacion")) {
                if (atlas.agregarConstelacion(p[1])) {
                    System.out.println(p[1] + " entra al atlas");
                } else {
                    System.out.println(p[1] + " ya está en el atlas");
                }
            } else if (p[0].equals("estrella")) {
                if (atlas.agregarEstrella(p[1], new Estrella(p[2], Double.parseDouble(p[3])))) {
                    System.out.println(p[2] + " anotada en " + p[1]);
                } else {
                    System.out.println("No se pudo anotar " + p[2]);
                }
            } else if (p[0].equals("mover")) {
                if (atlas.mover(p[1], p[2])) {
                    System.out.println(p[1] + " pasa a " + p[2]);
                } else {
                    System.out.println("No se pudo mover " + p[1]);
                }
            } else if (p[0].equals("buscar")) {
                Estrella e = atlas.buscarEstrella(p[1]);
                if (e == null) {
                    System.out.println(p[1] + " no está en el atlas");
                } else {
                    System.out.println(p[1] + " tiene magnitud " + e.getMagnitud());
                }
            } else {
                mostrar(atlas.visibles(Double.parseDouble(p[1])));
            }
            linea = lector.readLine();
        }
    }

    static void mostrar(Bolsa estrellas) {
        if (estrellas == null) {
            System.out.println("Ninguna estrella visible");
            return;
        }
        String texto = "";
        for (int i = 0; i < estrellas.cuantos(); i++) {
            Estrella e = (Estrella) estrellas.ver(i);
            texto += (i > 0 ? ", " : "") + e.getNombre() + " (" + e.getMagnitud() + ")";
        }
        System.out.println("Visibles: " + texto);
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Estrella {
    private String nombre;
    private double magnitud;

    public Estrella(String nombre, double magnitud) {
        this.nombre = nombre;
        this.magnitud = magnitud;
    }

    public String getNombre() {
        return nombre;
    }

    public double getMagnitud() {
        return magnitud;
    }
}

class Constelacion {
    private String nombre;
    private Estante estrellas = new Estante();

    public Constelacion(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public void agregar(Estrella nueva) {
        int lugar = 1;
        while (lugar <= estrellas.largo()) {
            estrellas.ir(lugar);
            Estrella e = (Estrella) estrellas.aqui();
            if (nueva.getMagnitud() < e.getMagnitud()) {
                break;
            }
            lugar++;
        }
        estrellas.ponerEn(lugar, nueva);
    }

    // Si la encuentra, el Estante queda parado en ella.
    public Estrella buscar(String nombre) {
        for (int i = 1; i <= estrellas.largo(); i++) {
            estrellas.ir(i);
            Estrella e = (Estrella) estrellas.aqui();
            if (e.getNombre().equals(nombre)) {
                return e;
            }
        }
        return null;
    }

    public Estrella quitar(String nombre) {
        if (buscar(nombre) == null) {
            return null;
        }
        return (Estrella) estrellas.retirar();
    }

    public Bolsa visibles(double limite) {
        Bolsa resultado = new Bolsa();
        for (int i = 1; i <= estrellas.largo(); i++) {
            estrellas.ir(i);
            Estrella e = (Estrella) estrellas.aqui();
            if (e.getMagnitud() <= limite) {
                resultado.meter(e);
            }
        }
        return resultado;
    }
}

class Atlas {
    private Estante constelaciones = new Estante();

    private Constelacion enLugar(int i) {
        constelaciones.ir(i);
        return (Constelacion) constelaciones.aqui();
    }

    private Constelacion buscarConstelacion(String nombre) {
        for (int i = 1; i <= constelaciones.largo(); i++) {
            Constelacion c = enLugar(i);
            if (c.getNombre().equals(nombre)) {
                return c;
            }
        }
        return null;
    }

    public boolean agregarConstelacion(String nombre) {
        if (buscarConstelacion(nombre) != null) {
            return false;
        }
        constelaciones.poner(new Constelacion(nombre));
        return true;
    }

    public boolean agregarEstrella(String donde, Estrella e) {
        Constelacion c = buscarConstelacion(donde);
        if (c == null || buscarEstrella(e.getNombre()) != null) {
            return false;
        }
        c.agregar(e);
        return true;
    }

    public Estrella buscarEstrella(String nombre) {
        for (int i = 1; i <= constelaciones.largo(); i++) {
            Estrella e = enLugar(i).buscar(nombre);
            if (e != null) {
                return e;
            }
        }
        return null;
    }

    public boolean mover(String estrella, String destino) {
        Constelacion llegada = buscarConstelacion(destino);
        if (llegada == null || llegada.buscar(estrella) != null) {
            return false;
        }
        for (int i = 1; i <= constelaciones.largo(); i++) {
            Estrella e = enLugar(i).quitar(estrella);
            if (e != null) {
                llegada.agregar(e);
                return true;
            }
        }
        return false;
    }

    public Bolsa visibles(double limite) {
        Bolsa todas = new Bolsa();
        for (int i = 1; i <= constelaciones.largo(); i++) {
            Bolsa suyas = enLugar(i).visibles(limite);
            for (int k = 0; k < suyas.cuantos(); k++) {
                todas.meter(suyas.ver(k));
            }
        }
        return todas.cuantos() == 0 ? null : todas;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Atlas atlas = new Atlas();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("constelacion")) {
                if (atlas.agregarConstelacion(p[1])) {
                    System.out.println(p[1] + " entra al atlas");
                } else {
                    System.out.println(p[1] + " ya está en el atlas");
                }
            } else if (p[0].equals("estrella")) {
                if (atlas.agregarEstrella(p[1], new Estrella(p[2], Double.parseDouble(p[3])))) {
                    System.out.println(p[2] + " anotada en " + p[1]);
                } else {
                    System.out.println("No se pudo anotar " + p[2]);
                }
            } else if (p[0].equals("mover")) {
                if (atlas.mover(p[1], p[2])) {
                    System.out.println(p[1] + " pasa a " + p[2]);
                } else {
                    System.out.println("No se pudo mover " + p[1]);
                }
            } else if (p[0].equals("buscar")) {
                Estrella e = atlas.buscarEstrella(p[1]);
                if (e == null) {
                    System.out.println(p[1] + " no está en el atlas");
                } else {
                    System.out.println(p[1] + " tiene magnitud " + e.getMagnitud());
                }
            } else {
                mostrar(atlas.visibles(Double.parseDouble(p[1])));
            }
            linea = lector.readLine();
        }
    }

    static void mostrar(Bolsa estrellas) {
        if (estrellas == null) {
            System.out.println("Ninguna estrella visible");
            return;
        }
        String texto = "";
        for (int i = 0; i < estrellas.cuantos(); i++) {
            Estrella e = (Estrella) estrellas.ver(i);
            texto += (i > 0 ? ", " : "") + e.getNombre() + " (" + e.getMagnitud() + ")";
        }
        System.out.println("Visibles: " + texto);
    }
}
```

<!-- explicacion -->
Cada clase trabaja con su propia colección: `Atlas` recorre constelaciones y a cada una le pide lo que necesita, sin saber cómo guarda sus estrellas. Por eso `buscarEstrella`, `mover` y `visibles` son ciclos cortos.

En `mover` importa el orden. Primero se revisa el destino y recién después se saca la estrella. Si la sacas antes y el destino no existe, la estrella se pierde.

Como `buscar` deja el `Estante` parado en la estrella que encontró, `quitar` solo tiene que llamar a `retirar`.
