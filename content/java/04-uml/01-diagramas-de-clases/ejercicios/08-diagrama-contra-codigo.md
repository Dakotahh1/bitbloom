---
title: El diagrama contra el código
difficulty: dificil
minutes: 35
tags:
  - LinkedHashMap
  - texto
summary: Compara un diagrama con el código de la clase y muestra en qué no calzan.
hints:
  - Dos miembros son el mismo si tienen el mismo nombre y, en los métodos, los mismos tipos de parámetros. Con eso arma una clave de texto.
  - text: Guarda los del diagrama y los del código en dos LinkedHashMap de clave a miembro. Recorre el primero buscando cada clave en el segundo.
    after: 2
  - text: 'Para comparar sin que importen los nombres de los parámetros, escribe un método que los quite: + servir(ml: int): boolean pasa a + servir(int): boolean.'
    after: 3
tests:
  - in: |-
      - agua: int
      - marca: String
      + llenar(ml: int)
      + servir(ml: int): boolean
      + getAgua(): int
      ---
      private double agua;
      public void llenar(int mililitros)
      public boolean servir()
      private int getAgua()
      private String marca;
    out: |
      Distinto: - agua: int / - agua: double
      Falta en el código: + servir(ml: int): boolean
      Distinto: + getAgua(): int / - getAgua(): int
      Falta en el diagrama: + servir(): boolean
  - in: |-
      - total: int {static}
      + sumar(a: int, b: int): int
      ---
      public int sumar(int x, int y)
      private static int total;
    out: |
      El código calza con el diagrama
  - in: |-
      ---
      public void a()
    out: |
      Falta en el diagrama: + a()
  - in: |-
      - total: int
      + sumar(a: int, b: int): int
      + sumar(a: int, b: double): int
      + Suma(inicial: int)
      ---
      private static int total;
      public int sumar(double a, int b)
      public double sumar(int b, double a)
      public Suma(int n)
      public void limpiar()
    hidden: true
    out: |
      Distinto: - total: int / - total: int {static}
      Falta en el código: + sumar(a: int, b: int): int
      Distinto: + sumar(a: int, b: double): int / + sumar(b: int, a: double): double
      Falta en el diagrama: + sumar(a: double, b: int): int
      Falta en el diagrama: + limpiar()
  - in: |-
      + f(x: int)
      ---
    hidden: true
    out: |
      Falta en el código: + f(x: int)
---

Un diagrama y su código deberían decir lo mismo, pero con el tiempo se separan. Escribe un programa que encuentre las diferencias.

La entrada trae los miembros del diagrama en UML, una línea con `---` y los miembros del código en Java. Con esta entrada:

```text
- agua: int
- marca: String
+ llenar(ml: int)
+ servir(ml: int): boolean
+ getAgua(): int
---
private double agua;
public void llenar(int mililitros)
public boolean servir()
private int getAgua()
private String marca;
```

la salida es:

```output
Distinto: - agua: int / - agua: double
Falta en el código: + servir(ml: int): boolean
Distinto: + getAgua(): int / - getAgua(): int
Falta en el diagrama: + servir(): boolean
```

- Un miembro del diagrama y uno del código son **el mismo** si tienen el mismo nombre y, si son métodos, los mismos tipos de parámetros en el mismo orden. Los nombres de los parámetros no importan.
- Si son el mismo pero cambia la visibilidad, el tipo o si es `static`, muestra `Distinto:` con la versión del diagrama y la del código, separadas por ` / `.
- Primero muestra las diferencias siguiendo el orden del diagrama. Después, los miembros del código que el diagrama no tiene.
- Si no hay ninguna diferencia, muestra `El código calza con el diagrama`.

`Traductor.enUml(linea)` ya está escrito y entrega en UML una declaración de Java, de atributo o de método.

<!-- plantilla -->
```java
import java.io.*;
import java.util.LinkedHashMap;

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

    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.LinkedHashMap;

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
    /** El miembro sin los nombres de sus parámetros. */
    static String sinNombres(String uml) {
        int abre = uml.indexOf("(");
        if (abre == -1) {
            return uml;
        }
        int cierra = uml.indexOf(")");
        String tipos = "";
        if (cierra > abre + 1) {
            for (String par : uml.substring(abre + 1, cierra).split(", ")) {
                tipos += (tipos.isEmpty() ? "" : ", ") + par.split(": ")[1];
            }
        }
        return uml.substring(0, abre + 1) + tipos + uml.substring(cierra);
    }

    /** El nombre del miembro y, si es un método, sus tipos de parámetros. */
    static String clave(String uml) {
        String s = sinNombres(uml).substring(2);
        int cierra = s.indexOf(")");
        return cierra == -1 ? s.substring(0, s.indexOf(":")) : s.substring(0, cierra + 1);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        LinkedHashMap<String, String> diagrama = new LinkedHashMap<>();
        LinkedHashMap<String, String> codigo = new LinkedHashMap<>();
        String linea = lector.readLine();
        while (!linea.equals("---")) {
            diagrama.put(clave(linea), linea);
            linea = lector.readLine();
        }
        linea = lector.readLine();
        while (linea != null) {
            String uml = Traductor.enUml(linea);
            codigo.put(clave(uml), uml);
            linea = lector.readLine();
        }

        int diferencias = 0;
        for (String k : diagrama.keySet()) {
            String a = diagrama.get(k);
            String b = codigo.get(k);
            if (b == null) {
                System.out.println("Falta en el código: " + a);
                diferencias++;
            } else if (!sinNombres(a).equals(sinNombres(b))) {
                System.out.println("Distinto: " + a + " / " + b);
                diferencias++;
            }
        }
        for (String k : codigo.keySet()) {
            if (!diagrama.containsKey(k)) {
                System.out.println("Falta en el diagrama: " + codigo.get(k));
                diferencias++;
            }
        }
        if (diferencias == 0) {
            System.out.println("El código calza con el diagrama");
        }
    }
}
```

<!-- explicacion -->
La clave es lo mismo que usa Java para decidir si dos métodos sobrecargados son distintos: el nombre y los tipos de los parámetros, sin contar el tipo que devuelve. Por eso `servir(int)` y `servir()` no se comparan entre sí, y uno falta en cada lado. Un `LinkedHashMap` encuentra rápido por clave y además conserva el orden de llegada, que es el que pide la salida.

<!-- pasos -->
1. Cada miembro necesita una clave: su nombre y, si es un método, los tipos de sus parámetros.
2. Traduce los del código y guárdalos por su clave en un mapa que respete el orden de llegada.
3. Recorre los del diagrama. Si su clave no está en el mapa, falta en el código.
4. Si está, compara los dos sin los nombres de los parámetros. Si algo cambia, es distinto.
5. Saca del mapa los que ya viste. Los que quedan faltan en el diagrama.

<!-- ojo -->
Dos métodos con el mismo nombre y otros tipos de parámetros son miembros diferentes.
