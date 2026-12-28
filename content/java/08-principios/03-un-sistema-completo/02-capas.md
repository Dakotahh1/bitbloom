---
title: Un programa por capas
minutes: 20
---

Cuando un programa crece, meter todo en `main` lo vuelve imposible de seguir: leer datos, aplicar reglas, guardar archivos y mostrar mensajes quedan mezclados. La solución es separar el programa en **capas**, cada una con un solo trabajo:

| Capa | Hace | No hace |
| --- | --- | --- |
| Modelo | representa los datos y sus reglas: `Tarea`, `Libro`, `Cuenta` | leer ni mostrar nada |
| Lógica | las operaciones del sistema, sobre colecciones de modelos; lanza excepciones cuando una regla no se cumple | leer ni mostrar nada |
| Persistencia | carga y guarda los datos en archivos | decidir reglas |
| Interfaz | lee las órdenes, llama a la lógica y muestra resultados o errores | aplicar reglas |

Este sistema de tareas tiene un modelo, una lógica y una interfaz. Para que se pueda ejecutar sin escribir, las órdenes vienen en un arreglo:

```java run
import java.util.ArrayList;

// Modelo: una tarea y sus reglas.
class Tarea {
    private String descripcion;
    private boolean hecha;

    public Tarea(String descripcion) {
        if (descripcion.trim().isEmpty()) {
            throw new IllegalArgumentException("la tarea no tiene descripción");
        }
        this.descripcion = descripcion;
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

class TareaException extends Exception {
    public TareaException(String mensaje) {
        super(mensaje);
    }
}

// Lógica: lo que se puede hacer con las tareas. No lee ni muestra nada.
class GestorTareas {
    private ArrayList<Tarea> tareas = new ArrayList<>();

    public void agregar(String descripcion) {
        tareas.add(new Tarea(descripcion));
    }

    public void completar(int numero) throws TareaException {
        if (numero < 1 || numero > tareas.size()) {
            throw new TareaException("no existe la tarea " + numero);
        }
        Tarea t = tareas.get(numero - 1);
        if (t.estaHecha()) {
            throw new TareaException("la tarea " + numero + " ya estaba hecha");
        }
        t.completar();
    }

    public ArrayList<Tarea> getTareas() {
        return new ArrayList<>(tareas);
    }
}

// Interfaz: recibe órdenes, llama a la lógica y muestra lo que pasó.
public class Main {
    public static void main(String[] args) {
        GestorTareas gestor = new GestorTareas();
        String[] ordenes = {"agregar Estudiar Java", "agregar Comprar pan", "hecha 2", "hecha 2", "hecha 5", "ver"};
        for (String orden : ordenes) {
            String comando = orden.split(" ")[0];
            String resto = orden.substring(comando.length()).trim();
            try {
                if (comando.equals("agregar")) {
                    gestor.agregar(resto);
                } else if (comando.equals("hecha")) {
                    gestor.completar(Integer.parseInt(resto));
                } else {
                    for (Tarea t : gestor.getTareas()) {
                        System.out.println(t);
                    }
                }
            } catch (TareaException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
    }
}
```

```output
Error: la tarea 2 ya estaba hecha
Error: no existe la tarea 5
[ ] Estudiar Java
[x] Comprar pan
```

- `GestorTareas` nunca escribe en pantalla: cuando algo no se puede, lanza una excepción con el motivo, y la interfaz decide cómo mostrarlo.
- `getTareas` entrega una copia de la lista, para que nadie de afuera pueda agregar o borrar tareas saltándose las reglas.
- Cambiar la interfaz, por ejemplo de órdenes escritas a un menú numerado, no toca ni una línea de `Tarea` ni de `GestorTareas`.

```pip
idea: Cada capa sabe una sola cosa. El modelo, sus reglas. La lógica, las operaciones. La interfaz, cómo conversar con la persona.
question: Ahora las tareas tienen una prioridad que va de 1 a 3. ¿Dónde se revisa?
options:
  - En Tarea
  - En Main
  - En el archivo
answer: 0
explain: Es una regla de cada tarea, así que la cuida el modelo.
```

## El diseño en UML

Antes de escribir un sistema, conviene dibujar sus clases. El diagrama de este ejemplo es:

```uml
class Main
  + main(args: String[]) {static}

class GestorTareas
  - tareas: ArrayList<Tarea>
  + agregar(d: String)
  + completar(n: int)
  + getTareas(): ArrayList<Tarea>

class Tarea
  - descripcion: String
  - hecha: boolean
  + completar()
  + estaHecha(): boolean

Main ..> GestorTareas : usa
GestorTareas "1" *-- "*" Tarea
```

- La flecha punteada de `Main` a `GestorTareas` dice que `Main` **usa** al gestor.
- El rombo relleno del lado de `GestorTareas` dice que el gestor **contiene** las tareas: son parte de él. El `1` y el `*` dicen que un gestor tiene muchas tareas.
- `-` marca lo privado y `+` lo público, igual que en los diagramas anteriores.

## Modelo, vista y controlador

Esta forma de separar tiene un nombre muy usado: **MVC**, por modelo, vista y controlador. El modelo son los datos y sus reglas; la vista es lo que se muestra, y el controlador recibe las acciones del usuario y llama al modelo. En un programa de consola, la vista y el controlador suelen vivir juntos en la clase que tiene el `main`, como aquí. En una aplicación con ventanas o en una página web, la idea es la misma, aunque cada parte crece.

## Por dónde empezar un sistema

1. Lee el enunciado y anota los sustantivos: suelen ser las clases del modelo.
2. Anota los verbos: suelen ser los métodos de la lógica.
3. Para cada regla ("no se puede prestar un libro prestado"), decide qué método la revisa y qué excepción lanza.
4. Dibuja el diagrama, escribe el modelo, después la lógica y al final la interfaz.

```pip
idea: "Parte por lo que no depende de nadie: el modelo se puede probar antes de que exista el resto."
```

```quiz
question: En un sistema por capas, ¿dónde debería ir System.out.println("No hay stock")?
options:
  - En la clase Producto, el modelo
  - En el método vender de la lógica
  - En la interfaz, al atrapar la excepción que lanzó la lógica
  - En la clase que guarda el archivo
answer: 2
explain: La lógica avisa del problema lanzando una excepción, y la interfaz decide cómo mostrarlo. Así la misma lógica sirve para una consola, una ventana o una página web.
```
