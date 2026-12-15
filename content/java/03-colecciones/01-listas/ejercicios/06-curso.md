---
title: Curso con lista
difficulty: media
minutes: 15
tags:
  - ArrayList en atributos
  - encapsulamiento
summary: Un curso que inscribe, retira y calcula promedios con una lista adentro.
hints:
  - Curso guarda un ArrayList<Alumno> privado. Para no inscribir dos veces a la misma persona, busca por nombre antes de agregar.
  - text: Para retirar, busca la posición del alumno con un ciclo y usa remove(i).
    after: 2
  - text: Los promedios tienen un decimal con String.format("%.1f", ...).
    after: 3
tests:
  - in: |-
      inscribir Martina 5.5
      inscribir Tomas 4.3
      inscribir Martina 6.0
      promedio
      retirar Tomas
      retirar Pip
      inscribir Ignacia 6.9
      lista
      promedio
      fin
    out: |
      Inscrito Martina
      Inscrito Tomas
      Martina ya está inscrito
      Promedio: 4.9
      Retirado Tomas
      Pip no está inscrito
      Inscrito Ignacia
      Martina (5.5)
      Ignacia (6.9)
      Promedio: 6.2
  - in: |-
      promedio
      lista
      fin
    out: |
      Sin alumnos
      Curso vacío
  - in: |-
      inscribir A 4.0
      retirar A
      lista
      inscribir B 7.0
      inscribir C 3.0
      lista
      promedio
      fin
    hidden: true
    out: |
      Inscrito A
      Retirado A
      Curso vacío
      Inscrito B
      Inscrito C
      B (7.0)
      C (3.0)
      Promedio: 5.0
---

Escribe una clase `Alumno`, con nombre y nota, y una clase `Curso` que guarde sus alumnos en un `ArrayList` privado.

El diagrama de clases es:

```text
+----------------------------------------------------+          +-----------------------+
| Curso                                              |          | Alumno                |
+----------------------------------------------------+ 1      * +-----------------------+
| - alumnos: ArrayList<Alumno>                       |----------| - nombre: String      |
+----------------------------------------------------+          | - nota: double        |
| - posicion(nombre: String): int                    |          +-----------------------+
| + inscribir(nombre: String, nota: double): boolean |          | + getNombre(): String |
| + retirar(nombre: String): boolean                 |          | + getNota(): double   |
| + estaVacio(): boolean                             |          | + toString(): String  |
| + promedio(): double                               |          +-----------------------+
| + mostrar()                                        |
+----------------------------------------------------+
```

Lee órdenes hasta `fin`:

- `inscribir nombre nota`: muestra `Inscrito nombre`, o `nombre ya está inscrito` si ya estaba, sin cambiar su nota.
- `retirar nombre`: muestra `Retirado nombre`, o `nombre no está inscrito`.
- `lista`: muestra cada alumno como `nombre (nota)`, en el orden en que se inscribieron, o `Curso vacío`.
- `promedio`: muestra `Promedio: ` y el promedio de las notas con un decimal, o `Sin alumnos`.

Con esta entrada:

```text
inscribir Martina 5.5
inscribir Tomas 4.3
inscribir Martina 6.0
promedio
retirar Tomas
retirar Pip
inscribir Ignacia 6.9
lista
promedio
fin
```

la salida es:

```output
Inscrito Martina
Inscrito Tomas
Martina ya está inscrito
Promedio: 4.9
Retirado Tomas
Pip no está inscrito
Inscrito Ignacia
Martina (5.5)
Ignacia (6.9)
Promedio: 6.2
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Alumno {
    private String nombre;
    private double nota;

    public Alumno(String nombre, double nota) {
        this.nombre = nombre;
        this.nota = nota;
    }

    public String getNombre() {
        return nombre;
    }

    public double getNota() {
        return nota;
    }

    @Override
    public String toString() {
        return nombre + " (" + nota + ")";
    }
}

class Curso {
    private ArrayList<Alumno> alumnos = new ArrayList<>();

    private int posicion(String nombre) {
        for (int i = 0; i < alumnos.size(); i++) {
            if (alumnos.get(i).getNombre().equals(nombre)) {
                return i;
            }
        }
        return -1;
    }

    public boolean inscribir(String nombre, double nota) {
        if (posicion(nombre) != -1) {
            return false;
        }
        alumnos.add(new Alumno(nombre, nota));
        return true;
    }

    public boolean retirar(String nombre) {
        int i = posicion(nombre);
        if (i == -1) {
            return false;
        }
        alumnos.remove(i);
        return true;
    }

    public boolean estaVacio() {
        return alumnos.isEmpty();
    }

    public double promedio() {
        double suma = 0;
        for (Alumno a : alumnos) {
            suma += a.getNota();
        }
        return suma / alumnos.size();
    }

    public void mostrar() {
        for (Alumno a : alumnos) {
            System.out.println(a);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Curso curso = new Curso();
        String orden = sc.next();
        while (!orden.equals("fin")) {
            if (orden.equals("inscribir")) {
                String nombre = sc.next();
                double nota = sc.nextDouble();
                if (curso.inscribir(nombre, nota)) {
                    System.out.println("Inscrito " + nombre);
                } else {
                    System.out.println(nombre + " ya está inscrito");
                }
            } else if (orden.equals("retirar")) {
                String nombre = sc.next();
                if (curso.retirar(nombre)) {
                    System.out.println("Retirado " + nombre);
                } else {
                    System.out.println(nombre + " no está inscrito");
                }
            } else if (curso.estaVacio()) {
                System.out.println(orden.equals("lista") ? "Curso vacío" : "Sin alumnos");
            } else if (orden.equals("lista")) {
                curso.mostrar();
            } else {
                System.out.printf("Promedio: %.1f%n", curso.promedio());
            }
            orden = sc.next();
        }
    }
}
```

<!-- explicacion -->
`posicion` es privado porque es una ayuda interna que usan `inscribir` y `retirar`. Quitar por posición, con `remove(i)`, evita depender de cómo `Alumno` compara con `equals`. El curso vacío se revisa antes de calcular el promedio, porque dividir por cero con `double` no detiene el programa: da `NaN`, "no es un número".
