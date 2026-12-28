---
title: Arreglos y matrices
minutes: 25
---

Un arreglo guarda varios valores del mismo tipo, uno al lado del otro. Se crea con `new` y un tamaño que ya no cambia:

```java run
public class Main {
    public static void main(String[] args) {
        int[] notas = new int[4];
        notas[0] = 55;
        notas[3] = 70;
        System.out.println(notas[0] + " " + notas[1] + " " + notas[3]);
        System.out.println("Tamaño: " + notas.length);

        String[] dias = {"lunes", "martes", "miércoles"};
        System.out.println(dias[2]);
    }
}
```

```output
55 0 70
Tamaño: 4
miércoles
```

- Las posiciones van de `0` a `length - 1`, como en C.
- Un arreglo nuevo parte lleno de ceros: `0` para números, `false` para `boolean` y `null` (nada) para textos. No hay basura.
- `notas.length` es el tamaño, sin paréntesis. En un `String` es `length()`, con paréntesis: es fácil confundirlos.
- Si conoces los valores de antemano, escríbelos entre llaves y Java cuenta el tamaño.

Si usas una posición que no existe, por ejemplo `notas[4]`, el programa se detiene con un `ArrayIndexOutOfBoundsException` que dice qué posición pediste. En C habrías leído memoria ajena sin aviso.

```pip
idea: Las posiciones van de 0 a `length - 1`. Pedir la posición `length` detiene el programa.
question: ¿Cuál es la última posición de new int[5]?
options:
  - "5"
  - "4"
  - "1"
answer: 1
explain: Son cinco posiciones, pero la primera es la 0.
```

## Recorrer un arreglo

Con un `for` clásico tienes la posición de cada elemento. Si solo necesitas los valores, el **for-each** es más corto: se lee "para cada `n` en `numeros`":

```java run
public class Main {
    public static void main(String[] args) {
        int[] numeros = {4, 8, 15, 16, 23, 42};
        for (int i = 0; i < numeros.length; i++) {
            System.out.print(i + ":" + numeros[i] + " ");
        }
        System.out.println();

        int suma = 0;
        for (int n : numeros) {
            suma += n;
        }
        System.out.println("Suma: " + suma);
    }
}
```

```output
0:4 1:8 2:15 3:16 4:23 5:42
Suma: 108
```

Para leer un arreglo desde la entrada, lee primero cuántos datos vienen y crea el arreglo con ese tamaño:

```java run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        double[] precios = new double[n];
        for (int i = 0; i < n; i++) {
            precios[i] = sc.nextDouble();
        }
        System.out.println("Leídos: " + precios.length);
    }
}
```

## Arreglos y métodos

Un arreglo se puede pasar a un método y devolver desde uno. Pero ojo: a diferencia de un `int`, el método no recibe una copia del arreglo, sino una **referencia** al mismo. Si lo cambia, el cambio se ve afuera:

```java run
public class Main {
    static void subirTodo(int[] v, int cuanto) {
        for (int i = 0; i < v.length; i++) {
            v[i] += cuanto;
        }
    }

    static int maximo(int[] v) {
        int max = v[0];
        for (int x : v) {
            if (x > max) {
                max = x;
            }
        }
        return max;
    }

    public static void main(String[] args) {
        int[] puntos = {10, 25, 18};
        subirTodo(puntos, 5);
        System.out.println(puntos[0] + " " + puntos[1] + " " + puntos[2]);
        System.out.println("Máximo: " + maximo(puntos));
    }
}
```

```output
15 30 23
Máximo: 30
```

Es lo mismo que pasaba en C al entregar un arreglo a una función. Vas a ver que todos los objetos de Java se comportan así.

```pip
idea: Un método que recibe un arreglo recibe el mismo, no una copia. Lo que cambie adentro se ve afuera.
question: Un método recibe un int[] y un int, y cambia los dos. ¿Qué cambio se ve afuera?
options:
  - Solo el del arreglo
  - Los dos
  - Ninguno
answer: 0
explain: El int llega como copia. El arreglo es el mismo de afuera.
```

## La clase Arrays

`java.util.Arrays` trae ayudas para arreglos. Las dos más usadas son `Arrays.toString`, que arma un texto con todos los valores, y `Arrays.sort`, que ordena el arreglo de menor a mayor:

```java run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] v = {42, 7, 19, 3};
        System.out.println(Arrays.toString(v));
        Arrays.sort(v);
        System.out.println(Arrays.toString(v));
    }
}
```

```output
[42, 7, 19, 3]
[3, 7, 19, 42]
```

Si muestras el arreglo directamente, con `System.out.println(v)`, no ves los valores sino algo como `[I@1b6d3586`: el tipo y una dirección. Para ver lo que tiene, usa `Arrays.toString`.

## Matrices

Una matriz es un arreglo de arreglos. Se crea con dos tamaños, filas y columnas, y se recorre con dos ciclos:

```java run
public class Main {
    public static void main(String[] args) {
        int[][] m = new int[2][3];
        for (int f = 0; f < m.length; f++) {
            for (int c = 0; c < m[f].length; c++) {
                m[f][c] = f * 10 + c;
            }
        }
        for (int f = 0; f < m.length; f++) {
            for (int c = 0; c < m[f].length; c++) {
                System.out.print(m[f][c] + " ");
            }
            System.out.println();
        }
    }
}
```

```output
0 1 2
10 11 12
```

`m.length` es la cantidad de filas y `m[f].length` la cantidad de columnas de la fila `f`. También se puede escribir con llaves: `int[][] t = {{1, 2}, {3, 4}};`.

Como cada fila es un arreglo por su cuenta, no todas tienen que medir lo mismo. Con `new int[3][]` creas solo el arreglo de filas, y después le das a cada una su largo:

```java run
public class Main {
    public static void main(String[] args) {
        int[][] escalera = new int[3][];
        for (int f = 0; f < escalera.length; f++) {
            escalera[f] = new int[f + 1];
        }
        escalera[2][1] = 8;
        for (int[] fila : escalera) {
            for (int x : fila) {
                System.out.print(x + " ");
            }
            System.out.println();
        }
    }
}
```

```output
0
0 0
0 8 0
```

Hasta que le asignas un arreglo, cada fila vale `null`, y usarla detiene el programa con un `NullPointerException`. Y por las filas de distinto largo el ciclo de adentro va hasta `m[f].length`, no hasta un número fijo.

```quiz
question: Después de int[] a = {1, 2, 3}; int[] b = a; b[0] = 9; ¿cuánto vale a[0]?
options:
  - "1"
  - "9"
  - "0"
  - No compila
answer: 1
explain: b = a no copia el arreglo; las dos variables apuntan al mismo. Cambiar b[0] es cambiar a[0].
```
