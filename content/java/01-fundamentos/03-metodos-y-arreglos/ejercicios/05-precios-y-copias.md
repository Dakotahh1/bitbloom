---
title: Precios y copias
difficulty: media
minutes: 12
tags:
  - arreglos y métodos
  - referencias
summary: Un método cambia el arreglo que recibe y otro entrega uno nuevo sin tocar el original.
hints:
  - Un método que recibe un arreglo trabaja sobre el mismo arreglo que tiene el main, no sobre una copia.
  - text: subir recorre el arreglo y cambia cada precio[i]. conDescuento crea un arreglo nuevo con new int[precios.length], lo llena y lo devuelve.
    after: 2
  - text: 'Cada cambio se calcula con división entera: precio * porcentaje / 100.'
    after: 3
tests:
  - in: |-
      3
      1000 2500 990
      10 50
    out: |
      Originales: [1000, 2500, 990]
      Con alza: [1100, 2750, 1089]
      Con descuento: [550, 1375, 545]
      Siguen: [1100, 2750, 1089]
  - in: |-
      2
      199 50
      0 100
    out: |
      Originales: [199, 50]
      Con alza: [199, 50]
      Con descuento: [0, 0]
      Siguen: [199, 50]
  - in: |-
      1
      0
      20 20
    hidden: true
    out: |
      Originales: [0]
      Con alza: [0]
      Con descuento: [0]
      Siguen: [0]
  - in: |-
      4
      350 1200 75 19990
      15 30
    hidden: true
    out: |
      Originales: [350, 1200, 75, 19990]
      Con alza: [402, 1380, 86, 22988]
      Con descuento: [282, 966, 61, 16092]
      Siguen: [402, 1380, 86, 22988]
---

El `main` ya está escrito. Completa los dos métodos:

- `subir(int[] precios, int porcentaje)` sube cada precio en ese porcentaje, en el mismo arreglo, y no devuelve nada;
- `conDescuento(int[] precios, int porcentaje)` devuelve un arreglo **nuevo** con los precios rebajados en ese porcentaje, sin cambiar el que recibió.

Los dos calculan el cambio con división entera: `precio * porcentaje / 100`.

Con esta entrada:

```text
3
1000 2500 990
10 50
```

la salida es:

```output
Originales: [1000, 2500, 990]
Con alza: [1100, 2750, 1089]
Con descuento: [550, 1375, 545]
Siguen: [1100, 2750, 1089]
```

<!-- plantilla -->
```java
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    static void subir(int[] precios, int porcentaje) {

    }

    static int[] conDescuento(int[] precios, int porcentaje) {
        return null;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] precios = new int[n];
        for (int i = 0; i < n; i++) {
            precios[i] = sc.nextInt();
        }
        int alza = sc.nextInt();
        int descuento = sc.nextInt();
        System.out.println("Originales: " + Arrays.toString(precios));
        subir(precios, alza);
        System.out.println("Con alza: " + Arrays.toString(precios));
        int[] rebajados = conDescuento(precios, descuento);
        System.out.println("Con descuento: " + Arrays.toString(rebajados));
        System.out.println("Siguen: " + Arrays.toString(precios));
    }
}
```

<!-- solucion -->
```java
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    static void subir(int[] precios, int porcentaje) {
        for (int i = 0; i < precios.length; i++) {
            precios[i] += precios[i] * porcentaje / 100;
        }
    }

    static int[] conDescuento(int[] precios, int porcentaje) {
        int[] nuevos = new int[precios.length];
        for (int i = 0; i < precios.length; i++) {
            nuevos[i] = precios[i] - precios[i] * porcentaje / 100;
        }
        return nuevos;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] precios = new int[n];
        for (int i = 0; i < n; i++) {
            precios[i] = sc.nextInt();
        }
        int alza = sc.nextInt();
        int descuento = sc.nextInt();
        System.out.println("Originales: " + Arrays.toString(precios));
        subir(precios, alza);
        System.out.println("Con alza: " + Arrays.toString(precios));
        int[] rebajados = conDescuento(precios, descuento);
        System.out.println("Con descuento: " + Arrays.toString(rebajados));
        System.out.println("Siguen: " + Arrays.toString(precios));
    }
}
```

<!-- explicacion -->
Un parámetro de tipo `int` es una copia, pero un arreglo no se copia: el método recibe una referencia al mismo arreglo que tiene el `main`. Por eso `subir` no necesita devolver nada y sus cambios se ven después. `conDescuento` crea su propio arreglo con `new` y nunca escribe en `precios`, así que la última línea muestra los mismos valores que la segunda. Vas a ver que todos los objetos de Java funcionan así, como los arreglos.

<!-- pasos -->
1. Para subir, recorre el arreglo y suma a cada precio su porcentaje, en su misma posición.
2. Para el descuento, crea un arreglo nuevo del mismo tamaño.
3. Recorre el original y guarda en el nuevo cada precio rebajado.
4. Devuelve el arreglo nuevo.

<!-- ojo -->
El segundo método no puede cambiar el arreglo que recibe.

<!-- pregunta -->
```quiz
question: El método subir no devuelve nada. ¿Por qué el main ve los precios nuevos?
options:
  - Porque los calcula de nuevo
  - Porque el método trabajó sobre el mismo arreglo
  - "No los ve: siguen iguales"
answer: 1
explain: Un arreglo no se copia al pasarlo a un método. Lo que cambia adentro se ve afuera.
```
