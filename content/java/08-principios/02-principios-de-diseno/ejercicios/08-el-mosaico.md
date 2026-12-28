---
title: El mosaico
difficulty: dificil
minutes: 50
tags:
  - abierto-cerrado
  - Stack
summary: Programa un editor que puede deshacer cualquier acción, incluso las que todavía no existen.
hints:
  - 'La interfaz Accion tiene dos métodos: hacer(mosaico) y deshacer(mosaico). Cada clase guarda en sus atributos lo que necesita para volver atrás.'
  - text: El editor tiene dos Stack<Accion>. Deshacer pasa una acción de la primera pila a la segunda, rehacer la devuelve, y una acción nueva vacía la segunda.
    after: 2
  - text: Un Grupo es una Accion que tiene una lista de acciones. Las hace en orden y las deshace en el orden contrario.
    after: 3
tests:
  - in: |-
      3
      pintar 0 0 a
      fila 1 b
      ver
      girar
      ver
      deshacer
      deshacer
      ver
      rehacer
      ver
    out: |
      a..
      bbb
      ...

      .ba
      .b.
      .b.

      a..
      ...
      ...

      a..
      bbb
      ...
  - in: |-
      2
      deshacer
      pintar 0 0 x
      pintar 0 0 y
      deshacer
      ver
      pintar 1 1 z
      rehacer
    out: |
      Nada que deshacer
      x.
      ..

      Nada que rehacer
  - in: |-
      2
      grupo 3
      pintar 0 0 a
      girar
      pintar 0 0 b
      ver
      deshacer
      ver
      rehacer
      ver
    out: |
      ba
      ..

      ..
      ..

      ba
      ..
  - in: |-
      4
      fila 0 a
      fila 1 b
      pintar 0 3 c
      girar
      girar
      fila 0 d
      pintar 1 1 e
      ver
      deshacer
      deshacer
      deshacer
      ver
      rehacer
      rehacer
      deshacer
      ver
      grupo 2
      girar
      fila 2 z
      deshacer
      deshacer
      deshacer
      ver
      rehacer
      ver
    hidden: true
    out: |
      dddd
      .e..
      bbbb
      caaa

      ..ba
      ..ba
      ..ba
      ..bc

      ....
      ....
      bbbb
      caaa

      aaac
      bbbb
      ....
      ....

      ..ba
      ..ba
      ..ba
      ..bc
---

Escribe un editor de mosaicos. Parte con un tablero cuadrado lleno de puntos, y recibe órdenes:

| Orden | Qué hace |
| --- | --- |
| `pintar f c x` | pone la letra `x` en la fila `f`, columna `c`, contando desde 0 |
| `fila f x` | pone la letra en toda esa fila |
| `girar` | gira el mosaico entero hacia la derecha: la primera fila pasa a ser la última columna |
| `grupo n` | las próximas `n` órdenes, que son de las tres anteriores, cuentan como una sola |
| `deshacer` | vuelve atrás la última acción, o muestra `Nada que deshacer` |
| `rehacer` | repite la última acción deshecha, o muestra `Nada que rehacer` |
| `ver` | muestra el mosaico y una línea en blanco |

Después de deshacer, una acción nueva hace que ya no se pueda rehacer.

La idea es que el editor no sepa cómo se deshace cada cosa. Cada acción es un objeto que sabe hacerse y deshacerse:

```uml
class Editor
  - hechas: Stack<Accion>
  - deshechas: Stack<Accion>
  + aplicar(a: Accion)
  + deshacer(): boolean
  + rehacer(): boolean

interface Accion
  + hacer(m: Mosaico)
  + deshacer(m: Mosaico)

class Pintar
class Fila
class Girar
class Grupo

Editor --> "0..*" Accion
Accion <|.. Pintar
Accion <|.. Fila
Accion <|.. Girar
Accion <|.. Grupo
fila: Editor
fila: Accion
fila: Pintar Fila Girar Grupo
```

La primera línea de la entrada es el tamaño. Con esta entrada:

```text
3
pintar 0 0 a
fila 1 b
ver
girar
ver
deshacer
deshacer
ver
rehacer
ver
```

la salida es:

```output
a..
bbb
...

.ba
.b.
.b.

a..
...
...

a..
bbb
...
```

<!-- solucion -->
```java
import java.io.*;
import java.util.*;

class Mosaico {
    private char[][] letras;

    public Mosaico(int n) {
        letras = new char[n][n];
        for (char[] fila : letras) {
            for (int c = 0; c < n; c++) {
                fila[c] = '.';
            }
        }
    }

    public int tamano() {
        return letras.length;
    }

    /** Pone una letra y devuelve la que había. */
    public char poner(int f, int c, char letra) {
        char antes = letras[f][c];
        letras[f][c] = letra;
        return antes;
    }

    public void girar() {
        int n = letras.length;
        char[][] nuevo = new char[n][n];
        for (int f = 0; f < n; f++) {
            for (int c = 0; c < n; c++) {
                nuevo[c][n - 1 - f] = letras[f][c];
            }
        }
        letras = nuevo;
    }

    public void mostrar() {
        for (char[] fila : letras) {
            System.out.println(new String(fila));
        }
        System.out.println();
    }
}

interface Accion {
    void hacer(Mosaico m);

    void deshacer(Mosaico m);
}

class Pintar implements Accion {
    private int f;
    private int c;
    private char letra;
    private char antes;

    public Pintar(int f, int c, char letra) {
        this.f = f;
        this.c = c;
        this.letra = letra;
    }

    @Override
    public void hacer(Mosaico m) {
        antes = m.poner(f, c, letra);
    }

    @Override
    public void deshacer(Mosaico m) {
        m.poner(f, c, antes);
    }
}

class Fila implements Accion {
    private int f;
    private char letra;
    private char[] antes;

    public Fila(int f, char letra) {
        this.f = f;
        this.letra = letra;
    }

    @Override
    public void hacer(Mosaico m) {
        antes = new char[m.tamano()];
        for (int c = 0; c < antes.length; c++) {
            antes[c] = m.poner(f, c, letra);
        }
    }

    @Override
    public void deshacer(Mosaico m) {
        for (int c = 0; c < antes.length; c++) {
            m.poner(f, c, antes[c]);
        }
    }
}

class Girar implements Accion {
    @Override
    public void hacer(Mosaico m) {
        m.girar();
    }

    @Override
    public void deshacer(Mosaico m) {
        for (int i = 0; i < 3; i++) {
            m.girar();
        }
    }
}

class Grupo implements Accion {
    private ArrayList<Accion> acciones = new ArrayList<>();

    public void agregar(Accion a) {
        acciones.add(a);
    }

    @Override
    public void hacer(Mosaico m) {
        for (Accion a : acciones) {
            a.hacer(m);
        }
    }

    @Override
    public void deshacer(Mosaico m) {
        for (int i = acciones.size() - 1; i >= 0; i--) {
            acciones.get(i).deshacer(m);
        }
    }
}

class Editor {
    private Mosaico mosaico;
    private Stack<Accion> hechas = new Stack<>();
    private Stack<Accion> deshechas = new Stack<>();

    public Editor(Mosaico mosaico) {
        this.mosaico = mosaico;
    }

    public void aplicar(Accion a) {
        a.hacer(mosaico);
        hechas.push(a);
        deshechas.clear();
    }

    public boolean deshacer() {
        if (hechas.isEmpty()) {
            return false;
        }
        Accion a = hechas.pop();
        a.deshacer(mosaico);
        deshechas.push(a);
        return true;
    }

    public boolean rehacer() {
        if (deshechas.isEmpty()) {
            return false;
        }
        Accion a = deshechas.pop();
        a.hacer(mosaico);
        hechas.push(a);
        return true;
    }
}

public class Main {
    static Accion leer(String linea, BufferedReader lector) throws IOException {
        String[] p = linea.split(" ");
        switch (p[0]) {
            case "pintar":
                return new Pintar(Integer.parseInt(p[1]), Integer.parseInt(p[2]), p[3].charAt(0));
            case "fila":
                return new Fila(Integer.parseInt(p[1]), p[2].charAt(0));
            case "girar":
                return new Girar();
            default:
                Grupo grupo = new Grupo();
                for (int i = 0; i < Integer.parseInt(p[1]); i++) {
                    grupo.agregar(leer(lector.readLine(), lector));
                }
                return grupo;
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Mosaico mosaico = new Mosaico(Integer.parseInt(lector.readLine()));
        Editor editor = new Editor(mosaico);
        String linea = lector.readLine();
        while (linea != null) {
            if (linea.equals("ver")) {
                mosaico.mostrar();
            } else if (linea.equals("deshacer")) {
                if (!editor.deshacer()) {
                    System.out.println("Nada que deshacer");
                }
            } else if (linea.equals("rehacer")) {
                if (!editor.rehacer()) {
                    System.out.println("Nada que rehacer");
                }
            } else {
                editor.aplicar(leer(linea, lector));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
`Editor` cumple el principio abierto-cerrado de una forma muy concreta: si inventas la acción `espejo`, se podrá deshacer sin escribir ni una línea más en él. Cada acción guarda lo mínimo para volver: `Pintar`, una letra; `Fila`, una fila; y `Girar`, nada, porque tres giros a la derecha equivalen a uno a la izquierda. `Grupo` se deshace al revés, igual que te sacas primero los zapatos y después los calcetines. A este esquema se le llama **comando**.

<!-- pasos -->
1. El mosaico sabe poner una letra, y entrega la que había antes. También sabe girar.
2. Cada acción guarda lo que necesita para volver atrás: Pintar, una letra, y Fila, todas las de esa fila.
3. Un giro se deshace con tres giros más en el mismo sentido.
4. El grupo guarda sus acciones: las hace en orden y las deshace al revés.
5. El editor tiene dos pilas. Una acción nueva se hace, va a la primera y vacía la segunda.
6. Deshacer y rehacer pasan una acción de una pila a la otra.

<!-- ojo -->
Un grupo cuenta como una sola acción, también al deshacer.
