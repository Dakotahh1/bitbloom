---
title: Alumnos en común
difficulty: media
minutes: 12
tags:
  - TreeSet en atributos
  - operaciones de conjuntos
summary: Escribe una clase Ramo que compara sus alumnos con los de otro ramo.
hints:
  - Un método de Ramo puede leer el atributo privado de otro Ramo, otro.alumnos, porque private protege la clase, no cada objeto.
  - text: Para cada operación, parte de una copia, new TreeSet<>(alumnos), y aplica retainAll o removeAll con los alumnos del otro.
    after: 2
tests:
  - in: |-
      4
      Ana Luis Pip Sofia
      3
      Pip Bruno Ana
    out: |
      En los dos: [Ana, Pip]
      Solo en A: [Luis, Sofia]
      Solo en B: [Bruno]
  - in: |-
      1
      Ana
      1
      Luis
    out: |
      En los dos: []
      Solo en A: [Ana]
      Solo en B: [Luis]
  - in: |-
      3
      c b a
      3
      a b c
    hidden: true
    out: |
      En los dos: [a, b, c]
      Solo en A: []
      Solo en B: []
---

Escribe una clase `Ramo` que guarde los nombres de sus alumnos en un `TreeSet` privado, con estos métodos:

- `inscribir(nombre)` agrega un alumno;
- `enComun(otro)` devuelve un conjunto nuevo con los alumnos que están en este ramo y en `otro`;
- `soloAqui(otro)` devuelve un conjunto nuevo con los alumnos de este ramo que no están en `otro`.

Ninguno de los dos métodos cambia los ramos. Después, lee la cantidad de alumnos del ramo A y sus nombres, y lo mismo para el ramo B. Muestra, en orden alfabético, los que están en los dos ramos, los que solo están en A y los que solo están en B. Si un grupo queda vacío, muestra `[]`, como lo hace `println` con un conjunto vacío.

Con esta entrada:

```text
4
Ana Luis Pip Sofia
3
Pip Bruno Ana
```

la salida es:

```output
En los dos: [Ana, Pip]
Solo en A: [Luis, Sofia]
Solo en B: [Bruno]
```

<!-- solucion -->
```java
import java.util.Scanner;
import java.util.TreeSet;

class Ramo {
    private TreeSet<String> alumnos = new TreeSet<>();

    public void inscribir(String nombre) {
        alumnos.add(nombre);
    }

    public TreeSet<String> enComun(Ramo otro) {
        TreeSet<String> comunes = new TreeSet<>(alumnos);
        comunes.retainAll(otro.alumnos);
        return comunes;
    }

    public TreeSet<String> soloAqui(Ramo otro) {
        TreeSet<String> solo = new TreeSet<>(alumnos);
        solo.removeAll(otro.alumnos);
        return solo;
    }
}

public class Main {
    static Ramo leer(Scanner sc) {
        Ramo ramo = new Ramo();
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            ramo.inscribir(sc.next());
        }
        return ramo;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Ramo a = leer(sc);
        Ramo b = leer(sc);
        System.out.println("En los dos: " + a.enComun(b));
        System.out.println("Solo en A: " + a.soloAqui(b));
        System.out.println("Solo en B: " + b.soloAqui(a));
    }
}
```

<!-- explicacion -->
Sin las copias, `alumnos.retainAll(...)` dejaría en el ramo solo los comunes, y la siguiente pregunta partiría de un ramo ya cambiado. Fíjate en `b.soloAqui(a)`: el mismo método responde las dos últimas líneas, cambiando qué ramo pregunta y cuál se pasa como parámetro. `private` impide que el `main` toque los conjuntos, pero no que un `Ramo` lea los de otro `Ramo`.

<!-- pasos -->
1. El ramo guarda los nombres en un conjunto ordenado.
2. Para los que están en los dos, copia tu conjunto y deja en la copia solo a los que también tiene el otro.
3. Para los que están solo aquí, copia tu conjunto y quítale los del otro.
4. El principal lee los dos ramos de la misma forma, así que conviene un método.

<!-- ojo -->
Esas operaciones cambian el conjunto que las llama. Por eso se hacen sobre una copia.
