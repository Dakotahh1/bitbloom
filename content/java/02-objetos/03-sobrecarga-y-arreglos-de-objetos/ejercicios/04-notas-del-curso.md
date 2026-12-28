---
title: Notas del curso
difficulty: media
minutes: 20
tags:
  - clases
  - arreglos de objetos
summary: Promedios, aprobados y el mejor alumno de un curso.
hints:
  - Alumno responde por un solo alumno, con promedio() y aprobo(). Todo lo que mira a varios va en el main.
  - text: Guarda los alumnos en un arreglo Alumno[] del tamaño que se lee primero, y crea cada uno dentro del ciclo.
    after: 2
  - text: Parte con mejor = curso[0] y cámbialo solo si otro promedio es estrictamente mayor. Así, con empate gana el primero.
    after: 3
tests:
  - in: |-
      3
      Martina 5.5 6.1 4.8
      Tomas 3.2 4.0 3.9
      Ignacia 6.8 7.0 6.5
    out: |
      Martina: 5.5 (Aprobado)
      Tomas: 3.7 (Reprobado)
      Ignacia: 6.8 (Aprobado)
      Promedio del curso: 5.31
      Mejor promedio: Ignacia
      Aprobados: 2 de 3
  - in: |-
      1
      Pip 4.0 4.0 4.0
    out: |
      Pip: 4.0 (Aprobado)
      Promedio del curso: 4.00
      Mejor promedio: Pip
      Aprobados: 1 de 1
  - in: |-
      5
      Ana 4.1 3.0 5.5
      Beto 6.0 6.0 6.0
      Carla 2.0 3.5 3.9
      Diego 6.1 6.2 5.7
      Elena 5.0 4.4 4.2
    hidden: true
    out: |
      Ana: 4.2 (Aprobado)
      Beto: 6.0 (Aprobado)
      Carla: 3.1 (Reprobado)
      Diego: 6.0 (Aprobado)
      Elena: 4.5 (Aprobado)
      Promedio del curso: 4.77
      Mejor promedio: Beto
      Aprobados: 4 de 5
---

Escribe una clase `Alumno` con su nombre y tres notas, privados, que calcule su promedio y sepa si aprobó, con un promedio de 4.0 o más. Lee la cantidad de alumnos y después, por cada uno, su nombre de una palabra y sus tres notas. Muestra:

- cada alumno con su promedio con un decimal y su estado;
- el promedio del curso, que es el promedio de los promedios, con dos decimales;
- el alumno con el mejor promedio; si hay empate, el primero;
- cuántos aprobaron.

Con esta entrada:

```text
3
Martina 5.5 6.1 4.8
Tomas 3.2 4.0 3.9
Ignacia 6.8 7.0 6.5
```

la salida es:

```output
Martina: 5.5 (Aprobado)
Tomas: 3.7 (Reprobado)
Ignacia: 6.8 (Aprobado)
Promedio del curso: 5.31
Mejor promedio: Ignacia
Aprobados: 2 de 3
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Alumno {

}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

    }
}
```

<!-- solucion -->
```java
import java.util.Scanner;

class Alumno {
    private String nombre;
    private double[] notas;

    public Alumno(String nombre, double n1, double n2, double n3) {
        this.nombre = nombre;
        this.notas = new double[] {n1, n2, n3};
    }

    public String getNombre() {
        return nombre;
    }

    public double promedio() {
        double suma = 0;
        for (double n : notas) {
            suma += n;
        }
        return suma / notas.length;
    }

    public boolean aprobo() {
        return promedio() >= 4.0;
    }

    @Override
    public String toString() {
        return nombre + ": " + String.format("%.1f", promedio()) + (aprobo() ? " (Aprobado)" : " (Reprobado)");
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Alumno[] curso = new Alumno[n];
        for (int i = 0; i < n; i++) {
            curso[i] = new Alumno(sc.next(), sc.nextDouble(), sc.nextDouble(), sc.nextDouble());
        }
        double suma = 0;
        int aprobados = 0;
        Alumno mejor = curso[0];
        for (Alumno a : curso) {
            System.out.println(a);
            suma += a.promedio();
            if (a.aprobo()) {
                aprobados++;
            }
            if (a.promedio() > mejor.promedio()) {
                mejor = a;
            }
        }
        System.out.printf("Promedio del curso: %.2f%n", suma / n);
        System.out.println("Mejor promedio: " + mejor.getNombre());
        System.out.println("Aprobados: " + aprobados + " de " + n);
    }
}
```

<!-- explicacion -->
El promedio no se guarda en un atributo: se calcula cuando se pide, así nunca queda desactualizado. `new double[] {n1, n2, n3}` crea un arreglo con esos valores en una línea; también podrías usar tres atributos, pero el arreglo deja el promedio igual si mañana son cuatro notas.

<!-- pasos -->
1. Cada alumno guarda su nombre y sus notas, calcula su promedio y responde si aprobó.
2. Lee los alumnos en un arreglo.
3. Recórrelo una vez: muestra cada uno, suma su promedio, cuenta si aprobó y quédate con el mejor.
4. Divide la suma por la cantidad de alumnos y muestra los resultados.

<!-- ojo -->
El promedio de cada alumno va con un decimal y el del curso, con dos.
