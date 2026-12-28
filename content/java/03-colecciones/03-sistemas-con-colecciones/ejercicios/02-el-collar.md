---
title: El collar
difficulty: facil
minutes: 14
tags:
  - Riel
  - recorrido
summary: Recorre una colección con elemento actual para medir un collar y quitarle todas las perlas de un color.
forbid:
  - listas
  - mapas
hints:
  - Todos los recorridos parten con perlas.alInicio() y terminan cuando perlas.seAcabo().
  - text: Si medir funciona la primera vez y después entrega 0, falta volver al inicio antes de recorrer.
    after: 2
  - text: Al quitar, el actual pasa a ser la perla siguiente. Avanza solo cuando no quitaste.
    after: 3
tests:
  - in: |-
      ver
      agregar rojo 8
      agregar rojo 6
      agregar azul 10
      agregar rojo 8
      medir
      medir
      quitar rojo
      ver
      quitar rojo
      medir
      fin
    out: |
      Collar vacío
      Mide 32 mm
      Mide 32 mm
      Quitadas: 3
      azul
      Quitadas: 0
      Mide 10 mm
  - in: |-
      agregar verde 5
      agregar blanco 5
      agregar verde 5
      ver
      quitar verde
      agregar gris 7
      agregar verde 4
      ver
      medir
      fin
    out: |
      verde-blanco-verde
      Quitadas: 2
      blanco-gris-verde
      Mide 16 mm
  - in: |-
      agregar nacar 9
      agregar nacar 9
      agregar nacar 9
      agregar nacar 9
      quitar nacar
      ver
      medir
      agregar negro 3
      ver
      fin
    hidden: true
    out: |
      Quitadas: 4
      Collar vacío
      Mide 0 mm
      negro
  - in: |-
      quitar rojo
      medir
      fin
    hidden: true
    out: |
      Quitadas: 0
      Mide 0 mm
---

Un collar es una fila de perlas. La clase `Perla` ya está escrita. Completa la clase `Collar`, que las guarda en un `Riel`, una colección que ya existe:

| `Riel` | Qué hace |
| --- | --- |
| `void enganchar(Object o)` | agrega el objeto al final, sin mover el actual |
| `void alInicio()` | el actual pasa a ser el primero |
| `void avanzar()` | el actual pasa a ser el siguiente |
| `boolean seAcabo()` | dice si ya se pasó del último |
| `Object actual()` | entrega el actual, o `null` si se acabó |
| `Object quitar()` | saca y entrega el actual; el siguiente pasa a ser el actual |

Los métodos de `Collar` son:

- `void agregar(Perla p)`: pone la perla al final.
- `int medir()`: devuelve la suma de los milímetros de todas.
- `int quitar(String color)`: saca todas las perlas de ese color y devuelve cuántas sacó.
- `String toString()`: los colores en orden, separados por guiones, o `Collar vacío`.

`Main` ya está escrito y lee órdenes hasta `fin`. Con esta entrada:

```text
ver
agregar rojo 8
agregar rojo 6
agregar azul 10
agregar rojo 8
medir
medir
quitar rojo
ver
quitar rojo
medir
fin
```

la salida es:

```output
Collar vacío
Mide 32 mm
Mide 32 mm
Quitadas: 3
azul
Quitadas: 0
Mide 10 mm
```

<!-- plantilla -->
```java
import java.io.*;

class Perla {
    private String color;
    private int milimetros;

    public Perla(String color, int milimetros) {
        this.color = color;
        this.milimetros = milimetros;
    }

    public String getColor() {
        return color;
    }

    public int getMilimetros() {
        return milimetros;
    }
}

class Collar {
    private Riel perlas = new Riel();

    public void agregar(Perla p) {

    }

    public int medir() {
        return 0;
    }

    public int quitar(String color) {
        return 0;
    }

    @Override
    public String toString() {
        return "";
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Collar collar = new Collar();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("agregar")) {
                collar.agregar(new Perla(p[1], Integer.parseInt(p[2])));
            } else if (p[0].equals("medir")) {
                System.out.println("Mide " + collar.medir() + " mm");
            } else if (p[0].equals("quitar")) {
                System.out.println("Quitadas: " + collar.quitar(p[1]));
            } else {
                System.out.println(collar);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Perla {
    private String color;
    private int milimetros;

    public Perla(String color, int milimetros) {
        this.color = color;
        this.milimetros = milimetros;
    }

    public String getColor() {
        return color;
    }

    public int getMilimetros() {
        return milimetros;
    }
}

class Collar {
    private Riel perlas = new Riel();

    public void agregar(Perla p) {
        perlas.enganchar(p);
    }

    public int medir() {
        int total = 0;
        perlas.alInicio();
        while (!perlas.seAcabo()) {
            Perla p = (Perla) perlas.actual();
            total += p.getMilimetros();
            perlas.avanzar();
        }
        return total;
    }

    public int quitar(String color) {
        int quitadas = 0;
        perlas.alInicio();
        while (!perlas.seAcabo()) {
            Perla p = (Perla) perlas.actual();
            if (p.getColor().equals(color)) {
                perlas.quitar();
                quitadas++;
            } else {
                perlas.avanzar();
            }
        }
        return quitadas;
    }

    @Override
    public String toString() {
        String texto = "";
        perlas.alInicio();
        while (!perlas.seAcabo()) {
            Perla p = (Perla) perlas.actual();
            if (!texto.isEmpty()) {
                texto += "-";
            }
            texto += p.getColor();
            perlas.avanzar();
        }
        return texto.isEmpty() ? "Collar vacío" : texto;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Collar collar = new Collar();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("agregar")) {
                collar.agregar(new Perla(p[1], Integer.parseInt(p[2])));
            } else if (p[0].equals("medir")) {
                System.out.println("Mide " + collar.medir() + " mm");
            } else if (p[0].equals("quitar")) {
                System.out.println("Quitadas: " + collar.quitar(p[1]));
            } else {
                System.out.println(collar);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
El primer caso pone dos perlas rojas seguidas a propósito. Si se avanza también después de quitar, la segunda roja se salva: al sacar la primera, la segunda pasa a ser el actual, y avanzar la deja atrás. Con el `else`, cada vuelta hace una sola cosa, quitar o avanzar, y el recorrido igual termina, porque quitar acorta el riel y avanzar se acerca al final.

<!-- pasos -->
1. Agregar solo engancha la perla al final.
2. Todos los recorridos parten en el inicio y siguen mientras no se acabe.
3. Al medir, suma los milímetros de cada perla y avanza.
4. Al quitar, si la perla es de ese color, sácala y cuéntala. Si no, avanza.
5. Para el texto, junta los colores con un guion entre ellos.

<!-- ojo -->
Cuando quitas una perla no avances: la siguiente ya es la actual.
