---
title: Registro de asistencia
difficulty: media
minutes: 15
tags:
  - agregar a un archivo
  - TreeMap
summary: Escribe una clase que agrega la asistencia del día a un archivo y cuenta las asistencias de cada persona.
hints:
  - agregar abre un PrintWriter sobre new FileWriter(archivo, true) en un try con recursos, y lo cierra al terminar. Si el archivo no existía, el FileWriter en modo agregar lo crea.
  - text: contar lee el archivo completo y cuenta cada nombre en un TreeMap<String, Integer> que después devuelve.
    after: 2
  - text: FileWriter lanza IOException, así que agregar la declara con throws. contar declara FileNotFoundException, que es una IOException más específica.
    after: 3
tests:
  - in: Luis Ana Pedro
    files:
      asistencia.txt: |
        Ana
        Luis
        Ana
        Marta
    expectedFiles:
      asistencia.txt: |
        Ana
        Luis
        Ana
        Marta
        Luis
        Ana
        Pedro
    out: |
      Agregados: 3
      Ana: 3
      Luis: 2
      Marta: 1
      Pedro: 1
  - files:
      asistencia.txt: |
        Ana
        Ana
    out: |
      Agregados: 0
      Ana: 2
  - in: |-
      Rosa
      Ivan
    expectedFiles:
      asistencia.txt: |
        Rosa
        Ivan
    hidden: true
    out: |
      Agregados: 2
      Ivan: 1
      Rosa: 1
---

El archivo `asistencia.txt` guarda un nombre por línea, uno por cada vez que alguien asistió a clases. Escribe una clase `RegistroAsistencia` que reciba en su constructor el nombre del archivo, con dos métodos:

- `agregar(nombres)` recibe un `ArrayList<String>` y agrega los nombres al final del archivo, uno por línea, sin borrar lo que había; si el archivo no existe, lo crea;
- `contar()` lee el archivo completo y devuelve un `TreeMap` con cuántas asistencias tiene cada persona.

Los dos dejan pasar sus excepciones. En el `main`, lee los nombres de los asistentes de hoy desde la entrada, hasta que se acabe, y agrégalos. Después muestra cuántos agregaste y las asistencias de cada persona, en orden alfabético.

Con este archivo:

```txt file=asistencia.txt
Ana
Luis
Ana
Marta
```

y la entrada `Luis Ana Pedro`, la salida es:

```output
Agregados: 3
Ana: 3
Luis: 2
Marta: 1
Pedro: 1
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.Scanner;
import java.util.TreeMap;

class RegistroAsistencia {
    private String archivo;

    public RegistroAsistencia(String archivo) {
        this.archivo = archivo;
    }

    public void agregar(ArrayList<String> nombres) throws IOException {
        try (PrintWriter salida = new PrintWriter(new FileWriter(archivo, true))) {
            for (String nombre : nombres) {
                salida.println(nombre);
            }
        }
    }

    public TreeMap<String, Integer> contar() throws FileNotFoundException {
        TreeMap<String, Integer> conteo = new TreeMap<>();
        try (Scanner lector = new Scanner(new File(archivo))) {
            while (lector.hasNext()) {
                String nombre = lector.next();
                conteo.put(nombre, conteo.getOrDefault(nombre, 0) + 1);
            }
        }
        return conteo;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<String> hoy = new ArrayList<>();
        while (sc.hasNext()) {
            hoy.add(sc.next());
        }
        RegistroAsistencia registro = new RegistroAsistencia("asistencia.txt");
        try {
            registro.agregar(hoy);
            System.out.println("Agregados: " + hoy.size());
            TreeMap<String, Integer> conteo = registro.contar();
            for (String nombre : conteo.keySet()) {
                System.out.println(nombre + ": " + conteo.get(nombre));
            }
        } catch (IOException e) {
            System.out.println("No pude usar asistencia.txt");
        }
    }
}
```

<!-- explicacion -->
El orden importa: `agregar` abre el archivo, escribe y lo cierra antes de que `contar` lo abra para leer, y así la lectura ya ve las líneas nuevas. Abrir con `new PrintWriter(archivo)` habría borrado todo el historial. Un solo `catch (IOException e)` atrapa las dos excepciones, porque `FileNotFoundException` es una `IOException` más específica.

<!-- pasos -->
1. El registro guarda el nombre del archivo.
2. Agregar abre el archivo para escribir al final, y pone un nombre por línea.
3. Contar lo lee completo y suma uno por cada vez que aparece un nombre, en un mapa ordenado.
4. El programa junta los nombres de la entrada en una lista, los agrega y muestra cuántos fueron.
5. Después muestra el conteo.

<!-- ojo -->
Puede que hoy no llegue nadie. Las asistencias anteriores se muestran igual.

<!-- pregunta -->
```quiz
question: El archivo tiene a Ana y a Luis, y hoy llega Ana. ¿Cuántas líneas tiene después?
options:
  - "1"
  - "2"
  - "3"
answer: 2
explain: Se agrega al final, sin borrar ni reemplazar nada.
```
