---
title: La etiqueta de un atributo
difficulty: facil
minutes: 12
tags:
  - visibilidad
  - texto
summary: Traduce declaraciones de atributos de Java a la notación de UML.
hints:
  - Quita el punto y coma y separa la línea con split(" "). El nombre es la última palabra y el tipo la anterior.
  - text: 'La visibilidad es siempre la primera palabra: public es +, private es - y protected es #.'
    after: 2
  - text: 'Para saber si es static no importa la posición: basta preguntar si la línea contiene la palabra static entre espacios.'
    after: 3
tests:
  - in: |-
      private int edad;
      public String nombre;
      protected double saldo;
      private static int creados;
      private static final int LIMITE;
      private ArrayList<String> notas;
    out: |
      - edad: int
      + nombre: String
      # saldo: double
      - creados: int {static}
      - LIMITE: int {static}
      - notas: ArrayList<String>
  - in: |-
      public static boolean abierto;
      protected final char letra;
    out: |
      + abierto: boolean {static}
      # letra: char
  - in: |-
      private final String codigo;
      private int estatica;
      protected static HashMap<String,Integer> tabla;
      public int[] cuenta;
    hidden: true
    out: |
      - codigo: String
      - estatica: int
      # tabla: HashMap<String,Integer> {static}
      + cuenta: int[]
---

Lee declaraciones de atributos de Java, una por línea y hasta que se acabe la entrada, y muestra cada una como se escribe en un diagrama de clases.

- El símbolo de la visibilidad va primero: `+` para `public`, `-` para `private` y `#` para `protected`.
- Después va el nombre, dos puntos y el tipo.
- Un texto no se puede subrayar, así que los atributos `static` terminan en ` {static}`.
- `final` no se muestra.

Con esta entrada:

```text
private int edad;
public String nombre;
protected double saldo;
private static int creados;
private static final int LIMITE;
private ArrayList<String> notas;
```

la salida es:

```output
- edad: int
+ nombre: String
# saldo: double
- creados: int {static}
- LIMITE: int {static}
- notas: ArrayList<String>
```

Las palabras de cada línea están separadas por un espacio, y los tipos no tienen espacios.

<!-- solucion -->
```java
import java.io.*;

public class Main {
    static String simbolo(String visibilidad) {
        if (visibilidad.equals("public")) {
            return "+";
        }
        return visibilidad.equals("private") ? "-" : "#";
    }

    static String enUml(String linea) {
        String[] p = linea.replace(";", "").split(" ");
        String nombre = p[p.length - 1];
        String tipo = p[p.length - 2];
        String texto = simbolo(p[0]) + " " + nombre + ": " + tipo;
        if (linea.contains(" static ")) {
            texto += " {static}";
        }
        return texto;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (linea != null) {
            System.out.println(enUml(linea));
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Contar desde el final evita preocuparse de cuántos modificadores hay: con `static`, con `final` o con los dos, el nombre es siempre la última palabra y el tipo la penúltima. Los espacios en `contains(" static ")` importan, porque sin ellos un atributo llamado `estatica` también calzaría.

<!-- pasos -->
1. Saca el punto y coma y corta la línea en palabras.
2. La primera palabra da el símbolo.
3. El nombre es la última y el tipo, la penúltima.
4. Arma el símbolo, el nombre, los dos puntos y el tipo.
5. Si la línea trae static, agrega la marca al final.

<!-- ojo -->
static y final pueden venir o no. Por eso conviene contar las palabras desde el final.
