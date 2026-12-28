---
title: Alumno y sus notas
difficulty: media
minutes: 12
tags:
  - encapsulamiento
  - arreglos en atributos
summary: Guarda notas válidas dentro del alumno y calcula su promedio.
hints:
  - Dentro de Alumno guarda un double[] de tamaño 10 y un int con cuántas notas hay.
  - text: agregarNota devuelve false si la nota está fuera de 1.0 a 7.0 o si ya hay 10 notas.
    after: 2
  - text: En toString, String.format("%.1f", promedio()) entrega el promedio con un decimal.
    after: 3
tests:
  - in: |-
      Martina
      5.5 6.0 7.5 4.6
    out: |
      Nota rechazada: 7.5
      Martina: 5.4 (Aprobado)
  - in: |-
      Tomás
      3.0 0.5 4.0 3.8
    out: |
      Nota rechazada: 0.5
      Tomás: 3.6 (Reprobado)
  - in: |-
      Pip
      7.0 7.0 7.0 7.0 7.0 7.0 7.0 7.0 7.0 7.0 1.0
    hidden: true
    out: |
      Nota rechazada: 1.0
      Pip: 7.0 (Aprobado)
---

Escribe una clase `Alumno` que guarde su nombre y hasta 10 notas, todo privado:

- `boolean agregarNota(double nota)` acepta notas de 1.0 a 7.0 mientras haya espacio, y devuelve si la guardó;
- `double promedio()` entrega el promedio de las notas guardadas;
- `toString` entrega `nombre: promedio (estado)`, con el promedio con un decimal y el estado `Aprobado` si es 4.0 o más, o `Reprobado`.

Lee el nombre en la primera línea y después las notas hasta que se acabe la entrada. Muestra `Nota rechazada: ` y la nota por cada una que no se guarde, y al final el alumno.

Con esta entrada:

```text
Martina
5.5 6.0 7.5 4.6
```

la salida es:

```output
Nota rechazada: 7.5
Martina: 5.4 (Aprobado)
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
    private double[] notas = new double[10];
    private int cantidad;

    public Alumno(String nombre) {
        this.nombre = nombre;
    }

    public boolean agregarNota(double nota) {
        if (nota < 1.0 || nota > 7.0 || cantidad == notas.length) {
            return false;
        }
        notas[cantidad] = nota;
        cantidad++;
        return true;
    }

    public double promedio() {
        double suma = 0;
        for (int i = 0; i < cantidad; i++) {
            suma += notas[i];
        }
        return suma / cantidad;
    }

    @Override
    public String toString() {
        String estado = promedio() >= 4.0 ? "Aprobado" : "Reprobado";
        return nombre + ": " + String.format("%.1f", promedio()) + " (" + estado + ")";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Alumno a = new Alumno(sc.nextLine());
        while (sc.hasNextDouble()) {
            double nota = sc.nextDouble();
            if (!a.agregarNota(nota)) {
                System.out.println("Nota rechazada: " + nota);
            }
        }
        System.out.println(a);
    }
}
```

<!-- explicacion -->
El arreglo de notas vive dentro del alumno y nadie de afuera puede tocarlo: la única puerta es `agregarNota`, que revisa cada nota. Así es imposible que un alumno tenga una nota 9.0 o una undécima nota. El promedio se calcula sobre las primeras `cantidad` posiciones, las que tienen notas.

<!-- pasos -->
1. Guarda el nombre, un arreglo con espacio para 10 notas y cuántas llevas.
2. Al agregar, rechaza la nota si está fuera de rango o si no queda espacio.
3. Si sirve, guárdala en la primera posición libre y aumenta la cuenta.
4. El promedio suma solo las notas guardadas.
5. El texto usa el promedio para decidir el estado.

<!-- ojo -->
El promedio se divide por las notas guardadas, no por 10.
