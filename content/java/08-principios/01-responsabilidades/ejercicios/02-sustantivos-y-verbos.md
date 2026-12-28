---
title: Sustantivos y verbos
difficulty: facil
minutes: 20
tags:
  - diseño
  - mapas
summary: Separa lo que merece ser una clase de lo que es solo un dato.
hints:
  - 'Necesitas dos cosas: todos los nombres en el orden en que aparecen, sin repetir, y los verbos de cada uno.'
  - text: 'Un LinkedHashMap<String, ArrayList<String>> resuelve las dos: la clave es el nombre y el valor sus verbos. Al leer una frase, asegúrate de que estén quien hace la acción y quien la recibe.'
    after: 2
  - text: Una clase es una clave con verbos, y un dato es una clave con la lista vacía.
    after: 3
tests:
  - in: |-
      gimnasio busca casillero
      socio ocupa casillero
      casillero guarda codigo
      casillero cuenta intentos
      gimnasio busca socio
    out: |
      gimnasio: busca
      casillero: guarda, cuenta
      socio: ocupa
      Datos: codigo, intentos
  - in: |-
      perro muerde cartero
      cartero persigue perro
    out: |
      perro: muerde
      cartero: persigue
      Datos: ninguno
  - in: |-
      multa suma dias
      dias tiene fecha
      libro genera multa
      multa suma dias
      multa avisa socio
      libro cuenta dias
    hidden: true
    out: |
      multa: suma, avisa
      dias: tiene
      libro: genera, cuenta
      Datos: fecha, socio
---

Para pasar de un problema a sus clases, un equipo lo resume en frases de tres palabras: quién, qué hace y a qué o a quién. Escribe la clase `Analisis`, que las recibe y propone un primer diseño:

- Un nombre que **hace algo** en alguna frase es una clase, y sus verbos son sus métodos.
- Un nombre que nunca hace nada es solo un dato.

```uml
class Analisis
  + agregar(quien: String, verbo: String, que: String)
  + clases(): ArrayList<String>
  + verbosDe(clase: String): ArrayList<String>
  + datos(): ArrayList<String>
```

- Los nombres se entregan en el orden en que aparecieron por primera vez en el texto, no importa en qué lugar de la frase.
- Los verbos de una clase van en orden y sin repetir.

`Main` ya está escrito. Con esta entrada:

```text
gimnasio busca casillero
socio ocupa casillero
casillero guarda codigo
casillero cuenta intentos
gimnasio busca socio
```

la salida es:

```output
gimnasio: busca
casillero: guarda, cuenta
socio: ocupa
Datos: codigo, intentos
```

<!-- plantilla -->
```java
import java.io.*;
import java.util.*;

class Analisis {

}

public class Main {
    static String unir(ArrayList<String> textos) {
        String todo = "";
        for (String t : textos) {
            todo += (todo.isEmpty() ? "" : ", ") + t;
        }
        return todo.isEmpty() ? "ninguno" : todo;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Analisis analisis = new Analisis();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            analisis.agregar(p[0], p[1], p[2]);
            linea = lector.readLine();
        }
        for (String clase : analisis.clases()) {
            System.out.println(clase + ": " + unir(analisis.verbosDe(clase)));
        }
        System.out.println("Datos: " + unir(analisis.datos()));
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.*;

class Analisis {
    private LinkedHashMap<String, ArrayList<String>> verbos = new LinkedHashMap<>();

    public void agregar(String quien, String verbo, String que) {
        registrar(quien);
        registrar(que);
        if (!verbos.get(quien).contains(verbo)) {
            verbos.get(quien).add(verbo);
        }
    }

    private void registrar(String nombre) {
        if (!verbos.containsKey(nombre)) {
            verbos.put(nombre, new ArrayList<>());
        }
    }

    public ArrayList<String> clases() {
        return nombres(true);
    }

    public ArrayList<String> datos() {
        return nombres(false);
    }

    private ArrayList<String> nombres(boolean conVerbos) {
        ArrayList<String> elegidos = new ArrayList<>();
        for (String nombre : verbos.keySet()) {
            if (verbos.get(nombre).isEmpty() != conVerbos) {
                elegidos.add(nombre);
            }
        }
        return elegidos;
    }

    public ArrayList<String> verbosDe(String clase) {
        return new ArrayList<>(verbos.get(clase));
    }
}

public class Main {
    static String unir(ArrayList<String> textos) {
        String todo = "";
        for (String t : textos) {
            todo += (todo.isEmpty() ? "" : ", ") + t;
        }
        return todo.isEmpty() ? "ninguno" : todo;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Analisis analisis = new Analisis();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            analisis.agregar(p[0], p[1], p[2]);
            linea = lector.readLine();
        }
        for (String clase : analisis.clases()) {
            System.out.println(clase + ": " + unir(analisis.verbosDe(clase)));
        }
        System.out.println("Datos: " + unir(analisis.datos()));
    }
}
```

<!-- explicacion -->
La técnica es un punto de partida, no una respuesta. En el primer caso, `codigo` quedó como un dato, y está bien. Pero si el encargo dijera que el código vence después de un mes, aparecería una frase en que él hace algo, y sería el momento de darle una clase. `verbosDe` entrega una copia de la lista, para que nadie agregue verbos sin pasar por `agregar`.

<!-- pasos -->
1. Guarda cada nombre junto a la lista de sus verbos, en un mapa que respete el orden de llegada.
2. Con cada frase, registra los dos nombres si son nuevos: primero quien hace la acción, y después el otro.
3. Agrégale el verbo a quien la hace, si todavía no lo tiene.
4. Las clases son los nombres que tienen algún verbo, y los datos, los que no tienen ninguno.

<!-- ojo -->
Un nombre puede aparecer primero al final de una frase y hacer algo recién varias líneas después.
