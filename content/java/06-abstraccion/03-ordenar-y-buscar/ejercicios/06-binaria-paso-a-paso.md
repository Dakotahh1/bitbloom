---
title: Búsqueda binaria paso a paso
difficulty: media
minutes: 14
tags:
  - búsqueda binaria
  - clases
summary: Escribe una clase con un arreglo ordenado que muestra las posiciones que revisa al buscar.
hints:
  - buscar usa la búsqueda de la lección, con ini, fin y medio = (ini + fin) / 2, y muestra cada medio que revisa.
  - text: Pon pasos en 0 al empezar cada búsqueda y súmale 1 en cada vuelta del ciclo. getPasos lo devuelve.
    after: 2
tests:
  - in: |-
      10
      3 8 15 21 30 42 57 64 79 90
      64
    out: |
      Reviso la posición 4: 30
      Reviso la posición 7: 64
      Encontrado en la posición 7, en 2 pasos
  - in: |-
      10
      3 8 15 21 30 42 57 64 79 90
      10
    out: |
      Reviso la posición 4: 30
      Reviso la posición 1: 8
      Reviso la posición 2: 15
      No está, después de 3 pasos
  - in: |-
      1
      5
      5
    hidden: true
    out: |
      Reviso la posición 0: 5
      Encontrado en la posición 0, en 1 paso
  - in: |-
      7
      1 2 3 4 5 6 7
      1
    hidden: true
    out: |
      Reviso la posición 3: 4
      Reviso la posición 1: 2
      Reviso la posición 0: 1
      Encontrado en la posición 0, en 3 pasos
---

Escribe una clase `ListaOrdenada` que guarde, en un arreglo privado, números ordenados de menor a mayor, con estos métodos:

- un constructor que recibe el arreglo;
- `buscar(x)` hace una búsqueda binaria; por cada paso muestra la posición del medio que revisa y el valor que tiene, y al final devuelve la posición de `x`, o -1 si no está;
- `getPasos()` dice cuántos pasos dio la última búsqueda.

Después, lee un entero `n`, los `n` números y el número que buscas. Búscalo y muestra si lo encontraste y en cuántos pasos.

Con esta entrada:

```text
10
3 8 15 21 30 42 57 64 79 90
64
```

la salida es:

```output
Reviso la posición 4: 30
Reviso la posición 7: 64
Encontrado en la posición 7, en 2 pasos
```

Si no está, la última línea es como `No está, después de 3 pasos`.

<!-- solucion -->
```java
import java.util.Scanner;

class ListaOrdenada {
    private int[] valores;
    private int pasos;

    public ListaOrdenada(int[] valores) {
        this.valores = valores;
    }

    public int buscar(int x) {
        int ini = 0;
        int fin = valores.length - 1;
        pasos = 0;
        while (ini <= fin) {
            int medio = (ini + fin) / 2;
            pasos++;
            System.out.println("Reviso la posición " + medio + ": " + valores[medio]);
            if (valores[medio] == x) {
                return medio;
            } else if (valores[medio] < x) {
                ini = medio + 1;
            } else {
                fin = medio - 1;
            }
        }
        return -1;
    }

    public int getPasos() {
        return pasos;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) {
            v[i] = sc.nextInt();
        }
        ListaOrdenada lista = new ListaOrdenada(v);
        int posicion = lista.buscar(sc.nextInt());
        int pasos = lista.getPasos();
        String palabra = pasos == 1 ? " paso" : " pasos";
        if (posicion == -1) {
            System.out.println("No está, después de " + pasos + palabra);
        } else {
            System.out.println("Encontrado en la posición " + posicion + ", en " + pasos + palabra);
        }
    }
}
```

<!-- explicacion -->
En el segundo ejemplo, el 10 no está, y bastan tres preguntas para saberlo entre diez números. `buscar` devuelve una sola cosa, la posición, y la otra respuesta, los pasos, queda guardada en un atributo que se consulta después con `getPasos`. Como cada búsqueda vuelve `pasos` a 0, la cuenta nunca arrastra pasos de una búsqueda anterior.

<!-- pasos -->
1. El constructor guarda el arreglo.
2. Al buscar, parte con todo el arreglo como candidatos y la cuenta de pasos en cero.
3. Mientras queden candidatos, toma la posición del medio, cuenta el paso y muéstralo.
4. Si es el que buscas, entrega la posición. Si es menor, sigue a la derecha. Si es mayor, a la izquierda.
5. Si se acaban los candidatos, entrega menos uno.
6. El programa elige la última frase según esa respuesta, y pide los pasos.

<!-- ojo -->
Cuando basta un solo paso, la última línea dice «paso», en singular.
