---
title: Tabla de la liga
difficulty: dificil
minutes: 25
tags:
  - Comparable
  - mapas
  - archivos
summary: Arma la tabla de posiciones de una liga desde los resultados de sus partidos.
tests:
  - files:
      partidos.txt: |
        Delfines 2 Halcones 1
        Pumas 0 Toros 0
        Halcones 3 Pumas 1
        Toros 1 Delfines 1
        Delfines 0 Pumas x
        Halcones 2 Toros
        Pumas 2 Delfines 2
        Toros 2 Halcones 2
        Toros 1 Toros 0
    expectedFiles:
      tabla.txt: |
        1 Delfines 5 3 1 2 0 5 4 1
        2 Halcones 4 3 1 1 1 6 5 1
        3 Toros 3 3 0 3 0 3 3 0
        4 Pumas 2 3 0 2 1 3 5 -2
    out: |
      Línea 5: los goles deben ser enteros
      Línea 6: faltan datos
      Línea 9: un equipo no puede jugar contra sí mismo
      Partidos válidos: 6
      Campeón: Delfines
  - files:
      partidos.txt: |
        Azules 1 Rojos 3
    expectedFiles:
      tabla.txt: |
        1 Rojos 3 1 1 0 0 3 1 2
        2 Azules 0 1 0 0 1 1 3 -2
    out: |
      Partidos válidos: 1
      Campeón: Rojos
  - files:
      partidos.txt: |
        A 1 B 0
        B 1 A 0
        C 2 D 0
        D -1 C 0
        D 2 C 0
    expectedFiles:
      tabla.txt: |
        1 C 3 2 1 0 1 2 2 0
        2 D 3 2 1 0 1 2 2 0
        3 A 3 2 1 0 1 1 1 0
        4 B 3 2 1 0 1 1 1 0
    hidden: true
    out: |
      Línea 4: goles negativos
      Partidos válidos: 4
      Campeón: C
---

El archivo `partidos.txt` tiene un partido por línea: el equipo local, sus goles, el equipo visitante y sus goles. Un triunfo da 3 puntos, un empate 1 y una derrota 0. Una línea se rechaza, revisando en este orden, si no tiene cuatro partes (`faltan datos`), si los goles no son enteros (`los goles deben ser enteros`), si algún gol es negativo (`goles negativos`) o si un equipo juega contra sí mismo (`un equipo no puede jugar contra sí mismo`). Por cada línea rechazada, muestra `Línea N: ` y el motivo.

Escribe una clase `Equipo` que implemente `Comparable` con el orden de la tabla: más puntos primero, después mejor diferencia de goles, después más goles a favor y, al final, el nombre en orden alfabético.

El diagrama de clases es:

```text
          +--------------------+
          | <<interfaz>>       |                        +-----------+
          | Comparable<Equipo> |                        | Exception |
          +--------------------+                        +-----------+
                     ^                                        ^
                     :                                        |
+----------------------------------------+  lanza   +------------------+
| Equipo                                 |--------->| PartidoException |
+----------------------------------------+          +------------------+
| - nombre: String                       |
| - ganados: int                         |
| - empatados: int                       |
| - perdidos: int                        |
| - aFavor: int                          |
| - enContra: int                        |
+----------------------------------------+
| + getNombre(): String                  |
| + registrar(propios: int, ajenos: int) |
| + puntos(): int                        |
| + diferencia(): int                    |
| + compareTo(otro: Equipo): int         |
| + toString(): String                   |
+----------------------------------------+
```

Escribe `tabla.txt` con una línea por equipo: su posición, su nombre, sus puntos, los partidos jugados, ganados, empatados y perdidos, los goles a favor y en contra, y la diferencia, separados por un espacio. Al final, muestra cuántos partidos fueron válidos y el campeón.

Con este archivo:

```txt file=partidos.txt
Delfines 2 Halcones 1
Pumas 0 Toros 0
Halcones 3 Pumas 1
Toros 1 Delfines 1
Delfines 0 Pumas x
Halcones 2 Toros
Pumas 2 Delfines 2
Toros 2 Halcones 2
Toros 1 Toros 0
```

la salida es:

```output
Línea 5: los goles deben ser enteros
Línea 6: faltan datos
Línea 9: un equipo no puede jugar contra sí mismo
Partidos válidos: 6
Campeón: Delfines
```

y `tabla.txt` queda así:

```text
1 Delfines 5 3 1 2 0 5 4 1
2 Halcones 4 3 1 1 1 6 5 1
3 Toros 3 3 0 3 0 3 3 0
4 Pumas 2 3 0 2 1 3 5 -2
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.Scanner;

class PartidoException extends Exception {
    public PartidoException(String mensaje) {
        super(mensaje);
    }
}

class Equipo implements Comparable<Equipo> {
    private String nombre;
    private int ganados;
    private int empatados;
    private int perdidos;
    private int aFavor;
    private int enContra;

    public Equipo(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public void registrar(int propios, int ajenos) {
        aFavor += propios;
        enContra += ajenos;
        if (propios > ajenos) {
            ganados++;
        } else if (propios == ajenos) {
            empatados++;
        } else {
            perdidos++;
        }
    }

    public int puntos() {
        return 3 * ganados + empatados;
    }

    public int diferencia() {
        return aFavor - enContra;
    }

    @Override
    public int compareTo(Equipo otro) {
        if (puntos() != otro.puntos()) {
            return otro.puntos() - puntos();
        }
        if (diferencia() != otro.diferencia()) {
            return otro.diferencia() - diferencia();
        }
        if (aFavor != otro.aFavor) {
            return otro.aFavor - aFavor;
        }
        return nombre.compareTo(otro.nombre);
    }

    @Override
    public String toString() {
        int jugados = ganados + empatados + perdidos;
        return nombre + " " + puntos() + " " + jugados + " " + ganados + " " + empatados + " " + perdidos + " "
                + aFavor + " " + enContra + " " + diferencia();
    }
}

public class Main {
    static HashMap<String, Equipo> equipos = new HashMap<>();

    static Equipo equipo(String nombre) {
        if (!equipos.containsKey(nombre)) {
            equipos.put(nombre, new Equipo(nombre));
        }
        return equipos.get(nombre);
    }

    static int goles(String texto) throws PartidoException {
        try {
            return Integer.parseInt(texto);
        } catch (NumberFormatException e) {
            throw new PartidoException("los goles deben ser enteros");
        }
    }

    static void registrar(String linea) throws PartidoException {
        String[] p = linea.trim().split("\\s+");
        if (p.length != 4) {
            throw new PartidoException("faltan datos");
        }
        int gl = goles(p[1]);
        int gv = goles(p[3]);
        if (gl < 0 || gv < 0) {
            throw new PartidoException("goles negativos");
        }
        if (p[0].equals(p[2])) {
            throw new PartidoException("un equipo no puede jugar contra sí mismo");
        }
        equipo(p[0]).registrar(gl, gv);
        equipo(p[2]).registrar(gv, gl);
    }

    public static void main(String[] args) {
        int validos = 0;
        try (Scanner archivo = new Scanner(new File("partidos.txt"))) {
            int numero = 0;
            while (archivo.hasNextLine()) {
                String linea = archivo.nextLine();
                numero++;
                try {
                    registrar(linea);
                    validos++;
                } catch (PartidoException e) {
                    System.out.println("Línea " + numero + ": " + e.getMessage());
                }
            }
        } catch (FileNotFoundException e) {
            System.out.println("No existe partidos.txt");
            return;
        }
        ArrayList<Equipo> tabla = new ArrayList<>(equipos.values());
        Collections.sort(tabla);
        try (PrintWriter salida = new PrintWriter("tabla.txt")) {
            for (int i = 0; i < tabla.size(); i++) {
                salida.println((i + 1) + " " + tabla.get(i));
            }
        } catch (FileNotFoundException e) {
            System.out.println("No pude escribir tabla.txt");
        }
        System.out.println("Partidos válidos: " + validos);
        if (!tabla.isEmpty()) {
            System.out.println("Campeón: " + tabla.get(0).getNombre());
        }
    }
}
```

<!-- explicacion -->
Cada partido actualiza a los dos equipos con el mismo método, cambiando el orden de los goles, y los puntos y la diferencia se calculan cuando se piden en vez de guardarse: así nunca quedan desactualizados. `compareTo` encadena los cuatro criterios, y el último, el nombre, asegura que dos equipos nunca queden en un orden arbitrario. El `HashMap` no tiene orden, pero no importa, porque la tabla se ordena después.
