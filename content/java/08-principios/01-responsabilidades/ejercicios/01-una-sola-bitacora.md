---
title: Una sola bitácora
difficulty: facil
minutes: 15
tags:
  - Singleton
  - static
summary: Asegura que toda la expedición escriba en la misma bitácora.
hints:
  - Las tres piezas son un atributo static con la única bitácora, un constructor private y el método static obtener.
  - text: En obtener, crea la bitácora solo si el atributo todavía es null. Si creas una cada vez, las entradas anteriores se pierden.
    after: 2
  - text: El número de una entrada es su posición en la lista más 1.
    after: 3
tests:
  - in: |-
      Ana: acampamos junto al río
      Luis: llueve desde las cuatro
      leer 2
      Ana: cruzamos el puente
      cuantas
      leer 3
      leer 4
    out: |
      2. Luis: llueve desde las cuatro
      Entradas: 3
      3. Ana: cruzamos el puente
      No hay una entrada 4
  - in: |-
      cuantas
      leer 1
      Eva: aviso: el puente se cayó
      leer 1
    out: |
      Entradas: 0
      No hay una entrada 1
      1. Eva: aviso: el puente se cayó
  - in: |-
      Sol: uno
      Sol: dos
      leer 0
      leer 2
      leer 1
      leer -1
      Teo: tres
      leer 3
      cuantas
    hidden: true
    out: |
      No hay una entrada 0
      2. Sol: dos
      1. Sol: uno
      No hay una entrada -1
      3. Teo: tres
      Entradas: 3
---

En una expedición, todos escriben en la misma bitácora. `Explorador` ya está escrita, y fíjate en que no recibe la bitácora en su constructor: la pide con `Bitacora.obtener()` cada vez que va a escribir.

Escribe `Bitacora` como un Singleton:

```uml
class Bitacora
  - unica: Bitacora {static}
  - entradas: ArrayList<String>
  - Bitacora()
  + obtener(): Bitacora {static}
  + anotar(quien: String, texto: String)
  + leer(numero: int): String
  + cuantas(): int

class Explorador
  - nombre: String
  + escribir(texto: String)

Explorador ..> Bitacora : usa
fila: Explorador
fila: Bitacora
```

- `anotar` guarda la entrada numerada, como `1. Ana: acampamos junto al río`.
- `leer` devuelve la entrada de ese número, o `null` si no existe.

`Main` ya está escrito. Con esta entrada:

```text
Ana: acampamos junto al río
Luis: llueve desde las cuatro
leer 2
Ana: cruzamos el puente
cuantas
leer 3
leer 4
```

la salida es:

```output
2. Luis: llueve desde las cuatro
Entradas: 3
3. Ana: cruzamos el puente
No hay una entrada 4
```

<!-- plantilla -->
```java
import java.io.*;
import java.util.ArrayList;

class Explorador {
    private String nombre;

    public Explorador(String nombre) {
        this.nombre = nombre;
    }

    public void escribir(String texto) {
        Bitacora.obtener().anotar(nombre, texto);
    }
}

class Bitacora {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (linea != null) {
            int dosPuntos = linea.indexOf(": ");
            if (dosPuntos != -1) {
                new Explorador(linea.substring(0, dosPuntos)).escribir(linea.substring(dosPuntos + 2));
            } else if (linea.equals("cuantas")) {
                System.out.println("Entradas: " + Bitacora.obtener().cuantas());
            } else {
                int numero = Integer.parseInt(linea.split(" ")[1]);
                String entrada = Bitacora.obtener().leer(numero);
                System.out.println(entrada == null ? "No hay una entrada " + numero : entrada);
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

class Explorador {
    private String nombre;

    public Explorador(String nombre) {
        this.nombre = nombre;
    }

    public void escribir(String texto) {
        Bitacora.obtener().anotar(nombre, texto);
    }
}

class Bitacora {
    private static Bitacora unica;

    private ArrayList<String> entradas = new ArrayList<>();

    private Bitacora() {
    }

    public static Bitacora obtener() {
        if (unica == null) {
            unica = new Bitacora();
        }
        return unica;
    }

    public void anotar(String quien, String texto) {
        entradas.add((entradas.size() + 1) + ". " + quien + ": " + texto);
    }

    public String leer(int numero) {
        if (numero < 1 || numero > entradas.size()) {
            return null;
        }
        return entradas.get(numero - 1);
    }

    public int cuantas() {
        return entradas.size();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (linea != null) {
            int dosPuntos = linea.indexOf(": ");
            if (dosPuntos != -1) {
                new Explorador(linea.substring(0, dosPuntos)).escribir(linea.substring(dosPuntos + 2));
            } else if (linea.equals("cuantas")) {
                System.out.println("Entradas: " + Bitacora.obtener().cuantas());
            } else {
                int numero = Integer.parseInt(linea.split(" ")[1]);
                String entrada = Bitacora.obtener().leer(numero);
                System.out.println(entrada == null ? "No hay una entrada " + numero : entrada);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
`Main` crea un `Explorador` nuevo en cada línea y ninguno conoce a los demás, pero todos llegan al mismo objeto. El constructor vacío parece inútil, y su trabajo es justamente ser `private`: si no lo escribes, Java agrega uno que cualquiera puede usar, y ya nada garantiza que haya una sola bitácora.

<!-- pasos -->
1. Guarda la única bitácora en un atributo de la clase, y las entradas en uno del objeto.
2. Haz privado el constructor, para que nadie más pueda crear otra.
3. El método que la entrega la crea la primera vez, y después devuelve siempre la misma.
4. Anotar arma el texto con el número que sigue, quién y qué, y lo agrega.
5. Leer revisa que el número exista antes de buscarlo.

<!-- ojo -->
Las entradas se numeran desde 1, y las posiciones de la lista, desde 0.
