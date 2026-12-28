---
title: Filtros que se combinan
difficulty: dificil
minutes: 40
tags:
  - interface
  - Stack
summary: Combina filtros simples en uno más complejo y úsalo como si fuera uno solo.
hints:
  - Hay dos tipos de filtros. Los simples miran la palabra, y los que combinan guardan uno o dos filtros en atributos y les preguntan a ellos.
  - text: Lee la expresión de izquierda a derecha con un Stack<Filtro>. Un filtro simple se apila; y y o sacan dos y apilan la combinación; no saca uno y apila su contrario.
    after: 2
  - text: Los simples ocupan dos palabras de la línea, el nombre y el dato. Con un while puedes avanzar de a uno o de a dos según lo que encuentres.
    after: 3
tests:
  - in: |-
      largo 5 empieza c y contiene z no y
      casa
      camino
      cabeza
      cuento
      tren
      corazon
    out: |
      camino
      cuento
      2 de 6
  - in: |-
      empieza a empieza e o
      ala
      elefante
      oso
    out: |
      ala
      elefante
      2 de 3
  - in: |-
      contiene rr
      perro
      pero
    out: |
      perro
      1 de 2
  - in: |-
      largo 4 no contiene a contiene e o no o largo 3 y
      sol
      pan
      luz
      arbol
      tres
      pie
      y
      algoritmo
    hidden: true
    out: |
      sol
      pan
      luz
      pie
      4 de 8
  - in: |-
      empieza x
      a
      b
    hidden: true
    out: |
      0 de 2
---

Un buscador de palabras permite combinar condiciones. La base es una interfaz con un solo método, y lo interesante es que una combinación de filtros **también es un filtro**:

```uml
interface Filtro
  + acepta(palabra: String): boolean

class Contiene
  - texto: String

class No
  - filtro: Filtro

class Y
  - a: Filtro
  - b: Filtro

Filtro <|.. Contiene
Filtro <|.. No
Filtro <|.. Y
```

La primera línea describe el filtro. Los simples son una palabra y su dato:

- `largo 5`: tiene al menos 5 letras.
- `empieza c`: empieza con ese texto.
- `contiene z`: lo contiene en alguna parte.

Las combinaciones van **después** de lo que combinan: `y` y `o` toman los dos filtros anteriores, y `no`, el anterior. Así, `largo 5 empieza c y contiene z no y` se lee: (largo 5 y empieza con c) y no contiene z.

Las demás líneas son palabras. Muestra las que el filtro acepta y, al final, cuántas fueron. Con esta entrada:

```text
largo 5 empieza c y contiene z no y
casa
camino
cabeza
cuento
tren
corazon
```

la salida es:

```output
camino
cuento
2 de 6
```

La descripción siempre está bien escrita, y al terminar de leerla queda un solo filtro.

<!-- solucion -->
```java
import java.io.*;
import java.util.Stack;

interface Filtro {
    boolean acepta(String palabra);
}

class LargoMinimo implements Filtro {
    private int minimo;

    public LargoMinimo(int minimo) {
        this.minimo = minimo;
    }

    @Override
    public boolean acepta(String palabra) {
        return palabra.length() >= minimo;
    }
}

class Empieza implements Filtro {
    private String texto;

    public Empieza(String texto) {
        this.texto = texto;
    }

    @Override
    public boolean acepta(String palabra) {
        return palabra.startsWith(texto);
    }
}

class Contiene implements Filtro {
    private String texto;

    public Contiene(String texto) {
        this.texto = texto;
    }

    @Override
    public boolean acepta(String palabra) {
        return palabra.contains(texto);
    }
}

class No implements Filtro {
    private Filtro filtro;

    public No(Filtro filtro) {
        this.filtro = filtro;
    }

    @Override
    public boolean acepta(String palabra) {
        return !filtro.acepta(palabra);
    }
}

class Y implements Filtro {
    private Filtro a;
    private Filtro b;

    public Y(Filtro a, Filtro b) {
        this.a = a;
        this.b = b;
    }

    @Override
    public boolean acepta(String palabra) {
        return a.acepta(palabra) && b.acepta(palabra);
    }
}

class O implements Filtro {
    private Filtro a;
    private Filtro b;

    public O(Filtro a, Filtro b) {
        this.a = a;
        this.b = b;
    }

    @Override
    public boolean acepta(String palabra) {
        return a.acepta(palabra) || b.acepta(palabra);
    }
}

public class Main {
    static Filtro leer(String[] p) {
        Stack<Filtro> pila = new Stack<>();
        int i = 0;
        while (i < p.length) {
            switch (p[i]) {
                case "y":
                    pila.push(new Y(pila.pop(), pila.pop()));
                    break;
                case "o":
                    pila.push(new O(pila.pop(), pila.pop()));
                    break;
                case "no":
                    pila.push(new No(pila.pop()));
                    break;
                case "largo":
                    i++;
                    pila.push(new LargoMinimo(Integer.parseInt(p[i])));
                    break;
                case "empieza":
                    i++;
                    pila.push(new Empieza(p[i]));
                    break;
                default:
                    i++;
                    pila.push(new Contiene(p[i]));
            }
            i++;
        }
        return pila.pop();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Filtro filtro = leer(lector.readLine().split(" "));
        int aceptadas = 0;
        int total = 0;
        String palabra = lector.readLine();
        while (palabra != null) {
            total++;
            if (filtro.acepta(palabra)) {
                aceptadas++;
                System.out.println(palabra);
            }
            palabra = lector.readLine();
        }
        System.out.println(aceptadas + " de " + total);
    }
}
```

<!-- explicacion -->
`Y`, `O` y `No` implementan `Filtro` y a la vez guardan filtros, así que pueden contener otras combinaciones, de cualquier profundidad. `Main` pregunta una sola vez, `filtro.acepta(palabra)`, y la pregunta baja sola hasta los filtros simples. `pila.pop()` entrega primero el segundo operando, pero aquí el orden no cambia el resultado.

<!-- pasos -->
1. Cada filtro simple guarda su dato y responde si una palabra lo cumple.
2. El que niega guarda otro filtro y responde lo contrario.
3. Los que combinan guardan dos y juntan sus respuestas.
4. Lee la descripción con una pila: cada filtro que armas queda arriba.
5. Una combinación saca los que necesita y deja su resultado. Al final queda uno solo.
6. Prueba cada palabra y cuenta las aceptadas.

<!-- ojo -->
largo, empieza y contiene vienen con un dato después. En cambio, y, o y no vienen solos.
