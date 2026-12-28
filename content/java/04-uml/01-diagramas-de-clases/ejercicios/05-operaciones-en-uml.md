---
title: Operaciones en UML
difficulty: media
minutes: 20
tags:
  - texto
  - clases
summary: Traduce la primera línea de un método de Java a la notación de UML.
hints:
  - 'Separa la línea en dos con indexOf("("): antes está la visibilidad, el tipo y el nombre, y adentro los parámetros.'
  - text: Un constructor tiene una palabra menos antes del paréntesis, porque no tiene tipo. Fíjate en cuántas quedan sin contar static.
    after: 2
  - text: Si no hay parámetros, el texto entre paréntesis está vacío. Revísalo antes de separarlo con split(", ").
    after: 3
tests:
  - in: |-
      public void llenar(int ml)
      public boolean servir(int ml)
      private double promedio(int desde, int hasta)
      public Cafetera(int agua)
      public static int getFabricadas()
      public String getNombre()
      protected void avisar(String texto, boolean urgente, int veces)
    out: |
      + llenar(ml: int)
      + servir(ml: int): boolean
      - promedio(desde: int, hasta: int): double
      + Cafetera(agua: int)
      + getFabricadas(): int {static}
      + getNombre(): String
      # avisar(texto: String, urgente: boolean, veces: int)
  - in: |-
      public Taza()
      private static void limpiar()
      public ArrayList<String> buscar(String texto)
    out: |
      + Taza()
      - limpiar() {static}
      + buscar(texto: String): ArrayList<String>
  - in: |-
      public static void main(String[] args)
      private int[] contar(int[] notas, int minimo)
      protected static double redondear(double x)
      private Reloj(int h, int m, int s)
      public void voidear()
    hidden: true
    out: |
      + main(args: String[]) {static}
      - contar(notas: int[], minimo: int): int[]
      # redondear(x: double): double {static}
      - Reloj(h: int, m: int, s: int)
      + voidear()
---

Lee la primera línea de varios métodos de Java, una por línea y hasta que se acabe la entrada, y muestra cada una como operación de un diagrama. Escribe para eso una clase `Operacion`:

```uml
class Operacion
  - visibilidad: String
  - esStatic: boolean
  - tipo: String
  - nombre: String
  - parametros: String
  + Operacion(linea: String)
  + toString(): String
```

- El constructor recibe la línea y saca de ella todos los datos.
- `toString` entrega la operación en UML: el símbolo, el nombre, los parámetros como `nombre: tipo` y al final lo que devuelve.
- Si el método es `void` o es un constructor, no se escribe el tipo.
- Si es `static`, termina en ` {static}`.

Con esta entrada:

```text
public void llenar(int ml)
public boolean servir(int ml)
private double promedio(int desde, int hasta)
public Cafetera(int agua)
public static int getFabricadas()
public String getNombre()
protected void avisar(String texto, boolean urgente, int veces)
```

la salida es:

```output
+ llenar(ml: int)
+ servir(ml: int): boolean
- promedio(desde: int, hasta: int): double
+ Cafetera(agua: int)
+ getFabricadas(): int {static}
+ getNombre(): String
# avisar(texto: String, urgente: boolean, veces: int)
```

Los parámetros están separados por una coma y un espacio, y ningún tipo tiene espacios.

<!-- plantilla -->
```java
import java.io.*;

class Operacion {

    public Operacion(String linea) {

    }

    @Override
    public String toString() {
        return "";
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (linea != null) {
            System.out.println(new Operacion(linea));
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Operacion {
    private String visibilidad;
    private boolean esStatic;
    private String tipo;
    private String nombre;
    private String parametros;

    public Operacion(String linea) {
        int abre = linea.indexOf("(");
        String antes = linea.substring(0, abre);
        String entre = linea.substring(abre + 1, linea.indexOf(")"));

        esStatic = antes.contains(" static ");
        String[] p = antes.replace(" static ", " ").split(" ");
        visibilidad = p[0];
        nombre = p[p.length - 1];
        tipo = p.length == 3 ? p[1] : "void";

        parametros = "";
        if (!entre.isEmpty()) {
            for (String uno : entre.split(", ")) {
                String[] par = uno.split(" ");
                if (!parametros.isEmpty()) {
                    parametros += ", ";
                }
                parametros += par[1] + ": " + par[0];
            }
        }
    }

    private String simbolo() {
        if (visibilidad.equals("public")) {
            return "+";
        }
        return visibilidad.equals("private") ? "-" : "#";
    }

    @Override
    public String toString() {
        String texto = simbolo() + " " + nombre + "(" + parametros + ")";
        if (!tipo.equals("void")) {
            texto += ": " + tipo;
        }
        return texto + (esStatic ? " {static}" : "");
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (linea != null) {
            System.out.println(new Operacion(linea));
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
El constructor hace todo el trabajo de entender el texto y `toString` solo arma la respuesta. Al sacar `static` de la línea antes de separarla, quedan tres palabras en un método y dos en un constructor, y con eso se distinguen. Revisar `isEmpty()` antes de `split` es necesario: separar un texto vacío entrega un arreglo con un elemento vacío, no un arreglo sin elementos, y `par[1]` se saldría del arreglo.

<!-- pasos -->
1. Separa la línea en dos: lo que va antes del paréntesis y lo que va adentro.
2. En la primera parte, anota si es static y saca esa palabra.
3. De las que quedan, la primera es la visibilidad y la última, el nombre. Si hay otra en medio, es el tipo.
4. Si adentro hay algo, córtalo en parámetros y da vuelta cada uno.
5. Al mostrar, escribe el tipo solo si el método devuelve algo.

<!-- ojo -->
Un constructor no trae tipo, y hay métodos sin nada entre los paréntesis.
