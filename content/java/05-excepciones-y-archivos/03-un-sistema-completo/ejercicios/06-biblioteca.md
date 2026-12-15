---
title: Sistema de biblioteca
difficulty: dificil
minutes: 25
tags:
  - capas
  - archivos
  - excepciones propias
summary: Préstamos y devoluciones con reglas, cargados y guardados en archivos.
hints:
  - Cada línea de libros.txt se corta con split(";"). Un TreeMap<String, Libro> por código deja los libros ordenados.
  - text: El Libro guarda a quién está prestado, o null si está disponible. Para la regla de los dos libros, cuenta los préstamos del socio recorriendo los libros.
    after: 2
  - text: Al final, escribe prestamos.txt recorriendo los libros en orden de código y saltando los disponibles.
    after: 3
tests:
  - in: |-
      prestar L03 Ana
      prestar L01 Ana
      prestar L02 Ana
      prestar L01 Luis
      prestar L09 Luis
      socio Ana
      devolver L03
      devolver L03
      prestar L02 Ana
      disponibles
      socio Luis
    files:
      libros.txt: |
        L01;Rayuela;Julio Cortázar
        L02;Ficciones;Jorge Luis Borges
        L03;Pedro Páramo;Juan Rulfo
        L04;El túnel;Ernesto Sabato
    expectedFiles:
      prestamos.txt: |
        L01 Ana
        L02 Ana
    out: |
      Prestado: Pedro Páramo a Ana
      Prestado: Rayuela a Ana
      Error: Ana ya tiene 2 libros
      Error: Rayuela ya está prestado
      Error: no existe el libro L09
      Ana tiene: Rayuela, Pedro Páramo
      Devuelto: Pedro Páramo
      Error: Pedro Páramo no está prestado
      Prestado: Ficciones a Ana
      L03 Pedro Páramo (Juan Rulfo)
      L04 El túnel (Ernesto Sabato)
      Luis no tiene libros
      Préstamos vigentes: 2
  - in: disponibles
    files:
      libros.txt: |
        A1;Uno;Autora Uno
    out: |
      A1 Uno (Autora Uno)
      Préstamos vigentes: 0
  - in: |-
      prestar B2 Zoe
      prestar A1 Zoe
      devolver A1
      prestar A1 Ivan
      socio Zoe
      disponibles
    files:
      libros.txt: |
        B2;Dos;Autor Dos
        A1;Uno;Autora Uno
    expectedFiles:
      prestamos.txt: |
        A1 Ivan
        B2 Zoe
    hidden: true
    out: |
      Prestado: Dos a Zoe
      Prestado: Uno a Zoe
      Devuelto: Uno
      Prestado: Uno a Ivan
      Zoe tiene: Dos
      No hay libros disponibles
      Préstamos vigentes: 2
---

El archivo `libros.txt` tiene un libro por línea, con su código, su título y su autor separados por punto y coma. Escribe un modelo `Libro`, una clase `Biblioteca` con la lógica y una excepción propia `BibliotecaException`.

El diagrama de clases es:

```text
+-------------------------------------------------+          +---------------------------+
| Biblioteca                                      |          | Libro                     |
+-------------------------------------------------+          +---------------------------+
| - libros: TreeMap<String,Libro>                 |          | - codigo: String          |
+-------------------------------------------------+ 1      * | - titulo: String          |
| + cargar(archivo: String)                       |<>--------| - autor: String           |
| - buscar(codigo: String): Libro                 |          | - prestadoA: String       |
| + librosDe(socio: String): ArrayList<Libro>     |          +---------------------------+
| + prestar(codigo: String, socio: String): Libro |          | + getCodigo(): String     |
| + devolver(codigo: String): Libro               |          | + getTitulo(): String     |
| + disponibles(): ArrayList<Libro>               |          | + getPrestadoA(): String  |
| + guardarPrestamos(archivo: String): int        |          | + estaPrestado(): boolean |
+-------------------------------------------------+          | + prestar(socio: String)  |
                                                             | + devolver()              |
                                                             | + toString(): String      |
                                                             +---------------------------+

     +-----------+
     | Exception |
     +-----------+
           ^
           |
+---------------------+
| BibliotecaException |
+---------------------+
```

Lee órdenes hasta que se acabe la entrada:

- `prestar código socio`: muestra `Prestado: título a socio`. Se rechaza si el libro ya está prestado, con `título ya está prestado`, o si el socio ya tiene dos libros, con `socio ya tiene 2 libros`.
- `devolver código`: muestra `Devuelto: ` y el título. Se rechaza si el libro no está prestado, con `título no está prestado`.
- `disponibles`: muestra los libros disponibles como `código título (autor)`, en orden de código, o `No hay libros disponibles`.
- `socio nombre`: muestra `nombre tiene: ` y los títulos de sus libros separados por coma y espacio, en orden de código, o `nombre no tiene libros`.

En `prestar` y `devolver`, un código que no está se rechaza con `no existe el libro código`. Los rechazos se muestran después de `Error: `. Al terminar, escribe `prestamos.txt` con los préstamos vigentes en orden de código, como `código socio`, y muestra cuántos son.

Con este archivo:

```txt file=libros.txt
L01;Rayuela;Julio Cortázar
L02;Ficciones;Jorge Luis Borges
L03;Pedro Páramo;Juan Rulfo
L04;El túnel;Ernesto Sabato
```

y esta entrada:

```text
prestar L03 Ana
prestar L01 Ana
prestar L02 Ana
prestar L01 Luis
prestar L09 Luis
socio Ana
devolver L03
devolver L03
prestar L02 Ana
disponibles
socio Luis
```

la salida es:

```output
Prestado: Pedro Páramo a Ana
Prestado: Rayuela a Ana
Error: Ana ya tiene 2 libros
Error: Rayuela ya está prestado
Error: no existe el libro L09
Ana tiene: Rayuela, Pedro Páramo
Devuelto: Pedro Páramo
Error: Pedro Páramo no está prestado
Prestado: Ficciones a Ana
L03 Pedro Páramo (Juan Rulfo)
L04 El túnel (Ernesto Sabato)
Luis no tiene libros
Préstamos vigentes: 2
```

y `prestamos.txt` queda así:

```text
L01 Ana
L02 Ana
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.Scanner;
import java.util.TreeMap;

class BibliotecaException extends Exception {
    public BibliotecaException(String mensaje) {
        super(mensaje);
    }
}

class Libro {
    private String codigo;
    private String titulo;
    private String autor;
    private String prestadoA;

    public Libro(String codigo, String titulo, String autor) {
        this.codigo = codigo;
        this.titulo = titulo;
        this.autor = autor;
    }

    public String getCodigo() {
        return codigo;
    }

    public String getTitulo() {
        return titulo;
    }

    public String getPrestadoA() {
        return prestadoA;
    }

    public boolean estaPrestado() {
        return prestadoA != null;
    }

    public void prestar(String socio) {
        prestadoA = socio;
    }

    public void devolver() {
        prestadoA = null;
    }

    @Override
    public String toString() {
        return codigo + " " + titulo + " (" + autor + ")";
    }
}

class Biblioteca {
    private TreeMap<String, Libro> libros = new TreeMap<>();

    public void cargar(String archivo) throws FileNotFoundException {
        try (Scanner sc = new Scanner(new File(archivo))) {
            while (sc.hasNextLine()) {
                String[] c = sc.nextLine().split(";");
                libros.put(c[0], new Libro(c[0], c[1], c[2]));
            }
        }
    }

    private Libro buscar(String codigo) throws BibliotecaException {
        Libro l = libros.get(codigo);
        if (l == null) {
            throw new BibliotecaException("no existe el libro " + codigo);
        }
        return l;
    }

    public ArrayList<Libro> librosDe(String socio) {
        ArrayList<Libro> suyos = new ArrayList<>();
        for (Libro l : libros.values()) {
            if (socio.equals(l.getPrestadoA())) {
                suyos.add(l);
            }
        }
        return suyos;
    }

    public Libro prestar(String codigo, String socio) throws BibliotecaException {
        Libro l = buscar(codigo);
        if (l.estaPrestado()) {
            throw new BibliotecaException(l.getTitulo() + " ya está prestado");
        }
        if (librosDe(socio).size() >= 2) {
            throw new BibliotecaException(socio + " ya tiene 2 libros");
        }
        l.prestar(socio);
        return l;
    }

    public Libro devolver(String codigo) throws BibliotecaException {
        Libro l = buscar(codigo);
        if (!l.estaPrestado()) {
            throw new BibliotecaException(l.getTitulo() + " no está prestado");
        }
        l.devolver();
        return l;
    }

    public ArrayList<Libro> disponibles() {
        ArrayList<Libro> lista = new ArrayList<>();
        for (Libro l : libros.values()) {
            if (!l.estaPrestado()) {
                lista.add(l);
            }
        }
        return lista;
    }

    public int guardarPrestamos(String archivo) throws FileNotFoundException {
        int n = 0;
        try (PrintWriter salida = new PrintWriter(archivo)) {
            for (Libro l : libros.values()) {
                if (l.estaPrestado()) {
                    salida.println(l.getCodigo() + " " + l.getPrestadoA());
                    n++;
                }
            }
        }
        return n;
    }
}

public class Main {
    public static void main(String[] args) {
        Biblioteca bib = new Biblioteca();
        try {
            bib.cargar("libros.txt");
        } catch (FileNotFoundException e) {
            System.out.println("No existe libros.txt");
            return;
        }
        Scanner sc = new Scanner(System.in);
        while (sc.hasNext()) {
            String orden = sc.next();
            try {
                if (orden.equals("disponibles")) {
                    ArrayList<Libro> lista = bib.disponibles();
                    if (lista.isEmpty()) {
                        System.out.println("No hay libros disponibles");
                    }
                    for (Libro l : lista) {
                        System.out.println(l);
                    }
                } else if (orden.equals("socio")) {
                    String socio = sc.next();
                    ArrayList<String> titulos = new ArrayList<>();
                    for (Libro l : bib.librosDe(socio)) {
                        titulos.add(l.getTitulo());
                    }
                    if (titulos.isEmpty()) {
                        System.out.println(socio + " no tiene libros");
                    } else {
                        System.out.println(socio + " tiene: " + String.join(", ", titulos));
                    }
                } else if (orden.equals("prestar")) {
                    String codigo = sc.next();
                    String socio = sc.next();
                    Libro l = bib.prestar(codigo, socio);
                    System.out.println("Prestado: " + l.getTitulo() + " a " + socio);
                } else {
                    Libro l = bib.devolver(sc.next());
                    System.out.println("Devuelto: " + l.getTitulo());
                }
            } catch (BibliotecaException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
        try {
            int n = bib.guardarPrestamos("prestamos.txt");
            System.out.println("Préstamos vigentes: " + n);
        } catch (FileNotFoundException e) {
            System.out.println("No pude guardar prestamos.txt");
        }
    }
}
```

<!-- explicacion -->
El préstamo vive en el propio `Libro`, que sabe a quién está prestado, y no en una estructura aparte que habría que mantener sincronizada. Por eso contar los libros de un socio es recorrer los libros, y escribir `prestamos.txt` también. `socio.equals(l.getPrestadoA())` se escribe en ese orden porque `getPrestadoA()` puede ser `null`, y llamar un método sobre `null` detendría el programa.
