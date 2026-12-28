---
title: Copia en mayúsculas
difficulty: facil
minutes: 10
tags:
  - escribir archivos
  - PrintWriter
summary: Completa una clase que carga las líneas de un archivo y las guarda en otro, numeradas y en mayúsculas.
hints:
  - cargar recorre el archivo con hasNextLine y agrega cada línea a la lista.
  - text: guardarEnMayusculas abre un PrintWriter con new PrintWriter(nombreArchivo) en un try con recursos y escribe cada línea con salida.println((i + 1) + ". " + lineas.get(i).toUpperCase()).
    after: 2
tests:
  - files:
      entrada.txt: |
        hola mundo
        Bitbloom en Java
        ñandú y acción
    expectedFiles:
      salida.txt: |
        1. HOLA MUNDO
        2. BITBLOOM EN JAVA
        3. ÑANDÚ Y ACCIÓN
    out: |
      Líneas copiadas: 3
  - files:
      entrada.txt: |
        x
    expectedFiles:
      salida.txt: |
        1. X
    out: |
      Líneas copiadas: 1
  - files:
      entrada.txt: |
        primera

        tercera
    expectedFiles:
      salida.txt: |
        1. PRIMERA
        2.
        3. TERCERA
    hidden: true
    out: |
      Líneas copiadas: 3
---

El `main` ya está escrito. Completa la clase `Texto`, que guarda las líneas de un archivo en una lista:

- `cargar(nombreArchivo)` lee el archivo y guarda sus líneas;
- `guardarEnMayusculas(nombreArchivo)` crea ese archivo con cada línea en mayúsculas, precedida por su número y un punto;
- `cantidadDeLineas()` dice cuántas líneas tiene.

Los dos primeros métodos dejan pasar el `FileNotFoundException`. Con este archivo `entrada.txt`:

```txt file=entrada.txt
hola mundo
Bitbloom en Java
ñandú y acción
```

la salida es:

```output
Líneas copiadas: 3
```

y `salida.txt` queda así:

```text
1. HOLA MUNDO
2. BITBLOOM EN JAVA
3. ÑANDÚ Y ACCIÓN
```

<!-- plantilla -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.Scanner;

class Texto {
    private ArrayList<String> lineas = new ArrayList<>();

    public void cargar(String nombreArchivo) throws FileNotFoundException {
    }

    public void guardarEnMayusculas(String nombreArchivo) throws FileNotFoundException {
    }

    public int cantidadDeLineas() {
        return 0;
    }
}

public class Main {
    public static void main(String[] args) {
        Texto texto = new Texto();
        try {
            texto.cargar("entrada.txt");
            texto.guardarEnMayusculas("salida.txt");
            System.out.println("Líneas copiadas: " + texto.cantidadDeLineas());
        } catch (FileNotFoundException e) {
            System.out.println("No pude abrir los archivos");
        }
    }
}
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.Scanner;

class Texto {
    private ArrayList<String> lineas = new ArrayList<>();

    public void cargar(String nombreArchivo) throws FileNotFoundException {
        try (Scanner archivo = new Scanner(new File(nombreArchivo))) {
            while (archivo.hasNextLine()) {
                lineas.add(archivo.nextLine());
            }
        }
    }

    public void guardarEnMayusculas(String nombreArchivo) throws FileNotFoundException {
        try (PrintWriter salida = new PrintWriter(nombreArchivo)) {
            for (int i = 0; i < lineas.size(); i++) {
                salida.println((i + 1) + ". " + lineas.get(i).toUpperCase());
            }
        }
    }

    public int cantidadDeLineas() {
        return lineas.size();
    }
}

public class Main {
    public static void main(String[] args) {
        Texto texto = new Texto();
        try {
            texto.cargar("entrada.txt");
            texto.guardarEnMayusculas("salida.txt");
            System.out.println("Líneas copiadas: " + texto.cantidadDeLineas());
        } catch (FileNotFoundException e) {
            System.out.println("No pude abrir los archivos");
        }
    }
}
```

<!-- explicacion -->
Separar la lectura de la escritura permite usar la clase de otras formas: cargar un archivo y guardarlo dos veces, o guardar sin haber cargado nada. Cada `try` con recursos cierra su archivo al terminar, y ese cierre es el que termina de escribir `salida.txt`. `toUpperCase()` también convierte las letras con tilde y la ñ.

<!-- pasos -->
1. Al cargar, abre el archivo y guarda cada línea en la lista.
2. Al guardar, abre el archivo nuevo, también en un try con recursos.
3. Recorre la lista y escribe el número, un punto, un espacio y la línea en mayúsculas.
4. La cantidad es el tamaño de la lista.

<!-- ojo -->
Los números de línea parten en 1, y las posiciones de la lista, en 0.

<!-- pregunta -->
```quiz
question: La segunda línea de entrada.txt está vacía. ¿Qué queda en salida.txt?
options:
  - Se salta, y la siguiente lleva el 2
  - Una línea con «2.» y nada más
  - Una línea en blanco sin número
answer: 1
explain: Cada línea se copia con su número, tenga texto o no.
```
