---
title: Idiomas secretos
difficulty: facil
minutes: 20
tags:
  - abierto-cerrado
  - interface
summary: Agrega idiomas a un traductor sin modificarlo.
hints:
  - Cada idioma es una clase que implementa Idioma y recorre la palabra letra por letra con charAt.
  - text: Para saber si una letra es vocal, "aeiou".indexOf(letra) devuelve -1 cuando no lo es.
    after: 2
  - text: En jerigonza se copia siempre la letra, y si es vocal se agregan además una p y la misma vocal.
    after: 3
tests:
  - in: |-
      jerigonza hola amigo
      reves la luna
      soloe la mar estaba serena
      gritos buen dia
      marciano hola
    out: |
      hopolapa apamipigopo
      al anul
      le mer estebe serene
      BUEN! DIA!
      No conozco el idioma marciano
  - in: |-
      soloi una mosca parada en la pared
      reves anita lava la tina
    out: |
      ini misci piridi in li pirid
      atina aval al anit
  - in: |-
      jerigonza y
      jerigonza tren aereo
      soloe y tu
      soloi murcielago
      reves a
      reves reconocer
      gritos ya
    hidden: true
    out: |
      y
      trepen apaeperepeopo
      y te
      mirciiligi
      a
      reconocer
      YA!
---

`Traductor` traduce frases a idiomas de juguete. Está terminado y **cerrado**: no lo modifiques. Pero también está abierto, porque acepta cualquier `Idioma`. Escribe tres:

```uml
class Traductor
  + agregar(nombre: String, i: Idioma)
  + traducir(nombre: String, frase: String): String

interface Idioma
  + traducir(palabra: String): String

class AlReves
class Jerigonza
class UnaVocal

Traductor --> "0..*" Idioma
Idioma <|.. AlReves
Idioma <|.. Jerigonza
Idioma <|.. UnaVocal
fila: Traductor
fila: Idioma
fila: AlReves Jerigonza UnaVocal
```

- `AlReves` da vuelta la palabra: `luna` es `anul`.
- `Jerigonza` agrega después de cada vocal una `p` y la misma vocal: `hola` es `hopolapa`.
- `UnaVocal` recibe una vocal en el constructor y cambia todas las demás por ella: con la `e`, `estaba` es `estebe`.

Las palabras vienen en minúsculas y sin tildes. `Main` ya está escrito, y agrega un cuarto idioma con una lambda. Con esta entrada:

```text
jerigonza hola amigo
reves la luna
soloe la mar estaba serena
gritos buen dia
marciano hola
```

la salida es:

```output
hopolapa apamipigopo
al anul
le mer estebe serene
BUEN! DIA!
No conozco el idioma marciano
```

<!-- plantilla -->
```java
import java.io.*;
import java.util.HashMap;

interface Idioma {
    String traducir(String palabra);
}

/** Cerrada: no hace falta modificarla para agregar un idioma. */
class Traductor {
    private HashMap<String, Idioma> idiomas = new HashMap<>();

    public void agregar(String nombre, Idioma idioma) {
        idiomas.put(nombre, idioma);
    }

    /** Traduce la frase palabra por palabra, o devuelve null si no conoce el idioma. */
    public String traducir(String nombre, String frase) {
        Idioma idioma = idiomas.get(nombre);
        if (idioma == null) {
            return null;
        }
        String resultado = "";
        for (String palabra : frase.split(" ")) {
            resultado += (resultado.isEmpty() ? "" : " ") + idioma.traducir(palabra);
        }
        return resultado;
    }
}

class AlReves {

}

class Jerigonza {

}

class UnaVocal {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Traductor traductor = new Traductor();
        traductor.agregar("reves", new AlReves());
        traductor.agregar("jerigonza", new Jerigonza());
        traductor.agregar("soloe", new UnaVocal('e'));
        traductor.agregar("soloi", new UnaVocal('i'));
        traductor.agregar("gritos", palabra -> palabra.toUpperCase() + "!");
        String linea = lector.readLine();
        while (linea != null) {
            int espacio = linea.indexOf(' ');
            String nombre = linea.substring(0, espacio);
            String resultado = traductor.traducir(nombre, linea.substring(espacio + 1));
            System.out.println(resultado == null ? "No conozco el idioma " + nombre : resultado);
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.HashMap;

interface Idioma {
    String traducir(String palabra);
}

/** Cerrada: no hace falta modificarla para agregar un idioma. */
class Traductor {
    private HashMap<String, Idioma> idiomas = new HashMap<>();

    public void agregar(String nombre, Idioma idioma) {
        idiomas.put(nombre, idioma);
    }

    /** Traduce la frase palabra por palabra, o devuelve null si no conoce el idioma. */
    public String traducir(String nombre, String frase) {
        Idioma idioma = idiomas.get(nombre);
        if (idioma == null) {
            return null;
        }
        String resultado = "";
        for (String palabra : frase.split(" ")) {
            resultado += (resultado.isEmpty() ? "" : " ") + idioma.traducir(palabra);
        }
        return resultado;
    }
}

class AlReves implements Idioma {
    @Override
    public String traducir(String palabra) {
        String resultado = "";
        for (int i = 0; i < palabra.length(); i++) {
            resultado = palabra.charAt(i) + resultado;
        }
        return resultado;
    }
}

class Jerigonza implements Idioma {
    @Override
    public String traducir(String palabra) {
        String resultado = "";
        for (int i = 0; i < palabra.length(); i++) {
            char letra = palabra.charAt(i);
            resultado += letra;
            if ("aeiou".indexOf(letra) != -1) {
                resultado += "p" + letra;
            }
        }
        return resultado;
    }
}

class UnaVocal implements Idioma {
    private char vocal;

    public UnaVocal(char vocal) {
        this.vocal = vocal;
    }

    @Override
    public String traducir(String palabra) {
        String resultado = "";
        for (int i = 0; i < palabra.length(); i++) {
            char letra = palabra.charAt(i);
            resultado += "aeiou".indexOf(letra) == -1 ? letra : vocal;
        }
        return resultado;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Traductor traductor = new Traductor();
        traductor.agregar("reves", new AlReves());
        traductor.agregar("jerigonza", new Jerigonza());
        traductor.agregar("soloe", new UnaVocal('e'));
        traductor.agregar("soloi", new UnaVocal('i'));
        traductor.agregar("gritos", palabra -> palabra.toUpperCase() + "!");
        String linea = lector.readLine();
        while (linea != null) {
            int espacio = linea.indexOf(' ');
            String nombre = linea.substring(0, espacio);
            String resultado = traductor.traducir(nombre, linea.substring(espacio + 1));
            System.out.println(resultado == null ? "No conozco el idioma " + nombre : resultado);
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Cuatro idiomas y ningún cambio en `Traductor`. Lo que se repite, separar la frase en palabras y volver a unirla, está una sola vez ahí, y cada idioma se preocupa solo de una palabra. `soloe` y `soloi` son dos objetos de la misma clase: no toda variación necesita una clase nueva, a veces basta un atributo.

<!-- pasos -->
1. Las tres clases cumplen la misma interfaz: reciben una palabra y entregan otra.
2. Para dar vuelta la palabra, pon cada letra delante de lo que llevas.
3. En jerigonza, copia cada letra y, si es una vocal, agrega la p y la misma vocal.
4. El último guarda su vocal en el constructor. Copia las consonantes y cambia todas las vocales por la suya.

<!-- ojo -->
Traductor no se modifica: separa la frase y le pasa a cada idioma una palabra a la vez.
