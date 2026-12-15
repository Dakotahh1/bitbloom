---
title: Palabras de un texto
difficulty: media
minutes: 20
tags:
  - archivos
  - texto
  - TreeMap
summary: Cuenta las palabras de un archivo y escribe sus frecuencias.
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

Muestra cuántas palabras tiene el texto, cuántas distintas, las tres más frecuentes con su cantidad, de la más a la menos frecuente y en orden alfabético si empatan, y la palabra más larga; si hay varias, la primera que aparece. Escribe además `frecuencias.txt`, con cada palabra distinta y su cantidad, en orden alfabético.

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

public class Main {
    public static void main(String[] args) {
        TreeMap<String, Integer> frecuencia = new TreeMap<>();
        int total = 0;
        String masLarga = "";
        try (Scanner archivo = new Scanner(new File("texto.txt"))) {
            while (archivo.hasNextLine()) {
                String linea = archivo.nextLine().toLowerCase() + " ";
                StringBuilder palabra = new StringBuilder();
                for (int i = 0; i < linea.length(); i++) {
                    char c = linea.charAt(i);
                    if (Character.isLetter(c)) {
                        palabra.append(c);
                    } else if (palabra.length() > 0) {
                        String p = palabra.toString();
                        frecuencia.put(p, frecuencia.getOrDefault(p, 0) + 1);
                        total++;
                        if (p.length() > masLarga.length()) {
                            masLarga = p;
                        }
                        palabra.setLength(0);
                    }
                }
            }
        } catch (FileNotFoundException e) {
            System.out.println("No existe texto.txt");
            return;
        }
        try (PrintWriter salida = new PrintWriter("frecuencias.txt")) {
            for (String p : frecuencia.keySet()) {
                salida.println(p + " " + frecuencia.get(p));
            }
        } catch (FileNotFoundException e) {
            System.out.println("No pude escribir frecuencias.txt");
            return;
        }
        ArrayList<String> orden = new ArrayList<>(frecuencia.keySet());
        orden.sort((a, b) -> frecuencia.get(b) - frecuencia.get(a));
        System.out.println("Palabras: " + total);
        System.out.println("Distintas: " + frecuencia.size());
        System.out.println("Más frecuentes:");
        for (int i = 0; i < 3 && i < orden.size(); i++) {
            System.out.println("  " + orden.get(i) + ": " + frecuencia.get(orden.get(i)));
        }
        System.out.println("Más larga: " + masLarga);
    }
}
```

<!-- explicacion -->
Las palabras se arman letra a letra y se cierran al encontrar cualquier otra cosa; el espacio que se agrega al final de cada línea cierra la última palabra. La lista de palabras sale del `TreeMap` en orden alfabético, y como `sort` es estable, al ordenar solo por frecuencia los empates conservan ese orden. Escribir el comparador completo, con el desempate por nombre, también es correcto y más explícito.
