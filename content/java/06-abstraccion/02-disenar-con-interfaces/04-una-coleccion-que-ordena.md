---
title: Una colección que se mantiene en orden
minutes: 18
---

Quieres una repisa que guarde sus cosas siempre de menor a mayor. Con enteros es fácil, porque `<` sabe compararlos. Con objetos cualquiera la repisa no puede saber cuál va antes: en unos frascos importa la capacidad, y en unos libros, el autor.

La repisa no necesita entender de frascos. Le basta con que cada objeto pueda responder una pregunta, y esa condición se escribe en una interfaz:

```java run
import java.util.ArrayList;

interface Ordenable {
    /** Si este objeto va antes que el otro. */
    boolean vaAntesDe(Ordenable otro);
}

class Repisa {
    private ArrayList<Ordenable> cosas = new ArrayList<>();

    public void poner(Ordenable nuevo) {
        int i = 0;
        while (i < cosas.size() && !nuevo.vaAntesDe(cosas.get(i))) {
            i++;
        }
        cosas.add(i, nuevo);
    }

    @Override
    public String toString() {
        return cosas.toString();
    }
}

class Frasco implements Ordenable {
    private String contenido;
    private int mililitros;

    public Frasco(String contenido, int mililitros) {
        this.contenido = contenido;
        this.mililitros = mililitros;
    }

    @Override
    public boolean vaAntesDe(Ordenable otro) {
        Frasco f = (Frasco) otro;
        return mililitros < f.mililitros;
    }

    @Override
    public String toString() {
        return contenido + " " + mililitros;
    }
}

public class Main {
    public static void main(String[] args) {
        Repisa repisa = new Repisa();
        repisa.poner(new Frasco("miel", 500));
        repisa.poner(new Frasco("canela", 90));
        repisa.poner(new Frasco("arroz", 1500));
        repisa.poner(new Frasco("orégano", 90));
        System.out.println(repisa);
    }
}
```

```output
[canela 90, orégano 90, miel 500, arroz 1500]
```

El trabajo quedó repartido: `Repisa` sabe **cómo** ordenar y `Frasco` sabe **qué** significa ir antes. Para ordenar libros se escribe una clase `Libro` con su propio `vaAntesDe`, y la repisa no cambia.

```pip
idea: La colección sabe cómo ordenar. El objeto sabe qué significa ir antes.
question: Quieres los frascos del más grande al más chico. ¿Qué cambias?
options:
  - El ciclo de Repisa
  - El vaAntesDe de Frasco
  - El orden en que los agregas
answer: 1
explain: La repisa solo pregunta. El criterio está en el frasco.
```

El orégano quedó después de la canela, que tiene la misma capacidad. El ciclo avanza mientras el nuevo **no** vaya antes, así que entre iguales pasa de largo y respeta el orden de llegada.

## El costo del casting

`vaAntesDe` recibe un `Ordenable`, porque la repisa no sabe de frascos. Para comparar mililitros hay que convertirlo a `Frasco`, y eso supone que en una misma repisa todos son frascos. Si alguien mezcla un libro, el programa compila y se detiene al ejecutar con un `ClassCastException`.

No hay una buena respuesta para «¿este frasco va antes que ese libro?», así que el error es razonable. Lo malo es que aparezca tan tarde. En el próximo tema vas a conocer `Comparable`, la versión que trae Java de esta misma idea, que indica entre `< >` con qué clase se compara:

```java
class Frasco implements Comparable<Frasco> {
    public int compareTo(Frasco otro) { ... }
}
```

Con eso, el parámetro ya es un `Frasco`, no hace falta convertir y el compilador rechaza las mezclas.

## Un objeto que también pregunta

La colección puede usar la misma pregunta para más cosas. Con `vaAntesDe` se puede:

- encontrar el menor, sin ordenar todo;
- saber si dos objetos empatan: ninguno va antes que el otro;
- revisar si una lista ya estaba en orden.

Todo eso se escribe una sola vez en `Repisa` y funciona para cualquier clase que cumpla la interfaz.

```quiz
question: "¿Qué parte sabe que los frascos se ordenan por mililitros?"
options:
  - Repisa, en el método poner
  - Frasco, en vaAntesDe
  - La interfaz Ordenable
  - Main, al crear los frascos
answer: 1
explain: Repisa solo pregunta si uno va antes que otro, y la interfaz solo dice que se puede preguntar. Quien responde, y decide con qué dato, es Frasco.
```

```quiz
question: Con la interfaz Ordenable, ¿cómo se sabe que a y b empatan?
options:
  - a.vaAntesDe(b) es true
  - a.equals(b) es true
  - a.vaAntesDe(b) y b.vaAntesDe(a) son false
  - a.vaAntesDe(b) y b.vaAntesDe(a) son true
answer: 2
explain: Si ninguno va antes que el otro, da lo mismo el orden. Que los dos fueran true sería una contradicción, señal de que vaAntesDe está mal escrito.
```
