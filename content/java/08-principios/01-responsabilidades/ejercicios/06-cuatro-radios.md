---
title: Cuatro radios
difficulty: media
minutes: 25
tags:
  - static
  - reglas de creación
summary: Controla desde la clase cuántos objetos existen y quién los usa.
hints:
  - 'Es un Singleton con más de una instancia: en vez de un atributo static con el objeto, hay uno con una lista de todas las radios creadas.'
  - text: En pedir, primero busca una libre en la lista. Solo si no hay y todavía son menos de MAXIMO, crea otra.
    after: 2
  - text: Las radios se crean en orden, así que la primera libre de la lista es también la de menor número.
    after: 3
tests:
  - in: |-
      pedir Ana
      pedir Luis
      devolver Ana
      pedir Sol
      pedir Teo
      creadas
      pedir Mia
      pedir Eva
      devolver Luis
      pedir Eva
    out: |
      Ana lleva la radio 1, uso 1
      Luis lleva la radio 2, uso 1
      Sol lleva la radio 1, uso 2
      Teo lleva la radio 3, uso 1
      Radios creadas: 3
      Mia lleva la radio 4, uso 1
      No quedan radios para Eva
      Eva lleva la radio 2, uso 2
  - in: |-
      creadas
      pedir Leo
      devolver Leo
      pedir Leo
      devolver Leo
      pedir Leo
      creadas
    out: |
      Radios creadas: 0
      Leo lleva la radio 1, uso 1
      Leo lleva la radio 1, uso 2
      Leo lleva la radio 1, uso 3
      Radios creadas: 1
  - in: |-
      pedir A
      pedir B
      pedir C
      pedir D
      devolver C
      devolver A
      pedir E
      pedir F
      pedir G
      creadas
      devolver B
      devolver D
      pedir G
      pedir H
      pedir I
    hidden: true
    out: |
      A lleva la radio 1, uso 1
      B lleva la radio 2, uso 1
      C lleva la radio 3, uso 1
      D lleva la radio 4, uso 1
      E lleva la radio 1, uso 2
      F lleva la radio 3, uso 2
      No quedan radios para G
      Radios creadas: 4
      G lleva la radio 2, uso 2
      H lleva la radio 4, uso 2
      No quedan radios para I
---

En un puesto de guardaparques hay plata para cuatro radios. Se compra una solo cuando alguien la necesita y no hay ninguna libre, y las que se devuelven se vuelven a usar.

Esa regla es de la clase `Radio`, y nadie más debería poder saltársela. Por eso no se crean con `new`:

```uml
class Radio
  + MAXIMO: int = 4 {static}
  - radios: ArrayList<Radio> {static}
  - numero: int
  - usos: int
  - enUso: boolean
  - Radio(numero: int)
  + pedir(): Radio {static}
  + creadas(): int {static}
  + devolver()
  + toString(): String
```

- `pedir` entrega la radio libre de menor número. Si no hay ninguna libre, crea otra, y si ya existen cuatro, devuelve `null`.
- `devolver` la deja libre para la próxima persona.
- El texto de una radio dice su número y cuántas veces se ha entregado: `radio 1, uso 2`.

`Main` ya está escrito. Con esta entrada:

```text
pedir Ana
pedir Luis
devolver Ana
pedir Sol
pedir Teo
creadas
pedir Mia
pedir Eva
devolver Luis
pedir Eva
```

la salida es:

```output
Ana lleva la radio 1, uso 1
Luis lleva la radio 2, uso 1
Sol lleva la radio 1, uso 2
Teo lleva la radio 3, uso 1
Radios creadas: 3
Mia lleva la radio 4, uso 1
No quedan radios para Eva
Eva lleva la radio 2, uso 2
```

<!-- plantilla -->
```java
import java.io.*;
import java.util.*;

class Radio {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        HashMap<String, Radio> enTerreno = new HashMap<>();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("pedir")) {
                Radio r = Radio.pedir();
                if (r == null) {
                    System.out.println("No quedan radios para " + p[1]);
                } else {
                    enTerreno.put(p[1], r);
                    System.out.println(p[1] + " lleva la " + r);
                }
            } else if (p[0].equals("devolver")) {
                enTerreno.remove(p[1]).devolver();
            } else {
                System.out.println("Radios creadas: " + Radio.creadas());
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.*;

class Radio {
    public static final int MAXIMO = 4;

    private static ArrayList<Radio> radios = new ArrayList<>();

    private int numero;
    private int usos;
    private boolean enUso;

    private Radio(int numero) {
        this.numero = numero;
    }

    public static Radio pedir() {
        for (Radio r : radios) {
            if (!r.enUso) {
                return r.entregar();
            }
        }
        if (radios.size() == MAXIMO) {
            return null;
        }
        Radio nueva = new Radio(radios.size() + 1);
        radios.add(nueva);
        return nueva.entregar();
    }

    private Radio entregar() {
        enUso = true;
        usos++;
        return this;
    }

    public static int creadas() {
        return radios.size();
    }

    public void devolver() {
        enUso = false;
    }

    @Override
    public String toString() {
        return "radio " + numero + ", uso " + usos;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        HashMap<String, Radio> enTerreno = new HashMap<>();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("pedir")) {
                Radio r = Radio.pedir();
                if (r == null) {
                    System.out.println("No quedan radios para " + p[1]);
                } else {
                    enTerreno.put(p[1], r);
                    System.out.println(p[1] + " lleva la " + r);
                }
            } else if (p[0].equals("devolver")) {
                enTerreno.remove(p[1]).devolver();
            } else {
                System.out.println("Radios creadas: " + Radio.creadas());
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
`Main` pide y devuelve radios sin saber cuántas existen ni si la que recibió es nueva. Si el próximo año hay plata para seis, cambia una constante. Este esquema se usa mucho con lo que es caro de crear, como las conexiones a una base de datos. Fíjate en que `r.enUso` se puede leer dentro de `pedir` aunque sea privado: `private` limita a la clase, no al objeto.

<!-- pasos -->
1. La lista de radios es de la clase, y no de cada radio.
2. El constructor es privado y guarda el número.
3. Al pedir, recorre la lista en orden y entrega la primera que esté libre.
4. Si no hay ninguna libre y ya son cuatro, entrega null. Si todavía caben, crea otra con el número que sigue y guárdala.
5. Entregar una radio es marcarla en uso y sumar uno a sus usos.
6. Devolver solo la deja libre.

<!-- ojo -->
Una radio recién creada ya va en su primer uso cuando se entrega.
