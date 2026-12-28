---
title: Palabras de un texto
difficulty: media
minutes: 20
tags:
  - archivos
  - texto
  - TreeMap
summary: Escribe una clase que cuenta las palabras de un archivo y entrega sus frecuencias.
hints:
  - Recorre la línea letra a letra con un StringBuilder. Cuando aparece algo que no es letra, la palabra terminó.
  - text: Un TreeMap de palabra a cantidad ya entrega las palabras en orden alfabético para el archivo.
    after: 2
  - text: Para masFrecuentes, copia las claves a una lista y ordénala por cantidad. El orden de los empates se conserva, así que queda alfabético.
    after: 3
tests:
  - files:
      texto.txt: |
        El mar y el cerro. El cerro mira al mar,
        y el mar, tranquilo, mira al puerto.
        ¿Quién mira a quién? El puerto no responde.
    expectedFiles:
      frecuencias.txt: |
        a 1
        al 2
        cerro 2
        el 5
        mar 3
        mira 3
        no 1
        puerto 2
        quién 2
        responde 1
        tranquilo 1
        y 2
    out: |
      Palabras: 25
      Distintas: 12
      Más frecuentes:
        el: 5
        mar: 3
        mira: 3
      Más larga: tranquilo
  - files:
      texto.txt: |
        Hola, hola.
    expectedFiles:
      frecuencias.txt: |
        hola 2
    out: |
      Palabras: 2
      Distintas: 1
      Más frecuentes:
        hola: 2
      Más larga: hola
  - files:
      texto.txt: |
        uno dos tres
        tres dos tres
        ¡cuatro!
    expectedFiles:
      frecuencias.txt: |
        cuatro 1
        dos 2
        tres 3
        uno 1
    hidden: true
    out: |
      Palabras: 7
      Distintas: 4
      Más frecuentes:
        tres: 3
        dos: 2
        cuatro: 1
      Más larga: cuatro
---

El archivo `texto.txt` tiene un texto con puntuación. Una palabra es una secuencia de letras seguidas, y todo lo que no es letra separa palabras; las mayúsculas cuentan como minúsculas.

Escribe una clase `Vocabulario` que cuente las palabras de un texto, con estos métodos:

- `agregarLinea(linea)` separa la línea en palabras y las cuenta;
- `total()` y `distintas()` dicen cuántas palabras hay en total y cuántas distintas;
- `vecesDe(palabra)` dice cuántas veces aparece una palabra;
- `masFrecuentes(k)` devuelve una lista con las `k` palabras más frecuentes, de la más a la menos frecuente y en orden alfabético si empatan, o todas si hay menos de `k`;
- `getMasLarga()` entrega la palabra más larga; si hay varias, la primera que apareció;
- `escribir(nombre)` crea un archivo con cada palabra distinta y su cantidad, en orden alfabético, y deja pasar el `FileNotFoundException`.

En el `main`, agrega cada línea de `texto.txt` al vocabulario, escribe `frecuencias.txt` y muestra el total, las distintas, las tres más frecuentes con su cantidad y la más larga.

Con este archivo:

```txt file=texto.txt
El mar y el cerro. El cerro mira al mar,
y el mar, tranquilo, mira al puerto.
¿Quién mira a quién? El puerto no responde.
```

la salida es:

```output
Palabras: 25
Distintas: 12
Más frecuentes:
  el: 5
  mar: 3
  mira: 3
Más larga: tranquilo
```

y `frecuencias.txt` empieza así:

```text
a 1
al 2
cerro 2
el 5
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.Scanner;
import java.util.TreeMap;

class Vocabulario {
    private TreeMap<String, Integer> frecuencia = new TreeMap<>();
    private int total;
    private String masLarga = "";

    public void agregarLinea(String linea) {
        String texto = linea.toLowerCase() + " ";
        StringBuilder palabra = new StringBuilder();
        for (int i = 0; i < texto.length(); i++) {
            char c = texto.charAt(i);
            if (Character.isLetter(c)) {
                palabra.append(c);
            } else if (palabra.length() > 0) {
                contar(palabra.toString());
                palabra = new StringBuilder();
            }
        }
    }

    private void contar(String p) {
        frecuencia.put(p, frecuencia.getOrDefault(p, 0) + 1);
        total++;
        if (p.length() > masLarga.length()) {
            masLarga = p;
        }
    }

    public int total() {
        return total;
    }

    public int distintas() {
        return frecuencia.size();
    }

    public int vecesDe(String palabra) {
        return frecuencia.getOrDefault(palabra, 0);
    }

    public ArrayList<String> masFrecuentes(int k) {
        ArrayList<String> orden = new ArrayList<>(frecuencia.keySet());
        orden.sort((a, b) -> Integer.compare(frecuencia.get(b), frecuencia.get(a)));
        ArrayList<String> primeras = new ArrayList<>();
        for (int i = 0; i < k && i < orden.size(); i++) {
            primeras.add(orden.get(i));
        }
        return primeras;
    }

    public String getMasLarga() {
        return masLarga;
    }

    public void escribir(String nombre) throws FileNotFoundException {
        try (PrintWriter salida = new PrintWriter(nombre)) {
            for (String p : frecuencia.keySet()) {
                salida.println(p + " " + frecuencia.get(p));
            }
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Vocabulario vocabulario = new Vocabulario();
        try (Scanner archivo = new Scanner(new File("texto.txt"))) {
            while (archivo.hasNextLine()) {
                vocabulario.agregarLinea(archivo.nextLine());
            }
        } catch (FileNotFoundException e) {
            System.out.println("No existe texto.txt");
            return;
        }
        try {
            vocabulario.escribir("frecuencias.txt");
        } catch (FileNotFoundException e) {
            System.out.println("No pude escribir frecuencias.txt");
            return;
        }
        System.out.println("Palabras: " + vocabulario.total());
        System.out.println("Distintas: " + vocabulario.distintas());
        System.out.println("Más frecuentes:");
        for (String p : vocabulario.masFrecuentes(3)) {
            System.out.println("  " + p + ": " + vocabulario.vecesDe(p));
        }
        System.out.println("Más larga: " + vocabulario.getMasLarga());
    }
}
```

<!-- explicacion -->
Las palabras se arman letra a letra y se cierran al encontrar cualquier otra cosa; el espacio que se agrega al final de cada línea cierra la última palabra. `contar` es privado porque es un paso interno: desde afuera, el vocabulario solo recibe líneas. La lista sale del `TreeMap` en orden alfabético, y como `sort` es estable, al ordenar solo por frecuencia los empates conservan ese orden. Escribir el comparador completo, con el desempate por nombre, también es correcto y más explícito.

<!-- pasos -->
1. Guarda cada palabra con su cantidad en un mapa ordenado y, aparte, el total y la más larga.
2. Recorre la línea carácter por carácter. Si es una letra, agrégala a la palabra que estás armando.
3. Si no lo es y ya hay una palabra armada, cuéntala y empieza otra.
4. Para las más frecuentes, copia las palabras en una lista y ordénalas por cantidad, de mayor a menor.
5. Entrega las primeras que te pidan, o todas si no alcanzan.

<!-- ojo -->
La última palabra de una línea también cuenta, aunque después no venga nada.

<!-- pregunta -->
```quiz
question: ¿Cuántas palabras distintas hay en «¡Hola, hola! ¿Qué tal?»
options:
  - "2"
  - "3"
  - "4"
answer: 1
explain: Hola y hola son la misma, porque las mayúsculas cuentan como minúsculas.
```
