---
title: Unir intervalos
difficulty: dificil
minutes: 18
tags:
  - ordenar
  - Comparator
summary: Junta los intervalos que se tocan o se cruzan.
hints:
  - Guarda cada intervalo como un arreglo int[] de dos posiciones, o en una clase con inicio y fin, y ordénalos por inicio.
  - text: Recorre en orden con un intervalo actual. Si el siguiente empieza antes o justo donde termina el actual, extiende el fin del actual; si no, el actual está listo.
    after: 2
  - text: Al extender, el nuevo fin es el mayor de los dos fines, porque un intervalo puede quedar entero dentro de otro.
    after: 3
tests:
  - in: |-
      4
      8 10
      1 3
      2 6
      15 18
    out: |
      [1, 6]
      [8, 10]
      [15, 18]
      Horas ocupadas: 10
  - in: |-
      3
      1 4
      4 5
      2 3
    out: |
      [1, 5]
      Horas ocupadas: 4
  - in: |-
      1
      7 7
    hidden: true
    out: |
      [7, 7]
      Horas ocupadas: 0
  - in: |-
      3
      5 6
      1 2
      3 4
    hidden: true
    out: |
      [1, 2]
      [3, 4]
      [5, 6]
      Horas ocupadas: 3
---

Una sala se reservó en varios intervalos de horas, que pueden cruzarse. Lee la cantidad de intervalos y después cada uno con su inicio y su fin. Junta los que se cruzan o se tocan, como `[1, 3]` y `[3, 5]`, y muestra los intervalos resultantes de menor a mayor y cuántas horas está ocupada la sala en total.

Con esta entrada:

```text
4
8 10
1 3
2 6
15 18
```

la salida es:

```output
[1, 6]
[8, 10]
[15, 18]
Horas ocupadas: 10
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Scanner;

class Intervalo {
    private int inicio;
    private int fin;

    public Intervalo(int inicio, int fin) {
        this.inicio = inicio;
        this.fin = fin;
    }

    public int getInicio() {
        return inicio;
    }

    public int getFin() {
        return fin;
    }

    public void extenderHasta(int nuevoFin) {
        fin = Math.max(fin, nuevoFin);
    }

    public int largo() {
        return fin - inicio;
    }

    @Override
    public String toString() {
        return "[" + inicio + ", " + fin + "]";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        ArrayList<Intervalo> lista = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            lista.add(new Intervalo(sc.nextInt(), sc.nextInt()));
        }
        lista.sort(Comparator.comparing(Intervalo::getInicio));
        ArrayList<Intervalo> unidos = new ArrayList<>();
        Intervalo actual = lista.get(0);
        for (int i = 1; i < lista.size(); i++) {
            Intervalo sig = lista.get(i);
            if (sig.getInicio() <= actual.getFin()) {
                actual.extenderHasta(sig.getFin());
            } else {
                unidos.add(actual);
                actual = sig;
            }
        }
        unidos.add(actual);
        int total = 0;
        for (Intervalo iv : unidos) {
            System.out.println(iv);
            total += iv.largo();
        }
        System.out.println("Horas ocupadas: " + total);
    }
}
```

<!-- explicacion -->
Ordenar por inicio es la clave: después, cada intervalo solo puede cruzarse con el que se está armando, nunca con uno anterior. En el segundo ejemplo, `[2, 3]` cae entero dentro de `[1, 4]`, y por eso el fin se extiende con el máximo y no con el fin del nuevo. Al terminar el ciclo queda un intervalo actual pendiente, que se agrega afuera.

<!-- pasos -->
1. El intervalo guarda inicio y fin, sabe su largo y puede extenderse.
2. Lee todos y ordénalos por inicio.
3. Parte con el primero como actual, y mira los demás en orden.
4. Si el siguiente empieza antes de que termine el actual, o justo ahí, extiende el actual. Si no, guárdalo y sigue con el nuevo.
5. Al terminar, guarda también el último.
6. Muestra los que quedaron y suma sus largos.

<!-- ojo -->
Un intervalo puede estar completo dentro de otro, y al unirlos el fin no puede retroceder.
