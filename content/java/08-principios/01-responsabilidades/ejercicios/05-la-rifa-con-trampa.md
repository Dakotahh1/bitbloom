---
title: La rifa con trampa
difficulty: media
minutes: 25
tags:
  - encapsulamiento
  - referencias
summary: Cierra las puertas por donde se pueden cambiar los datos de una clase sin permiso.
hints:
  - 'Busca cada lugar donde la clase entrega o recibe un objeto que se puede modificar: un arreglo o una lista.'
  - text: 'Son tres: el arreglo que recibe el constructor, el que devuelve getPremios y la lista que devuelve getCompradores. En los tres hay que trabajar con una copia.'
    after: 2
  - text: Para copiar una lista basta con new ArrayList<>(compradores). Para un arreglo, crea otro del mismo largo y pasa los valores. Como lo necesitas dos veces, escribe un método privado.
    after: 3
tests:
  - in: |-
      50000 20000 5000
      vender 7 Ana
      vender 12 Luis
      vender 7 Sol
      ver
      trampa arreglo
      trampa premios
      trampa compradores
      ver
    out: |
      Ana tiene el 7
      Luis tiene el 12
      El 7 ya está vendido
      Premios: 50000, 20000, 5000
      Compradores: Ana, Luis
      Premios: 50000, 20000, 5000
      Compradores: Ana, Luis
  - in: |-
      1000
      trampa compradores
      trampa premios
      vender 1 Teo
      ver
    out: |
      Teo tiene el 1
      Premios: 1000
      Compradores: Teo
  - in: |-
      300 200 100
      trampa arreglo
      ver
      vender 3 Mia
      vender 4 Mia
      trampa compradores
      vender 3 Leo
      trampa premios
      trampa arreglo
      vender 5 Leo
      ver
    hidden: true
    out: |
      Premios: 300, 200, 100
      Compradores:
      Mia tiene el 3
      Mia tiene el 4
      El 3 ya está vendido
      Leo tiene el 5
      Premios: 300, 200, 100
      Compradores: Mia, Mia, Leo
---

La clase `Rifa` funciona, y todos sus atributos son privados. Aun así, tiene **tres puertas traseras**: desde afuera se pueden cambiar los premios y borrar a los compradores sin usar ninguno de sus métodos.

`Main` las prueba todas con la orden `trampa`. Encuéntralas y ciérralas. Los métodos públicos tienen que seguir recibiendo y entregando lo mismo.

Con esta entrada:

```text
50000 20000 5000
vender 7 Ana
vender 12 Luis
vender 7 Sol
ver
trampa arreglo
trampa premios
trampa compradores
ver
```

la salida es:

```output
Ana tiene el 7
Luis tiene el 12
El 7 ya está vendido
Premios: 50000, 20000, 5000
Compradores: Ana, Luis
Premios: 50000, 20000, 5000
Compradores: Ana, Luis
```

Con la clase como está, después de las trampas el primer premio queda en 0 y la lista de compradores, vacía. Modifica solo `Rifa`.

<!-- plantilla -->
```java
import java.io.*;
import java.util.*;

class Rifa {
    private int[] premios;
    private HashSet<Integer> vendidos = new HashSet<>();
    private ArrayList<String> compradores = new ArrayList<>();

    public Rifa(int[] premios) {
        this.premios = premios;
    }

    /** Vende ese número, o devuelve false si ya tiene dueño. */
    public boolean vender(int numero, String quien) {
        if (!vendidos.add(numero)) {
            return false;
        }
        compradores.add(quien);
        return true;
    }

    public int[] getPremios() {
        return premios;
    }

    public ArrayList<String> getCompradores() {
        return compradores;
    }
}

public class Main {
    static void trampa(String cual, int[] arreglo, Rifa rifa) {
        if (cual.equals("arreglo")) {
            arreglo[0] = 0;
        } else if (cual.equals("premios")) {
            rifa.getPremios()[0] = 0;
        } else {
            rifa.getCompradores().clear();
        }
    }

    static void ver(Rifa rifa) {
        String premios = "";
        for (int p : rifa.getPremios()) {
            premios += (premios.isEmpty() ? "" : ", ") + p;
        }
        String compradores = "";
        for (String c : rifa.getCompradores()) {
            compradores += (compradores.isEmpty() ? "" : ", ") + c;
        }
        System.out.println("Premios: " + premios);
        System.out.println("Compradores: " + compradores);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String[] textos = lector.readLine().split(" ");
        int[] premios = new int[textos.length];
        for (int i = 0; i < premios.length; i++) {
            premios[i] = Integer.parseInt(textos[i]);
        }
        Rifa rifa = new Rifa(premios);
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("vender")) {
                boolean pudo = rifa.vender(Integer.parseInt(p[1]), p[2]);
                System.out.println(pudo ? p[2] + " tiene el " + p[1] : "El " + p[1] + " ya está vendido");
            } else if (p[0].equals("trampa")) {
                trampa(p[1], premios, rifa);
            } else {
                ver(rifa);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.*;

class Rifa {
    private int[] premios;
    private HashSet<Integer> vendidos = new HashSet<>();
    private ArrayList<String> compradores = new ArrayList<>();

    public Rifa(int[] premios) {
        this.premios = copiar(premios);
    }

    private static int[] copiar(int[] original) {
        int[] copia = new int[original.length];
        for (int i = 0; i < copia.length; i++) {
            copia[i] = original[i];
        }
        return copia;
    }

    /** Vende ese número, o devuelve false si ya tiene dueño. */
    public boolean vender(int numero, String quien) {
        if (!vendidos.add(numero)) {
            return false;
        }
        compradores.add(quien);
        return true;
    }

    public int[] getPremios() {
        return copiar(premios);
    }

    public ArrayList<String> getCompradores() {
        return new ArrayList<>(compradores);
    }
}

public class Main {
    static void trampa(String cual, int[] arreglo, Rifa rifa) {
        if (cual.equals("arreglo")) {
            arreglo[0] = 0;
        } else if (cual.equals("premios")) {
            rifa.getPremios()[0] = 0;
        } else {
            rifa.getCompradores().clear();
        }
    }

    static void ver(Rifa rifa) {
        String premios = "";
        for (int p : rifa.getPremios()) {
            premios += (premios.isEmpty() ? "" : ", ") + p;
        }
        String compradores = "";
        for (String c : rifa.getCompradores()) {
            compradores += (compradores.isEmpty() ? "" : ", ") + c;
        }
        System.out.println("Premios: " + premios);
        System.out.println("Compradores: " + compradores);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String[] textos = lector.readLine().split(" ");
        int[] premios = new int[textos.length];
        for (int i = 0; i < premios.length; i++) {
            premios[i] = Integer.parseInt(textos[i]);
        }
        Rifa rifa = new Rifa(premios);
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("vender")) {
                boolean pudo = rifa.vender(Integer.parseInt(p[1]), p[2]);
                System.out.println(pudo ? p[2] + " tiene el " + p[1] : "El " + p[1] + " ya está vendido");
            } else if (p[0].equals("trampa")) {
                trampa(p[1], premios, rifa);
            } else {
                ver(rifa);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
La puerta más difícil de ver es la primera: la clase no entrega nada, pero se queda con un arreglo que no es solo suyo. Con los `String` no hace falta copiar, porque nadie puede modificarlos, ni con los `int`, porque viaja el valor. Si la lista tuviera objetos que se pueden cambiar, copiar la lista no bastaría: la copia tendría referencias a los mismos objetos.

<!-- pasos -->
1. Busca qué objetos comparte la rifa con el resto del programa: uno entra y dos salen.
2. El que entra llega en el constructor. Guarda una copia, y no el mismo arreglo.
3. Los que salen son los premios y los compradores. Entrega también una copia de cada uno.
4. Para copiar un arreglo, crea otro del mismo largo y pasa los valores uno por uno.

<!-- ojo -->
No puedes quitar métodos ni cambiar lo que entregan, porque Main los sigue usando igual.
