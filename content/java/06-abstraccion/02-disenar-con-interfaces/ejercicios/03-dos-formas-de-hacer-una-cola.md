---
title: Dos formas de hacer una cola
difficulty: media
minutes: 30
tags:
  - interface
  - colecciones dadas
summary: Implementa la misma interfaz sobre dos colecciones distintas.
forbid:
  - listas
  - mapas
hints:
  - Con la bolsa, atender es sacar(0). Con el riel, hay que volver al inicio y quitar.
  - text: Para poner a alguien primero, agrégalo al final y luego haz pasar a todos los demás, uno por uno, del principio al final. Queda él adelante y el resto en su orden.
    after: 2
  - text: Riel no dice cuántos hay. Lleva la cuenta en un atributo de tu clase, y actualízala en los tres métodos que la cambian.
    after: 3
tests:
  - in: |-
      llegar Ana
      llegar Luis
      urgente Sol
      atender
      llegar Teo
      cuantos
      atender
      urgente Mia
      atender
      atender
      atender
      atender
    out: |
      Pasa Sol
      Quedan 3
      Pasa Ana
      Pasa Mia
      Pasa Luis
      Pasa Teo
      No hay nadie
  - in: |-
      atender
      urgente Eva
      cuantos
      atender
      cuantos
    out: |
      No hay nadie
      Quedan 1
      Pasa Eva
      Quedan 0
  - in: |-
      llegar A
      llegar B
      llegar C
      urgente D
      urgente E
      cuantos
      atender
      llegar F
      urgente G
      atender
      atender
      atender
      atender
      atender
      atender
      cuantos
      llegar H
      atender
    hidden: true
    out: |
      Quedan 5
      Pasa E
      Pasa G
      Pasa D
      Pasa A
      Pasa B
      Pasa C
      Pasa F
      Quedan 0
      Pasa H
---

La interfaz `Cola` dice qué hace una fila de atención, y no cómo está hecha por dentro. Impleméntala dos veces, cada una sobre una de estas colecciones, que ya existen y no se modifican:

| `Bolsa` | Qué hace |
| --- | --- |
| `void meter(Object o)` | agrega el objeto al final |
| `Object ver(int i)` | entrega el de la posición `i`, contando desde 0 |
| `Object sacar(int i)` | saca y entrega el de la posición `i`; los que siguen se corren |
| `int cuantos()` | cuántos objetos hay |

| `Riel` | Qué hace |
| --- | --- |
| `void enganchar(Object o)` | agrega el objeto al final, sin mover el actual |
| `void alInicio()` | el actual pasa a ser el primero |
| `void avanzar()` | el actual pasa a ser el siguiente |
| `boolean seAcabo()` | dice si ya se pasó del último |
| `Object actual()` | entrega el actual, o `null` si se acabó |
| `Object quitar()` | saca y entrega el actual; el siguiente pasa a ser el actual |

```uml
interface Cola
  + llegar(o: Object)
  + urgente(o: Object)
  + atender(): Object
  + cuantos(): int

class ColaConBolsa
  - bolsa: Bolsa

class ColaConRiel
  - riel: Riel

Cola <|.. ColaConBolsa
Cola <|.. ColaConRiel
```

- `llegar` pone el objeto al final, y `urgente`, al principio.
- `atender` saca y devuelve al primero, o `null` si no hay nadie.
- `cuantos` dice cuántos esperan.

`Main` ya está escrito: le da las mismas órdenes a las dos colas y, si alguna vez responden distinto, avisa. Con esta entrada:

```text
llegar Ana
llegar Luis
urgente Sol
atender
llegar Teo
cuantos
atender
urgente Mia
atender
atender
atender
atender
```

la salida es:

```output
Pasa Sol
Quedan 3
Pasa Ana
Pasa Mia
Pasa Luis
Pasa Teo
No hay nadie
```

No uses otras colecciones de Java ni arreglos.

<!-- plantilla -->
```java
import java.io.*;

interface Cola {
    void llegar(Object o);

    void urgente(Object o);

    Object atender();

    int cuantos();
}

class ColaConBolsa implements Cola {

}

class ColaConRiel implements Cola {

}

public class Main {
    static String cumplir(Cola cola, String[] p) {
        if (p[0].equals("llegar")) {
            cola.llegar(p[1]);
            return "";
        }
        if (p[0].equals("urgente")) {
            cola.urgente(p[1]);
            return "";
        }
        if (p[0].equals("cuantos")) {
            return "Quedan " + cola.cuantos();
        }
        Object o = cola.atender();
        return o == null ? "No hay nadie" : "Pasa " + o;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Cola bolsa = new ColaConBolsa();
        Cola riel = new ColaConRiel();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            String una = cumplir(bolsa, p);
            String otra = cumplir(riel, p);
            if (!una.equals(otra)) {
                System.out.println("Con bolsa: " + una + " / con riel: " + otra);
            } else if (!una.isEmpty()) {
                System.out.println(una);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

interface Cola {
    void llegar(Object o);

    void urgente(Object o);

    Object atender();

    int cuantos();
}

class ColaConBolsa implements Cola {
    private Bolsa bolsa = new Bolsa();

    @Override
    public void llegar(Object o) {
        bolsa.meter(o);
    }

    @Override
    public void urgente(Object o) {
        int antes = bolsa.cuantos();
        bolsa.meter(o);
        for (int i = 0; i < antes; i++) {
            bolsa.meter(bolsa.sacar(0));
        }
    }

    @Override
    public Object atender() {
        return bolsa.cuantos() == 0 ? null : bolsa.sacar(0);
    }

    @Override
    public int cuantos() {
        return bolsa.cuantos();
    }
}

class ColaConRiel implements Cola {
    private Riel riel = new Riel();
    private int total;

    @Override
    public void llegar(Object o) {
        riel.enganchar(o);
        total++;
    }

    @Override
    public void urgente(Object o) {
        riel.enganchar(o);
        riel.alInicio();
        for (int i = 0; i < total; i++) {
            riel.enganchar(riel.quitar());
        }
        total++;
    }

    @Override
    public Object atender() {
        if (total == 0) {
            return null;
        }
        riel.alInicio();
        total--;
        return riel.quitar();
    }

    @Override
    public int cuantos() {
        return total;
    }
}

public class Main {
    static String cumplir(Cola cola, String[] p) {
        if (p[0].equals("llegar")) {
            cola.llegar(p[1]);
            return "";
        }
        if (p[0].equals("urgente")) {
            cola.urgente(p[1]);
            return "";
        }
        if (p[0].equals("cuantos")) {
            return "Quedan " + cola.cuantos();
        }
        Object o = cola.atender();
        return o == null ? "No hay nadie" : "Pasa " + o;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Cola bolsa = new ColaConBolsa();
        Cola riel = new ColaConRiel();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            String una = cumplir(bolsa, p);
            String otra = cumplir(riel, p);
            if (!una.equals(otra)) {
                System.out.println("Con bolsa: " + una + " / con riel: " + otra);
            } else if (!una.isEmpty()) {
                System.out.println(una);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
`cumplir` recibe una `Cola` y sirve para las dos sin cambios. Eso es lo que compra la interfaz: se puede reemplazar lo de adentro, por ejemplo por una colección más rápida, y el resto del programa ni se entera. `List` y `ArrayList` tienen la misma relación. El truco de hacer pasar a todos por el final conserva el orden, porque salen y vuelven a entrar en la misma secuencia.

<!-- pasos -->
1. Llegar es agregar al final, y las dos colecciones ya lo hacen.
2. Atender es sacar al primero, si hay alguien.
3. Para el urgente no hay cómo agregar adelante. Agrégalo al final y pasa hacia atrás, uno por uno, a los que ya estaban.
4. El riel no sabe cuántos tiene: lleva tú la cuenta en un atributo.
5. En el riel, vuelve al inicio antes de sacar.

<!-- ojo -->
Las dos colas reciben las mismas órdenes y tienen que responder igual.
