---
title: Cartón de bingo
difficulty: facil
minutes: 10
tags:
  - ArrayList<Integer>
  - remove
summary: Completa un cartón de bingo que tacha números de una lista sin caer en la trampa de remove.
hints:
  - En una lista de Integer, remove(5) quita el elemento de la posición 5, no el número 5.
  - text: 'Para quitar por valor, pásale un objeto Integer: numeros.remove(Integer.valueOf(n)). Así devuelve true si lo encontró.'
    after: 2
tests:
  - in: |-
      4
      7 12 33 45
      33 8 7 45 12 60
    out: |
      Marcado 33 (faltan 3)
      No está 8
      Marcado 7 (faltan 2)
      Marcado 45 (faltan 1)
      Marcado 12 (faltan 0)
      ¡Bingo! con 12
  - in: |-
      3
      1 2 3
      2 9
    out: |
      Marcado 2 (faltan 2)
      No está 9
      Faltaron: [1, 3]
  - in: |-
      2
      5 0
      0 5
    hidden: true
    out: |
      Marcado 0 (faltan 1)
      Marcado 5 (faltan 0)
      ¡Bingo! con 5
  - in: |-
      3
      10 20 30
      1
    hidden: true
    out: |
      No está 1
      Faltaron: [10, 20, 30]
---

El `main` ya está escrito. Completa la clase `Carton`, que guarda en un `ArrayList<Integer>` privado los números que le faltan por salir:

- `agregar(n)` pone un número en el cartón;
- `marcar(n)` lo tacha, es decir, lo quita de la lista, y devuelve si estaba;
- `faltan()` dice cuántos quedan;
- `toString()` entrega los que quedan, con el formato de `println` de una lista.

El `main` lee la cantidad de números del cartón, los números y después los que van saliendo, hasta que el cartón se complete o se acabe la entrada.

Con esta entrada:

```text
4
7 12 33 45
33 8 7 45 12 60
```

la salida es:

```output
Marcado 33 (faltan 3)
No está 8
Marcado 7 (faltan 2)
Marcado 45 (faltan 1)
Marcado 12 (faltan 0)
¡Bingo! con 12
```

<!-- plantilla -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Carton {
    private ArrayList<Integer> numeros = new ArrayList<>();

    public void agregar(int n) {
    }

    public boolean marcar(int n) {
        return false;
    }

    public int faltan() {
        return 0;
    }

    @Override
    public String toString() {
        return "";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Carton carton = new Carton();
        int k = sc.nextInt();
        for (int i = 0; i < k; i++) {
            carton.agregar(sc.nextInt());
        }
        boolean bingo = false;
        while (!bingo && sc.hasNextInt()) {
            int n = sc.nextInt();
            if (carton.marcar(n)) {
                System.out.println("Marcado " + n + " (faltan " + carton.faltan() + ")");
                if (carton.faltan() == 0) {
                    System.out.println("¡Bingo! con " + n);
                    bingo = true;
                }
            } else {
                System.out.println("No está " + n);
            }
        }
        if (!bingo) {
            System.out.println("Faltaron: " + carton);
        }
    }
}
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Carton {
    private ArrayList<Integer> numeros = new ArrayList<>();

    public void agregar(int n) {
        numeros.add(n);
    }

    public boolean marcar(int n) {
        return numeros.remove(Integer.valueOf(n));
    }

    public int faltan() {
        return numeros.size();
    }

    @Override
    public String toString() {
        return numeros.toString();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Carton carton = new Carton();
        int k = sc.nextInt();
        for (int i = 0; i < k; i++) {
            carton.agregar(sc.nextInt());
        }
        boolean bingo = false;
        while (!bingo && sc.hasNextInt()) {
            int n = sc.nextInt();
            if (carton.marcar(n)) {
                System.out.println("Marcado " + n + " (faltan " + carton.faltan() + ")");
                if (carton.faltan() == 0) {
                    System.out.println("¡Bingo! con " + n);
                    bingo = true;
                }
            } else {
                System.out.println("No está " + n);
            }
        }
        if (!bingo) {
            System.out.println("Faltaron: " + carton);
        }
    }
}
```

<!-- explicacion -->
`ArrayList` tiene dos `remove`: uno recibe una posición (`int`) y otro un objeto. Con `numeros.remove(n)`, Java elige el de la posición, porque `n` es `int`. En el cartón `[10, 20, 30]`, marcar el 1 quitaría el 20, y marcar el 50 detendría el programa con un `IndexOutOfBoundsException`. `Integer.valueOf(n)` convierte el número en objeto, y entonces se usa el `remove` que busca por valor y devuelve si lo encontró.

<!-- pasos -->
1. Agregar pone el número en la lista, y los que faltan son los que quedan en ella.
2. Para marcar, quita de la lista ese número, no el que está en esa posición.
3. La lista responde si lo encontró. Eso mismo entregas.
4. El texto es el de la propia lista.

<!-- ojo -->
Si le pasas un int a remove, borra una posición.
