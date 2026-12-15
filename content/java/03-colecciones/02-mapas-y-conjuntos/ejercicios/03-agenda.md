---
title: Agenda telefónica
difficulty: facil
minutes: 8
tags:
  - HashMap
summary: Guarda, busca y borra teléfonos por nombre.
hints:
  - Un HashMap<String, String> guarda el teléfono de cada nombre.
  - text: Para saber si agregar es un cambio, pregunta containsKey antes del put.
    after: 2
tests:
  - in: |-
      agregar Ana 912345678
      agregar Luis 987654321
      buscar Ana
      agregar Ana 911112222
      buscar Ana
      borrar Luis
      buscar Luis
      fin
    out: |
      Guardado Ana
      Guardado Luis
      912345678
      Actualizado Ana
      911112222
      Borrado Luis
      Luis no está
      Contactos: 1
  - in: |-
      buscar Pip
      borrar Pip
      fin
    out: |
      Pip no está
      Pip no está
      Contactos: 0
  - in: |-
      agregar a 1
      agregar b 2
      agregar c 3
      borrar b
      agregar b 4
      buscar b
      fin
    hidden: true
    out: |
      Guardado a
      Guardado b
      Guardado c
      Borrado b
      Guardado b
      4
      Contactos: 3
---

Lee órdenes hasta `fin`:

- `agregar nombre teléfono`: muestra `Guardado nombre`, o `Actualizado nombre` si ya tenía teléfono.
- `buscar nombre`: muestra el teléfono, o `nombre no está`.
- `borrar nombre`: muestra `Borrado nombre`, o `nombre no está`.

Al final, muestra cuántos contactos quedaron.

Con esta entrada:

```text
agregar Ana 912345678
agregar Luis 987654321
buscar Ana
agregar Ana 911112222
buscar Ana
borrar Luis
buscar Luis
fin
```

la salida es:

```output
Guardado Ana
Guardado Luis
912345678
Actualizado Ana
911112222
Borrado Luis
Luis no está
Contactos: 1
```

<!-- solucion -->
```java
import java.util.HashMap;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        HashMap<String, String> agenda = new HashMap<>();
        String orden = sc.next();
        while (!orden.equals("fin")) {
            String nombre = sc.next();
            if (orden.equals("agregar")) {
                String telefono = sc.next();
                System.out.println((agenda.containsKey(nombre) ? "Actualizado " : "Guardado ") + nombre);
                agenda.put(nombre, telefono);
            } else if (!agenda.containsKey(nombre)) {
                System.out.println(nombre + " no está");
            } else if (orden.equals("buscar")) {
                System.out.println(agenda.get(nombre));
            } else {
                agenda.remove(nombre);
                System.out.println("Borrado " + nombre);
            }
            orden = sc.next();
        }
        System.out.println("Contactos: " + agenda.size());
    }
}
```

<!-- explicacion -->
El teléfono se guarda como texto, no como número: no se suma ni se multiplica, y como texto conserva un posible cero al principio. Aquí `HashMap` basta, porque el programa nunca recorre la agenda: solo busca por nombre.
