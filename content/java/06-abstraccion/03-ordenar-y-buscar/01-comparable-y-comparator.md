---
title: Comparable y Comparator
minutes: 20
---

`Collections.sort` ordena una lista, como `Arrays.sort` ordena un arreglo. Con textos usa el orden alfabético, y con números, de menor a mayor:

```java run
import java.util.ArrayList;
import java.util.Collections;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> nombres = new ArrayList<>();
        nombres.add("Tomás");
        nombres.add("Ana");
        nombres.add("Martina");
        Collections.sort(nombres);
        System.out.println(nombres);
        Collections.reverse(nombres);
        System.out.println(nombres);
        System.out.println(Collections.max(nombres) + " " + Collections.min(nombres));
    }
}
```

```output
[Ana, Martina, Tomás]
[Tomás, Martina, Ana]
Tomás Ana
```

El orden alfabético de Java compara los códigos de los caracteres, así que las mayúsculas van antes que las minúsculas: `"Zorro"` queda antes que `"abeja"`.

## Ordenar tus propios objetos: Comparable

Si intentas `Collections.sort` con una lista de productos, el programa no compila: Java no sabe si un producto va antes que otro por su precio, su nombre o su stock. La clase tiene que decirlo, **implementando** `Comparable`:

```java run
import java.util.ArrayList;
import java.util.Collections;

class Producto implements Comparable<Producto> {
    private String nombre;
    private int precio;

    public Producto(String nombre, int precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    public String getNombre() {
        return nombre;
    }

    public int getPrecio() {
        return precio;
    }

    @Override
    public int compareTo(Producto otro) {
        return Integer.compare(precio, otro.precio);
    }

    @Override
    public String toString() {
        return nombre + " $" + precio;
    }
}

public class Main {
    public static void main(String[] args) {
        ArrayList<Producto> lista = new ArrayList<>();
        lista.add(new Producto("Mochila", 24990));
        lista.add(new Producto("Lápiz", 350));
        lista.add(new Producto("Cuaderno", 1990));
        Collections.sort(lista);
        System.out.println(lista);
    }
}
```

```output
[Lápiz $350, Cuaderno $1990, Mochila $24990]
```

`Comparable` es una **interfaz** de Java, como las del primer tema del módulo. `implements Comparable<Producto>` es la promesa de que los productos se pueden comparar entre sí, y para cumplirla basta con escribir su único método, `compareTo`.

`a.compareTo(b)` debe devolver:

- un número negativo si `a` va antes que `b`;
- 0 si da lo mismo el orden;
- un número positivo si `a` va después.

`Integer.compare(x, y)` entrega justo eso para dos enteros, y también existen `Double.compare` y el `compareTo` de `String`. Para ordenar al revés, invierte los argumentos: `Integer.compare(otro.precio, precio)`. Con un `Comparable` también funcionan `Collections.max`, `Collections.min` y las colecciones ordenadas, como `TreeSet<Producto>`.

```pip
idea: "compareTo responde con un signo: negativo si este va antes, positivo si va después y cero si da lo mismo."
question: a.compareTo(b) entrega -3. ¿Cuál queda primero al ordenar?
options:
  - a
  - b
  - Depende de la lista
answer: 0
explain: Un número negativo dice que a va antes. El 3 no importa, solo el signo.
```

## Otros órdenes: Comparator

`compareTo` define el orden natural de una clase, uno solo. Para ordenar de otra forma sin cambiar la clase, se le pasa a `sort` un `Comparator`, que se puede escribir como una **lambda**:

```java
lista.sort((a, b) -> a.getNombre().compareTo(b.getNombre()));
```

Una lambda es un método sin nombre escrito en una línea: a la izquierda de la flecha `->` van sus parámetros, y a la derecha lo que devuelve. Aquí recibe dos productos y los compara por nombre.

La clase `Comparator` también arma comparadores sin escribir la comparación:

```java run
import java.util.ArrayList;
import java.util.Comparator;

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
        return nombre + " " + nota;
    }
}

public class Main {
    public static void main(String[] args) {
        ArrayList<Alumno> curso = new ArrayList<>();
        curso.add(new Alumno("Tomás", 6.1));
        curso.add(new Alumno("Martina", 5.5));
        curso.add(new Alumno("Bruno", 6.8));
        curso.add(new Alumno("Ana", 5.5));

        curso.sort(Comparator.comparing(Alumno::getNombre));
        System.out.println(curso);

        curso.sort(Comparator.comparing(Alumno::getNota).reversed().thenComparing(Alumno::getNombre));
        System.out.println(curso);
    }
}
```

```output
[Ana 5.5, Bruno 6.8, Martina 5.5, Tomás 6.1]
[Bruno 6.8, Tomás 6.1, Ana 5.5, Martina 5.5]
```

- `Alumno::getNombre` es una **referencia a un método**: una forma corta de la lambda `a -> a.getNombre()`.
- `Comparator.comparing(...)` ordena por lo que entrega ese método.
- `.reversed()` invierte el orden, y `.thenComparing(...)` agrega un criterio para desempatar.

La segunda línea se lee "por nota, de mayor a menor, y si empatan, por nombre". Ana y Martina tienen la misma nota, y el desempate deja primero a Ana.

```pip
idea: El orden natural es uno solo y va en la clase, con Comparable. Los demás se piden al ordenar, con un Comparator.
question: Quieres mostrar los productos por nombre una sola vez, sin tocar la clase. ¿Qué usas?
options:
  - Otro compareTo
  - Un Comparator
  - Otra clase Producto
answer: 1
explain: compareTo hay uno por clase. El Comparator se entrega cuando ordenas.
```

## Quitar con una condición: removeIf

Las lambdas también sirven para decir qué elementos quitar de una lista, sin recorrerla a mano:

```java
curso.removeIf(a -> a.getNota() < 4.0);
```

`removeIf` recorre la lista y quita cada alumno para el que la lambda devuelve `true`. Es más corto y más seguro que el ciclo hacia atrás de la lección de listas.

```quiz
question: En compareTo, una clase Atleta devuelve Double.compare(tiempo, otro.tiempo). ¿En qué orden deja Collections.sort a los atletas?
options:
  - Del tiempo más alto al más bajo
  - Del tiempo más bajo al más alto
  - Por nombre
  - En el orden en que llegaron
answer: 1
explain: compareTo devuelve un negativo cuando este atleta tiene menos tiempo que el otro, así que el de menos tiempo va antes. Es el orden de una carrera, del más rápido al más lento.
```
