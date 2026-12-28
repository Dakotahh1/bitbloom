---
title: Línea de metro
difficulty: media
minutes: 25
tags:
  - clase asociada consigo misma
  - 'null'
summary: Une objetos de una misma clase, con uno antes y otro después.
hints:
  - Dibuja tres estaciones con sus flechas antes de programar. Insertar en medio cambia cuatro atributos, y cerrar cambia dos.
  - text: Al insertar, conecta primero la nueva con las dos vecinas, y recién entonces cambia las vecinas. Así no pierdes a la que venía después.
    after: 2
  - text: Para contar tramos, avanza por siguiente desde esta estación hasta encontrar la otra o llegar a null. Si no apareció, repite por anterior.
    after: 3
tests:
  - in: |-
      Central Parque Museo Puerto
      abrir Plaza Parque
      linea
      cerrar Museo
      linea
      viaje Central Puerto
      viaje Puerto Plaza
    out: |
      Central - Parque - Plaza - Museo - Puerto
      Central - Parque - Plaza - Puerto
      Central a Puerto: 3 tramos hacia adelante
      Puerto a Plaza: 1 tramo hacia atrás
  - in: |-
      Norte Sur
      abrir Final Sur
      cerrar Norte
      linea
      viaje Final Sur
      viaje Sur Sur
    out: |
      Sur - Final
      Final a Sur: 1 tramo hacia atrás
      Sur a Sur: ya estás ahí
  - in: |-
      A
      abrir B A
      abrir C A
      abrir D B
      linea
      viaje D A
      viaje C D
      cerrar A
      cerrar D
      linea
      viaje B C
      cerrar B
      linea
    hidden: true
    out: |
      A - C - B - D
      D a A: 3 tramos hacia atrás
      C a D: 2 tramos hacia adelante
      C - B
      B a C: 1 tramo hacia atrás
      C
---

Las estaciones de una línea de metro van una después de otra, y desde cada una se llega a sus vecinas:

```uml
class Estacion
  - nombre: String
  + Estacion(nombre: String)
  + getNombre(): String
  + getSiguiente(): Estacion
  + getAnterior(): Estacion
  + abrirDespues(nueva: Estacion)
  + cerrar()
  + tramosHasta(otra: Estacion): int

Estacion "0..1 anterior" -- "0..1 siguiente" Estacion : Tramo
```

- `abrirDespues` pone una estación nueva justo después de esta. Si esta era la última, la nueva pasa a ser la última.
- `cerrar` saca esta estación de la línea y deja unidas a sus vecinas. Puede ser una de las puntas.
- `tramosHasta` cuenta los tramos hasta otra estación de la misma línea. Es positivo si la otra viene después y negativo si está antes.

La línea no es una clase: es lo que resulta de seguir las flechas. No uses listas ni arreglos dentro de `Estacion`.

`Main` ya está escrito. La primera línea trae las estaciones en orden, y cada `abrir Plaza Parque` pone a `Plaza` después de `Parque`. Las estaciones que se nombran están siempre abiertas. Con esta entrada:

```text
Central Parque Museo Puerto
abrir Plaza Parque
linea
cerrar Museo
linea
viaje Central Puerto
viaje Puerto Plaza
```

la salida es:

```output
Central - Parque - Plaza - Museo - Puerto
Central - Parque - Plaza - Puerto
Central a Puerto: 3 tramos hacia adelante
Puerto a Plaza: 1 tramo hacia atrás
```

<!-- plantilla -->
```java
import java.io.*;
import java.util.LinkedHashMap;

class Estacion {

}

public class Main {
    /** La línea completa, desde la primera estación, a partir de cualquiera de ellas. */
    static String linea(Estacion e) {
        while (e.getAnterior() != null) {
            e = e.getAnterior();
        }
        String texto = e.getNombre();
        while (e.getSiguiente() != null) {
            e = e.getSiguiente();
            texto += " - " + e.getNombre();
        }
        return texto;
    }

    static String viaje(Estacion a, Estacion b) {
        int tramos = a.tramosHasta(b);
        if (tramos == 0) {
            return "ya estás ahí";
        }
        int cuantos = Math.abs(tramos);
        return cuantos + (cuantos == 1 ? " tramo" : " tramos") + " hacia " + (tramos > 0 ? "adelante" : "atrás");
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        LinkedHashMap<String, Estacion> abiertas = new LinkedHashMap<>();
        Estacion ultima = null;
        for (String nombre : lector.readLine().split(" ")) {
            Estacion nueva = new Estacion(nombre);
            if (ultima != null) {
                ultima.abrirDespues(nueva);
            }
            abiertas.put(nombre, nueva);
            ultima = nueva;
        }
        String orden = lector.readLine();
        while (orden != null) {
            String[] p = orden.split(" ");
            if (p[0].equals("abrir")) {
                Estacion nueva = new Estacion(p[1]);
                abiertas.get(p[2]).abrirDespues(nueva);
                abiertas.put(p[1], nueva);
            } else if (p[0].equals("cerrar")) {
                abiertas.remove(p[1]).cerrar();
            } else if (p[0].equals("viaje")) {
                System.out.println(p[1] + " a " + p[2] + ": " + viaje(abiertas.get(p[1]), abiertas.get(p[2])));
            } else {
                System.out.println(linea(abiertas.values().iterator().next()));
            }
            orden = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.LinkedHashMap;

class Estacion {
    private String nombre;
    private Estacion anterior;
    private Estacion siguiente;

    public Estacion(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public Estacion getSiguiente() {
        return siguiente;
    }

    public Estacion getAnterior() {
        return anterior;
    }

    public void abrirDespues(Estacion nueva) {
        nueva.anterior = this;
        nueva.siguiente = siguiente;
        if (siguiente != null) {
            siguiente.anterior = nueva;
        }
        siguiente = nueva;
    }

    public void cerrar() {
        if (anterior != null) {
            anterior.siguiente = siguiente;
        }
        if (siguiente != null) {
            siguiente.anterior = anterior;
        }
        anterior = null;
        siguiente = null;
    }

    public int tramosHasta(Estacion otra) {
        int tramos = 0;
        for (Estacion e = this; e != null; e = e.siguiente) {
            if (e == otra) {
                return tramos;
            }
            tramos++;
        }
        tramos = 0;
        Estacion e = this;
        while (e != otra) {
            e = e.anterior;
            tramos--;
        }
        return tramos;
    }
}

public class Main {
    /** La línea completa, desde la primera estación, a partir de cualquiera de ellas. */
    static String linea(Estacion e) {
        while (e.getAnterior() != null) {
            e = e.getAnterior();
        }
        String texto = e.getNombre();
        while (e.getSiguiente() != null) {
            e = e.getSiguiente();
            texto += " - " + e.getNombre();
        }
        return texto;
    }

    static String viaje(Estacion a, Estacion b) {
        int tramos = a.tramosHasta(b);
        if (tramos == 0) {
            return "ya estás ahí";
        }
        int cuantos = Math.abs(tramos);
        return cuantos + (cuantos == 1 ? " tramo" : " tramos") + " hacia " + (tramos > 0 ? "adelante" : "atrás");
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        LinkedHashMap<String, Estacion> abiertas = new LinkedHashMap<>();
        Estacion ultima = null;
        for (String nombre : lector.readLine().split(" ")) {
            Estacion nueva = new Estacion(nombre);
            if (ultima != null) {
                ultima.abrirDespues(nueva);
            }
            abiertas.put(nombre, nueva);
            ultima = nueva;
        }
        String orden = lector.readLine();
        while (orden != null) {
            String[] p = orden.split(" ");
            if (p[0].equals("abrir")) {
                Estacion nueva = new Estacion(p[1]);
                abiertas.get(p[2]).abrirDespues(nueva);
                abiertas.put(p[1], nueva);
            } else if (p[0].equals("cerrar")) {
                abiertas.remove(p[1]).cerrar();
            } else if (p[0].equals("viaje")) {
                System.out.println(p[1] + " a " + p[2] + ": " + viaje(abiertas.get(p[1]), abiertas.get(p[2])));
            } else {
                System.out.println(linea(abiertas.values().iterator().next()));
            }
            orden = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Los dos roles de la asociación, `anterior` y `siguiente`, son dos atributos de tipo `Estacion` dentro de `Estacion`. Un `private` protege de las otras clases, no de otros objetos de la misma: por eso `nueva.anterior = this` compila. Cada punta tiene un `null`, y es lo que obliga a preguntar antes de tocar a una vecina.

<!-- pasos -->
1. Cada estación guarda su nombre, su anterior y su siguiente.
2. Al abrir una después, la nueva queda entre esta y la que le seguía. Dibújalo: cambian cuatro uniones.
3. Une primero la nueva con sus dos vecinas. Al final cambia la siguiente de esta.
4. Al cerrar, une a la anterior con la siguiente, en los dos sentidos.
5. Para contar tramos, avanza desde esta hasta encontrar la otra. Si no aparece, vuelve a partir y retrocede restando.

<!-- ojo -->
En las puntas falta una vecina. Revisa que no sea null antes de usarla.
