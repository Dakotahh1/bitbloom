---
title: Fila de atención
difficulty: media
minutes: 20
tags:
  - colas
  - excepciones propias
  - archivos
summary: Una fila que se retoma desde un archivo, atiende en orden y guarda a los que quedan.
tests:
  - in: |-
      llega Ana
      urgente Pedro
      llega Rosa
      atender
      sale Ivan
      sale Luis
      fila
      atender
      atender
      atender
      atender
      llega Luis
    files:
      pendientes.txt: |
        Rosa
        Ivan
    expectedFiles:
      pendientes.txt: |
        Luis
    out: |
      Ana se forma en el lugar 3
      Pedro pasa primero
      Error: Rosa ya está en la fila
      Atendiendo a Pedro
      Ivan deja la fila
      Error: Luis no está en la fila
      Fila: Rosa, Ana
      Atendiendo a Rosa
      Atendiendo a Ana
      Error: no hay nadie esperando
      Error: no hay nadie esperando
      Luis se forma en el lugar 1
      Quedan 1
  - in: fila
    out: |
      Fila vacía
      Quedan 0
  - in: |-
      urgente Bea
      urgente Ana
      sale Bea
      llega Bea
      fila
    files:
      pendientes.txt: |
        Ana
        Zoe
    expectedFiles:
      pendientes.txt: |
        Ana
        Zoe
        Bea
    hidden: true
    out: |
      Bea pasa primero
      Error: Ana ya está en la fila
      Bea deja la fila
      Bea se forma en el lugar 3
      Fila: Ana, Zoe, Bea
      Quedan 3
---

Una oficina atiende por orden de llegada. El archivo `pendientes.txt`, si existe, tiene a las personas que quedaron esperando el día anterior, una por línea y en orden: la fila parte con ellas. Escribe una excepción propia `FilaException`.

Organiza el programa como en este diagrama, con una clase `Fila` que lanza la excepción:

```text
                                                  +-----------+
                                                  | Exception |
                                                  +-----------+
                                                        ^
                                                        |
+------------------------------------+  lanza   +---------------+
| Fila                               |--------->| FilaException |
+------------------------------------+          +---------------+
| - personas: ArrayDeque<String>     |
+------------------------------------+
| + cargar(archivo: String)          |
| + guardar(archivo: String)         |
| - revisarQueNoEste(nombre: String) |
| + llega(nombre: String): int       |
| + urgente(nombre: String)          |
| + atender(): String                |
| + sale(nombre: String)             |
| + tamano(): int                    |
| + toString(): String               |
+------------------------------------+
```

Lee órdenes hasta que se acabe la entrada:

- `llega nombre`: la persona se pone al final y se muestra `nombre se forma en el lugar N`.
- `urgente nombre`: la persona pasa adelante de todos y se muestra `nombre pasa primero`.
- `atender`: sale la primera de la fila y se muestra `Atendiendo a ` y su nombre. Si no hay nadie, el error es `no hay nadie esperando`.
- `sale nombre`: la persona deja la fila y se muestra `nombre deja la fila`. Si no estaba, el error es `nombre no está en la fila`.
- `fila`: se muestra `Fila: ` y los nombres en orden, separados por coma y espacio, o `Fila vacía`.

En `llega` y `urgente`, una persona que ya está en la fila da el error `nombre ya está en la fila`. Los errores se muestran después de `Error: `. Al terminar, guarda en `pendientes.txt` a los que siguen esperando, uno por línea y en orden, y muestra cuántos quedan.

Con este archivo:

```txt file=pendientes.txt
Rosa
Ivan
```

y esta entrada:

```text
llega Ana
urgente Pedro
llega Rosa
atender
sale Ivan
sale Luis
fila
atender
atender
atender
atender
llega Luis
```

la salida es:

```output
Ana se forma en el lugar 3
Pedro pasa primero
Error: Rosa ya está en la fila
Atendiendo a Pedro
Ivan deja la fila
Error: Luis no está en la fila
Fila: Rosa, Ana
Atendiendo a Rosa
Atendiendo a Ana
Error: no hay nadie esperando
Error: no hay nadie esperando
Luis se forma en el lugar 1
Quedan 1
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.ArrayDeque;
import java.util.Scanner;

class FilaException extends Exception {
    public FilaException(String mensaje) {
        super(mensaje);
    }
}

class Fila {
    private ArrayDeque<String> personas = new ArrayDeque<>();

    public void cargar(String archivo) {
        try (Scanner sc = new Scanner(new File(archivo))) {
            while (sc.hasNext()) {
                personas.addLast(sc.next());
            }
        } catch (FileNotFoundException e) {
            // Sin archivo, la fila parte vacía.
        }
    }

    public void guardar(String archivo) throws FileNotFoundException {
        try (PrintWriter salida = new PrintWriter(archivo)) {
            for (String p : personas) {
                salida.println(p);
            }
        }
    }

    private void revisarQueNoEste(String nombre) throws FilaException {
        if (personas.contains(nombre)) {
            throw new FilaException(nombre + " ya está en la fila");
        }
    }

    public int llega(String nombre) throws FilaException {
        revisarQueNoEste(nombre);
        personas.addLast(nombre);
        return personas.size();
    }

    public void urgente(String nombre) throws FilaException {
        revisarQueNoEste(nombre);
        personas.addFirst(nombre);
    }

    public String atender() throws FilaException {
        if (personas.isEmpty()) {
            throw new FilaException("no hay nadie esperando");
        }
        return personas.pollFirst();
    }

    public void sale(String nombre) throws FilaException {
        if (!personas.remove(nombre)) {
            throw new FilaException(nombre + " no está en la fila");
        }
    }

    public int tamano() {
        return personas.size();
    }

    @Override
    public String toString() {
        return personas.isEmpty() ? "Fila vacía" : "Fila: " + String.join(", ", personas);
    }
}

public class Main {
    public static void main(String[] args) {
        Fila fila = new Fila();
        fila.cargar("pendientes.txt");
        Scanner sc = new Scanner(System.in);
        while (sc.hasNext()) {
            String orden = sc.next();
            try {
                if (orden.equals("atender")) {
                    System.out.println("Atendiendo a " + fila.atender());
                } else if (orden.equals("fila")) {
                    System.out.println(fila);
                } else {
                    String nombre = sc.next();
                    if (orden.equals("llega")) {
                        System.out.println(nombre + " se forma en el lugar " + fila.llega(nombre));
                    } else if (orden.equals("urgente")) {
                        fila.urgente(nombre);
                        System.out.println(nombre + " pasa primero");
                    } else {
                        fila.sale(nombre);
                        System.out.println(nombre + " deja la fila");
                    }
                }
            } catch (FilaException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
        try {
            fila.guardar("pendientes.txt");
        } catch (FileNotFoundException e) {
            System.out.println("No pude guardar pendientes.txt");
        }
        System.out.println("Quedan " + fila.tamano());
    }
}
```

<!-- explicacion -->
Un `ArrayDeque` agrega y saca por los dos extremos, justo lo que piden `llega`, `urgente` y `atender`. `remove(nombre)` devuelve `false` si la persona no estaba, así que sirve a la vez para revisar y para sacar. Toda la fila, con sus reglas y su archivo, vive en la clase `Fila`, y `main` solo traduce órdenes en llamadas.
