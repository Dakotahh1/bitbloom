---
title: Explorador de archivos
difficulty: dificil
minutes: 35
tags:
  - abstract
  - recursión
  - composición
summary: Un árbol de carpetas y archivos que calcula tamaños de forma recursiva.
tests:
  - in: |-
      carpeta docs
      archivo notas.txt 5
      carpeta docs/fotos
      archivo docs/informe.pdf 120
      archivo docs/fotos/playa.jpg 2048
      archivo docs/fotos/cerro.jpg 1536
    out: |
      / (3709)
        docs/ (3704)
          fotos/ (3584)
            playa.jpg (2048)
            cerro.jpg (1536)
          informe.pdf (120)
        notas.txt (5)
      Más grande: docs/fotos/playa.jpg (2048)
  - in: archivo solo.txt 1
    out: |
      / (1)
        solo.txt (1)
      Más grande: solo.txt (1)
  - in: |-
      carpeta a
      carpeta a/b
      carpeta a/b/c
      archivo a/b/c/x 10
      archivo a/y 10
      carpeta vacia
    hidden: true
    out: |
      / (20)
        a/ (20)
          b/ (10)
            c/ (10)
              x (10)
          y (10)
        vacia/ (0)
      Más grande: a/b/c/x (10)
---

Escribe una clase abstracta `Elemento`, con nombre y un método abstracto `tamano()`, y dos subclases: `Archivo`, que tiene su propio tamaño, y `Carpeta`, que guarda una lista de elementos y cuyo tamaño es la suma de lo que contiene. Una carpeta puede contener otras carpetas.

El diagrama de clases es:

```text
            +----------------------------------------+
            | Elemento {abstracta}                   |
            +----------------------------------------+
            | - nombre: String                       |
            +----------------------------------------+
            | + getNombre(): String                  |
            | + tamano(): int {abstracto}            |
            | + mostrar(sangria: String) {abstracto} |
            +----------------------------------------+
                                 ^
                                 |
              +------------------+------------------+
              |                                     |
+----------------------------+  +---------------------------------------+
| Archivo                    |  | Carpeta                               |
+----------------------------+  +---------------------------------------+
| - tamano: int              |  | - hijos: ArrayList<Elemento>          |
+----------------------------+  +---------------------------------------+
| + tamano(): int            |  | + agregar(e: Elemento)                |
| + mostrar(sangria: String) |  | + subcarpeta(nombre: String): Carpeta |
+----------------------------+  | + getHijos(): ArrayList<Elemento>     |
                                | + tamano(): int                       |
                                | + mostrar(sangria: String)            |
                                +---------------------------------------+
```

Todo parte en una carpeta raíz llamada `/`. Lee órdenes hasta que se acabe la entrada:

- `carpeta ruta`: crea una carpeta;
- `archivo ruta tamaño`: crea un archivo con ese tamaño en KB.

Las rutas usan `/` para separar carpetas, como `docs/fotos/playa.jpg`, y la carpeta donde va cada elemento siempre existe. Al final, muestra el árbol: cada elemento en una línea con su tamaño entre paréntesis, dos espacios más de sangría por nivel, las carpetas con una `/` al final de su nombre y el contenido de cada carpeta en el orden en que se creó. Después muestra el archivo más grande con su ruta completa; si hay empate, el primero que aparece en el árbol.

Con esta entrada:

```text
carpeta docs
archivo notas.txt 5
carpeta docs/fotos
archivo docs/informe.pdf 120
archivo docs/fotos/playa.jpg 2048
archivo docs/fotos/cerro.jpg 1536
```

la salida es:

```output
/ (3709)
  docs/ (3704)
    fotos/ (3584)
      playa.jpg (2048)
      cerro.jpg (1536)
    informe.pdf (120)
  notas.txt (5)
Más grande: docs/fotos/playa.jpg (2048)
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

abstract class Elemento {
    private String nombre;

    public Elemento(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public abstract int tamano();

    public abstract void mostrar(String sangria);
}

class Archivo extends Elemento {
    private int tamano;

    public Archivo(String nombre, int tamano) {
        super(nombre);
        this.tamano = tamano;
    }

    @Override
    public int tamano() {
        return tamano;
    }

    @Override
    public void mostrar(String sangria) {
        System.out.println(sangria + getNombre() + " (" + tamano + ")");
    }
}

class Carpeta extends Elemento {
    private ArrayList<Elemento> hijos = new ArrayList<>();

    public Carpeta(String nombre) {
        super(nombre);
    }

    public void agregar(Elemento e) {
        hijos.add(e);
    }

    public Carpeta subcarpeta(String nombre) {
        for (Elemento e : hijos) {
            if (e instanceof Carpeta c && c.getNombre().equals(nombre)) {
                return c;
            }
        }
        return null;
    }

    public ArrayList<Elemento> getHijos() {
        return new ArrayList<>(hijos);
    }

    @Override
    public int tamano() {
        int total = 0;
        for (Elemento e : hijos) {
            total += e.tamano();
        }
        return total;
    }

    @Override
    public void mostrar(String sangria) {
        String nombre = getNombre().equals("/") ? "/" : getNombre() + "/";
        System.out.println(sangria + nombre + " (" + tamano() + ")");
        for (Elemento e : hijos) {
            e.mostrar(sangria + "  ");
        }
    }
}

public class Main {
    static String mayorRuta = null;
    static int mayorTamano = -1;

    // Recorre el árbol buscando el archivo más grande y recordando su ruta.
    static void buscarMayor(Carpeta c, String ruta) {
        for (Elemento e : c.getHijos()) {
            String r = ruta.isEmpty() ? e.getNombre() : ruta + "/" + e.getNombre();
            if (e instanceof Carpeta sub) {
                buscarMayor(sub, r);
            } else if (e.tamano() > mayorTamano) {
                mayorTamano = e.tamano();
                mayorRuta = r;
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Carpeta raiz = new Carpeta("/");
        while (sc.hasNext()) {
            String tipo = sc.next();
            String[] partes = sc.next().split("/");
            Carpeta destino = raiz;
            for (int i = 0; i < partes.length - 1; i++) {
                destino = destino.subcarpeta(partes[i]);
            }
            String nombre = partes[partes.length - 1];
            if (tipo.equals("carpeta")) {
                destino.agregar(new Carpeta(nombre));
            } else {
                destino.agregar(new Archivo(nombre, sc.nextInt()));
            }
        }
        raiz.mostrar("");
        buscarMayor(raiz, "");
        if (mayorRuta != null) {
            System.out.println("Más grande: " + mayorRuta + " (" + mayorTamano + ")");
        }
    }
}
```

<!-- explicacion -->
Una carpeta contiene elementos, que pueden ser archivos u otras carpetas, y las dos clases responden `tamano()` y `mostrar()` a su manera. La carpeta suma y muestra a sus hijos sin preguntar qué son, y esas llamadas bajan solas por todo el árbol: es recursión a través del polimorfismo. Este diseño se llama **Composite** y está detrás de las carpetas de tu computador y de las páginas web.
