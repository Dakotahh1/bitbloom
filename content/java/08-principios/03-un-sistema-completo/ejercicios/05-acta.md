---
title: Acta de notas
difficulty: media
minutes: 20
tags:
  - capas
  - mapas
  - archivos
summary: Inscribe estudiantes, registra notas y escribe el acta del curso.
hints:
  - Un TreeMap<String, ArrayList<Double>> guarda las notas de cada estudiante y deja los nombres en orden alfabético.
  - text: Una clase Curso con inscribir, agregarNota y promedio, que lanzan CursoException con el motivo.
    after: 2
  - text: El acta se escribe completa cada vez que llega la orden, con new PrintWriter("acta.txt").
    after: 3
tests:
  - in: |-
      inscribir Ana
      inscribir Luis
      inscribir Ana
      nota Ana 5.5
      nota Ana 6.1
      nota Luis 3.2
      nota Pedro 4.0
      nota Luis 7.5
      promedio Ana
      promedio Luis
      inscribir Sofia
      promedio Sofia
      acta
    expectedFiles:
      acta.txt: |
        Ana 5.8 aprobado
        Luis 3.2 reprobado
        Sofia sin notas
    out: |
      Se inscribió Ana
      Se inscribió Luis
      Error: Ana ya está en el curso
      Ana: nota 5.5 registrada
      Ana: nota 6.1 registrada
      Luis: nota 3.2 registrada
      Error: Pedro no está en el curso
      Error: la nota debe estar entre 1.0 y 7.0
      Promedio de Ana: 5.80
      Promedio de Luis: 3.20
      Se inscribió Sofia
      Error: Sofia no tiene notas
      Acta con 3 estudiantes
  - in: |-
      inscribir Pip
      nota Pip 7.0
      acta
    expectedFiles:
      acta.txt: |
        Pip 7.0 aprobado
    out: |
      Se inscribió Pip
      Pip: nota 7.0 registrada
      Acta con 1 estudiantes
  - in: |-
      promedio Zoe
      inscribir Zoe
      nota Zoe 0.9
      nota Zoe 4.0
      nota Zoe 3.4
      nota Zoe 4.3
      inscribir Bruno
      nota Bruno 2.5
      acta
    expectedFiles:
      acta.txt: |
        Bruno 2.5 reprobado
        Zoe 3.9 reprobado
    hidden: true
    out: |
      Error: Zoe no está en el curso
      Se inscribió Zoe
      Error: la nota debe estar entre 1.0 y 7.0
      Zoe: nota 4.0 registrada
      Zoe: nota 3.4 registrada
      Zoe: nota 4.3 registrada
      Se inscribió Bruno
      Bruno: nota 2.5 registrada
      Acta con 2 estudiantes
---

Escribe una clase `Curso` con la lógica de un ramo y una excepción propia `CursoException`.

El diagrama de clases es:

```uml
class Curso
  - notas: TreeMap<String,ArrayList<Double>>
  - notasDe(nombre: String): ArrayList<Double>
  + inscribir(nombre: String)
  + agregarNota(nombre: String, nota: double)
  + promedio(nombre: String): double
  + escribirActa(archivo: String): int

class Exception
class CursoException

Curso ..> CursoException : lanza
Exception <|-- CursoException

fila: Exception
fila: Curso CursoException
```

Lee órdenes hasta que se acabe la entrada:

- `inscribir nombre`: muestra `Se inscribió ` y el nombre. Si ya estaba, el error es `nombre ya está en el curso`.
- `nota nombre valor`: muestra `nombre: nota valor registrada`, con un decimal. Si la nota no está entre 1.0 y 7.0, el error es `la nota debe estar entre 1.0 y 7.0`.
- `promedio nombre`: muestra `Promedio de nombre: ` y el promedio con dos decimales. Si no tiene notas, el error es `nombre no tiene notas`.
- `acta`: escribe el archivo `acta.txt`, con una línea por estudiante en orden alfabético: el nombre, el promedio con un decimal y `aprobado` o `reprobado`, según si el promedio es de 4.0 o más; o el nombre y `sin notas`. Muestra `Acta con N estudiantes`.

En `nota` y `promedio`, un nombre que no está inscrito da el error `nombre no está en el curso`. Cada error se muestra después de `Error: `.

Con esta entrada:

```text
inscribir Ana
inscribir Luis
inscribir Ana
nota Ana 5.5
nota Ana 6.1
nota Luis 3.2
nota Pedro 4.0
nota Luis 7.5
promedio Ana
promedio Luis
inscribir Sofia
promedio Sofia
acta
```

la salida es:

```output
Se inscribió Ana
Se inscribió Luis
Error: Ana ya está en el curso
Ana: nota 5.5 registrada
Ana: nota 6.1 registrada
Luis: nota 3.2 registrada
Error: Pedro no está en el curso
Error: la nota debe estar entre 1.0 y 7.0
Promedio de Ana: 5.80
Promedio de Luis: 3.20
Se inscribió Sofia
Error: Sofia no tiene notas
Acta con 3 estudiantes
```

y `acta.txt` queda así:

```text
Ana 5.8 aprobado
Luis 3.2 reprobado
Sofia sin notas
```

<!-- solucion -->
```java
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.Scanner;
import java.util.TreeMap;

class CursoException extends Exception {
    public CursoException(String mensaje) {
        super(mensaje);
    }
}

class Curso {
    private TreeMap<String, ArrayList<Double>> notas = new TreeMap<>();

    private ArrayList<Double> notasDe(String nombre) throws CursoException {
        if (!notas.containsKey(nombre)) {
            throw new CursoException(nombre + " no está en el curso");
        }
        return notas.get(nombre);
    }

    public void inscribir(String nombre) throws CursoException {
        if (notas.containsKey(nombre)) {
            throw new CursoException(nombre + " ya está en el curso");
        }
        notas.put(nombre, new ArrayList<>());
    }

    public void agregarNota(String nombre, double nota) throws CursoException {
        ArrayList<Double> lista = notasDe(nombre);
        if (nota < 1.0 || nota > 7.0) {
            throw new CursoException("la nota debe estar entre 1.0 y 7.0");
        }
        lista.add(nota);
    }

    public double promedio(String nombre) throws CursoException {
        ArrayList<Double> lista = notasDe(nombre);
        if (lista.isEmpty()) {
            throw new CursoException(nombre + " no tiene notas");
        }
        double suma = 0;
        for (double n : lista) {
            suma += n;
        }
        return suma / lista.size();
    }

    public int escribirActa(String archivo) throws FileNotFoundException {
        try (PrintWriter acta = new PrintWriter(archivo)) {
            for (String nombre : notas.keySet()) {
                try {
                    double p = promedio(nombre);
                    acta.printf("%s %.1f %s%n", nombre, p, p >= 4.0 ? "aprobado" : "reprobado");
                } catch (CursoException e) {
                    acta.println(nombre + " sin notas");
                }
            }
        }
        return notas.size();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Curso curso = new Curso();
        while (sc.hasNext()) {
            String orden = sc.next();
            try {
                if (orden.equals("acta")) {
                    int n = curso.escribirActa("acta.txt");
                    System.out.println("Acta con " + n + " estudiantes");
                    continue;
                }
                String nombre = sc.next();
                if (orden.equals("inscribir")) {
                    curso.inscribir(nombre);
                    System.out.println("Se inscribió " + nombre);
                } else if (orden.equals("nota")) {
                    double nota = sc.nextDouble();
                    curso.agregarNota(nombre, nota);
                    System.out.printf("%s: nota %.1f registrada%n", nombre, nota);
                } else {
                    System.out.printf("Promedio de %s: %.2f%n", nombre, curso.promedio(nombre));
                }
            } catch (CursoException e) {
                System.out.println("Error: " + e.getMessage());
            } catch (FileNotFoundException e) {
                System.out.println("Error: no pude escribir el acta");
            }
        }
    }
}
```

<!-- explicacion -->
`escribirActa` reutiliza `promedio`, con su regla de "sin notas" incluida: atrapa la excepción y escribe la línea que corresponde. Así la regla vive en un solo lugar. Un `TreeMap` con una lista por estudiante es una estructura muy común: la clave identifica a cada uno y la lista crece con sus notas.

<!-- pasos -->
1. El curso guarda, por cada nombre, la lista de sus notas.
2. Un método privado entrega esa lista, o lanza tu excepción si el nombre no está.
3. Inscribir crea una lista vacía, si el nombre es nuevo.
4. Agregar una nota revisa el nombre y después el rango.
5. El promedio necesita al menos una nota.
6. El acta recorre a todos en orden alfabético, y escribe distinto a quien no tiene notas.

<!-- ojo -->
Las líneas del acta van en el archivo. En la pantalla se muestra solo cuántos estudiantes tiene.

<!-- pregunta -->
```quiz
question: Hay 3 personas en el curso y llega «acta» dos veces seguidas. ¿Cuántas líneas tiene acta.txt?
options:
  - "3"
  - "6"
  - "1"
answer: 0
explain: Cada vez se escribe el archivo de nuevo, y reemplaza al anterior.
```
