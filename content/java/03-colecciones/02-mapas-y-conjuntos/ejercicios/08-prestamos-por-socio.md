---
title: Préstamos por socio
difficulty: dificil
minutes: 20
tags:
  - mapas
  - listas como valores
summary: Lleva qué libros tiene cada socio de una biblioteca, con un máximo por persona.
hints:
  - Un TreeMap<String, ArrayList<String>> guarda los libros de cada socio, y un HashMap<String, String> guarda quién tiene cada libro.
  - text: Al prestar, revisa en el segundo mapa si el libro ya está prestado, y en el primero cuántos libros tiene el socio.
    after: 2
  - text: Cuando un socio devuelve su último libro, quítalo del primer mapa para que no aparezca en el reporte.
    after: 3
tests:
  - in: |-
      prestar ana Rayuela
      prestar luis Rayuela
      prestar ana Ficciones
      prestar ana Aura
      prestar ana Emma
      devolver Rayuela
      prestar luis Rayuela
      devolver Odisea
      reporte
      fin
    out: |
      Prestado Rayuela a ana
      Rayuela lo tiene ana
      Prestado Ficciones a ana
      Prestado Aura a ana
      ana ya tiene 3 libros
      ana devolvió Rayuela
      Prestado Rayuela a luis
      Odisea no está prestado
      ana: [Ficciones, Aura]
      luis: [Rayuela]
  - in: |-
      reporte
      fin
    out: |
      Sin préstamos
  - in: |-
      prestar pip Uno
      devolver Uno
      reporte
      prestar zoe Dos
      prestar bea Tres
      prestar bea Uno
      reporte
      fin
    hidden: true
    out: |
      Prestado Uno a pip
      pip devolvió Uno
      Sin préstamos
      Prestado Dos a zoe
      Prestado Tres a bea
      Prestado Uno a bea
      bea: [Tres, Uno]
      zoe: [Dos]
---

Una biblioteca presta hasta 3 libros por socio, y cada libro se identifica por un título de una palabra. Lee órdenes hasta `fin`:

- `prestar socio libro`: muestra `Prestado libro a socio`. Si el libro ya está prestado, muestra `libro lo tiene` y el socio que lo tiene; si el socio ya tiene 3 libros, `socio ya tiene 3 libros`.
- `devolver libro`: muestra `socio devolvió libro`, o `libro no está prestado`.
- `reporte`: muestra cada socio con libros, en orden alfabético, con sus libros en el orden en que los pidió, o `Sin préstamos`.

Con esta entrada:

```text
prestar ana Rayuela
prestar luis Rayuela
prestar ana Ficciones
prestar ana Aura
prestar ana Emma
devolver Rayuela
prestar luis Rayuela
devolver Odisea
reporte
fin
```

la salida es:

```output
Prestado Rayuela a ana
Rayuela lo tiene ana
Prestado Ficciones a ana
Prestado Aura a ana
ana ya tiene 3 libros
ana devolvió Rayuela
Prestado Rayuela a luis
Odisea no está prestado
ana: [Ficciones, Aura]
luis: [Rayuela]
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TreeMap<String, ArrayList<String>> porSocio = new TreeMap<>();
        HashMap<String, String> quienLoTiene = new HashMap<>();
        String orden = sc.next();
        while (!orden.equals("fin")) {
            if (orden.equals("prestar")) {
                String socio = sc.next();
                String libro = sc.next();
                ArrayList<String> libros = porSocio.getOrDefault(socio, new ArrayList<>());
                if (quienLoTiene.containsKey(libro)) {
                    System.out.println(libro + " lo tiene " + quienLoTiene.get(libro));
                } else if (libros.size() == 3) {
                    System.out.println(socio + " ya tiene 3 libros");
                } else {
                    libros.add(libro);
                    porSocio.put(socio, libros);
                    quienLoTiene.put(libro, socio);
                    System.out.println("Prestado " + libro + " a " + socio);
                }
            } else if (orden.equals("devolver")) {
                String libro = sc.next();
                String socio = quienLoTiene.remove(libro);
                if (socio == null) {
                    System.out.println(libro + " no está prestado");
                } else {
                    ArrayList<String> libros = porSocio.get(socio);
                    libros.remove(libro);
                    if (libros.isEmpty()) {
                        porSocio.remove(socio);
                    }
                    System.out.println(socio + " devolvió " + libro);
                }
            } else if (porSocio.isEmpty()) {
                System.out.println("Sin préstamos");
            } else {
                for (String socio : porSocio.keySet()) {
                    System.out.println(socio + ": " + porSocio.get(socio));
                }
            }
            orden = sc.next();
        }
    }
}
```

<!-- explicacion -->
Los dos mapas responden dos preguntas distintas con rapidez: qué libros tiene un socio, y quién tiene un libro. El precio es mantenerlos de acuerdo, por eso cada préstamo y cada devolución actualizan los dos. `remove` en un mapa devuelve el valor que quitó, o `null` si la clave no estaba, y así una sola línea sirve para quitar y preguntar.
