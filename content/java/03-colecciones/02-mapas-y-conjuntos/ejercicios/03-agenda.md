---
title: Agenda telefónica
difficulty: facil
minutes: 8
tags:
  - HashMap en atributos
  - 'null'
summary: Completa una agenda que guarda, busca y borra teléfonos en un mapa privado.
hints:
  - Para saber si guardar es un cambio, pregunta containsKey antes del put.
  - text: get devuelve null cuando la clave no está, justo lo que buscar tiene que devolver.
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

El `main` ya está escrito. Completa la clase `Agenda`, que guarda el teléfono de cada nombre en un `HashMap` privado:

- `guardar(nombre, telefono)` guarda el teléfono y devuelve si ese nombre ya tenía uno;
- `buscar(nombre)` devuelve el teléfono, o `null` si el nombre no está;
- `borrar(nombre)` quita el contacto y devuelve si estaba;
- `cantidad()` dice cuántos contactos hay.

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

<!-- plantilla -->
```java
import java.util.HashMap;
import java.util.Scanner;

class Agenda {
    private HashMap<String, String> contactos = new HashMap<>();

    public boolean guardar(String nombre, String telefono) {
        return false;
    }

    public String buscar(String nombre) {
        return null;
    }

    public boolean borrar(String nombre) {
        return false;
    }

    public int cantidad() {
        return 0;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Agenda agenda = new Agenda();
        String orden = sc.next();
        while (!orden.equals("fin")) {
            String nombre = sc.next();
            if (orden.equals("agregar")) {
                if (agenda.guardar(nombre, sc.next())) {
                    System.out.println("Actualizado " + nombre);
                } else {
                    System.out.println("Guardado " + nombre);
                }
            } else if (orden.equals("buscar")) {
                String telefono = agenda.buscar(nombre);
                if (telefono == null) {
                    System.out.println(nombre + " no está");
                } else {
                    System.out.println(telefono);
                }
            } else if (agenda.borrar(nombre)) {
                System.out.println("Borrado " + nombre);
            } else {
                System.out.println(nombre + " no está");
            }
            orden = sc.next();
        }
        System.out.println("Contactos: " + agenda.cantidad());
    }
}
```

<!-- solucion -->
```java
import java.util.HashMap;
import java.util.Scanner;

class Agenda {
    private HashMap<String, String> contactos = new HashMap<>();

    public boolean guardar(String nombre, String telefono) {
        boolean yaEstaba = contactos.containsKey(nombre);
        contactos.put(nombre, telefono);
        return yaEstaba;
    }

    public String buscar(String nombre) {
        return contactos.get(nombre);
    }

    public boolean borrar(String nombre) {
        if (!contactos.containsKey(nombre)) {
            return false;
        }
        contactos.remove(nombre);
        return true;
    }

    public int cantidad() {
        return contactos.size();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Agenda agenda = new Agenda();
        String orden = sc.next();
        while (!orden.equals("fin")) {
            String nombre = sc.next();
            if (orden.equals("agregar")) {
                if (agenda.guardar(nombre, sc.next())) {
                    System.out.println("Actualizado " + nombre);
                } else {
                    System.out.println("Guardado " + nombre);
                }
            } else if (orden.equals("buscar")) {
                String telefono = agenda.buscar(nombre);
                if (telefono == null) {
                    System.out.println(nombre + " no está");
                } else {
                    System.out.println(telefono);
                }
            } else if (agenda.borrar(nombre)) {
                System.out.println("Borrado " + nombre);
            } else {
                System.out.println(nombre + " no está");
            }
            orden = sc.next();
        }
        System.out.println("Contactos: " + agenda.cantidad());
    }
}
```

<!-- explicacion -->
El teléfono se guarda como texto, no como número: no se suma ni se multiplica, y como texto conserva un posible cero al principio. Aquí `HashMap` basta, porque la agenda nunca se recorre: solo se busca por nombre. Que `buscar` devuelva `null` es una forma común en Java de decir "no hay": por eso el `main` lo compara con `==` antes de usar el resultado.

<!-- pasos -->
1. Al guardar, pregunta primero si el nombre ya está y recuerda la respuesta.
2. Guarda el teléfono, que reemplaza al anterior, y entrega esa respuesta.
3. Buscar es pedirle al mapa el valor de ese nombre.
4. Al borrar, revisa si está. Si está, quítalo y responde que sí.

<!-- ojo -->
Si preguntas después de guardar, el nombre siempre va a estar.
