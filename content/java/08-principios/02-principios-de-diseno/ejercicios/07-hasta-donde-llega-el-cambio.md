---
title: Hasta dónde llega el cambio
difficulty: dificil
minutes: 45
tags:
  - diseño
  - Queue
summary: Calcula qué clases hay que revisar cuando una cambia.
hints:
  - 'Guarda las relaciones al revés: para cada clase, quiénes dependen de ella. Con A usa B, se agrega A a los dependientes de B.'
  - text: 'Desde la que cambia, avanza con una cola: saca una clase, mira a sus dependientes y agrega los que no hayas visto. Un TreeSet los deja en orden alfabético.'
    after: 2
  - text: Puede haber ciclos, así que marca cada clase antes de agregarla a la cola. La que cambió no se cuenta, aunque se vuelva a llegar a ella.
    after: 3
tests:
  - in: |-
      interfaz Fuente
      Informe usa Fuente
      Archivo implementa Fuente
      Archivo usa Disco
      Boletin extiende Informe
      Portada usa Boletin
      Informe usa Impresora
      ---
      cambia Disco
      cambia Fuente
      cambia Impresora
      cambia Portada
      detalles
      riesgo
    out: |
      Disco: Archivo
      Fuente: Archivo, Boletin, Informe, Portada
      Impresora: Boletin, Informe, Portada
      Portada: nadie
      Archivo depende de Disco
      Portada depende de Boletin
      Informe depende de Impresora
      Mayor alcance: Fuente, 4
  - in: |-
      A usa B
      B usa C
      C usa A
      ---
      cambia A
      riesgo
    out: |
      A: B, C
      Mayor alcance: A, 2
  - in: |-
      interfaz Medio
      interfaz Reloj
      Aviso usa Medio
      Aviso usa Reloj
      Correo implementa Medio
      ---
      detalles
      cambia Correo
      cambia Medio
      riesgo
    out: |
      Todo depende de abstracciones
      Correo: nadie
      Medio: Aviso, Correo
      Mayor alcance: Medio, 2
  - in: |-
      interfaz Z
      Uno usa Z
      Dos implementa Z
      Tres extiende Dos
      Dos usa Uno
      Cuatro usa Tres
      Cinco usa Cuatro
      Uno usa Cinco
      ---
      cambia Z
      cambia Uno
      cambia Dos
      cambia Cinco
      detalles
      riesgo
    hidden: true
    out: |
      Z: Cinco, Cuatro, Dos, Tres, Uno
      Uno: Cinco, Cuatro, Dos, Tres
      Dos: Cinco, Cuatro, Tres, Uno
      Cinco: Cuatro, Dos, Tres, Uno
      Dos depende de Uno
      Cuatro depende de Tres
      Cinco depende de Cuatro
      Uno depende de Cinco
      Mayor alcance: Z, 5
---

Cuando una clase cambia, hay que revisar las que dependen de ella. Y si alguna de esas cambia por eso, también las que dependen de ella, y así. Escribe un programa que calcule hasta dónde puede llegar.

La primera parte describe el diseño, y la segunda, después de `---`, trae preguntas:

| Línea | Significa |
| --- | --- |
| `interfaz Fuente` | `Fuente` es una interfaz; los demás nombres son clases |
| `A usa B`, `A extiende B`, `A implementa B` | `A` depende de `B` |
| `cambia B` | muestra todo lo que habría que revisar, en orden alfabético, o `nadie` |
| `detalles` | muestra cada línea `A usa B` en que `B` no es una interfaz, en el orden de la entrada, o `Todo depende de abstracciones` |
| `riesgo` | muestra el nombre que llega a más lugares, y a cuántos; si hay empate, el primero en orden alfabético |

Con esta entrada:

```text
interfaz Fuente
Informe usa Fuente
Archivo implementa Fuente
Archivo usa Disco
Boletin extiende Informe
Portada usa Boletin
Informe usa Impresora
---
cambia Disco
cambia Fuente
cambia Impresora
cambia Portada
detalles
riesgo
```

la salida es:

```output
Disco: Archivo
Fuente: Archivo, Boletin, Informe, Portada
Impresora: Boletin, Informe, Portada
Portada: nadie
Archivo depende de Disco
Portada depende de Boletin
Informe depende de Impresora
Mayor alcance: Fuente, 4
```

Fíjate en `Disco`: solo llega a `Archivo`. `Informe` usa la interfaz `Fuente`, y un cambio en `Archivo` no la toca, porque es `Archivo` la que depende de `Fuente` y no al revés. La interfaz funciona como un muro. `Impresora`, en cambio, llega hasta `Portada`.

Puede haber clases que dependen entre sí en círculo. La que cambia nunca se cuenta a sí misma.

<!-- solucion -->
```java
import java.io.*;
import java.util.*;

class Diseno {
    private TreeMap<String, ArrayList<String>> dependientes = new TreeMap<>();
    private HashSet<String> interfaces = new HashSet<>();
    private ArrayList<String[]> usos = new ArrayList<>();

    public void leer(String linea) {
        String[] p = linea.split(" ");
        if (p.length == 2) {
            interfaces.add(p[1]);
            registrar(p[1]);
            return;
        }
        registrar(p[0]);
        registrar(p[2]);
        dependientes.get(p[2]).add(p[0]);
        if (p[1].equals("usa")) {
            usos.add(p);
        }
    }

    private void registrar(String nombre) {
        if (!dependientes.containsKey(nombre)) {
            dependientes.put(nombre, new ArrayList<>());
        }
    }

    /** Todo lo que habría que revisar si cambia ese nombre. */
    public TreeSet<String> alcance(String nombre) {
        TreeSet<String> vistos = new TreeSet<>();
        Queue<String> cola = new LinkedList<>();
        cola.add(nombre);
        while (!cola.isEmpty()) {
            for (String d : dependientes.get(cola.remove())) {
                if (!d.equals(nombre) && vistos.add(d)) {
                    cola.add(d);
                }
            }
        }
        return vistos;
    }

    public ArrayList<String> detalles() {
        ArrayList<String> lista = new ArrayList<>();
        for (String[] uso : usos) {
            if (!interfaces.contains(uso[2])) {
                lista.add(uso[0] + " depende de " + uso[2]);
            }
        }
        return lista;
    }

    public String masRiesgoso() {
        String mayor = dependientes.firstKey();
        for (String nombre : dependientes.keySet()) {
            if (alcance(nombre).size() > alcance(mayor).size()) {
                mayor = nombre;
            }
        }
        return mayor;
    }
}

public class Main {
    static void responder(Diseno diseno, String pregunta) {
        if (pregunta.equals("detalles")) {
            for (String detalle : diseno.detalles()) {
                System.out.println(detalle);
            }
            if (diseno.detalles().isEmpty()) {
                System.out.println("Todo depende de abstracciones");
            }
        } else if (pregunta.equals("riesgo")) {
            String nombre = diseno.masRiesgoso();
            System.out.println("Mayor alcance: " + nombre + ", " + diseno.alcance(nombre).size());
        } else {
            String nombre = pregunta.split(" ")[1];
            TreeSet<String> alcance = diseno.alcance(nombre);
            System.out.println(nombre + ": " + (alcance.isEmpty() ? "nadie" : String.join(", ", alcance)));
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Diseno diseno = new Diseno();
        String linea = lector.readLine();
        while (!linea.equals("---")) {
            diseno.leer(linea);
            linea = lector.readLine();
        }
        linea = lector.readLine();
        while (linea != null) {
            responder(diseno, linea);
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
El programa muestra con números por qué conviene depender de abstracciones. Que `Fuente` tenga el mayor alcance no es un defecto: una interfaz se diseña para cambiar poco, así que es el mejor lugar para que se junten las dependencias. El problema es un detalle como `Impresora` con el mismo alcance. En los diagramas, el cambio viaja siempre en contra de las flechas.

<!-- pasos -->
1. Por cada nombre, guarda la lista de los que dependen directamente de él. Es el camino contrario al de la línea.
2. Aparte, anota cuáles son interfaces, y las líneas que dicen «usa».
3. Para saber hasta dónde llega un cambio, pon ese nombre en una cola y ve sumando a los que dependen de cada uno.
4. Lleva un conjunto con los que ya viste, para no repetirlos ni quedar dando vueltas.
5. Los detalles son los usos que apuntan a algo que no es una interfaz.
6. Para el riesgo, calcula el alcance de todos y quédate con el mayor.

<!-- ojo -->
Para «detalles» cuentan solo las líneas con «usa», y no las que extienden o implementan.
