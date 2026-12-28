---
title: Bicicletas prestadas
difficulty: media
minutes: 14
tags:
  - Hashtable
  - Enumeration
summary: Lleva en una Hashtable quién tiene cada bicicleta y recorre sus valores con un Enumeration.
hints:
  - La clave es la bicicleta y el valor la persona. Una bicicleta que está en la estación simplemente no está en la tabla.
  - text: put reemplaza el valor si la clave ya existía. Para no prestar dos veces la misma bicicleta, revisa antes con containsKey.
    after: 2
  - text: Para saber cuántas tiene alguien hay que mirar todos los valores. Recorre elements() con hasMoreElements() y nextElement().
    after: 3
tests:
  - in: |-
      prestar B7 Ana
      prestar B2 Luis
      prestar B7 Rosa
      prestar B9 Ana
      tiene Ana
      quien B2
      devolver B7
      devolver B7
      tiene Ana
      quien B7
      fin
    out: |
      B7 la tiene Ana
      Ana tiene 2
      B2 la tiene Luis
      B7 devuelta por Ana
      B7 está en la estación
      Ana tiene 1
      B7 está en la estación
      Afuera: 2
  - in: |-
      tiene Pip
      fin
    out: |
      Pip tiene 0
      Afuera: 0
  - in: |-
      prestar A1 Eva
      prestar A2 Eva
      prestar A3 Eva
      devolver A2
      prestar A2 Noe
      devolver A1
      prestar A1 Noe
      quien A2
      tiene Eva
      tiene Noe
      fin
    hidden: true
    out: |
      A2 devuelta por Eva
      A1 devuelta por Eva
      A2 la tiene Noe
      Eva tiene 1
      Noe tiene 2
      Afuera: 3
---

Una estación presta bicicletas. Guarda en una `Hashtable` qué persona tiene cada una y lee órdenes hasta `fin`:

- `prestar bici persona`: si la bicicleta ya está prestada, muestra quién la tiene y no cambia nada;
- `devolver bici`: muestra quién la devolvió. Si no estaba prestada, avisa que está en la estación;
- `quien bici`: muestra quién la tiene, o que está en la estación;
- `tiene persona`: muestra cuántas bicicletas tiene esa persona.

Al final, muestra cuántas bicicletas quedaron afuera.

Con esta entrada:

```text
prestar B7 Ana
prestar B2 Luis
prestar B7 Rosa
prestar B9 Ana
tiene Ana
quien B2
devolver B7
devolver B7
tiene Ana
quien B7
fin
```

la salida es:

```output
B7 la tiene Ana
Ana tiene 2
B2 la tiene Luis
B7 devuelta por Ana
B7 está en la estación
Ana tiene 1
B7 está en la estación
Afuera: 2
```

<!-- solucion -->
```java
import java.io.*;
import java.util.Enumeration;
import java.util.Hashtable;

public class Main {
    static int cuantasTiene(Hashtable<String, String> prestadas, String persona) {
        int cantidad = 0;
        Enumeration<String> e = prestadas.elements();
        while (e.hasMoreElements()) {
            if (e.nextElement().equals(persona)) {
                cantidad++;
            }
        }
        return cantidad;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Hashtable<String, String> prestadas = new Hashtable<>();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("tiene")) {
                System.out.println(p[1] + " tiene " + cuantasTiene(prestadas, p[1]));
            } else if (p[0].equals("prestar")) {
                if (prestadas.containsKey(p[1])) {
                    System.out.println(p[1] + " la tiene " + prestadas.get(p[1]));
                } else {
                    prestadas.put(p[1], p[2]);
                }
            } else if (!prestadas.containsKey(p[1])) {
                System.out.println(p[1] + " está en la estación");
            } else if (p[0].equals("devolver")) {
                System.out.println(p[1] + " devuelta por " + prestadas.remove(p[1]));
            } else {
                System.out.println(p[1] + " la tiene " + prestadas.get(p[1]));
            }
            linea = lector.readLine();
        }
        System.out.println("Afuera: " + prestadas.size());
    }
}
```

<!-- explicacion -->
Un mapa responde rápido en una sola dirección: de la bicicleta a la persona. Al revés, de la persona a sus bicicletas, no queda otra que mirar todos los valores. Si esa pregunta se hiciera muy seguido, convendría un segundo mapa de persona a lista de bicicletas. `remove` entrega el valor que quitó, así que sirve para mostrar quién la devolvió en la misma línea. Como `Hashtable` no acepta `null`, no sirve guardar `null` para decir que nadie la tiene; que la clave no esté dice lo mismo.

<!-- pasos -->
1. Guarda en la tabla qué persona tiene cada bicicleta. La clave es la bicicleta.
2. Al prestar, mira si ya está en la tabla. Si está, muestra quién la tiene. Si no, guárdala.
3. Al devolver, quítala y muestra quién la tenía.
4. Para saber cuántas tiene una persona, recorre los valores y cuenta.
5. Las que quedaron afuera son las que siguen en la tabla.

<!-- ojo -->
Prestar una bicicleta que estaba libre no muestra nada.

<!-- pregunta -->
```quiz
question: B7 la tiene Ana y llega prestar B7 Rosa. ¿Quién la tiene después?
options:
  - Ana
  - Rosa
  - Nadie
answer: 0
explain: "Ya estaba prestada: se avisa quién la tiene y nada cambia."
```
