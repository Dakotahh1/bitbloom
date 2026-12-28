---
title: Préstamos por socio
difficulty: dificil
minutes: 20
tags:
  - mapas
  - listas como valores
  - diagrama de clases
summary: Implementa una biblioteca que lleva con dos mapas qué libros tiene cada socio y quién tiene cada libro.
hints:
  - porSocio va de cada socio a la lista de sus libros, y quienLoTiene, de cada libro a su socio. Cada préstamo y cada devolución cambian los dos.
  - text: quienTiene es un get del segundo mapa. puedePedir es verdadero si el socio no está en el primero o tiene menos de 3 libros.
    after: 2
  - text: remove de un mapa devuelve el valor que quitó, o null si la clave no estaba. Cuando un socio devuelve su último libro, quítalo de porSocio para que no aparezca en el reporte.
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

Una biblioteca presta hasta 3 libros por socio, y cada libro se identifica por un título de una palabra. Implementa este diagrama:

```uml
class Biblioteca
  - porSocio: TreeMap<String, ArrayList<String>>
  - quienLoTiene: HashMap<String, String>
  + quienTiene(libro: String): String
  + puedePedir(socio: String): boolean
  + prestar(socio: String, libro: String)
  + devolver(libro: String): String
  + estaVacia(): boolean
  + mostrar()
```

`quienTiene` devuelve el socio que tiene el libro, o `null`; `devolver` devuelve el socio que lo tenía, o `null` si no estaba prestado. `mostrar` muestra cada socio con libros, en orden alfabético, con sus libros en el orden en que los pidió.

Lee órdenes hasta `fin`:

- `prestar socio libro`: muestra `Prestado libro a socio`. Si el libro ya está prestado, muestra `libro lo tiene` y el socio que lo tiene; si el socio ya tiene 3 libros, `socio ya tiene 3 libros`.
- `devolver libro`: muestra `socio devolvió libro`, o `libro no está prestado`.
- `reporte`: muestra la biblioteca, o `Sin préstamos`.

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

class Biblioteca {
    private TreeMap<String, ArrayList<String>> porSocio = new TreeMap<>();
    private HashMap<String, String> quienLoTiene = new HashMap<>();

    public String quienTiene(String libro) {
        return quienLoTiene.get(libro);
    }

    public boolean puedePedir(String socio) {
        return !porSocio.containsKey(socio) || porSocio.get(socio).size() < 3;
    }

    public void prestar(String socio, String libro) {
        if (!porSocio.containsKey(socio)) {
            porSocio.put(socio, new ArrayList<>());
        }
        porSocio.get(socio).add(libro);
        quienLoTiene.put(libro, socio);
    }

    public String devolver(String libro) {
        String socio = quienLoTiene.remove(libro);
        if (socio != null) {
            ArrayList<String> libros = porSocio.get(socio);
            libros.remove(libro);
            if (libros.isEmpty()) {
                porSocio.remove(socio);
            }
        }
        return socio;
    }

    public boolean estaVacia() {
        return porSocio.isEmpty();
    }

    public void mostrar() {
        for (String socio : porSocio.keySet()) {
            System.out.println(socio + ": " + porSocio.get(socio));
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Biblioteca biblioteca = new Biblioteca();
        String orden = sc.next();
        while (!orden.equals("fin")) {
            if (orden.equals("prestar")) {
                String socio = sc.next();
                String libro = sc.next();
                String duenio = biblioteca.quienTiene(libro);
                if (duenio != null) {
                    System.out.println(libro + " lo tiene " + duenio);
                } else if (!biblioteca.puedePedir(socio)) {
                    System.out.println(socio + " ya tiene 3 libros");
                } else {
                    biblioteca.prestar(socio, libro);
                    System.out.println("Prestado " + libro + " a " + socio);
                }
            } else if (orden.equals("devolver")) {
                String libro = sc.next();
                String socio = biblioteca.devolver(libro);
                if (socio == null) {
                    System.out.println(libro + " no está prestado");
                } else {
                    System.out.println(socio + " devolvió " + libro);
                }
            } else if (biblioteca.estaVacia()) {
                System.out.println("Sin préstamos");
            } else {
                biblioteca.mostrar();
            }
            orden = sc.next();
        }
    }
}
```

<!-- explicacion -->
Los dos mapas responden dos preguntas distintas con rapidez: qué libros tiene un socio, y quién tiene un libro. El precio es mantenerlos de acuerdo, y para eso sirve la clase: como los mapas son privados, solo `prestar` y `devolver` los cambian, y los dos se actualizan siempre juntos. El `main` nunca puede dejar un libro anotado en un mapa y olvidado en el otro.

<!-- pasos -->
1. Son dos mapas: uno dice qué libros tiene cada socio y el otro, quién tiene cada libro.
2. Al prestar, revisa primero el libro y después cuántos tiene el socio.
3. Si se puede, anota el préstamo en los dos mapas.
4. Al devolver, quita el libro de los dos. Si el socio queda sin libros, sácalo también.
5. El reporte recorre los socios, que ya salen en orden alfabético.

<!-- ojo -->
Un socio que devolvió todo no puede aparecer en el reporte con una lista vacía.

<!-- pregunta -->
```quiz
question: Ana tiene 3 libros y pide uno que tiene Luis. ¿Qué se muestra?
options:
  - Que Ana ya tiene 3 libros
  - Que el libro lo tiene Luis
  - Los dos mensajes
answer: 1
explain: El enunciado mira primero si el libro está prestado.
```
