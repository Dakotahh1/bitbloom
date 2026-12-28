---
title: Lista de tareas
difficulty: facil
minutes: 12
tags:
  - órdenes
  - objetos
summary: Agrega tareas, márcalas como hechas y muéstralas.
hints:
  - Una clase Tarea con la descripción y si está hecha, y un ArrayList<Tarea> en main.
  - text: Después de leer la orden agregar con next(), sc.nextLine().trim() entrega el resto de la línea, que es la descripción.
    after: 2
  - text: Revisa que el número de la tarea esté entre 1 y el tamaño de la lista antes de usar get.
    after: 3
tests:
  - in: |-
      agregar Estudiar Java
      agregar Comprar pan
      hecha 2
      ver
      hecha 2
      hecha 7
      agregar Llamar a la abuela
      ver
      salir
      agregar Esto ya no se procesa
    out: |
      Agregada: Estudiar Java
      Agregada: Comprar pan
      Hecha: Comprar pan
      1. [ ] Estudiar Java
      2. [x] Comprar pan
      La tarea 2 ya estaba hecha
      No existe la tarea 7
      Agregada: Llamar a la abuela
      1. [ ] Estudiar Java
      2. [x] Comprar pan
      3. [ ] Llamar a la abuela
      Pendientes: 2
  - in: ver
    out: |
      No hay tareas
      Pendientes: 0
  - in: |-
      hecha 1
      agregar A
      hecha 1
      hecha 0
      ver
    hidden: true
    out: |
      No existe la tarea 1
      Agregada: A
      Hecha: A
      No existe la tarea 0
      1. [x] A
      Pendientes: 0
---

Lee órdenes hasta `salir` o hasta que se acabe la entrada:

- `agregar descripción`: agrega una tarea pendiente, cuya descripción es el resto de la línea, y muestra `Agregada: ` y la descripción.
- `hecha número`: marca esa tarea como hecha y muestra `Hecha: ` y la descripción. Si no existe, muestra `No existe la tarea ` y el número; si ya estaba hecha, `La tarea número ya estaba hecha`.
- `ver`: muestra las tareas numeradas desde 1, con `[x]` las hechas y `[ ]` las pendientes, o `No hay tareas`.

Al terminar, muestra cuántas tareas quedaron pendientes.

Con esta entrada:

```text
agregar Estudiar Java
agregar Comprar pan
hecha 2
ver
hecha 2
hecha 7
agregar Llamar a la abuela
ver
salir
agregar Esto ya no se procesa
```

la salida es:

```output
Agregada: Estudiar Java
Agregada: Comprar pan
Hecha: Comprar pan
1. [ ] Estudiar Java
2. [x] Comprar pan
La tarea 2 ya estaba hecha
No existe la tarea 7
Agregada: Llamar a la abuela
1. [ ] Estudiar Java
2. [x] Comprar pan
3. [ ] Llamar a la abuela
Pendientes: 2
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Tarea {
    private String descripcion;
    private boolean hecha;

    public Tarea(String descripcion) {
        this.descripcion = descripcion;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public boolean estaHecha() {
        return hecha;
    }

    public void completar() {
        hecha = true;
    }

    @Override
    public String toString() {
        return (hecha ? "[x] " : "[ ] ") + descripcion;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Tarea> tareas = new ArrayList<>();
        while (sc.hasNext()) {
            String orden = sc.next();
            if (orden.equals("salir")) {
                break;
            }
            if (orden.equals("agregar")) {
                Tarea t = new Tarea(sc.nextLine().trim());
                tareas.add(t);
                System.out.println("Agregada: " + t.getDescripcion());
            } else if (orden.equals("hecha")) {
                int n = sc.nextInt();
                if (n < 1 || n > tareas.size()) {
                    System.out.println("No existe la tarea " + n);
                } else if (tareas.get(n - 1).estaHecha()) {
                    System.out.println("La tarea " + n + " ya estaba hecha");
                } else {
                    tareas.get(n - 1).completar();
                    System.out.println("Hecha: " + tareas.get(n - 1).getDescripcion());
                }
            } else {
                if (tareas.isEmpty()) {
                    System.out.println("No hay tareas");
                }
                for (int i = 0; i < tareas.size(); i++) {
                    System.out.println((i + 1) + ". " + tareas.get(i));
                }
            }
        }
        int pendientes = 0;
        for (Tarea t : tareas) {
            if (!t.estaHecha()) {
                pendientes++;
            }
        }
        System.out.println("Pendientes: " + pendientes);
    }
}
```

<!-- explicacion -->
El usuario numera desde 1 y la lista desde 0, por eso aparece `n - 1` en cada acceso. El número se revisa antes de usar `get`: un índice fuera de la lista es un error del programa, no un dato malo que haya que atrapar. Después del `break`, el programa sigue con el conteo final, igual que cuando se acaba la entrada.

<!-- pasos -->
1. La tarea guarda su descripción y si está hecha, y se muestra con su marca.
2. Lee órdenes mientras queden, y detente con salir.
3. Al agregar, la descripción es todo lo que queda de la línea, sin el espacio del principio.
4. Para marcar una, revisa primero que el número exista y después que no estuviera hecha.
5. Al ver, muéstralas numeradas, o avisa que no hay.
6. Al final cuenta las que siguen pendientes.

<!-- ojo -->
Las pendientes se muestran siempre al terminar, también si nunca llega salir.

<!-- pregunta -->
```quiz
question: Hay 2 tareas y llega «hecha 0». ¿Qué se muestra?
options:
  - Hecha, y la primera descripción
  - No existe la tarea 0
  - Nada
answer: 1
explain: Las tareas se numeran desde 1, así que el 0 no es ninguna.
```
