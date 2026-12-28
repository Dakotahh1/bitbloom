---
title: El pasillo de lámparas
difficulty: facil
minutes: 10
tags:
  - arreglos de objetos
  - for-each
summary: Crea un arreglo de lámparas y simula a todas las personas que tocan los interruptores.
hints:
  - Primero crea el arreglo y después cada lámpara, con new dentro de un for con índice.
  - text: 'La persona p toca las lámparas p, 2p, 3p… Con for (int k = p; k <= n; k += p) recorres sus números. La lámpara k está en la posición k - 1.'
    after: 2
tests:
  - in: '10'
    out: |
      *..*....*.
      Encendidas: 3
  - in: '1'
    out: |
      *
      Encendidas: 1
  - in: '30'
    hidden: true
    out: |
      *..*....*......*........*.....
      Encendidas: 5
  - in: '2'
    hidden: true
    out: |
      *.
      Encendidas: 1
---

En un pasillo hay `n` lámparas apagadas, numeradas desde 1, y pasan `n` personas. La primera toca todos los interruptores; la segunda, los de las lámparas 2, 4, 6 y así; la tercera, los de la 3, 6, 9 y así, hasta la última, que toca solo el de la lámpara `n`. Cada toque enciende la lámpara si estaba apagada y la apaga si estaba encendida.

Escribe una clase `Lampara` con un método `alternar()` y otro `estaEncendida()`, y guarda las `n` lámparas en un arreglo. Lee `n` y muestra cómo queda el pasillo, con un `*` por cada lámpara encendida y un punto por cada una apagada, y cuántas quedan encendidas.

Con la entrada `10`, la salida es:

```output
*..*....*.
Encendidas: 3
```

<!-- plantilla -->
```java
import java.io.*;

class Lampara {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));

    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Lampara {
    private boolean encendida;

    public void alternar() {
        encendida = !encendida;
    }

    public boolean estaEncendida() {
        return encendida;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(lector.readLine());
        Lampara[] pasillo = new Lampara[n];
        for (int i = 0; i < n; i++) {
            pasillo[i] = new Lampara();
        }
        for (int persona = 1; persona <= n; persona++) {
            for (int k = persona; k <= n; k += persona) {
                pasillo[k - 1].alternar();
            }
        }
        int encendidas = 0;
        for (Lampara l : pasillo) {
            if (l.estaEncendida()) {
                System.out.print("*");
                encendidas++;
            } else {
                System.out.print(".");
            }
        }
        System.out.println();
        System.out.println("Encendidas: " + encendidas);
    }
}
```

<!-- explicacion -->
Si te faltara el primer ciclo, `pasillo[k - 1].alternar()` se detendría con un `NullPointerException`, porque el arreglo recién creado está lleno de `null`. Los atributos `boolean` parten en `false`, así que las lámparas nacen apagadas sin escribir un constructor. ¿Por qué quedan encendidas la 1, la 4, la 9, la 16? A la lámpara `k` la tocan sus divisores, que vienen en parejas, como 2 y 6 para el 12. Solo en los cuadrados perfectos sobra uno sin pareja y el total de toques es impar.

<!-- pasos -->
1. Crea el arreglo y después una lámpara en cada posición.
2. Por cada persona, recorre las lámparas partiendo en su número y avanzando de a esa misma cantidad.
3. Pídele a cada una de esas lámparas que cambie de estado.
4. Al final recorre el pasillo, muestra cada lámpara y cuenta las encendidas.

<!-- ojo -->
Las lámparas se numeran desde 1 y las posiciones del arreglo desde 0.

<!-- pregunta -->
```quiz
question: Con 4 personas, ¿cuántas tocan el interruptor de la lámpara 4?
options:
  - "4"
  - "3"
  - "1"
answer: 1
explain: La tocan la 1, la 2 y la 4. Con tres toques queda encendida.
```
