---
title: Árbol de clases
difficulty: dificil
minutes: 35
tags:
  - jerarquías
  - Object
summary: Lee las declaraciones de una jerarquía y responde preguntas sobre ella.
hints:
  - Guarda en un mapa el nombre de cada clase con el de su superclase. Si la línea no dice extends, su superclase es Object.
  - text: 'La jerarquía de una clase es una lista: ella, su superclase, la de su superclase, y así hasta Object. Con un método que la entregue, las demás preguntas son cortas.'
    after: 2
  - text: Para el ancestro común, recorre la jerarquía de la primera y quédate con el primer nombre que también esté en la de la segunda.
    after: 3
tests:
  - in: |-
      class Gato extends Mamifero
      class Mamifero extends Animal
      class Animal
      class Pez extends Animal
      class Piedra
      ---
      jerarquia Gato
      es Gato Animal
      es Animal Gato
      comun Gato Pez
      comun Gato Piedra
      hijas Animal
      hijas Pez
    out: |
      Gato < Mamifero < Animal < Object
      Un Gato es un Animal
      Un Animal no siempre es un Gato
      Gato y Pez se juntan en Animal
      Gato y Piedra se juntan en Object
      Animal: Mamifero, Pez
      Pez: ninguna
  - in: |-
      class B extends A
      class A
      ---
      comun B A
      es B B
      es A Object
      hijas Object
      jerarquia Object
    out: |
      B y A se juntan en A
      Un B es un B
      Un A es un Object
      Object: A
      Object
  - in: |-
      class E extends D
      class D extends C
      class C
      class F extends C
      class G extends F
      class H extends D
      class X
      ---
      comun E H
      comun E G
      comun X Object
      es H F
      es G C
      hijas C
      hijas Object
      jerarquia E
      jerarquia X
      comun D E
    hidden: true
    out: |
      E y H se juntan en D
      E y G se juntan en C
      X y Object se juntan en Object
      Un H no siempre es un F
      Un G es un C
      C: D, F
      Object: C, X
      E < D < C < Object
      X < Object
      D y E se juntan en D
---

Escribe un programa que lea las declaraciones de varias clases y después responda preguntas sobre su jerarquía.

Primero vienen las declaraciones, en cualquier orden: una superclase puede aparecer después que sus subclases. Tras una línea con `---` vienen las preguntas. Con esta entrada:

```text
class Gato extends Mamifero
class Mamifero extends Animal
class Animal
class Pez extends Animal
class Piedra
---
jerarquia Gato
es Gato Animal
es Animal Gato
comun Gato Pez
comun Gato Piedra
hijas Animal
hijas Pez
```

la salida es:

```output
Gato < Mamifero < Animal < Object
Un Gato es un Animal
Un Animal no siempre es un Gato
Gato y Pez se juntan en Animal
Gato y Piedra se juntan en Object
Animal: Mamifero, Pez
Pez: ninguna
```

- `jerarquia A` muestra la clase y todas las que están sobre ella, hasta `Object`.
- `es A B` responde si todo objeto de la clase `A` es también de la clase `B`. Una clase es ella misma.
- `comun A B` busca la clase más cercana que tienen en común, que puede ser una de las dos.
- `hijas A` muestra las que la extienden directamente, en el orden en que se declararon, o `ninguna`.

Una clase que no dice `extends` hereda de `Object`. `Object` no se declara, y también se puede preguntar por ella. Todas las clases que se nombran existen.

<!-- solucion -->
```java
import java.io.*;
import java.util.*;

public class Main {
    static LinkedHashMap<String, String> superclase = new LinkedHashMap<>();

    /** La clase y todas las que están sobre ella, de abajo hacia arriba. */
    static ArrayList<String> jerarquia(String clase) {
        ArrayList<String> camino = new ArrayList<>();
        while (clase != null) {
            camino.add(clase);
            clase = superclase.get(clase);
        }
        return camino;
    }

    static String comun(String a, String b) {
        ArrayList<String> deB = jerarquia(b);
        for (String c : jerarquia(a)) {
            if (deB.contains(c)) {
                return c;
            }
        }
        return "Object";
    }

    static String hijas(String clase) {
        String texto = "";
        for (String c : superclase.keySet()) {
            if (superclase.get(c).equals(clase)) {
                texto += (texto.isEmpty() ? "" : ", ") + c;
            }
        }
        return texto.isEmpty() ? "ninguna" : texto;
    }

    static String unir(ArrayList<String> nombres, String separador) {
        String texto = nombres.get(0);
        for (int i = 1; i < nombres.size(); i++) {
            texto += separador + nombres.get(i);
        }
        return texto;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (!linea.equals("---")) {
            String[] p = linea.split(" ");
            superclase.put(p[1], p.length == 2 ? "Object" : p[3]);
            linea = lector.readLine();
        }
        linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("jerarquia")) {
                System.out.println(unir(jerarquia(p[1]), " < "));
            } else if (p[0].equals("es")) {
                boolean es = jerarquia(p[1]).contains(p[2]);
                System.out.println("Un " + p[1] + (es ? " es un " : " no siempre es un ") + p[2]);
            } else if (p[0].equals("comun")) {
                System.out.println(p[1] + " y " + p[2] + " se juntan en " + comun(p[1], p[2]));
            } else {
                System.out.println(p[1] + ": " + hijas(p[1]));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Como en Java cada clase tiene una sola superclase, basta un mapa de cada clase a la suya, y subir es seguir el mapa hasta que no haya nada. `Object` no está como clave, así que `get` devuelve `null` y el ciclo termina. Todas las preguntas se apoyan en `jerarquia`: ser un tipo de otra clase es estar en ese camino, y juntarse es compartir un punto de él.

<!-- pasos -->
1. Guarda en un mapa la superclase de cada clase. Si no dice ninguna, es Object.
2. Escribe un método que arme el camino de una clase hacia arriba, hasta que no haya más.
3. Con él respondes dos preguntas: la jerarquía es el camino, y una clase es otra si esa otra aparece en él.
4. La más cercana en común es la primera de un camino que también está en el otro.
5. Las hijas son las clases cuya superclase es la que te preguntan.

<!-- ojo -->
Object no se declara, pero también pueden preguntar por ella.
