---
title: Siempre ordenada
difficulty: media
minutes: 20
tags:
  - extends ArrayList
  - compareTo
summary: Extiende ArrayList para que una lista de textos se mantenga en orden.
hints:
  - ListaOrdenada extends ArrayList<String> ya trae size, get, remove, contains, indexOf y toString. Solo cambia add.
  - text: Avanza por la lista mientras el texto de esa posición vaya antes que el nuevo, o sea igual. Ahí es donde va.
    after: 2
  - text: super.add(i, texto) lo pone en la posición i. Si escribes add(texto) dentro de add, el método se llama a sí mismo sin parar.
    after: 3
tests:
  - in: |-
      agregar pera
      agregar kiwi
      agregar uva
      agregar limon
      ver
      posicion pera
      quitar kiwi
      quitar higo
      ver
      entre l q
    out: |
      [kiwi, limon, pera, uva]
      pera está en 2
      kiwi salió
      higo no está
      [limon, pera, uva]
      [limon, pera]
  - in: |-
      ver
      agregar mora
      agregar mora
      agregar arandano
      ver
      quitar mora
      ver
      entre a b
    out: |
      []
      [arandano, mora, mora]
      mora salió
      [arandano, mora]
      [arandano]
  - in: |-
      agregar b
      agregar d
      agregar a
      agregar c
      agregar b
      ver
      entre b c
      entre x z
      posicion d
      posicion q
      quitar b
      posicion c
      entre a zz
    hidden: true
    out: |
      [a, b, b, c, d]
      [b, b, c]
      []
      d está en 4
      q no está
      b salió
      c está en 2
      [a, b, c, d]
---

Escribe la clase `ListaOrdenada`, una lista de textos que se mantiene siempre en orden alfabético. Es un `ArrayList<String>`, así que ya sabe hacer casi todo:

```uml
class ArrayList<String>

class ListaOrdenada
  + add(texto: String): boolean
  + entre(desde: String, hasta: String): ArrayList<String>

ArrayList<String> <|-- ListaOrdenada
```

- `add` pone el texto en el lugar que le toca y devuelve `true`, como el `add` original. Puede haber repetidos.
- `entre` devuelve una lista nueva con los textos que van desde el primero hasta el segundo en orden alfabético, incluidos los dos si están.

`Main` ya está escrito, y usa además los métodos heredados `remove`, `indexOf` y `toString`. Con esta entrada:

```text
agregar pera
agregar kiwi
agregar uva
agregar limon
ver
posicion pera
quitar kiwi
quitar higo
ver
entre l q
```

la salida es:

```output
[kiwi, limon, pera, uva]
pera está en 2
kiwi salió
higo no está
[limon, pera, uva]
[limon, pera]
```

Todos los textos están en minúsculas y sin tildes, así que `compareTo` los ordena bien.

<!-- plantilla -->
```java
import java.io.*;
import java.util.ArrayList;

class ListaOrdenada extends ArrayList<String> {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        ListaOrdenada lista = new ListaOrdenada();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("agregar")) {
                lista.add(p[1]);
            } else if (p[0].equals("quitar")) {
                System.out.println(p[1] + (lista.remove(p[1]) ? " salió" : " no está"));
            } else if (p[0].equals("posicion")) {
                int i = lista.indexOf(p[1]);
                System.out.println(p[1] + (i == -1 ? " no está" : " está en " + i));
            } else if (p[0].equals("entre")) {
                System.out.println(lista.entre(p[1], p[2]));
            } else {
                System.out.println(lista);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.ArrayList;

class ListaOrdenada extends ArrayList<String> {
    @Override
    public boolean add(String texto) {
        int i = 0;
        while (i < size() && get(i).compareTo(texto) <= 0) {
            i++;
        }
        super.add(i, texto);
        return true;
    }

    public ArrayList<String> entre(String desde, String hasta) {
        ArrayList<String> tramo = new ArrayList<>();
        for (String s : this) {
            if (s.compareTo(desde) >= 0 && s.compareTo(hasta) <= 0) {
                tramo.add(s);
            }
        }
        return tramo;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        ListaOrdenada lista = new ListaOrdenada();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("agregar")) {
                lista.add(p[1]);
            } else if (p[0].equals("quitar")) {
                System.out.println(p[1] + (lista.remove(p[1]) ? " salió" : " no está"));
            } else if (p[0].equals("posicion")) {
                int i = lista.indexOf(p[1]);
                System.out.println(p[1] + (i == -1 ? " no está" : " está en " + i));
            } else if (p[0].equals("entre")) {
                System.out.println(lista.entre(p[1], p[2]));
            } else {
                System.out.println(lista);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Dentro de la clase, `size()` y `get(i)` son métodos propios, porque se heredaron, y `this` se puede recorrer con un `for` como cualquier lista. En `entre`, el resultado es un `ArrayList` común: ya sale en orden porque se recorre en orden. La herencia también trajo métodos que rompen la promesa, como `add(posición, texto)`, y ese es el costo de extender una clase tan completa: se hereda todo, también lo que no conviene.

<!-- pasos -->
1. La clase es una lista. Sus métodos se llaman directo, sin un atributo adentro.
2. Al agregar, avanza mientras el texto de esa posición vaya antes que el nuevo o sea igual.
3. Donde te detienes, usa el método de la superclase que agrega en una posición, y responde que sí.
4. Para el tramo, recorre la lista y copia en una nueva los que no van antes del primero ni después del segundo.

<!-- ojo -->
Los dos extremos de entre pueden no estar en la lista. Igual sirven para comparar.
