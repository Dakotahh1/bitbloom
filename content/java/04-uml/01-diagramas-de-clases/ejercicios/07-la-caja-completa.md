---
title: La caja completa
difficulty: dificil
minutes: 30
tags:
  - texto
  - ArrayList
summary: Dibuja con caracteres la caja de una clase a partir de sus declaraciones en Java.
hints:
  - Guarda los atributos y las operaciones, ya traducidos, en dos listas. Una declaración con paréntesis es una operación.
  - text: El ancho interior es el largo de la línea más larga, contando también el nombre de la clase. Calcúlalo antes de dibujar nada.
    after: 2
  - text: Un método que rellena un texto con espacios hasta cierto ancho sirve para todas las líneas de miembros.
    after: 3
tests:
  - in: |-
      class Cafetera
      private int agua;
      private static int fabricadas;
      public Cafetera(int agua)
      public void llenar(int ml)
      public boolean servir(int ml)
    out: |
      +----------------------------+
      |          Cafetera          |
      +----------------------------+
      | - agua: int                |
      | - fabricadas: int {static} |
      +----------------------------+
      | + Cafetera(agua: int)      |
      | + llenar(ml: int)          |
      | + servir(ml: int): boolean |
      +----------------------------+
  - in: |-
      class Reloj
      public void avanzar()
      private int minutos;
      private void ajustar()
    out: |
      +----------------+
      |     Reloj      |
      +----------------+
      | - minutos: int |
      +----------------+
      | + avanzar()    |
      | - ajustar()    |
      +----------------+
  - in: class Taza
    out: |
      +------+
      | Taza |
      +------+
      +------+
      +------+
  - in: |-
      class TableroDePuntajes
      protected int[] p;
      public static final int X;
    hidden: true
    out: |
      +-------------------+
      | TableroDePuntajes |
      +-------------------+
      | # p: int[]        |
      | + X: int {static} |
      +-------------------+
      +-------------------+
  - in: |-
      class A
      public void hacerAlgoMuyLargo(String conUnTexto, int yUnNumero)
      public A()
    hidden: true
    out: |
      +---------------------------------------------------------+
      |                            A                            |
      +---------------------------------------------------------+
      +---------------------------------------------------------+
      | + hacerAlgoMuyLargo(conUnTexto: String, yUnNumero: int) |
      | + A()                                                   |
      +---------------------------------------------------------+
---

Lee el nombre de una clase y después sus declaraciones, una por línea y hasta que se acabe la entrada. Dibuja la caja completa de su diagrama. Con esta entrada:

```text
class Cafetera
private int agua;
private static int fabricadas;
public Cafetera(int agua)
public void llenar(int ml)
public boolean servir(int ml)
```

la salida es:

```output
+----------------------------+
|          Cafetera          |
+----------------------------+
| - agua: int                |
| - fabricadas: int {static} |
+----------------------------+
| + Cafetera(agua: int)      |
| + llenar(ml: int)          |
| + servir(ml: int): boolean |
+----------------------------+
```

- Las declaraciones pueden venir mezcladas: los atributos van siempre al medio y las operaciones abajo, cada grupo en el orden en que se leyó. Un atributo termina en punto y coma y un método trae paréntesis.
- La caja mide lo justo: entre el borde y la línea más larga queda un espacio a cada lado.
- El nombre va centrado. Si no se puede centrar exacto, el espacio que sobra queda a la derecha.
- Una parte sin miembros queda vacía, sin líneas entre sus bordes.

`Traductor` ya está escrita, y es la unión de lo que hiciste en los ejercicios anteriores: `Traductor.enUml(linea)` recibe una declaración, de atributo o de método, y la entrega en UML. Escribe la clase `Caja`:

```uml
class Caja
  - nombre: String
  - atributos: ArrayList<String>
  - operaciones: ArrayList<String>
  + Caja(nombre: String)
  + agregar(declaracion: String)
  + toString(): String

class Traductor
  + enUml(linea: String): String {static}

Caja ..> Traductor : usa
```

<!-- plantilla -->
```java
import java.io.*;
import java.util.ArrayList;

class Caja {

    public Caja(String nombre) {

    }

    public void agregar(String declaracion) {

    }

    @Override
    public String toString() {
        return "";
    }
}

class Traductor {
    private static String simbolo(String visibilidad) {
        if (visibilidad.equals("public")) {
            return "+";
        }
        return visibilidad.equals("private") ? "-" : "#";
    }

    public static String enUml(String linea) {
        String marca = linea.contains(" static ") ? " {static}" : "";
        linea = linea.replace(";", "").replace(" static ", " ").replace(" final ", " ");
        int abre = linea.indexOf("(");
        String[] p = (abre == -1 ? linea : linea.substring(0, abre)).split(" ");
        String texto = simbolo(p[0]) + " " + p[p.length - 1];
        if (abre != -1) {
            texto += "(" + parametros(linea.substring(abre + 1, linea.indexOf(")"))) + ")";
        }
        if (p.length == 3 && !p[1].equals("void")) {
            texto += ": " + p[1];
        }
        return texto + marca;
    }

    private static String parametros(String entre) {
        String texto = "";
        if (!entre.isEmpty()) {
            for (String uno : entre.split(", ")) {
                String[] par = uno.split(" ");
                texto += (texto.isEmpty() ? "" : ", ") + par[1] + ": " + par[0];
            }
        }
        return texto;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Caja caja = new Caja(lector.readLine().split(" ")[1]);
        String linea = lector.readLine();
        while (linea != null) {
            caja.agregar(linea);
            linea = lector.readLine();
        }
        System.out.println(caja);
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.ArrayList;

class Caja {
    private String nombre;
    private ArrayList<String> atributos = new ArrayList<>();
    private ArrayList<String> operaciones = new ArrayList<>();

    public Caja(String nombre) {
        this.nombre = nombre;
    }

    public void agregar(String declaracion) {
        String texto = Traductor.enUml(declaracion);
        if (declaracion.contains("(")) {
            operaciones.add(texto);
        } else {
            atributos.add(texto);
        }
    }

    private static String repetir(String s, int veces) {
        String texto = "";
        for (int i = 0; i < veces; i++) {
            texto += s;
        }
        return texto;
    }

    private int ancho() {
        int ancho = nombre.length();
        for (String a : atributos) {
            ancho = Math.max(ancho, a.length());
        }
        for (String o : operaciones) {
            ancho = Math.max(ancho, o.length());
        }
        return ancho;
    }

    private static String fila(String texto, int ancho) {
        return "| " + texto + repetir(" ", ancho - texto.length()) + " |\n";
    }

    @Override
    public String toString() {
        int ancho = ancho();
        String borde = "+" + repetir("-", ancho + 2) + "+";
        String margen = repetir(" ", (ancho - nombre.length()) / 2);
        String dibujo = borde + "\n" + fila(margen + nombre, ancho) + borde + "\n";
        for (String a : atributos) {
            dibujo += fila(a, ancho);
        }
        dibujo += borde + "\n";
        for (String o : operaciones) {
            dibujo += fila(o, ancho);
        }
        return dibujo + borde;
    }
}

class Traductor {
    private static String simbolo(String visibilidad) {
        if (visibilidad.equals("public")) {
            return "+";
        }
        return visibilidad.equals("private") ? "-" : "#";
    }

    public static String enUml(String linea) {
        String marca = linea.contains(" static ") ? " {static}" : "";
        linea = linea.replace(";", "").replace(" static ", " ").replace(" final ", " ");
        int abre = linea.indexOf("(");
        String[] p = (abre == -1 ? linea : linea.substring(0, abre)).split(" ");
        String texto = simbolo(p[0]) + " " + p[p.length - 1];
        if (abre != -1) {
            texto += "(" + parametros(linea.substring(abre + 1, linea.indexOf(")"))) + ")";
        }
        if (p.length == 3 && !p[1].equals("void")) {
            texto += ": " + p[1];
        }
        return texto + marca;
    }

    private static String parametros(String entre) {
        String texto = "";
        if (!entre.isEmpty()) {
            for (String uno : entre.split(", ")) {
                String[] par = uno.split(" ");
                texto += (texto.isEmpty() ? "" : ", ") + par[1] + ": " + par[0];
            }
        }
        return texto;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Caja caja = new Caja(lector.readLine().split(" ")[1]);
        String linea = lector.readLine();
        while (linea != null) {
            caja.agregar(linea);
            linea = lector.readLine();
        }
        System.out.println(caja);
    }
}
```

<!-- explicacion -->
El ancho depende de todas las líneas, así que no se puede dibujar mientras se lee: primero se guarda todo y después se dibuja. `Caja` usa a `Traductor` sin guardarlo en un atributo, y por eso el diagrama las une con una flecha punteada. `(ancho - nombre.length()) / 2` es una división entera, que descarta la mitad que sobra, y `fila` completa lo que falte a la derecha.

<!-- pasos -->
1. Al agregar, traduce la declaración. Si trae paréntesis va con las operaciones, y si no, con los atributos.
2. El ancho es el de la línea más larga, contando también el nombre.
3. Escribe un método que repita un signo y otro que arme una fila, rellenando con espacios.
4. Para centrar el nombre, reparte los espacios que sobran: la mitad va adelante.
5. Arma la caja en orden: borde, nombre, borde, atributos, borde, operaciones y borde.

<!-- ojo -->
El nombre de la clase puede ser más largo que todos sus miembros.

<!-- pregunta -->
```quiz
question: La línea más larga tiene 14 letras. ¿Cuántos guiones lleva el borde, sin contar los signos más?
options:
  - "14"
  - "16"
  - "18"
answer: 1
explain: Hay un espacio a cada lado del texto.
```
