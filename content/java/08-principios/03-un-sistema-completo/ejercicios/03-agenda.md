---
title: Agenda de contactos
difficulty: media
minutes: 18
tags:
  - capas
  - archivos
  - TreeMap
summary: Una agenda que se carga desde un archivo, recibe órdenes y se vuelve a guardar.
hints:
  - Una clase Agenda con un TreeMap<String, String> y métodos que lanzan una AgendaException cuando algo no se puede hacer.
  - text: Si contactos.txt no existe, atrapa el FileNotFoundException al cargar y sigue con la agenda vacía.
    after: 2
  - text: Al final, guarda con new PrintWriter("contactos.txt"); el TreeMap deja los nombres en orden alfabético.
    after: 3
tests:
  - in: |-
      buscar Ana
      buscar Pedro
      agregar Pedro 944443333
      agregar Ana 900000000
      cambiar Luis 966667777
      borrar Marta
      borrar Marta
      lista
    files:
      contactos.txt: |
        Marta 912345678
        Ana 987654321
        Luis 955512345
    expectedFiles:
      contactos.txt: |
        Ana 987654321
        Luis 966667777
        Pedro 944443333
    out: |
      Ana: 987654321
      No está Pedro
      Agregado Pedro
      Ana ya está en la agenda
      Actualizado Luis
      Borrado Marta
      No está Marta
      Ana: 987654321
      Luis: 966667777
      Pedro: 944443333
      Contactos guardados: 3
  - in: |-
      lista
      agregar Pip 911111111
    expectedFiles:
      contactos.txt: |
        Pip 911111111
    out: |
      Agenda vacía
      Agregado Pip
      Contactos guardados: 1
  - in: |-
      cambiar Zoe 1
      borrar Ana
      lista
      agregar Ana 2
      buscar Ana
    files:
      contactos.txt: |
        Ana 987654321
    expectedFiles:
      contactos.txt: |
        Ana 2
    hidden: true
    out: |
      No está Zoe
      Borrado Ana
      Agenda vacía
      Agregado Ana
      Ana: 2
      Contactos guardados: 1
---

El archivo `contactos.txt` tiene un contacto por línea, con su nombre y su teléfono. Si no existe, la agenda parte vacía. Escribe una clase `Agenda` con la lógica y una excepción propia `AgendaException`.

El diagrama de clases es:

```uml
class Agenda
  - contactos: TreeMap<String,String>
  + cargar(archivo: String)
  + guardar(archivo: String)
  - revisarQueExista(nombre: String)
  + buscar(nombre: String): String
  + agregar(nombre: String, telefono: String)
  + cambiar(nombre: String, telefono: String)
  + borrar(nombre: String)
  + getContactos(): TreeMap<String,String>

class Exception
class AgendaException

Agenda ..> AgendaException : lanza
Exception <|-- AgendaException

fila: Exception
fila: Agenda AgendaException
```

Lee órdenes hasta que se acabe la entrada:

- `buscar nombre`: muestra `nombre: teléfono`.
- `agregar nombre teléfono`: muestra `Agregado ` y el nombre. Si ya existe, el error es `nombre ya está en la agenda`.
- `cambiar nombre teléfono`: muestra `Actualizado ` y el nombre.
- `borrar nombre`: muestra `Borrado ` y el nombre.
- `lista`: muestra cada contacto como `nombre: teléfono`, en orden alfabético, o `Agenda vacía`.

En `buscar`, `cambiar` y `borrar`, un nombre que no está da el error `No está ` y el nombre. Los errores se muestran tal cual. Al final, guarda la agenda en `contactos.txt`, en orden alfabético y con el mismo formato, y muestra cuántos contactos guardaste.

Con este archivo:

```txt file=contactos.txt
Marta 912345678
Ana 987654321
Luis 955512345
```

y esta entrada:

```text
buscar Ana
buscar Pedro
agregar Pedro 944443333
agregar Ana 900000000
cambiar Luis 966667777
borrar Marta
borrar Marta
lista
```

la salida es:

```output
Ana: 987654321
No está Pedro
Agregado Pedro
Ana ya está en la agenda
Actualizado Luis
Borrado Marta
No está Marta
Ana: 987654321
Luis: 966667777
Pedro: 944443333
Contactos guardados: 3
```

y `contactos.txt` queda así:

```text
Ana 987654321
Luis 966667777
Pedro 944443333
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.Scanner;
import java.util.TreeMap;

class AgendaException extends Exception {
    public AgendaException(String mensaje) {
        super(mensaje);
    }
}

class Agenda {
    private TreeMap<String, String> contactos = new TreeMap<>();

    public void cargar(String archivo) throws FileNotFoundException {
        try (Scanner sc = new Scanner(new File(archivo))) {
            while (sc.hasNext()) {
                contactos.put(sc.next(), sc.next());
            }
        }
    }

    public void guardar(String archivo) throws FileNotFoundException {
        try (PrintWriter salida = new PrintWriter(archivo)) {
            for (String nombre : contactos.keySet()) {
                salida.println(nombre + " " + contactos.get(nombre));
            }
        }
    }

    private void revisarQueExista(String nombre) throws AgendaException {
        if (!contactos.containsKey(nombre)) {
            throw new AgendaException("No está " + nombre);
        }
    }

    public String buscar(String nombre) throws AgendaException {
        revisarQueExista(nombre);
        return contactos.get(nombre);
    }

    public void agregar(String nombre, String telefono) throws AgendaException {
        if (contactos.containsKey(nombre)) {
            throw new AgendaException(nombre + " ya está en la agenda");
        }
        contactos.put(nombre, telefono);
    }

    public void cambiar(String nombre, String telefono) throws AgendaException {
        revisarQueExista(nombre);
        contactos.put(nombre, telefono);
    }

    public void borrar(String nombre) throws AgendaException {
        revisarQueExista(nombre);
        contactos.remove(nombre);
    }

    public TreeMap<String, String> getContactos() {
        return new TreeMap<>(contactos);
    }
}

public class Main {
    public static void main(String[] args) {
        Agenda agenda = new Agenda();
        try {
            agenda.cargar("contactos.txt");
        } catch (FileNotFoundException e) {
            // Sin archivo, la agenda parte vacía.
        }
        Scanner sc = new Scanner(System.in);
        while (sc.hasNext()) {
            String orden = sc.next();
            try {
                if (orden.equals("lista")) {
                    TreeMap<String, String> todos = agenda.getContactos();
                    if (todos.isEmpty()) {
                        System.out.println("Agenda vacía");
                    }
                    for (String nombre : todos.keySet()) {
                        System.out.println(nombre + ": " + todos.get(nombre));
                    }
                } else {
                    String nombre = sc.next();
                    if (orden.equals("buscar")) {
                        System.out.println(nombre + ": " + agenda.buscar(nombre));
                    } else if (orden.equals("agregar")) {
                        agenda.agregar(nombre, sc.next());
                        System.out.println("Agregado " + nombre);
                    } else if (orden.equals("cambiar")) {
                        agenda.cambiar(nombre, sc.next());
                        System.out.println("Actualizado " + nombre);
                    } else {
                        agenda.borrar(nombre);
                        System.out.println("Borrado " + nombre);
                    }
                }
            } catch (AgendaException e) {
                System.out.println(e.getMessage());
            }
        }
        try {
            agenda.guardar("contactos.txt");
            System.out.println("Contactos guardados: " + agenda.getContactos().size());
        } catch (FileNotFoundException e) {
            System.out.println("No pude guardar contactos.txt");
        }
    }
}
```

<!-- explicacion -->
`Agenda` reúne la lógica y la persistencia, y `main` es la interfaz: lee, llama y muestra. El único `catch` vacío del programa es a propósito, y lleva un comentario que lo explica, porque una agenda nueva todavía no tiene archivo. En `cambiar`, `sc.next()` se lee aunque el nombre no exista, para no dejar el teléfono esperando en la entrada como si fuera la orden siguiente.

<!-- pasos -->
1. La agenda guarda los contactos en un mapa ordenado por nombre.
2. Un método privado revisa que el nombre exista y, si no, lanza tu excepción. Lo usan buscar, cambiar y borrar.
3. Agregar hace la revisión contraria.
4. Cargar lee un nombre y un teléfono mientras quede algo. Guardar escribe una línea por contacto.
5. El programa intenta cargar. Si el archivo no existe, sigue con la agenda vacía.
6. Con cada orden atrapa la excepción y muestra su mensaje. Al final, guarda.

<!-- ojo -->
Los errores se muestran tal cual, sin ninguna palabra antes.

<!-- pregunta -->
```quiz
question: Llegan «agregar Eva 911112222» y «agregar Eva 933334444». ¿Qué teléfono queda guardado?
options:
  - "911112222"
  - "933334444"
  - Ninguno
answer: 0
explain: La segunda se rechaza, porque Eva ya está. Para eso existe cambiar.
```
