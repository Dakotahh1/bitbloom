---
title: Ascensor
difficulty: dificil
minutes: 15
tags:
  - clases
  - hasNextInt
summary: Simula un ascensor que lleva la cuenta de los pisos recorridos.
hints:
  - La clase guarda el piso más bajo, el más alto, el piso actual (parte en 1) y los pisos recorridos.
  - text: Un método int irA(int piso) puede devolver un código, por ejemplo 0 si se movió, 1 si el piso no existe y 2 si ya estaba ahí, y el main decide qué mostrar.
    after: 2
  - text: Lo recorrido en un viaje es la distancia entre el piso actual y el nuevo, Math.abs(piso - actual).
    after: 3
tests:
  - in: |-
      -2 10
      5 12 -2 3 3
    out: |
      Piso 5
      El piso 12 no existe
      Piso -2
      Piso 3
      Ya estás en el piso 3
      Recorrido: 16 pisos
  - in: |-
      1 4
      1
    out: |
      Ya estás en el piso 1
      Recorrido: 0 pisos
  - in: |-
      -5 20
      20 -5 0 21 -6 7
    hidden: true
    out: |
      Piso 20
      Piso -5
      Piso 0
      El piso 21 no existe
      El piso -6 no existe
      Piso 7
      Recorrido: 56 pisos
---

Un edificio tiene pisos desde un mínimo hasta un máximo, y su ascensor parte en el piso 1. Escribe una clase `Ascensor` que reciba el piso mínimo y el máximo en su constructor, y que sepa moverse a un piso y llevar la cuenta de los pisos recorridos.

Lee el piso mínimo y el máximo, con el 1 entre ellos, y después los pisos pedidos hasta que se acabe la entrada. Para cada pedido, muestra:

- `Piso N` si el ascensor se movió;
- `El piso N no existe` si está fuera del edificio;
- `Ya estás en el piso N` si es el piso actual.

Al final, muestra cuántos pisos recorrió en total.

Con esta entrada:

```text
-2 10
5 12 -2 3 3
```

la salida es:

```output
Piso 5
El piso 12 no existe
Piso -2
Piso 3
Ya estás en el piso 3
Recorrido: 16 pisos
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Ascensor {

}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

    }
}
```

<!-- solucion -->
```java
import java.util.Scanner;

class Ascensor {
    int minimo;
    int maximo;
    int actual;
    int recorrido;

    Ascensor(int minimo, int maximo) {
        this.minimo = minimo;
        this.maximo = maximo;
        this.actual = 1;
    }

    // 0: se movió, 1: el piso no existe, 2: ya estaba ahí.
    int irA(int piso) {
        if (piso < minimo || piso > maximo) {
            return 1;
        }
        if (piso == actual) {
            return 2;
        }
        recorrido += Math.abs(piso - actual);
        actual = piso;
        return 0;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Ascensor a = new Ascensor(sc.nextInt(), sc.nextInt());
        while (sc.hasNextInt()) {
            int piso = sc.nextInt();
            int r = a.irA(piso);
            if (r == 0) {
                System.out.println("Piso " + piso);
            } else if (r == 1) {
                System.out.println("El piso " + piso + " no existe");
            } else {
                System.out.println("Ya estás en el piso " + piso);
            }
        }
        System.out.println("Recorrido: " + a.recorrido + " pisos");
    }
}
```

<!-- explicacion -->
El ascensor no muestra nada: avisa qué pasó con un código y el `main` arma los mensajes. Es la misma idea de `girar` en la cuenta bancaria, con tres resultados posibles en vez de dos. Cuando veas excepciones y `enum`, vas a tener formas más claras de expresar esos resultados.

<!-- pasos -->
1. Guarda el piso mínimo, el máximo, el actual, que parte en 1, y lo recorrido, que parte en cero.
2. Al pedir un piso, revisa si existe y después si ya estás ahí.
3. Si se mueve, suma la distancia entre los dos pisos, sin signo, y cambia el piso actual.
4. El método le avisa al principal qué ocurrió, para que muestre el mensaje que corresponde.
5. Cuando se acabe la entrada, muestra lo recorrido.

<!-- ojo -->
Un pedido rechazado no mueve el ascensor ni suma pisos.

<!-- pregunta -->
```quiz
question: El ascensor parte en el 1, sube al 5 y baja al -2. ¿Cuántos pisos recorrió?
options:
  - "7"
  - "11"
  - "3"
answer: 1
explain: Del 1 al 5 son 4, y del 5 al -2 son 7.
```
