---
title: Préstamos con multa
difficulty: media
minutes: 25
tags:
  - abstract
  - mapas
summary: Libros, revistas y películas con plazos y multas distintos.
tests:
  - in: |-
      libro L1 Rayuela
      revista R1 Ciencia
      pelicula P1 Coco
      prestar L1 1
      prestar R1 2
      prestar L1 3
      devolver L1 20
      devolver R1 9
      prestar P1 10
      devolver P1 15
      devolver P1 16
      prestar X9 1
      fin
    out: |
      Prestado Rayuela
      Prestado Ciencia
      Rayuela ya está prestado
      Rayuela con 5 días de atraso: $1000
      Ciencia devuelto a tiempo
      Prestado Coco
      Coco con 2 días de atraso: $1000
      Coco no está prestado
      No existe X9
      Multas: $2000
  - in: fin
    out: |
      Multas: $0
  - in: |-
      pelicula A Uno
      prestar A 1
      devolver A 4
      prestar A 4
      devolver A 30
      fin
    hidden: true
    out: |
      Prestado Uno
      Uno devuelto a tiempo
      Prestado Uno
      Uno con 23 días de atraso: $11500
      Multas: $11500
---

Una biblioteca presta tres tipos de material, cada uno con su plazo y su multa por día de atraso:

| Material | Plazo | Multa por día |
| --- | --- | --- |
| libro | 14 días | $200 |
| revista | 7 días | $100 |
| película | 3 días | $500 |

Escribe una clase abstracta `Material`, con título, si está prestado y el día del préstamo, y una subclase por tipo.

El diagrama de clases es:

```text
                   +----------------------------------+
                   | Material {abstracta}             |
                   +----------------------------------+
                   | - titulo: String                 |
                   | - prestado: boolean              |
                   | - diaPrestamo: int               |
                   +----------------------------------+
                   | + getTitulo(): String            |
                   | + estaPrestado(): boolean        |
                   | + plazo(): int {abstracto}       |
                   | + multaDiaria(): int {abstracto} |
                   | + prestar(dia: int)              |
                   | + devolver(dia: int): int        |
                   +----------------------------------+
                                     ^
                                     |
           +-------------------------+-------------------------+
           |                         |                         |
+----------------------+  +----------------------+  +----------------------+
| Libro                |  | Revista              |  | Pelicula             |
+----------------------+  +----------------------+  +----------------------+
| + plazo(): int       |  | + plazo(): int       |  | + plazo(): int       |
| + multaDiaria(): int |  | + multaDiaria(): int |  | + multaDiaria(): int |
+----------------------+  +----------------------+  +----------------------+
```

Lee materiales, cada uno como `tipo código título` con un título de una palabra, hasta la primera orden de préstamo o `fin`. Después, lee órdenes hasta `fin`, con el día como un número:

- `prestar código día`: muestra `Prestado título`, o `título ya está prestado`.
- `devolver código día`: si se pasó del plazo, muestra `título con N días de atraso: $multa`; si no, `título devuelto a tiempo`. Si no estaba prestado, `título no está prestado`.

Si un código no existe, muestra `No existe` y el código. Al final, muestra el total de multas.

Con esta entrada:

```text
libro L1 Rayuela
revista R1 Ciencia
pelicula P1 Coco
prestar L1 1
prestar R1 2
prestar L1 3
devolver L1 20
devolver R1 9
prestar P1 10
devolver P1 15
devolver P1 16
prestar X9 1
fin
```

la salida es:

```output
Prestado Rayuela
Prestado Ciencia
Rayuela ya está prestado
Rayuela con 5 días de atraso: $1000
Ciencia devuelto a tiempo
Prestado Coco
Coco con 2 días de atraso: $1000
Coco no está prestado
No existe X9
Multas: $2000
```

<!-- solucion -->
```java
import java.util.HashMap;
import java.util.Scanner;

abstract class Material {
    private String titulo;
    private boolean prestado;
    private int diaPrestamo;

    public Material(String titulo) {
        this.titulo = titulo;
    }

    public String getTitulo() {
        return titulo;
    }

    public boolean estaPrestado() {
        return prestado;
    }

    public abstract int plazo();

    public abstract int multaDiaria();

    public void prestar(int dia) {
        prestado = true;
        diaPrestamo = dia;
    }

    // Devuelve los días de atraso, 0 si llegó a tiempo.
    public int devolver(int dia) {
        prestado = false;
        return Math.max(0, dia - diaPrestamo - plazo());
    }
}

class Libro extends Material {
    public Libro(String titulo) {
        super(titulo);
    }

    @Override
    public int plazo() {
        return 14;
    }

    @Override
    public int multaDiaria() {
        return 200;
    }
}

class Revista extends Material {
    public Revista(String titulo) {
        super(titulo);
    }

    @Override
    public int plazo() {
        return 7;
    }

    @Override
    public int multaDiaria() {
        return 100;
    }
}

class Pelicula extends Material {
    public Pelicula(String titulo) {
        super(titulo);
    }

    @Override
    public int plazo() {
        return 3;
    }

    @Override
    public int multaDiaria() {
        return 500;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        HashMap<String, Material> materiales = new HashMap<>();
        String palabra = sc.next();
        while (palabra.equals("libro") || palabra.equals("revista") || palabra.equals("pelicula")) {
            String codigo = sc.next();
            String titulo = sc.next();
            if (palabra.equals("libro")) {
                materiales.put(codigo, new Libro(titulo));
            } else if (palabra.equals("revista")) {
                materiales.put(codigo, new Revista(titulo));
            } else {
                materiales.put(codigo, new Pelicula(titulo));
            }
            palabra = sc.next();
        }
        int multas = 0;
        while (!palabra.equals("fin")) {
            String codigo = sc.next();
            int dia = sc.nextInt();
            Material m = materiales.get(codigo);
            if (m == null) {
                System.out.println("No existe " + codigo);
            } else if (palabra.equals("prestar")) {
                if (m.estaPrestado()) {
                    System.out.println(m.getTitulo() + " ya está prestado");
                } else {
                    m.prestar(dia);
                    System.out.println("Prestado " + m.getTitulo());
                }
            } else if (!m.estaPrestado()) {
                System.out.println(m.getTitulo() + " no está prestado");
            } else {
                int atraso = m.devolver(dia);
                if (atraso == 0) {
                    System.out.println(m.getTitulo() + " devuelto a tiempo");
                } else {
                    int multa = atraso * m.multaDiaria();
                    multas += multa;
                    System.out.println(m.getTitulo() + " con " + atraso + " días de atraso: $" + multa);
                }
            }
            palabra = sc.next();
        }
        System.out.println("Multas: $" + multas);
    }
}
```

<!-- explicacion -->
El cálculo del atraso está escrito una sola vez en `Material` y usa `plazo()`, que cada subclase define. Las subclases son casi solo datos, y está bien: lo que cambia entre tipos es poco, y la herencia evita repetir el resto. La lectura cambia de etapa cuando aparece una palabra que no es un tipo de material, por eso se lee la palabra antes de cada vuelta.
