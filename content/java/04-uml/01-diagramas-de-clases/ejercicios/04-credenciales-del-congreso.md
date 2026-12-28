---
title: Credenciales del congreso
difficulty: media
minutes: 15
tags:
  - static
  - constantes
summary: Numera credenciales con atributos de clase tomados de un diagrama.
hints:
  - 'Los miembros subrayados son static. PREFIJO tiene un valor y está en mayúsculas: es una constante, static final.'
  - text: El número de cada credencial es el valor de emitidas después de sumarle 1 en el constructor.
    after: 2
  - text: anular debe revisar si la credencial ya estaba anulada, para no descontarla dos veces de las vigentes.
    after: 3
tests:
  - in: |-
      emitir Ana
      emitir Luis
      emitir Rosa
      anular 2
      anular 2
      anular 9
      emitir Pedro
      ver 2
      ver 4
      resumen
      fin
    out: |
      CON-001 para Ana
      CON-002 para Luis
      CON-003 para Rosa
      CON-002 anulada
      CON-002 ya estaba anulada
      No existe la credencial 9
      CON-004 para Pedro
      CON-002 Luis (anulada)
      CON-004 Pedro
      Emitidas: 4, vigentes: 3
  - in: |-
      resumen
      ver 1
      emitir Eva
      anular 1
      resumen
      fin
    out: |
      Emitidas: 0, vigentes: 0
      No existe la credencial 1
      CON-001 para Eva
      CON-001 anulada
      Emitidas: 1, vigentes: 0
  - in: |-
      emitir A
      emitir B
      emitir C
      emitir D
      emitir E
      emitir F
      emitir G
      emitir H
      emitir I
      emitir J
      anular 10
      anular 1
      anular 10
      ver 10
      ver 0
      resumen
      fin
    hidden: true
    out: |
      CON-001 para A
      CON-002 para B
      CON-003 para C
      CON-004 para D
      CON-005 para E
      CON-006 para F
      CON-007 para G
      CON-008 para H
      CON-009 para I
      CON-010 para J
      CON-010 anulada
      CON-001 anulada
      CON-010 ya estaba anulada
      CON-010 J (anulada)
      No existe la credencial 0
      Emitidas: 10, vigentes: 8
---

Un congreso entrega credenciales numeradas. Escribe la clase `Credencial` de este diagrama:

```uml
class Credencial
  - PREFIJO: String = "CON-" {static}
  - emitidas: int {static}
  - anuladas: int {static}
  - codigo: String
  - nombre: String
  - anulada: boolean
  + Credencial(nombre: String)
  + anular(): boolean
  + getCodigo(): String
  + toString(): String
  + getEmitidas(): int {static}
  + getVigentes(): int {static}
```

- Cada credencial nueva recibe el código que sigue: `CON-001`, `CON-002` y así, siempre con tres dígitos.
- `anular` devuelve `false` si ya estaba anulada. El código no se vuelve a usar.
- `getEmitidas` cuenta todas las que se han creado, y `getVigentes` las que no están anuladas.
- `toString` devuelve el código y el nombre, y agrega `(anulada)` si corresponde.

`Main` ya está escrito, guarda las credenciales en una lista y lee órdenes hasta `fin`. Con esta entrada:

```text
emitir Ana
emitir Luis
emitir Rosa
anular 2
anular 2
anular 9
emitir Pedro
ver 2
ver 4
resumen
fin
```

la salida es:

```output
CON-001 para Ana
CON-002 para Luis
CON-003 para Rosa
CON-002 anulada
CON-002 ya estaba anulada
No existe la credencial 9
CON-004 para Pedro
CON-002 Luis (anulada)
CON-004 Pedro
Emitidas: 4, vigentes: 3
```

<!-- plantilla -->
```java
import java.io.*;
import java.util.ArrayList;

class Credencial {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        ArrayList<Credencial> lista = new ArrayList<>();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("emitir")) {
                Credencial c = new Credencial(p[1]);
                lista.add(c);
                System.out.println(c.getCodigo() + " para " + p[1]);
            } else if (p[0].equals("resumen")) {
                System.out.println("Emitidas: " + Credencial.getEmitidas() + ", vigentes: " + Credencial.getVigentes());
            } else {
                int n = Integer.parseInt(p[1]);
                if (n < 1 || n > lista.size()) {
                    System.out.println("No existe la credencial " + n);
                } else if (p[0].equals("ver")) {
                    System.out.println(lista.get(n - 1));
                } else {
                    Credencial c = lista.get(n - 1);
                    System.out.println(c.getCodigo() + (c.anular() ? " anulada" : " ya estaba anulada"));
                }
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

class Credencial {
    private static final String PREFIJO = "CON-";
    private static int emitidas;
    private static int anuladas;
    private String codigo;
    private String nombre;
    private boolean anulada;

    public Credencial(String nombre) {
        emitidas++;
        this.codigo = PREFIJO + String.format("%03d", emitidas);
        this.nombre = nombre;
    }

    public boolean anular() {
        if (anulada) {
            return false;
        }
        anulada = true;
        anuladas++;
        return true;
    }

    public String getCodigo() {
        return codigo;
    }

    @Override
    public String toString() {
        return codigo + " " + nombre + (anulada ? " (anulada)" : "");
    }

    public static int getEmitidas() {
        return emitidas;
    }

    public static int getVigentes() {
        return emitidas - anuladas;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        ArrayList<Credencial> lista = new ArrayList<>();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("emitir")) {
                Credencial c = new Credencial(p[1]);
                lista.add(c);
                System.out.println(c.getCodigo() + " para " + p[1]);
            } else if (p[0].equals("resumen")) {
                System.out.println("Emitidas: " + Credencial.getEmitidas() + ", vigentes: " + Credencial.getVigentes());
            } else {
                int n = Integer.parseInt(p[1]);
                if (n < 1 || n > lista.size()) {
                    System.out.println("No existe la credencial " + n);
                } else if (p[0].equals("ver")) {
                    System.out.println(lista.get(n - 1));
                } else {
                    Credencial c = lista.get(n - 1);
                    System.out.println(c.getCodigo() + (c.anular() ? " anulada" : " ya estaba anulada"));
                }
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
`anulada` y `anuladas` se parecen y son cosas distintas: la primera es un dato de cada credencial y la segunda un contador de la clase, por eso solo una va subrayada en el diagrama. Los métodos `getEmitidas` y `getVigentes` son `static` porque la pregunta no es sobre una credencial, y `Main` los llama con el nombre de la clase. Las vigentes no necesitan su propio contador: se calculan con los otros dos y así nunca quedan desfasadas.

<!-- pasos -->
1. Copia el diagrama y fíjate en lo que es de la clase: el prefijo y las dos cuentas.
2. Al crear una credencial, aumenta las emitidas y usa ese número para el código, con tres dígitos.
3. Al anular, si ya lo estaba, responde que no. Si no, márcala y aumenta las anuladas.
4. Las vigentes son las emitidas menos las anuladas.
5. El texto agrega la marca solo cuando corresponde.

<!-- ojo -->
El código de una anulada no se vuelve a usar, así que las emitidas nunca bajan.
