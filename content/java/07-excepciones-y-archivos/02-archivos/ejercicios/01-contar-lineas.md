---
title: Contar líneas y palabras
difficulty: facil
minutes: 10
tags:
  - leer archivos
  - throws
summary: Completa una clase que lee un archivo y cuenta sus líneas y palabras.
hints:
  - En leer, abre el archivo con new Scanner(new File(nombreArchivo)) en un try con recursos, y recórrelo con hasNextLine y nextLine. No hace falta un catch, porque leer declara throws.
  - text: 'Para contar las palabras de una línea, usa trim() y split("\\s+"), pero solo si la línea no queda vacía: split de un texto vacío entrega un arreglo con un elemento.'
    after: 2
  - text: Si una línea es más larga que masLarga, pasa a ser la nueva masLarga. Con >, en un empate se queda la primera.
    after: 3
tests:
  - files:
      texto.txt: |
        El puerto despierta temprano
        las grúas giran sobre el agua
        y los cerros miran el mar
        mientras sube el primer ascensor
    out: |
      Líneas: 4
      Palabras: 21
      Más larga: mientras sube el primer ascensor
  - files:
      texto.txt: |
        uno  dos

        tres
    out: |
      Líneas: 3
      Palabras: 3
      Más larga: uno  dos
  - hidden: true
    out: |
      No existe texto.txt
---

El `main` ya está escrito. Completa la clase `Documento`:

- `leer(nombreArchivo)` recorre el archivo y cuenta sus líneas y sus palabras, y guarda la línea más larga; si hay empate, la primera. Si el archivo no existe, deja pasar el `FileNotFoundException` hacia quien la llamó;
- `getLineas()`, `getPalabras()` y `getMasLarga()` entregan lo que contó.

Las líneas vacías cuentan como líneas, pero no tienen palabras. El `main` lee `texto.txt` y, si no existe, muestra `No existe texto.txt`.

Con este archivo:

```txt file=texto.txt
El puerto despierta temprano
las grúas giran sobre el agua
y los cerros miran el mar
mientras sube el primer ascensor
```

la salida es:

```output
Líneas: 4
Palabras: 21
Más larga: mientras sube el primer ascensor
```

<!-- plantilla -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

class Documento {
    private int lineas;
    private int palabras;
    private String masLarga = "";

    public void leer(String nombreArchivo) throws FileNotFoundException {
    }

    public int getLineas() {
        return lineas;
    }

    public int getPalabras() {
        return palabras;
    }

    public String getMasLarga() {
        return masLarga;
    }
}

public class Main {
    public static void main(String[] args) {
        Documento documento = new Documento();
        try {
            documento.leer("texto.txt");
            System.out.println("Líneas: " + documento.getLineas());
            System.out.println("Palabras: " + documento.getPalabras());
            System.out.println("Más larga: " + documento.getMasLarga());
        } catch (FileNotFoundException e) {
            System.out.println("No existe texto.txt");
        }
    }
}
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

class Documento {
    private int lineas;
    private int palabras;
    private String masLarga = "";

    public void leer(String nombreArchivo) throws FileNotFoundException {
        try (Scanner archivo = new Scanner(new File(nombreArchivo))) {
            while (archivo.hasNextLine()) {
                String linea = archivo.nextLine();
                lineas++;
                String limpia = linea.trim();
                if (limpia.length() > 0) {
                    palabras += limpia.split("\\s+").length;
                }
                if (linea.length() > masLarga.length()) {
                    masLarga = linea;
                }
            }
        }
    }

    public int getLineas() {
        return lineas;
    }

    public int getPalabras() {
        return palabras;
    }

    public String getMasLarga() {
        return masLarga;
    }
}

public class Main {
    public static void main(String[] args) {
        Documento documento = new Documento();
        try {
            documento.leer("texto.txt");
            System.out.println("Líneas: " + documento.getLineas());
            System.out.println("Palabras: " + documento.getPalabras());
            System.out.println("Más larga: " + documento.getMasLarga());
        } catch (FileNotFoundException e) {
            System.out.println("No existe texto.txt");
        }
    }
}
```

<!-- explicacion -->
Leer un archivo línea por línea es igual que leer el teclado, con la diferencia de que el `Scanner` se crea con un `File`. `leer` no atrapa el `FileNotFoundException`: lo declara con `throws` y deja que el `main` decida qué mostrar. Así la clase sirve en cualquier programa, y cada programa explica el error a su manera. El `try` con recursos de `leer` no tiene `catch`, pero igual cierra el archivo.

<!-- pasos -->
1. Abre el archivo con el nombre que recibes, en un try con recursos y sin catch.
2. Léelo línea por línea, y cuenta cada una.
3. Si la línea tiene algo más que espacios, córtala y suma cuántas palabras salieron.
4. Si es más larga que la más larga que llevas, guárdala.

<!-- ojo -->
Entre dos palabras puede haber más de un espacio.

<!-- pregunta -->
```quiz
question: El archivo tiene «hola mundo», una línea vacía y «chao». ¿Qué se cuenta?
options:
  - "2 líneas y 3 palabras"
  - "3 líneas y 3 palabras"
  - "3 líneas y 4 palabras"
answer: 1
explain: La vacía cuenta como línea, pero no tiene palabras.
```
