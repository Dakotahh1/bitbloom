---
title: Fuera del aire
difficulty: media
minutes: 25
tags:
  - eliminar
  - Riel
  - Bolsa
summary: Saca una canción de todos los programas de una radio y cancela los que quedan vacíos.
forbid:
  - listas
  - mapas
hints:
  - Programa.quitar recorre su Bolsa. Al sacar la posición i, la canción siguiente queda en esa misma i, así que solo avanza i cuando no sacaste nada.
  - text: Radio.quitarCancion suma lo que devuelve quitar en cada programa. No necesita saber cuántas canciones tiene cada uno.
    after: 2
  - text: En cancelarVacios, si el programa está vacío llama a quitar() del Riel y no avances, porque el siguiente ya es el actual.
    after: 3
tests:
  - in: |-
      programa Madrugada
      programa Clasicos
      programa Madrugada
      cancion Madrugada Luna 200
      cancion Madrugada Luna 200
      cancion Madrugada Tren 180
      cancion Clasicos Luna 210
      cancion Deportes Gol 60
      duracion Madrugada
      quitar Luna
      quitar Luna
      duracion Madrugada
      cancelar
      duracion Clasicos
      fin
    out: |
      Programa Madrugada creado
      Programa Clasicos creado
      El programa Madrugada ya existe
      Luna suena en Madrugada
      Luna suena en Madrugada
      Tren suena en Madrugada
      Luna suena en Clasicos
      No existe el programa Deportes
      Madrugada dura 580 s
      Veces quitada: 3
      Veces quitada: 0
      Madrugada dura 180 s
      Programas cancelados: 1
      No existe el programa Clasicos
  - in: |-
      cancelar
      programa A
      programa B
      programa C
      cancion C Sol 90
      cancelar
      duracion C
      duracion A
      fin
    out: |
      Programas cancelados: 0
      Programa A creado
      Programa B creado
      Programa C creado
      Sol suena en C
      Programas cancelados: 2
      C dura 90 s
      No existe el programa A
  - in: |-
      programa X
      programa Y
      cancion X a 1
      cancion X b 2
      cancion X b 2
      cancion X b 2
      cancion X c 4
      cancion Y b 2
      quitar b
      duracion X
      duracion Y
      cancelar
      programa Y
      quitar a
      quitar c
      cancelar
      cancelar
      fin
    hidden: true
    out: |
      Programa X creado
      Programa Y creado
      a suena en X
      b suena en X
      b suena en X
      b suena en X
      c suena en X
      b suena en Y
      Veces quitada: 4
      X dura 5 s
      Y dura 0 s
      Programas cancelados: 1
      Programa Y creado
      Veces quitada: 1
      Veces quitada: 1
      Programas cancelados: 2
      Programas cancelados: 0
---

Una radio tiene programas y cada programa tiene una lista de canciones, donde la misma puede aparecer más de una vez. La clase `Cancion` ya está escrita. Escribe `Programa` y `Radio`:

```uml
class Radio
  - programas: Riel
  + agregarPrograma(p: Programa): boolean
  + agregarCancion(programa: String, c: Cancion): boolean
  + quitarCancion(titulo: String): int
  + cancelarVacios(): int
  + duracion(programa: String): int

class Programa
  - nombre: String
  - canciones: Bolsa
  + getNombre(): String
  + agregar(c: Cancion)
  + quitar(titulo: String): int
  + duracion(): int
  + estaVacio(): boolean

class Cancion
  - titulo: String
  - segundos: int

Radio "1" -- "*" Programa
Programa "1" -- "*" Cancion
```

- `agregarPrograma` devuelve `false` si ya hay uno con ese nombre.
- `agregarCancion` devuelve `false` si el programa no existe.
- `quitarCancion` elimina la canción de todos los programas, todas las veces que aparezca, y devuelve cuántas eliminó. Debe usar el método `quitar` de `Programa`.
- `cancelarVacios` elimina los programas que no tienen canciones y devuelve cuántos eran.
- `duracion` devuelve los segundos de un programa, o -1 si no existe.

Dispones de dos colecciones que ya existen:

| `Riel` | Qué hace |
| --- | --- |
| `void enganchar(Object o)` | agrega el objeto al final, sin mover el actual |
| `void alInicio()` | el actual pasa a ser el primero |
| `void avanzar()` | el actual pasa a ser el siguiente |
| `boolean seAcabo()` | dice si ya se pasó del último |
| `Object actual()` | entrega el actual, o `null` si se acabó |
| `Object quitar()` | saca y entrega el actual; el siguiente pasa a ser el actual |

| `Bolsa` | Qué hace |
| --- | --- |
| `void meter(Object o)` | agrega el objeto al final |
| `Object ver(int i)` | entrega el de la posición `i`, contando desde 0 |
| `Object sacar(int i)` | saca y entrega el de la posición `i`; los que siguen se corren |
| `int cuantos()` | cuántos objetos hay |

`Main` ya está escrito y lee órdenes hasta `fin`. Con esta entrada:

```text
programa Madrugada
programa Clasicos
programa Madrugada
cancion Madrugada Luna 200
cancion Madrugada Luna 200
cancion Madrugada Tren 180
cancion Clasicos Luna 210
cancion Deportes Gol 60
duracion Madrugada
quitar Luna
quitar Luna
duracion Madrugada
cancelar
duracion Clasicos
fin
```

la salida es:

```output
Programa Madrugada creado
Programa Clasicos creado
El programa Madrugada ya existe
Luna suena en Madrugada
Luna suena en Madrugada
Tren suena en Madrugada
Luna suena en Clasicos
No existe el programa Deportes
Madrugada dura 580 s
Veces quitada: 3
Veces quitada: 0
Madrugada dura 180 s
Programas cancelados: 1
No existe el programa Clasicos
```

<!-- plantilla -->
```java
import java.io.*;

class Cancion {
    private String titulo;
    private int segundos;

    public Cancion(String titulo, int segundos) {
        this.titulo = titulo;
        this.segundos = segundos;
    }

    public String getTitulo() {
        return titulo;
    }

    public int getSegundos() {
        return segundos;
    }
}

class Programa {

}

class Radio {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Radio radio = new Radio();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("programa")) {
                if (radio.agregarPrograma(new Programa(p[1]))) {
                    System.out.println("Programa " + p[1] + " creado");
                } else {
                    System.out.println("El programa " + p[1] + " ya existe");
                }
            } else if (p[0].equals("cancion")) {
                if (radio.agregarCancion(p[1], new Cancion(p[2], Integer.parseInt(p[3])))) {
                    System.out.println(p[2] + " suena en " + p[1]);
                } else {
                    System.out.println("No existe el programa " + p[1]);
                }
            } else if (p[0].equals("quitar")) {
                System.out.println("Veces quitada: " + radio.quitarCancion(p[1]));
            } else if (p[0].equals("cancelar")) {
                System.out.println("Programas cancelados: " + radio.cancelarVacios());
            } else {
                int segundos = radio.duracion(p[1]);
                if (segundos == -1) {
                    System.out.println("No existe el programa " + p[1]);
                } else {
                    System.out.println(p[1] + " dura " + segundos + " s");
                }
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Cancion {
    private String titulo;
    private int segundos;

    public Cancion(String titulo, int segundos) {
        this.titulo = titulo;
        this.segundos = segundos;
    }

    public String getTitulo() {
        return titulo;
    }

    public int getSegundos() {
        return segundos;
    }
}

class Programa {
    private String nombre;
    private Bolsa canciones = new Bolsa();

    public Programa(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public void agregar(Cancion c) {
        canciones.meter(c);
    }

    public int quitar(String titulo) {
        int quitadas = 0;
        int i = 0;
        while (i < canciones.cuantos()) {
            Cancion c = (Cancion) canciones.ver(i);
            if (c.getTitulo().equals(titulo)) {
                canciones.sacar(i);
                quitadas++;
            } else {
                i++;
            }
        }
        return quitadas;
    }

    public int duracion() {
        int total = 0;
        for (int i = 0; i < canciones.cuantos(); i++) {
            total += ((Cancion) canciones.ver(i)).getSegundos();
        }
        return total;
    }

    public boolean estaVacio() {
        return canciones.cuantos() == 0;
    }
}

class Radio {
    private Riel programas = new Riel();

    private Programa buscar(String nombre) {
        programas.alInicio();
        while (!programas.seAcabo()) {
            Programa p = (Programa) programas.actual();
            if (p.getNombre().equals(nombre)) {
                return p;
            }
            programas.avanzar();
        }
        return null;
    }

    public boolean agregarPrograma(Programa p) {
        if (buscar(p.getNombre()) != null) {
            return false;
        }
        programas.enganchar(p);
        return true;
    }

    public boolean agregarCancion(String programa, Cancion c) {
        Programa p = buscar(programa);
        if (p == null) {
            return false;
        }
        p.agregar(c);
        return true;
    }

    public int quitarCancion(String titulo) {
        int total = 0;
        programas.alInicio();
        while (!programas.seAcabo()) {
            total += ((Programa) programas.actual()).quitar(titulo);
            programas.avanzar();
        }
        return total;
    }

    public int cancelarVacios() {
        int cancelados = 0;
        programas.alInicio();
        while (!programas.seAcabo()) {
            if (((Programa) programas.actual()).estaVacio()) {
                programas.quitar();
                cancelados++;
            } else {
                programas.avanzar();
            }
        }
        return cancelados;
    }

    public int duracion(String programa) {
        Programa p = buscar(programa);
        return p == null ? -1 : p.duracion();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Radio radio = new Radio();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("programa")) {
                if (radio.agregarPrograma(new Programa(p[1]))) {
                    System.out.println("Programa " + p[1] + " creado");
                } else {
                    System.out.println("El programa " + p[1] + " ya existe");
                }
            } else if (p[0].equals("cancion")) {
                if (radio.agregarCancion(p[1], new Cancion(p[2], Integer.parseInt(p[3])))) {
                    System.out.println(p[2] + " suena en " + p[1]);
                } else {
                    System.out.println("No existe el programa " + p[1]);
                }
            } else if (p[0].equals("quitar")) {
                System.out.println("Veces quitada: " + radio.quitarCancion(p[1]));
            } else if (p[0].equals("cancelar")) {
                System.out.println("Programas cancelados: " + radio.cancelarVacios());
            } else {
                int segundos = radio.duracion(p[1]);
                if (segundos == -1) {
                    System.out.println("No existe el programa " + p[1]);
                } else {
                    System.out.println(p[1] + " dura " + segundos + " s");
                }
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Las dos colecciones se vacían con el mismo cuidado. En la `Bolsa`, `i` avanza solo cuando no se sacó nada; en el `Riel`, se avanza solo cuando no se quitó. Otra opción con la `Bolsa` es recorrerla desde la última posición hacia la primera: al sacar una, las que se corren ya fueron revisadas. `cancelarVacios` no pregunta cuántas canciones hay, sino si el programa está vacío, y así `Radio` no depende de cómo las guarda.

<!-- pasos -->
1. En el programa, para quitar recorre la bolsa: si es la canción, sácala y cuéntala. Si no, pasa a la siguiente.
2. La duración suma los segundos de sus canciones.
3. En la radio, escribe una búsqueda de programas por nombre. La usan casi todos los métodos.
4. Quitar una canción es pedírselo a cada programa y sumar sus respuestas.
5. Para cancelar, recorre el riel: si el programa está vacío, quítalo. Si no, avanza.

<!-- ojo -->
Al sacar una canción de la bolsa, la que sigue queda en esa misma posición.

<!-- pregunta -->
```quiz
question: Madrugada tiene Luna, Luna y Tren, y Clasicos tiene Luna. ¿Qué devuelve quitarCancion con Luna?
options:
  - "2"
  - "3"
  - "4"
answer: 1
explain: Cuenta las canciones eliminadas, no los programas.
```
