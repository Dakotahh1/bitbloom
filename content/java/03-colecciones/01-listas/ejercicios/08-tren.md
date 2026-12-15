---
title: Un tren de vagones
difficulty: dificil
minutes: 22
tags:
  - listas de objetos
  - diagrama de clases
  - composición
summary: Implementa un tren que agrega, llena, vacía y quita vagones guardados en una lista.
hints:
  - Vagon.subir(personas) sube solo las que caben, Math.min(personas, capacidad - ocupados), y devuelve cuántas subió. bajar hace lo mismo con las que hay.
  - text: Tren.subir recorre los vagones en orden y le resta a las personas las que subió cada uno. Devuelve la suma.
    after: 2
  - text: Los vagones se numeran desde 1, así que el vagón n está en vagones.get(n - 1). Al quitar uno, los de atrás pasan a tener un número menos.
    after: 3
tests:
  - in: |-
      agregar 10
      agregar 5
      subir 12
      estado
      bajar 1 4
      subir 10
      quitar 2
      bajar 2 9
      quitar 2
      estado
      fin
    out: |
      Vagón 1 agregado
      Vagón 2 agregado
      Subieron 12
      Vagón 1: 10/10
      Vagón 2: 2/5
      Bajaron 4 del vagón 1
      Subieron 7
      Quedaron 3 en el andén
      El vagón 2 no está vacío
      Bajaron 5 del vagón 2
      Vagón 2 quitado
      Vagón 1: 10/10
  - in: |-
      estado
      subir 3
      quitar 1
      fin
    out: |
      Tren sin vagones
      Subieron 0
      Quedaron 3 en el andén
      No existe el vagón 1
  - in: |-
      agregar 3
      agregar 4
      agregar 5
      quitar 1
      estado
      subir 6
      bajar 3 1
      bajar 2 9
      estado
      fin
    hidden: true
    out: |
      Vagón 1 agregado
      Vagón 2 agregado
      Vagón 3 agregado
      Vagón 1 quitado
      Vagón 1: 0/4
      Vagón 2: 0/5
      Subieron 6
      No existe el vagón 3
      Bajaron 2 del vagón 2
      Vagón 1: 4/4
      Vagón 2: 0/5
---

Un tren está hecho de vagones, numerados desde 1 en el orden en que se engancharon. Implementa este diagrama:

```text
+-------------------------------------+         +-----------------------------+
| Tren                                |         | Vagon                       |
+-------------------------------------+ 1     * +-----------------------------+
| - vagones: ArrayList<Vagon>         |<>-------| - capacidad: int            |
+-------------------------------------+         | - ocupados: int             |
| + agregar(capacidad: int): int      |         +-----------------------------+
| + subir(personas: int): int         |         | + subir(personas: int): int |
| + bajar(n: int, personas: int): int |         | + bajar(personas: int): int |
| + quitar(n: int): boolean           |         | + estaVacio(): boolean      |
| + existe(n: int): boolean           |         | + toString(): String        |
| + mostrar()                         |         +-----------------------------+
+-------------------------------------+
```

- `Vagon.subir` y `Vagon.bajar` mueven solo las personas que pueden y devuelven cuántas movieron. Un vagón se muestra como `ocupados/capacidad`.
- `Tren.agregar` engancha un vagón vacío al final y devuelve su número.
- `Tren.subir` llena los vagones desde el primero y devuelve cuántas personas subieron.
- `Tren.bajar` baja personas del vagón `n` y devuelve cuántas bajaron.
- `Tren.quitar` desengancha el vagón `n` solo si está vacío, y devuelve si pudo.
- `Tren.mostrar` muestra cada vagón como `Vagón n:` y su estado, o `Tren sin vagones`.

Lee órdenes hasta `fin`:

- `agregar capacidad`: muestra `Vagón n agregado`;
- `subir personas`: muestra `Subieron` y cuántas, y si alguna no cupo, `Quedaron` y cuántas, seguido de `en el andén`;
- `bajar n personas`: muestra `Bajaron x del vagón n`;
- `quitar n`: muestra `Vagón n quitado`, o `El vagón n no está vacío`;
- `estado`: muestra el tren.

Si `bajar` o `quitar` nombran un vagón que no existe, muestra `No existe el vagón n`.

Con esta entrada:

```text
agregar 10
agregar 5
subir 12
estado
bajar 1 4
subir 10
quitar 2
bajar 2 9
quitar 2
estado
fin
```

la salida es:

```output
Vagón 1 agregado
Vagón 2 agregado
Subieron 12
Vagón 1: 10/10
Vagón 2: 2/5
Bajaron 4 del vagón 1
Subieron 7
Quedaron 3 en el andén
El vagón 2 no está vacío
Bajaron 5 del vagón 2
Vagón 2 quitado
Vagón 1: 10/10
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Vagon {
    private int capacidad;
    private int ocupados;

    public Vagon(int capacidad) {
        this.capacidad = capacidad;
    }

    public int subir(int personas) {
        int suben = Math.min(personas, capacidad - ocupados);
        ocupados += suben;
        return suben;
    }

    public int bajar(int personas) {
        int bajan = Math.min(personas, ocupados);
        ocupados -= bajan;
        return bajan;
    }

    public boolean estaVacio() {
        return ocupados == 0;
    }

    @Override
    public String toString() {
        return ocupados + "/" + capacidad;
    }
}

class Tren {
    private ArrayList<Vagon> vagones = new ArrayList<>();

    public int agregar(int capacidad) {
        vagones.add(new Vagon(capacidad));
        return vagones.size();
    }

    public int subir(int personas) {
        int subieron = 0;
        for (Vagon v : vagones) {
            subieron += v.subir(personas - subieron);
        }
        return subieron;
    }

    public boolean existe(int n) {
        return n >= 1 && n <= vagones.size();
    }

    public int bajar(int n, int personas) {
        return vagones.get(n - 1).bajar(personas);
    }

    public boolean quitar(int n) {
        if (!vagones.get(n - 1).estaVacio()) {
            return false;
        }
        vagones.remove(n - 1);
        return true;
    }

    public void mostrar() {
        if (vagones.isEmpty()) {
            System.out.println("Tren sin vagones");
        }
        for (int i = 0; i < vagones.size(); i++) {
            System.out.println("Vagón " + (i + 1) + ": " + vagones.get(i));
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Tren tren = new Tren();
        String orden = sc.next();
        while (!orden.equals("fin")) {
            if (orden.equals("agregar")) {
                System.out.println("Vagón " + tren.agregar(sc.nextInt()) + " agregado");
            } else if (orden.equals("subir")) {
                int personas = sc.nextInt();
                int subieron = tren.subir(personas);
                System.out.println("Subieron " + subieron);
                if (subieron < personas) {
                    System.out.println("Quedaron " + (personas - subieron) + " en el andén");
                }
            } else if (orden.equals("estado")) {
                tren.mostrar();
            } else {
                int n = sc.nextInt();
                int personas = orden.equals("bajar") ? sc.nextInt() : 0;
                if (!tren.existe(n)) {
                    System.out.println("No existe el vagón " + n);
                } else if (orden.equals("bajar")) {
                    System.out.println("Bajaron " + tren.bajar(n, personas) + " del vagón " + n);
                } else if (tren.quitar(n)) {
                    System.out.println("Vagón " + n + " quitado");
                } else {
                    System.out.println("El vagón " + n + " no está vacío");
                }
            }
            orden = sc.next();
        }
    }
}
```

<!-- explicacion -->
Cada clase sabe lo suyo: un `Vagon` no deja pasar más personas de las que caben, y el `Tren` solo reparte y lleva la cuenta. Por eso `Tren.subir` le pide a cada vagón que suba a las que faltan y suma lo que cada uno aceptó, sin conocer su capacidad. Fíjate en la lectura de `bajar`: los dos números se leen antes de revisar si el vagón existe, para que un vagón inexistente no deje un número sin leer que después se confunda con una orden.
