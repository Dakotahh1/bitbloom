---
title: Multiplicidades
difficulty: facil
minutes: 15
tags:
  - multiplicidad
  - texto
summary: Interpreta una multiplicidad de UML y decide qué cantidades permite.
hints:
  - Guarda dos números, el mínimo y el máximo. Todo lo demás se responde con ellos.
  - text: indexOf("..") dice si hay dos números. Si no los hay, el mínimo y el máximo son el mismo, salvo en *, donde el mínimo es 0.
    after: 2
  - text: Elige un valor especial para el máximo sin límite, por ejemplo -1, y pregúntalo antes de comparar.
    after: 3
tests:
  - in: |-
      0..1 2
      1..* 1
      3 2
      0..* 0
      1..1 1
    out: |
      0..1 con 2: no
      1..* con 1: sí
      3 con 2: no
      * con 0: sí
      1 con 1: sí
  - in: |-
      2..5 1
      2..5 5
      * 100
    out: |
      2..5 con 1: no
      2..5 con 5: sí
      * con 100: sí
  - in: |-
      1..* 0
      10..12 11
      10..12 13
      0..0 0
      12 12
      0..* 7
      2..* 1
    hidden: true
    out: |
      1..* con 0: no
      10..12 con 11: sí
      10..12 con 13: no
      0 con 0: sí
      12 con 12: sí
      * con 7: sí
      2..* con 1: no
---

Escribe la clase `Multiplicidad`, que se construye con el texto que aparece en un extremo de una asociación:

```uml
class Multiplicidad
  - minimo: int
  - maximo: int
  + Multiplicidad(texto: String)
  + permite(cantidad: int): boolean
  + toString(): String
```

- El texto puede ser un número (`3`), dos números separados por dos puntos (`2..5`), un mínimo sin límite hacia arriba (`1..*`) o solo `*`, que es lo mismo que `0..*`.
- `permite` indica si esa cantidad de objetos respeta la multiplicidad.
- `toString` la devuelve en su forma más corta: `*` en lugar de `0..*`, y `1` en lugar de `1..1`.

`Main` ya está escrito: cada línea trae una multiplicidad y una cantidad, hasta que se acabe la entrada. Con esta entrada:

```text
0..1 2
1..* 1
3 2
0..* 0
1..1 1
```

la salida es:

```output
0..1 con 2: no
1..* con 1: sí
3 con 2: no
* con 0: sí
1 con 1: sí
```

<!-- plantilla -->
```java
import java.io.*;

class Multiplicidad {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            Multiplicidad m = new Multiplicidad(p[0]);
            int cantidad = Integer.parseInt(p[1]);
            System.out.println(m + " con " + cantidad + ": " + (m.permite(cantidad) ? "sí" : "no"));
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Multiplicidad {
    private static final int SIN_LIMITE = -1;

    private int minimo;
    private int maximo;

    public Multiplicidad(String texto) {
        int puntos = texto.indexOf("..");
        String desde = puntos == -1 ? texto : texto.substring(0, puntos);
        String hasta = puntos == -1 ? texto : texto.substring(puntos + 2);
        minimo = desde.equals("*") ? 0 : Integer.parseInt(desde);
        maximo = hasta.equals("*") ? SIN_LIMITE : Integer.parseInt(hasta);
    }

    public boolean permite(int cantidad) {
        return cantidad >= minimo && (maximo == SIN_LIMITE || cantidad <= maximo);
    }

    @Override
    public String toString() {
        if (maximo == SIN_LIMITE) {
            return minimo == 0 ? "*" : minimo + "..*";
        }
        return minimo == maximo ? "" + minimo : minimo + ".." + maximo;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            Multiplicidad m = new Multiplicidad(p[0]);
            int cantidad = Integer.parseInt(p[1]);
            System.out.println(m + " con " + cantidad + ": " + (m.permite(cantidad) ? "sí" : "no"));
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Las cuatro formas de escribir una multiplicidad son un mínimo y un máximo, así que el constructor las lleva todas a esos dos atributos y el resto de la clase no necesita saber cómo venía el texto. La constante `SIN_LIMITE` le pone nombre al -1: donde se lee, se entiende por qué ese valor se pregunta antes de comparar.

<!-- pasos -->
1. Busca si el texto trae los dos puntos seguidos. Si los trae, corta lo que va antes y lo que va después.
2. Si no los trae, el mínimo y el máximo salen del mismo texto.
3. Un asterisco es mínimo cero, o máximo sin límite. Guarda ese sin límite con un número que no pueda aparecer, como menos uno.
4. Permitir es estar entre los dos, sin mirar el máximo cuando no hay límite.
5. Para el texto hay tres casos: sin límite, mínimo igual al máximo y los demás.

<!-- ojo -->
Un número solo, como 3, es el mínimo y el máximo a la vez.
