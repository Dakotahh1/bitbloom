---
title: Programas con menú
minutes: 15
---

Muchos programas de consola funcionan igual: muestran las opciones, leen la elegida, la ejecutan y vuelven a empezar, hasta que se elige salir. Este maneja una lista de compras. Ejecútalo y prueba sus opciones; escribe también alguna letra donde va un número:

```java run
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    static Scanner sc = new Scanner(System.in);
    static ArrayList<String> compras = new ArrayList<>();

    // Lee un entero; si viene otra cosa, avisa y vuelve a leer.
    static int leerEntero() {
        while (!sc.hasNextInt()) {
            System.out.print(sc.next() + " no es un número. Intenta otra vez: ");
        }
        return sc.nextInt();
    }

    static void agregar() {
        System.out.print("Producto: ");
        compras.add(sc.next());
    }

    static void ver() {
        if (compras.isEmpty()) {
            System.out.println("La lista está vacía");
        }
        for (int i = 0; i < compras.size(); i++) {
            System.out.println((i + 1) + ". " + compras.get(i));
        }
    }

    static void quitar() {
        System.out.print("Número: ");
        int n = leerEntero();
        if (n < 1 || n > compras.size()) {
            System.out.println("No existe el número " + n);
        } else {
            System.out.println("Quité " + compras.remove(n - 1));
        }
    }

    public static void main(String[] args) {
        int opcion;
        do {
            System.out.println("1) Agregar  2) Ver  3) Quitar  0) Salir");
            System.out.print("Opción: ");
            opcion = leerEntero();
            switch (opcion) {
                case 1:
                    agregar();
                    break;
                case 2:
                    ver();
                    break;
                case 3:
                    quitar();
                    break;
                case 0:
                    System.out.println("Hasta pronto");
                    break;
                default:
                    System.out.println("Opción inválida");
            }
        } while (opcion != 0);
    }
}
```

Una sesión con este programa se ve así:

```console
1) Agregar  2) Ver  3) Quitar  0) Salir
Opción: 1
Producto: pan
1) Agregar  2) Ver  3) Quitar  0) Salir
Opción: dos
dos no es un número. Intenta otra vez: 2
1. pan
1) Agregar  2) Ver  3) Quitar  0) Salir
Opción: 0
Hasta pronto
```

## Las tres ideas

- **Un método por opción.** `main` solo muestra el menú y reparte el trabajo, así que se lee de una mirada. Si una opción crece, crece su método y no el `switch`.
- **Un ciclo que se repite al menos una vez.** El menú siempre se muestra antes de preguntar, por eso calza el `do { ... } while (opcion != 0)`.
- **Leer sin caerse.** Un usuario puede escribir cualquier cosa. `leerEntero` pregunta con `hasNextInt()` antes de leer, y saca con `next()` lo que no sirve. Revisar antes es más simple que atrapar el `InputMismatchException`, y el programa nunca se detiene por un error de tipeo.

```pip
idea: Con un método corto por opción, agregar una es escribir su método y una línea más en el switch.
question: El programa espera un número y alguien escribe «dos». ¿Qué hace leerEntero?
options:
  - Lo convierte en 2
  - Lo saca, avisa y vuelve a leer
  - Detiene el programa
answer: 1
explain: hasNextInt responde que no es un entero, y next lo quita para que no siga estorbando.
```

El `Scanner` y la lista son atributos `static` de la clase, para que todos los métodos los usen sin pasarlos como parámetros. En un programa más grande, eso se ordena mejor con objetos, como se ve en la próxima lección.

## Órdenes en vez de números

En vez de opciones numeradas, un programa puede leer órdenes escritas, como `agregar pan` o `quitar 2`. La primera palabra dice qué hacer y el resto son los datos:

```java
String orden = sc.next();
if (orden.equals("agregar")) {
    compras.add(sc.next());
} else if (orden.equals("quitar")) {
    int n = sc.nextInt();
    // ...
}
```

Los ejercicios de este tema usan órdenes así, sin menús ni mensajes que pidan datos, para que sea fácil probarlos con una entrada fija.

```quiz
question: Un menú se escribe con while (opcion != 0) { ... } y opcion parte en 0. ¿Qué pasa al ejecutarlo?
options:
  - El menú se muestra una vez
  - El ciclo nunca se ejecuta y el programa termina sin mostrar nada
  - El programa no compila
  - El menú se repite para siempre
answer: 1
explain: while revisa la condición antes de la primera vuelta, y 0 != 0 es falso. Por eso conviene do-while, que ejecuta el bloque una vez antes de preguntar, o partir opcion en un valor distinto de 0.
```
