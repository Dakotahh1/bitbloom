---
title: Un partido de tenis
difficulty: media
minutes: 30
tags:
  - encapsulamiento
  - delegar
summary: Lleva el marcador sin mostrar cómo lo cuentas por dentro.
hints:
  - 'Por dentro cuenta los puntos de cada una de forma normal: 0, 1, 2, 3, 4. El 15, 30 y 40 son solo la forma de mostrarlos.'
  - text: Alguien gana el juego cuando tiene al menos 4 puntos y 2 más que la otra persona. Es la misma idea que ganar el partido con 6 juegos.
    after: 2
  - text: 'Si las dos tienen 3 o más, importa solo la diferencia: 0 es Iguales y 1 es Ventaja para quien va adelante.'
    after: 3
tests:
  - in: |-
      Ana Eva
      Ana Ana Eva Ana Ana Eva Eva Eva Ana Ana Ana Ana Eva Eva Eva
    out: |
      15-0
      30-0
      30-15
      40-15
      Juego para Ana, van 1-0
      0-15
      0-30
      0-40
      15-40
      30-40
      Iguales
      Ventaja Ana
      Iguales
      Ventaja Eva
      Juego para Eva, van 1-1
  - in: |-
      Leo Mia
      Mia Mia Mia Mia Leo
    out: |
      0-15
      0-30
      0-40
      Juego para Mia, van 0-1
      15-0
  - in: |-
      Ana Eva
      Ana Ana Ana Ana Ana Ana Ana Ana Ana Ana Ana Ana Ana Ana Ana Ana Ana Ana Ana Ana Ana Ana Ana Ana Eva Eva
    hidden: true
    out: |
      15-0
      30-0
      40-0
      Juego para Ana, van 1-0
      15-0
      30-0
      40-0
      Juego para Ana, van 2-0
      15-0
      30-0
      40-0
      Juego para Ana, van 3-0
      15-0
      30-0
      40-0
      Juego para Ana, van 4-0
      15-0
      30-0
      40-0
      Juego para Ana, van 5-0
      15-0
      30-0
      40-0
      Juego para Ana, van 6-0
      Gana Ana
  - in: |-
      A B
      A A A A A A A A A A A A A A A A A A A A B B B B B B B B B B B B B B B B B B B B A A A A B B B B B B B B B B B B A
    hidden: true
    out: |
      15-0
      30-0
      40-0
      Juego para A, van 1-0
      15-0
      30-0
      40-0
      Juego para A, van 2-0
      15-0
      30-0
      40-0
      Juego para A, van 3-0
      15-0
      30-0
      40-0
      Juego para A, van 4-0
      15-0
      30-0
      40-0
      Juego para A, van 5-0
      0-15
      0-30
      0-40
      Juego para B, van 5-1
      0-15
      0-30
      0-40
      Juego para B, van 5-2
      0-15
      0-30
      0-40
      Juego para B, van 5-3
      0-15
      0-30
      0-40
      Juego para B, van 5-4
      0-15
      0-30
      0-40
      Juego para B, van 5-5
      15-0
      30-0
      40-0
      Juego para A, van 6-5
      0-15
      0-30
      0-40
      Juego para B, van 6-6
      0-15
      0-30
      0-40
      Juego para B, van 6-7
      0-15
      0-30
      0-40
      Juego para B, van 6-8
      Gana B
---

En el tenis los puntos de un juego se cuentan 0, 15, 30 y 40, y quien gana un punto teniendo 40 gana el juego. Hay una excepción: si las dos personas llegan a 40 están *iguales*, y desde ahí hay que sacar dos puntos de diferencia. Con el primero se tiene *ventaja*, y si gana la otra persona, vuelven a estar iguales.

Un partido, en esta versión, lo gana quien complete al menos 6 juegos con 2 de diferencia.

```uml
class Partido
  + Partido(a: String, b: String)
  + punto(quien: String)
  + ganador(): String
  + toString(): String

class Juego
  + Juego(a: String, b: String)
  + punto(quien: String)
  + ganador(): String
  + toString(): String

Partido *-- "1" Juego : actual
fila: Partido
fila: Juego
```

- `ganador` devuelve el nombre, o `null` si todavía no hay.
- El texto de `Juego` es su marcador: `30-15`, `Iguales` o `Ventaja Ana`.
- `Partido.punto` le pasa el punto al juego actual. Si con eso alguien lo gana, lo suma y parte otro.
- El texto de `Partido` es el del juego actual. Pero si el último punto terminó un juego, es `Juego para Ana, van 1-0`, con los juegos de cada persona.

No agregues métodos públicos: afuera nadie necesita saber cómo llevas la cuenta.

`Main` ya está escrito, y deja de contar cuando hay un ganador. La primera línea trae los nombres y la segunda quién gana cada punto. Con esta entrada:

```text
Ana Eva
Ana Ana Eva Ana Ana Eva Eva Eva Ana Ana Ana Ana Eva Eva Eva
```

la salida es:

```output
15-0
30-0
30-15
40-15
Juego para Ana, van 1-0
0-15
0-30
0-40
15-40
30-40
Iguales
Ventaja Ana
Iguales
Ventaja Eva
Juego para Eva, van 1-1
```

<!-- plantilla -->
```java
import java.io.*;

class Juego {

}

class Partido {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String[] nombres = lector.readLine().split(" ");
        Partido partido = new Partido(nombres[0], nombres[1]);
        for (String quien : lector.readLine().split(" ")) {
            if (partido.ganador() == null) {
                partido.punto(quien);
                System.out.println(partido);
            }
        }
        if (partido.ganador() != null) {
            System.out.println("Gana " + partido.ganador());
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Juego {
    private static final String[] NOMBRES = {"0", "15", "30", "40"};

    private String a;
    private String b;
    private int puntosA;
    private int puntosB;

    public Juego(String a, String b) {
        this.a = a;
        this.b = b;
    }

    public void punto(String quien) {
        if (quien.equals(a)) {
            puntosA++;
        } else {
            puntosB++;
        }
    }

    public String ganador() {
        if (Math.max(puntosA, puntosB) < 4 || Math.abs(puntosA - puntosB) < 2) {
            return null;
        }
        return puntosA > puntosB ? a : b;
    }

    @Override
    public String toString() {
        if (puntosA < 3 || puntosB < 3) {
            return NOMBRES[puntosA] + "-" + NOMBRES[puntosB];
        }
        if (puntosA == puntosB) {
            return "Iguales";
        }
        return "Ventaja " + (puntosA > puntosB ? a : b);
    }
}

class Partido {
    private String a;
    private String b;
    private int juegosA;
    private int juegosB;
    private Juego actual;
    private String ultimo;

    public Partido(String a, String b) {
        this.a = a;
        this.b = b;
        actual = new Juego(a, b);
    }

    public void punto(String quien) {
        actual.punto(quien);
        ultimo = actual.ganador();
        if (ultimo != null) {
            if (ultimo.equals(a)) {
                juegosA++;
            } else {
                juegosB++;
            }
            actual = new Juego(a, b);
        }
    }

    public String ganador() {
        if (Math.max(juegosA, juegosB) < 6 || Math.abs(juegosA - juegosB) < 2) {
            return null;
        }
        return juegosA > juegosB ? a : b;
    }

    @Override
    public String toString() {
        if (ultimo != null) {
            return "Juego para " + ultimo + ", van " + juegosA + "-" + juegosB;
        }
        return actual.toString();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String[] nombres = lector.readLine().split(" ");
        Partido partido = new Partido(nombres[0], nombres[1]);
        for (String quien : lector.readLine().split(" ")) {
            if (partido.ganador() == null) {
                partido.punto(quien);
                System.out.println(partido);
            }
        }
        if (partido.ganador() != null) {
            System.out.println("Gana " + partido.ganador());
        }
    }
}
```

<!-- explicacion -->
Contar 0, 1, 2, 3 y traducir recién al mostrar deja las reglas en una comparación. Con 15, 30 y 40 guardados como números, sumar un punto ya necesitaría tres casos. Como `Juego` no tiene un `getPuntos`, ese detalle no salió de la clase, y se podría cambiar sin tocar `Partido`. `ganador` se calcula cada vez a partir de los puntos, así que nunca queda desactualizado.

<!-- pasos -->
1. El juego cuenta los puntos de cada persona con números simples: 0, 1, 2 y así.
2. Alguien gana el juego si tiene al menos 4 y lleva 2 más que la otra persona.
3. Para el texto, mientras una de las dos tenga menos de 3, traduce cada cuenta a 0, 15, 30 o 40.
4. Desde ahí, si tienen lo mismo están iguales, y si no, la ventaja es de quien tiene más.
5. El partido le pasa el punto al juego actual. Si con eso alguien lo gana, suma uno a sus juegos y parte otro.
6. El partido se gana con la misma idea: 6 juegos y 2 de diferencia.

<!-- ojo -->
Cuando un punto termina el juego no se muestra el marcador, sino quién lo ganó.
