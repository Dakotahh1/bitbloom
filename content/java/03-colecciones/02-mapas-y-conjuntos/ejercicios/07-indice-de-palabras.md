---
title: Índice de palabras
difficulty: dificil
minutes: 15
tags:
  - TreeMap
  - TreeSet
summary: Arma un índice con las líneas donde aparece cada palabra.
hints:
  - Usa un TreeMap<String, TreeSet<Integer>>: cada palabra guarda el conjunto de líneas donde aparece.
  - text: Lee línea por línea con hasNextLine y llevando la cuenta de la línea. Separa las palabras con split("\\s+") después de un trim().
    after: 2
  - text: Una línea vacía da un arreglo con un texto vacío; sáltate las palabras vacías.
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

Lee líneas de texto hasta que se acabe la entrada, numerándolas desde 1. Muestra un índice con cada palabra, en minúsculas y en orden alfabético, y las líneas donde aparece, sin repetir y de menor a mayor. Las palabras están separadas por uno o más espacios y no tienen signos de puntuación.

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

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TreeMap<String, TreeSet<Integer>> indice = new TreeMap<>();
        int numero = 0;
        while (sc.hasNextLine()) {
            numero++;
            for (String p : sc.nextLine().trim().split("\\s+")) {
                if (p.isEmpty()) {
                    continue;
                }
                String palabra = p.toLowerCase();
                if (!indice.containsKey(palabra)) {
                    indice.put(palabra, new TreeSet<>());
                }
                indice.get(palabra).add(numero);
            }
        }
        for (String palabra : indice.keySet()) {
            System.out.println(palabra + ": " + indice.get(palabra));
        }
    }
}
```

<!-- explicacion -->
Las dos colecciones ordenadas hacen casi todo el trabajo: el `TreeMap` ordena las palabras y cada `TreeSet` ordena sus líneas y descarta las repetidas, como en la línea 3, donde `el` aparece dos veces. Las líneas vacías igual cuentan para la numeración, aunque no aporten palabras.
