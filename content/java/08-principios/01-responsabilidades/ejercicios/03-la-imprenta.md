---
title: La imprenta
difficulty: media
minutes: 35
tags:
  - diseño
  - delegar
summary: Reparte el trabajo de una imprenta entre tres clases.
hints:
  - 'Empieza por Trabajo, que no depende de nadie: un método hojas() y otro que diga si es a color.'
  - text: 'Impresora debería poder responder dos preguntas sobre un trabajo sin hacerlo: si puede con él y en qué minuto lo terminaría.'
    after: 2
  - text: 'Para dividir hacia arriba con enteros, suma antes el divisor menos 1: (hojas + velocidad - 1) / velocidad. Sirve igual para las hojas por las dos caras.'
    after: 3
tests:
  - in: |-
      impresora Lila 10 200 color
      impresora Gris 30 500 negro
      trabajo afiche 1 40 color simple
      trabajo tesis 120 2 negro doble
      trabajo apuntes 25 10 negro doble
      trabajo volante 1 100 negro simple
      trabajo cartel 1 200 color simple
      trabajo recibo 1 10 negro simple
    out: |
      afiche: Lila, minuto 4, quedan 160 hojas
      tesis: Gris, minuto 4, quedan 380 hojas
      apuntes: Gris, minuto 9, quedan 250 hojas
      volante: Gris, minuto 13, quedan 150 hojas
      cartel: nadie puede
      recibo: Lila, minuto 5, quedan 150 hojas
  - in: |-
      impresora A 20 100 negro
      impresora B 20 100 negro
      trabajo uno 3 10 negro doble
      trabajo dos 1 20 negro simple
      trabajo tres 1 80 negro simple
      trabajo cuatro 1 1 color simple
    out: |
      uno: A, minuto 1, quedan 80 hojas
      dos: B, minuto 1, quedan 80 hojas
      tres: A, minuto 5, quedan 0 hojas
      cuatro: nadie puede
  - in: |-
      trabajo nada 1 1 negro simple
      impresora Roja 7 50 color
      trabajo a 7 1 negro doble
      trabajo b 7 1 color simple
      impresora Azul 100 1000 negro
      trabajo c 7 1 negro simple
      trabajo d 1 40 color doble
      trabajo e 999 1 negro simple
      trabajo f 9 2 color doble
    hidden: true
    out: |
      nada: nadie puede
      a: Roja, minuto 1, quedan 46 hojas
      b: Roja, minuto 2, quedan 39 hojas
      c: Azul, minuto 1, quedan 993 hojas
      d: nadie puede
      e: nadie puede
      f: Roja, minuto 4, quedan 29 hojas
---

Una imprenta recibe trabajos y le da cada uno a la impresora que lo termine antes. Estas son las responsabilidades:

| Clase | Se encarga de |
| --- | --- |
| `Trabajo` | saber cuántas hojas ocupa y si es a color |
| `Impresora` | decir si puede con un trabajo y cuándo lo terminaría, y hacerlo |
| `Imprenta` | elegir a quién darle cada trabajo |

- Un trabajo tiene páginas y copias. Si es por las dos caras, cada copia ocupa la mitad de las hojas, hacia arriba: 25 páginas son 13 hojas.
- Una impresora puede con un trabajo si le quedan hojas suficientes y, cuando es a color, si imprime a color.
- Imprime una cantidad de hojas por minuto, y un minuto empezado cuenta entero. Hace sus trabajos uno tras otro, así que el nuevo parte cuando termina el anterior.
- La imprenta elige, entre las que pueden, la que lo termina antes. Si empatan, la que se agregó primero.

`Main` ya está escrito, y usa solo esto:

| | |
| --- | --- |
| `new Trabajo(paginas, copias, aColor, dosCaras)` | |
| `new Impresora(nombre, hojasPorMinuto, hojas, aColor)` | su texto es `Lila, minuto 4, quedan 160 hojas` |
| `imprenta.agregar(impresora)` | |
| `imprenta.asignar(trabajo)` | le da el trabajo a una impresora y la devuelve, o `null` si ninguna puede |

Los demás métodos los decides tú. Con esta entrada:

```text
impresora Lila 10 200 color
impresora Gris 30 500 negro
trabajo afiche 1 40 color simple
trabajo tesis 120 2 negro doble
trabajo apuntes 25 10 negro doble
trabajo volante 1 100 negro simple
trabajo cartel 1 200 color simple
trabajo recibo 1 10 negro simple
```

la salida es:

```output
afiche: Lila, minuto 4, quedan 160 hojas
tesis: Gris, minuto 4, quedan 380 hojas
apuntes: Gris, minuto 9, quedan 250 hojas
volante: Gris, minuto 13, quedan 150 hojas
cartel: nadie puede
recibo: Lila, minuto 5, quedan 150 hojas
```

El trabajo `volante` son 100 hojas: Lila lo terminaría en el minuto 14 y Gris, aunque tiene más trabajo pendiente, en el 13.

<!-- plantilla -->
```java
import java.io.*;
import java.util.ArrayList;

class Trabajo {

}

class Impresora {

}

class Imprenta {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Imprenta imprenta = new Imprenta();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            int a = Integer.parseInt(p[2]);
            int b = Integer.parseInt(p[3]);
            boolean color = p[4].equals("color");
            if (p[0].equals("impresora")) {
                imprenta.agregar(new Impresora(p[1], a, b, color));
            } else {
                Impresora elegida = imprenta.asignar(new Trabajo(a, b, color, p[5].equals("doble")));
                System.out.println(p[1] + ": " + (elegida == null ? "nadie puede" : elegida));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.ArrayList;

class Trabajo {
    private int paginas;
    private int copias;
    private boolean aColor;
    private boolean dosCaras;

    public Trabajo(int paginas, int copias, boolean aColor, boolean dosCaras) {
        this.paginas = paginas;
        this.copias = copias;
        this.aColor = aColor;
        this.dosCaras = dosCaras;
    }

    public int hojas() {
        int porCopia = dosCaras ? (paginas + 1) / 2 : paginas;
        return porCopia * copias;
    }

    public boolean esAColor() {
        return aColor;
    }
}

class Impresora {
    private String nombre;
    private int hojasPorMinuto;
    private int hojas;
    private boolean aColor;
    private int ocupadaHasta;

    public Impresora(String nombre, int hojasPorMinuto, int hojas, boolean aColor) {
        this.nombre = nombre;
        this.hojasPorMinuto = hojasPorMinuto;
        this.hojas = hojas;
        this.aColor = aColor;
    }

    public boolean puedeCon(Trabajo t) {
        return t.hojas() <= hojas && (aColor || !t.esAColor());
    }

    /** En qué minuto terminaría ese trabajo si se lo dieran ahora. */
    public int terminaria(Trabajo t) {
        return ocupadaHasta + (t.hojas() + hojasPorMinuto - 1) / hojasPorMinuto;
    }

    public void imprimir(Trabajo t) {
        ocupadaHasta = terminaria(t);
        hojas -= t.hojas();
    }

    @Override
    public String toString() {
        return nombre + ", minuto " + ocupadaHasta + ", quedan " + hojas + " hojas";
    }
}

class Imprenta {
    private ArrayList<Impresora> impresoras = new ArrayList<>();

    public void agregar(Impresora i) {
        impresoras.add(i);
    }

    public Impresora asignar(Trabajo t) {
        Impresora mejor = null;
        for (Impresora i : impresoras) {
            if (i.puedeCon(t) && (mejor == null || i.terminaria(t) < mejor.terminaria(t))) {
                mejor = i;
            }
        }
        if (mejor != null) {
            mejor.imprimir(t);
        }
        return mejor;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Imprenta imprenta = new Imprenta();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            int a = Integer.parseInt(p[2]);
            int b = Integer.parseInt(p[3]);
            boolean color = p[4].equals("color");
            if (p[0].equals("impresora")) {
                imprenta.agregar(new Impresora(p[1], a, b, color));
            } else {
                Impresora elegida = imprenta.asignar(new Trabajo(a, b, color, p[5].equals("doble")));
                System.out.println(p[1] + ": " + (elegida == null ? "nadie puede" : elegida));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
La especificación de esta solución cabe en un diagrama, y ninguna clase tiene un `set`:

```uml
class Imprenta
  + agregar(i: Impresora)
  + asignar(t: Trabajo): Impresora

class Impresora
  + puedeCon(t: Trabajo): boolean
  + terminaria(t: Trabajo): int
  + imprimir(t: Trabajo)

class Trabajo
  + hojas(): int
  + esAColor(): boolean

Imprenta o-- "0..*" Impresora
Impresora ..> Trabajo : usa
fila: Imprenta
fila: Impresora
fila: Trabajo
```

`Imprenta` no sabe de hojas ni de minutos: compara respuestas. Si mañana las impresoras tardan en calentarse, cambia `terminaria` y nada más. Usar `terminaria` dentro de `imprimir` evita escribir dos veces la misma cuenta.

<!-- pasos -->
1. El trabajo calcula sus hojas: las de una copia, a la mitad y hacia arriba si es por las dos caras, por la cantidad de copias.
2. La impresora recuerda cuántas hojas le quedan y en qué minuto se desocupa.
3. Puede con un trabajo si le alcanzan las hojas y el color. Lo termina cuando se desocupa más lo que demora, hacia arriba.
4. Al imprimir cambian esos dos datos: las hojas y el minuto.
5. La imprenta recorre las que pueden, se queda con la que termina antes, le da el trabajo y la entrega.

<!-- ojo -->
Primero se redondean las hojas de cada copia, y después se multiplican por las copias.

<!-- pregunta -->
```quiz
question: Lila está ocupada hasta el minuto 10 y demoraría 1 en este trabajo. Gris está libre y demoraría 12. ¿Cuál lo recibe?
options:
  - Lila
  - Gris
  - La que se agregó primero
answer: 0
explain: Lila lo termina en el 11 y Gris, en el 12. Importa quién termina antes, no quién está libre.
```
