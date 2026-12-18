---
title: Inscripción de ramos
difficulty: dificil
minutes: 25
tags:
  - capas
  - excepciones propias
  - TreeSet
summary: Inscripciones con cupos y prerrequisitos, a partir de dos archivos.
tests:
  - in: |-
      inscribir ana INF130
      inscribir ana INF220
      inscribir luis INF130
      inscribir luis INF110
      inscribir sofia INF110
      inscribir pedro INF110
      inscribir ana INF110
      inscribir luis INF110
      inscribir marta MAT999
      retirar sofia INF110
      inscribir pedro INF110
      retirar sofia INF110
      lista INF110
      lista INF130
      lista MAT100
    files:
      ramos.txt: |
        INF110 2 -
        INF130 2 INF110
        INF220 2 INF130
        MAT100 3 -
      aprobados.txt: |
        ana INF110
        luis MAT100
    expectedFiles:
      inscripciones.txt: |
        INF110 luis
        INF110 pedro
        INF130 ana
    out: |
      ana queda en INF130
      Error: ana necesita haber aprobado INF130
      Error: luis necesita haber aprobado INF110
      luis queda en INF110
      sofia queda en INF110
      Error: INF110 no tiene cupos
      Error: ana ya aprobó INF110
      Error: luis ya está en INF110
      Error: no existe el ramo MAT999
      sofia sale de INF110
      pedro queda en INF110
      Error: sofia no está en INF110
      INF110 (2/2): luis, pedro
      INF130 (1/2): ana
      MAT100 (0/3): sin inscritos
      Inscripciones: 3
  - in: lista A1
    files:
      ramos.txt: |
        A1 1 -
      aprobados.txt: ''
    out: |
      A1 (0/1): sin inscritos
      Inscripciones: 0
  - in: |-
      inscribir zoe B2
      inscribir zoe A1
      inscribir zoe B2
      inscribir ivan A1
      lista A1
      lista B2
    files:
      ramos.txt: |
        A1 1 -
        B2 5 A1
      aprobados.txt: |
        zoe A1
    expectedFiles:
      inscripciones.txt: |
        A1 ivan
        B2 zoe
    hidden: true
    out: |
      zoe queda en B2
      Error: zoe ya aprobó A1
      Error: zoe ya está en B2
      ivan queda en A1
      A1 (1/1): ivan
      B2 (1/5): zoe
      Inscripciones: 2
---

El archivo `ramos.txt` tiene un ramo por línea: su sigla, su cupo y la sigla de su prerrequisito, o `-` si no tiene. El archivo `aprobados.txt` tiene, por línea, un estudiante y la sigla de un ramo que ya aprobó. Lee órdenes hasta que se acabe la entrada:

- `inscribir estudiante sigla`: muestra `estudiante queda en sigla`.
- `retirar estudiante sigla`: muestra `estudiante sale de sigla`. Se rechaza si no estaba en el ramo, con `estudiante no está en sigla`.
- `lista sigla`: muestra `sigla (inscritos/cupo): ` y los inscritos en orden alfabético, separados por coma y espacio, o `sin inscritos` en su lugar.

Una inscripción se rechaza, revisando en este orden, si el ramo no existe (`no existe el ramo sigla`), si el estudiante ya lo aprobó (`estudiante ya aprobó sigla`), si ya está en el ramo (`estudiante ya está en sigla`), si no aprobó el prerrequisito (`estudiante necesita haber aprobado prerrequisito`) o si no quedan cupos (`sigla no tiene cupos`). Los rechazos se muestran después de `Error: `. Al terminar, escribe `inscripciones.txt` con una línea `sigla estudiante` por inscripción, ordenadas por sigla y después por estudiante, y muestra cuántas son.

Organiza el programa como en este diagrama, con una excepción propia para los rechazos:

```text
+----------------------------------------------------------+            +-----------+
| Universidad                                              |            | Exception |
+----------------------------------------------------------+            +-----------+
| - ramos: TreeMap<String,Ramo>                            |                  ^
| - aprobados: HashSet<String>                             |                  |
+----------------------------------------------------------+      +----------------------+
| + cargar(archivoRamos: String, archivoAprobados: String) |      | InscripcionException |
| + ramo(sigla: String): Ramo                              |      +----------------------+
| + inscribir(estudiante: String, sigla: String)           |
| + retirar(estudiante: String, sigla: String)             |
| + guardar(archivo: String): int                          |
+----------------------------------------------------------+
                             <> 1
                             |
                             | *
           +-----------------------------------+
           | Ramo                              |
           +-----------------------------------+
           | - sigla: String                   |
           | - cupo: int                       |
           | - prerrequisito: String           |
           | - inscritos: TreeSet<String>      |
           +-----------------------------------+
           | + getPrerrequisito(): String      |
           | + tieneCupo(): boolean            |
           | + getInscritos(): TreeSet<String> |
           | + toString(): String              |
           +-----------------------------------+
```

Con estos archivos:

```txt file=ramos.txt
INF110 2 -
INF130 2 INF110
INF220 2 INF130
MAT100 3 -
```

```txt file=aprobados.txt
ana INF110
luis MAT100
```

y esta entrada:

```text
inscribir ana INF130
inscribir ana INF220
inscribir luis INF130
inscribir luis INF110
inscribir sofia INF110
inscribir pedro INF110
inscribir ana INF110
inscribir luis INF110
inscribir marta MAT999
retirar sofia INF110
inscribir pedro INF110
retirar sofia INF110
lista INF110
lista INF130
lista MAT100
```

la salida es:

```output
ana queda en INF130
Error: ana necesita haber aprobado INF130
Error: luis necesita haber aprobado INF110
luis queda en INF110
sofia queda en INF110
Error: INF110 no tiene cupos
Error: ana ya aprobó INF110
Error: luis ya está en INF110
Error: no existe el ramo MAT999
sofia sale de INF110
pedro queda en INF110
Error: sofia no está en INF110
INF110 (2/2): luis, pedro
INF130 (1/2): ana
MAT100 (0/3): sin inscritos
Inscripciones: 3
```

y `inscripciones.txt` queda así:

```text
INF110 luis
INF110 pedro
INF130 ana
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.HashSet;
import java.util.Scanner;
import java.util.TreeMap;
import java.util.TreeSet;

class InscripcionException extends Exception {
    public InscripcionException(String mensaje) {
        super(mensaje);
    }
}

class Ramo {
    private String sigla;
    private int cupo;
    private String prerrequisito;
    private TreeSet<String> inscritos = new TreeSet<>();

    public Ramo(String sigla, int cupo, String prerrequisito) {
        this.sigla = sigla;
        this.cupo = cupo;
        this.prerrequisito = prerrequisito;
    }

    public String getPrerrequisito() {
        return prerrequisito;
    }

    public boolean tieneCupo() {
        return inscritos.size() < cupo;
    }

    public TreeSet<String> getInscritos() {
        return inscritos;
    }

    @Override
    public String toString() {
        String nombres = inscritos.isEmpty() ? "sin inscritos" : String.join(", ", inscritos);
        return sigla + " (" + inscritos.size() + "/" + cupo + "): " + nombres;
    }
}

class Universidad {
    private TreeMap<String, Ramo> ramos = new TreeMap<>();
    private HashSet<String> aprobados = new HashSet<>();

    public void cargar(String archivoRamos, String archivoAprobados) throws FileNotFoundException {
        try (Scanner sc = new Scanner(new File(archivoRamos))) {
            while (sc.hasNext()) {
                String sigla = sc.next();
                ramos.put(sigla, new Ramo(sigla, sc.nextInt(), sc.next()));
            }
        }
        try (Scanner sc = new Scanner(new File(archivoAprobados))) {
            while (sc.hasNext()) {
                aprobados.add(sc.next() + " " + sc.next());
            }
        }
    }

    public Ramo ramo(String sigla) throws InscripcionException {
        Ramo r = ramos.get(sigla);
        if (r == null) {
            throw new InscripcionException("no existe el ramo " + sigla);
        }
        return r;
    }

    public void inscribir(String estudiante, String sigla) throws InscripcionException {
        Ramo r = ramo(sigla);
        if (aprobados.contains(estudiante + " " + sigla)) {
            throw new InscripcionException(estudiante + " ya aprobó " + sigla);
        }
        if (r.getInscritos().contains(estudiante)) {
            throw new InscripcionException(estudiante + " ya está en " + sigla);
        }
        String pre = r.getPrerrequisito();
        if (!pre.equals("-") && !aprobados.contains(estudiante + " " + pre)) {
            throw new InscripcionException(estudiante + " necesita haber aprobado " + pre);
        }
        if (!r.tieneCupo()) {
            throw new InscripcionException(sigla + " no tiene cupos");
        }
        r.getInscritos().add(estudiante);
    }

    public void retirar(String estudiante, String sigla) throws InscripcionException {
        if (!ramo(sigla).getInscritos().remove(estudiante)) {
            throw new InscripcionException(estudiante + " no está en " + sigla);
        }
    }

    public int guardar(String archivo) throws FileNotFoundException {
        int n = 0;
        try (PrintWriter salida = new PrintWriter(archivo)) {
            for (String sigla : ramos.keySet()) {
                for (String estudiante : ramos.get(sigla).getInscritos()) {
                    salida.println(sigla + " " + estudiante);
                    n++;
                }
            }
        }
        return n;
    }
}

public class Main {
    public static void main(String[] args) {
        Universidad u = new Universidad();
        try {
            u.cargar("ramos.txt", "aprobados.txt");
        } catch (FileNotFoundException e) {
            System.out.println("Faltan los archivos de ramos o aprobados");
            return;
        }
        Scanner sc = new Scanner(System.in);
        while (sc.hasNext()) {
            String orden = sc.next();
            try {
                if (orden.equals("lista")) {
                    System.out.println(u.ramo(sc.next()));
                } else {
                    String estudiante = sc.next();
                    String sigla = sc.next();
                    if (orden.equals("inscribir")) {
                        u.inscribir(estudiante, sigla);
                        System.out.println(estudiante + " queda en " + sigla);
                    } else {
                        u.retirar(estudiante, sigla);
                        System.out.println(estudiante + " sale de " + sigla);
                    }
                }
            } catch (InscripcionException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
        try {
            System.out.println("Inscripciones: " + u.guardar("inscripciones.txt"));
        } catch (FileNotFoundException e) {
            System.out.println("No pude guardar inscripciones.txt");
        }
    }
}
```

<!-- explicacion -->
Guardar los aprobados como textos `"estudiante sigla"` en un `HashSet` convierte cada revisión en una sola búsqueda. Cada `Ramo` tiene un `TreeSet` con sus inscritos, que impide repetidos y los mantiene en orden alfabético, así que la lista y el archivo salen ordenados sin trabajo extra. Las cinco reglas de la inscripción viven juntas en `inscribir`, en el orden del enunciado.
