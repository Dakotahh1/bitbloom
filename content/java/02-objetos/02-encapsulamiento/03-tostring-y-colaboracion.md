---
title: toString y objetos que colaboran
minutes: 20
---

## toString

Si muestras un objeto con `System.out.println`, Java no sabe qué texto usar y muestra algo como `Producto@1b6d3586`: el nombre de la clase y un código. Para elegir el texto, escribe en la clase un método `toString`:

```java run
class Producto {
    private String nombre;
    private int precio;

    public Producto(String nombre, int precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    @Override
    public String toString() {
        return nombre + " ($" + precio + ")";
    }
}

public class Main {
    public static void main(String[] args) {
        Producto p = new Producto("Cuaderno", 1990);
        System.out.println(p);
        String linea = "Oferta: " + p;
        System.out.println(linea);
    }
}
```

```output
Cuaderno ($1990)
Oferta: Cuaderno ($1990)
```

`println` y la unión de textos con `+` llaman a `toString` solos. El método tiene que ser exactamente `public String toString()`, sin parámetros.

La línea `@Override` es opcional, pero conviene ponerla: le pide al compilador que revise que de verdad estás reemplazando el `toString` que todo objeto ya trae. Si escribes `tostring` o le pones un parámetro, te avisa en vez de ignorarlo en silencio. En el módulo de herencia vas a ver de dónde viene ese `toString`.

## Objetos dentro de objetos

Un atributo puede ser otro objeto, o un arreglo de objetos. Así se arman programas más grandes: cada clase se encarga de una parte y le pide a las otras lo que necesita.

```java run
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
}

class Curso {
    private String sigla;
    private Alumno[] alumnos;
    private int cantidad;

    public Curso(String sigla, int cupo) {
        this.sigla = sigla;
        this.alumnos = new Alumno[cupo];
    }

    public boolean inscribir(Alumno a) {
        if (cantidad == alumnos.length) {
            return false;
        }
        alumnos[cantidad] = a;
        cantidad++;
        return true;
    }

    public Alumno mejor() {
        Alumno mejor = alumnos[0];
        for (int i = 1; i < cantidad; i++) {
            if (alumnos[i].getNota() > mejor.getNota()) {
                mejor = alumnos[i];
            }
        }
        return mejor;
    }

    @Override
    public String toString() {
        return sigla + ": " + cantidad + " de " + alumnos.length + " cupos";
    }
}

public class Main {
    public static void main(String[] args) {
        Curso curso = new Curso("PRG200", 2);
        curso.inscribir(new Alumno("Martina", 5.8));
        curso.inscribir(new Alumno("Tomás", 6.4));
        boolean entro = curso.inscribir(new Alumno("Pip", 7.0));
        System.out.println(curso);
        System.out.println("¿Entró Pip? " + entro);
        System.out.println("Mejor nota: " + curso.mejor().getNombre());
    }
}
```

```output
PRG200: 2 de 2 cupos
¿Entró Pip? false
Mejor nota: Tomás
```

El arreglo tiene un tamaño fijo, el cupo, y `cantidad` dice cuántas posiciones están ocupadas: las primeras `cantidad`. Por eso los ciclos recorren hasta `cantidad` y no hasta `alumnos.length`, donde quedan posiciones en `null`. En el próximo módulo vas a ver `ArrayList`, que crece sola y lleva esa cuenta por ti.

Fíjate en el reparto: `Curso` maneja el cupo y la búsqueda del mejor, pero no toca la nota de un alumno directamente; se la pide con `getNota()`. Si mañana `Alumno` guarda varias notas y calcula un promedio, `Curso` no cambia.

## Diagramas de clases

Antes de programar un sistema, se suele dibujar un **diagrama de clases UML**. Cada clase es una caja con tres partes: el nombre, los atributos y los métodos. Un `-` marca lo privado y un `+` lo público:

```text
+------------------------------+          +---------------------------+
| Curso                        |          | Alumno                    |
+------------------------------+          +---------------------------+
| - sigla: String              | 1      * | - nombre: String          |
| - alumnos: Alumno[]          |----------| - nota: double            |
| - cantidad: int              |          +---------------------------+
+------------------------------+          | + getNombre(): String     |
| + inscribir(a: Alumno): bool |          | + getNota(): double       |
| + mejor(): Alumno            |          +---------------------------+
+------------------------------+
```

La línea entre las cajas dice que un curso tiene muchos alumnos: el `1` en un extremo y el `*` en el otro. Un atributo o un método `static` lleva `{static}` al final, porque es de la clase y no de cada objeto. Vas a leer y dibujar diagramas como este durante todo el ramo.

```quiz
question: Una clase Pedido tiene private Producto[] items = new Producto[10]; private int cantidad;. ¿Por qué el ciclo que suma el total recorre hasta cantidad y no hasta items.length?
options:
  - Porque items.length no compila en un atributo private
  - Porque las posiciones desde cantidad en adelante están en null
  - Porque cantidad siempre es mayor que items.length
  - Da lo mismo cuál se use
answer: 1
explain: Solo las primeras cantidad posiciones tienen productos. El resto sigue en null, y pedirle el precio a null detiene el programa con un NullPointerException.
```
