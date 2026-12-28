---
title: La mejor nota
difficulty: facil
minutes: 12
tags:
  - leer archivos
  - listas de objetos
summary: Completa un curso que carga sus alumnos desde un archivo y calcula sus estadísticas.
hints:
  - Cada línea tiene un nombre y una nota, así que next() y nextDouble() del Scanner del archivo sirven. Con cada par crea un Alumno y agrégalo a la lista.
  - text: Para la mejor nota, parte con alumnos.get(0) y cámbialo solo cuando aparezca una nota mayor.
    after: 2
  - text: El Alumno ya sabe si aprobó. reprobados cuenta los que no.
    after: 3
tests:
  - files:
      notas.txt: |
        Ana 6.5
        Luis 4.0
        Marta 5.8
        Diego 3.1
        Sofia 6.9
    out: |
      Mejor nota: Sofia (6.9)
      Promedio: 5.26
      Reprobados: 1
  - files:
      notas.txt: |
        Luis 3.9
        Ana 6.0
        Bea 6.0
    out: |
      Mejor nota: Ana (6.0)
      Promedio: 5.30
      Reprobados: 1
  - hidden: true
    out: |
      No se encontró notas.txt
---

El archivo `notas.txt` tiene una línea por estudiante, con su nombre y su nota. El `main` y la clase `Alumno` ya están escritos. Completa la clase `Curso`:

- `cargar(nombreArchivo)` crea un `Alumno` por cada línea del archivo y lo guarda en la lista; si el archivo no existe, deja pasar el `FileNotFoundException`;
- `mejor()` devuelve el alumno con la mejor nota; si hay empate, el primero;
- `promedio()` devuelve el promedio del curso;
- `reprobados()` cuenta los que tienen nota menor que 4.0.

Si el archivo no existe, el `main` muestra `No se encontró notas.txt`. Con este archivo:

```txt file=notas.txt
Ana 6.5
Luis 4.0
Marta 5.8
Diego 3.1
Sofia 6.9
```

la salida es:

```output
Mejor nota: Sofia (6.9)
Promedio: 5.26
Reprobados: 1
```

<!-- plantilla -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.ArrayList;
import java.util.Scanner;

class Alumno {
    private String nombre;
    private double nota;

    public Alumno(String nombre, double nota) {
        this.nombre = nombre;
        this.nota = nota;
    }

    public double getNota() {
        return nota;
    }

    public boolean aprobo() {
        return nota >= 4.0;
    }

    @Override
    public String toString() {
        return nombre + " (" + nota + ")";
    }
}

class Curso {
    private ArrayList<Alumno> alumnos = new ArrayList<>();

    public void cargar(String nombreArchivo) throws FileNotFoundException {
    }

    public Alumno mejor() {
        return null;
    }

    public double promedio() {
        return 0;
    }

    public int reprobados() {
        return 0;
    }
}

public class Main {
    public static void main(String[] args) {
        Curso curso = new Curso();
        try {
            curso.cargar("notas.txt");
            System.out.println("Mejor nota: " + curso.mejor());
            System.out.printf("Promedio: %.2f%n", curso.promedio());
            System.out.println("Reprobados: " + curso.reprobados());
        } catch (FileNotFoundException e) {
            System.out.println("No se encontró notas.txt");
        }
    }
}
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.ArrayList;
import java.util.Scanner;

class Alumno {
    private String nombre;
    private double nota;

    public Alumno(String nombre, double nota) {
        this.nombre = nombre;
        this.nota = nota;
    }

    public double getNota() {
        return nota;
    }

    public boolean aprobo() {
        return nota >= 4.0;
    }

    @Override
    public String toString() {
        return nombre + " (" + nota + ")";
    }
}

class Curso {
    private ArrayList<Alumno> alumnos = new ArrayList<>();

    public void cargar(String nombreArchivo) throws FileNotFoundException {
        try (Scanner archivo = new Scanner(new File(nombreArchivo))) {
            while (archivo.hasNext()) {
                String nombre = archivo.next();
                double nota = archivo.nextDouble();
                alumnos.add(new Alumno(nombre, nota));
            }
        }
    }

    public Alumno mejor() {
        Alumno mejor = alumnos.get(0);
        for (Alumno a : alumnos) {
            if (a.getNota() > mejor.getNota()) {
                mejor = a;
            }
        }
        return mejor;
    }

    public double promedio() {
        double suma = 0;
        for (Alumno a : alumnos) {
            suma += a.getNota();
        }
        return suma / alumnos.size();
    }

    public int reprobados() {
        int cuenta = 0;
        for (Alumno a : alumnos) {
            if (!a.aprobo()) {
                cuenta++;
            }
        }
        return cuenta;
    }
}

public class Main {
    public static void main(String[] args) {
        Curso curso = new Curso();
        try {
            curso.cargar("notas.txt");
            System.out.println("Mejor nota: " + curso.mejor());
            System.out.printf("Promedio: %.2f%n", curso.promedio());
            System.out.println("Reprobados: " + curso.reprobados());
        } catch (FileNotFoundException e) {
            System.out.println("No se encontró notas.txt");
        }
    }
}
```

<!-- explicacion -->
Cada línea del archivo se convierte en un objeto apenas se lee, y desde ahí el programa trabaja con alumnos, no con textos. Por eso `reprobados` le pregunta a cada alumno `aprobo()` en vez de comparar notas: la regla del 4.0 vive en un solo lugar. Si el archivo no existe, `cargar` se detiene en la primera línea y el `main` salta directo al `catch`, sin llegar a pedir la mejor nota de una lista vacía.

<!-- pasos -->
1. Al cargar, lee un nombre y una nota mientras quede algo en el archivo. Crea el alumno y agrégalo.
2. Para el mejor, parte con el primero y cámbialo solo por una nota más alta.
3. El promedio es la suma de las notas dividida por cuántas son.
4. Para los reprobados, cuenta los que no aprobaron. El alumno ya sabe responder eso.

<!-- ojo -->
Si dos empatan en la mejor nota, gana el que aparece antes en el archivo.

<!-- pregunta -->
```quiz
question: Leo tiene un 4.0. ¿Cuenta entre los reprobados?
options:
  - Sí
  - "No"
  - Solo si todos los demás tienen más
answer: 1
explain: Reprueban los que tienen menos de 4.0.
```
