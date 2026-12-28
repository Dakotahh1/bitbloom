---
title: Tiempos de vuelta
difficulty: facil
minutes: 10
tags:
  - Collections.min
  - Collections.max
  - mediana
summary: Completa una clase que registra vueltas de una carrera y calcula la mejor, la peor y la mediana.
hints:
  - Collections.min(tiempos) y Collections.max(tiempos) entregan el menor y el mayor sin ordenar la lista.
  - text: indexOf busca la primera posición de un valor. Súmale 1, porque las vueltas se cuentan desde 1.
    after: 2
  - text: Para la mediana, ordena una copia. Con n impar es el elemento n / 2; con n par, el promedio de n / 2 - 1 y n / 2, dividido por 2.0.
    after: 3
tests:
  - in: 62 60 58 63 60
    out: |
      Vueltas: 5
      Mediana: 60.0 s
      Mejor: 58 s, en la vuelta 3
      Peor: 63 s
  - in: 75 71 80 71
    out: |
      Vueltas: 4
      Mediana: 73.0 s
      Mejor: 71 s, en la vuelta 2
      Peor: 80 s
  - in: '90'
    hidden: true
    out: |
      Vueltas: 1
      Mediana: 90.0 s
      Mejor: 90 s, en la vuelta 1
      Peor: 90 s
  - in: 61 64 59 62 66 57
    hidden: true
    out: |
      Vueltas: 6
      Mediana: 61.5 s
      Mejor: 57 s, en la vuelta 6
      Peor: 66 s
---

El `main` ya está escrito. Completa la clase `Vueltas`, que guarda los tiempos de cada vuelta de una carrera, en segundos enteros y en el orden en que se corrieron:

- `registrar(segundos)` agrega una vuelta;
- `cantidad()` dice cuántas vueltas hay;
- `mejor()` y `peor()` entregan el tiempo más bajo y el más alto;
- `vueltaDelMejor()` dice en qué vuelta, contando desde 1, se hizo el mejor tiempo; si se repite, la primera;
- `mediana()` entrega el tiempo del medio de los tiempos ordenados, o el promedio de los dos del medio si la cantidad es par.

`mediana` no puede cambiar el orden de las vueltas. Siempre llega al menos un tiempo.

Con la entrada `62 60 58 63 60`, la salida es:

```output
Vueltas: 5
Mediana: 60.0 s
Mejor: 58 s, en la vuelta 3
Peor: 63 s
```

<!-- plantilla -->
```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

class Vueltas {
    private ArrayList<Integer> tiempos = new ArrayList<>();

    public void registrar(int segundos) {
    }

    public int cantidad() {
        return 0;
    }

    public int mejor() {
        return 0;
    }

    public int peor() {
        return 0;
    }

    public int vueltaDelMejor() {
        return 0;
    }

    public double mediana() {
        return 0;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Vueltas vueltas = new Vueltas();
        while (sc.hasNextInt()) {
            vueltas.registrar(sc.nextInt());
        }
        System.out.println("Vueltas: " + vueltas.cantidad());
        System.out.printf("Mediana: %.1f s%n", vueltas.mediana());
        System.out.println("Mejor: " + vueltas.mejor() + " s, en la vuelta " + vueltas.vueltaDelMejor());
        System.out.println("Peor: " + vueltas.peor() + " s");
    }
}
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

class Vueltas {
    private ArrayList<Integer> tiempos = new ArrayList<>();

    public void registrar(int segundos) {
        tiempos.add(segundos);
    }

    public int cantidad() {
        return tiempos.size();
    }

    public int mejor() {
        return Collections.min(tiempos);
    }

    public int peor() {
        return Collections.max(tiempos);
    }

    public int vueltaDelMejor() {
        return tiempos.indexOf(mejor()) + 1;
    }

    public double mediana() {
        ArrayList<Integer> orden = new ArrayList<>(tiempos);
        Collections.sort(orden);
        int n = orden.size();
        if (n % 2 == 1) {
            return orden.get(n / 2);
        }
        return (orden.get(n / 2 - 1) + orden.get(n / 2)) / 2.0;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Vueltas vueltas = new Vueltas();
        while (sc.hasNextInt()) {
            vueltas.registrar(sc.nextInt());
        }
        System.out.println("Vueltas: " + vueltas.cantidad());
        System.out.printf("Mediana: %.1f s%n", vueltas.mediana());
        System.out.println("Mejor: " + vueltas.mejor() + " s, en la vuelta " + vueltas.vueltaDelMejor());
        System.out.println("Peor: " + vueltas.peor() + " s");
    }
}
```

<!-- explicacion -->
El `main` pide la mediana antes que la vuelta del mejor tiempo. Si `mediana` ordenara `tiempos` directamente, `indexOf` buscaría en la lista ya ordenada y diría que el mejor tiempo está en la vuelta 1. Ordenar una copia deja intacto el orden de la carrera. `Collections.min` y `Collections.max` recorren la lista una vez sin cambiarla. Además, `mejor()` se reutiliza dentro de `vueltaDelMejor()`: un método puede llamar a otro del mismo objeto.

<!-- pasos -->
1. Registrar agrega el tiempo, y la cantidad es el tamaño de la lista.
2. El mejor y el peor son el mínimo y el máximo de la lista.
3. La vuelta del mejor es la posición donde aparece por primera vez, contada desde 1.
4. Para la mediana, copia la lista y ordena la copia.
5. Con cantidad impar entrega el del medio. Con cantidad par, el promedio de los dos del medio.

<!-- ojo -->
El promedio de los dos del medio puede tener decimales.
