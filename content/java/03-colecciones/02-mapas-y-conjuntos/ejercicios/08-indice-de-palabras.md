---
title: Índice de palabras
difficulty: dificil
minutes: 15
tags:
  - TreeMap
  - TreeSet
summary: Escribe una clase que arma un índice con las líneas donde aparece cada palabra.
hints:
  - El atributo es un TreeMap<String, TreeSet<Integer>>, de cada palabra al conjunto de líneas donde aparece. Un segundo atributo cuenta las líneas.
  - text: agregarLinea suma 1 al contador y separa la línea con trim() y split("\\s+").
    after: 2
  - text: Una línea vacía da un arreglo con un texto vacío; sáltate las palabras vacías, pero cuenta la línea igual.
    after: 3
tests:
  - in: |-
      El gato duerme
      el perro ladra
      El gato come y el perro duerme
    out: |
      come: [3]
      duerme: [1, 3]
      el: [1, 2, 3]
      gato: [1, 3]
      ladra: [2]
      perro: [2, 3]
      y: [3]
  - in: hola hola hola
    out: |
      hola: [1]
  - in: |-
      a b

        B   c
      A
    hidden: true
    out: |
      a: [1, 4]
      b: [1, 3]
      c: [3]
---

Escribe una clase `Indice` con dos métodos:

- `agregarLinea(texto)` agrega una línea de texto al índice; las líneas se numeran desde 1, en el orden en que llegan;
- `mostrar()` muestra cada palabra, en minúsculas y en orden alfabético, con las líneas donde aparece, sin repetir y de menor a mayor.

El índice lleva su propia cuenta de las líneas, así que nadie le dice qué número tiene cada una. Las palabras están separadas por uno o más espacios y no tienen signos de puntuación.

Después, lee líneas hasta que se acabe la entrada, agrégalas al índice y muéstralo.

Con esta entrada:

```text
El gato duerme
el perro ladra
El gato come y el perro duerme
```

la salida es:

```output
come: [3]
duerme: [1, 3]
el: [1, 2, 3]
gato: [1, 3]
ladra: [2]
perro: [2, 3]
y: [3]
```

<!-- solucion -->
```java
import java.util.Scanner;
import java.util.TreeMap;
import java.util.TreeSet;

class Indice {
    private TreeMap<String, TreeSet<Integer>> apariciones = new TreeMap<>();
    private int lineas = 0;

    public void agregarLinea(String texto) {
        lineas++;
        for (String p : texto.trim().split("\\s+")) {
            if (p.isEmpty()) {
                continue;
            }
            String palabra = p.toLowerCase();
            if (!apariciones.containsKey(palabra)) {
                apariciones.put(palabra, new TreeSet<>());
            }
            apariciones.get(palabra).add(lineas);
        }
    }

    public void mostrar() {
        for (String palabra : apariciones.keySet()) {
            System.out.println(palabra + ": " + apariciones.get(palabra));
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Indice indice = new Indice();
        while (sc.hasNextLine()) {
            indice.agregarLinea(sc.nextLine());
        }
        indice.mostrar();
    }
}
```

<!-- explicacion -->
Las dos colecciones ordenadas hacen casi todo el trabajo: el `TreeMap` ordena las palabras y cada `TreeSet` ordena sus líneas y descarta las repetidas, como en la línea 3, donde `el` aparece dos veces. Que el índice cuente sus líneas evita que el `main` le pase un número equivocado: el estado vive en un solo lugar. Las líneas vacías igual cuentan, aunque no aporten palabras.

<!-- pasos -->
1. Guarda un mapa de cada palabra a las líneas donde aparece, y lleva la cuenta de las líneas.
2. Al agregar una línea, aumenta la cuenta y corta el texto en palabras en minúsculas.
3. Si la palabra es nueva, crea su conjunto de líneas, vacío.
4. Agrega el número de la línea a ese conjunto.
5. Para mostrar, recorre las palabras: el mapa y los conjuntos ya están ordenados.

<!-- ojo -->
Una línea en blanco no tiene palabras, pero también cuenta como línea.
