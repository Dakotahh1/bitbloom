---
title: Préstamo de libros
difficulty: dificil
minutes: 18
tags:
  - arreglos de objetos
  - 'null'
summary: Presta y recibe libros buscándolos por código.
hints:
  - El título puede tener espacios. Después de leer el código con next(), lee el resto de la línea con nextLine() y quítale el espacio del principio con trim().
  - text: Un método static Libro buscar(Libro[] libros, String codigo) recorre el arreglo y devuelve el libro con ese código, o null si no está.
    after: 2
  - text: Antes de usar lo que devuelve buscar, revisa que no sea null.
    after: 3
tests:
  - in: |-
      3
      L1 El principito
      L2 Rayuela
      L3 Cien años de soledad
      prestar L2
      prestar L2
      devolver L1
      prestar L9
      estado
      fin
    out: |
      Prestado: Rayuela
      Ya está prestado: Rayuela
      No estaba prestado: El principito
      No existe el código L9
      L1 El principito (disponible)
      L2 Rayuela (prestado)
      L3 Cien años de soledad (disponible)
  - in: |-
      1
      A Uno
      estado
      devolver A
      prestar A
      devolver A
      fin
    out: |
      A Uno (disponible)
      No estaba prestado: Uno
      Prestado: Uno
      Devuelto: Uno
  - in: |-
      2
      X1 Ficciones
      X2 Pedro Páramo
      prestar X1
      prestar X2
      devolver X2
      estado
      devolver X3
      fin
    hidden: true
    out: |
      Prestado: Ficciones
      Prestado: Pedro Páramo
      Devuelto: Pedro Páramo
      X1 Ficciones (prestado)
      X2 Pedro Páramo (disponible)
      No existe el código X3
---

Escribe una clase `Libro` con código, título y si está prestado. Lee `n` y después `n` libros, cada uno en una línea con el código (una palabra) y el título, que puede tener espacios. Luego lee órdenes hasta `fin`:

- `prestar código`: muestra `Prestado: título`, o `Ya está prestado: título` si no está disponible.
- `devolver código`: muestra `Devuelto: título`, o `No estaba prestado: título`.
- `estado`: muestra cada libro, en el orden en que llegaron, como `código título (prestado)` o `código título (disponible)`.

Si un código no existe, muestra `No existe el código` y el código.

Con esta entrada:

```text
3
L1 El principito
L2 Rayuela
L3 Cien años de soledad
prestar L2
prestar L2
devolver L1
prestar L9
estado
fin
```

la salida es:

```output
Prestado: Rayuela
Ya está prestado: Rayuela
No estaba prestado: El principito
No existe el código L9
L1 El principito (disponible)
L2 Rayuela (prestado)
L3 Cien años de soledad (disponible)
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Libro {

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

class Libro {
    String codigo;
    String titulo;
    boolean prestado;

    Libro(String codigo, String titulo) {
        this.codigo = codigo;
        this.titulo = titulo;
    }

    String estado() {
        return codigo + " " + titulo + (prestado ? " (prestado)" : " (disponible)");
    }
}

public class Main {
    static Libro buscar(Libro[] libros, String codigo) {
        for (Libro l : libros) {
            if (l.codigo.equals(codigo)) {
                return l;
            }
        }
        return null;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Libro[] libros = new Libro[n];
        for (int i = 0; i < n; i++) {
            String codigo = sc.next();
            String titulo = sc.nextLine().trim();
            libros[i] = new Libro(codigo, titulo);
        }
        String orden = sc.next();
        while (!orden.equals("fin")) {
            if (orden.equals("estado")) {
                for (Libro l : libros) {
                    System.out.println(l.estado());
                }
            } else {
                String codigo = sc.next();
                Libro l = buscar(libros, codigo);
                if (l == null) {
                    System.out.println("No existe el código " + codigo);
                } else if (orden.equals("prestar")) {
                    if (l.prestado) {
                        System.out.println("Ya está prestado: " + l.titulo);
                    } else {
                        l.prestado = true;
                        System.out.println("Prestado: " + l.titulo);
                    }
                } else if (l.prestado) {
                    l.prestado = false;
                    System.out.println("Devuelto: " + l.titulo);
                } else {
                    System.out.println("No estaba prestado: " + l.titulo);
                }
            }
            orden = sc.next();
        }
    }
}
```

<!-- explicacion -->
`buscar` devuelve una referencia al libro que está en el arreglo, no una copia. Por eso `l.prestado = true` cambia el libro guardado y la orden `estado` lo muestra prestado. `null` es la forma de decir que no hay libro, y la revisión `l == null` va antes que cualquier `l.titulo`.

<!-- pasos -->
1. Cada libro guarda su código, su título y si está prestado. Al comienzo ninguno lo está.
2. Lee el código como una palabra y el título como el resto de la línea, sin el espacio de adelante.
3. Escribe un método que busque un libro por su código y entregue null si no lo encuentra.
4. Por cada orden busca el libro. Si no existe, avisa.
5. Si existe, mira si está prestado para saber qué mensaje va, y cambia su estado cuando corresponda.

<!-- ojo -->
Devolver un libro que no estaba prestado también tiene su mensaje.
