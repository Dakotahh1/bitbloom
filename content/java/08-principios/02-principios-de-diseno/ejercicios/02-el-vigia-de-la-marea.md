---
title: El vigía de la marea
difficulty: facil
minutes: 20
tags:
  - inversión de dependencias
  - interface
summary: Desconecta una clase de los aparatos que usa para poder probarla.
hints:
  - 'Las interfaces salen de lo que Vigia necesita: alguien que le diga la altura y alguien a quien darle un mensaje.'
  - text: En Vigia, cambia los dos new por parámetros del constructor. Las condiciones de revisar quedan igual.
    after: 2
  - text: Marea tiene un método double altura(), y Aviso, un método void avisar(String mensaje).
    after: 3
tests:
  - in: |-
      2.5
      1.8 2.4 2.6 3.1 2.9 2.5 2.7
    out: |
      Marea alta: 2.6 m
      Volvió a bajar: 2.5 m
      Marea alta: 2.7 m
      Avisos: 3
  - in: |-
      4.0
      1.0 2.0 3.0
    out: |
      Avisos: 0
  - in: |-
      1.0
      1.1 1.0 1.1 1.0 0.2 5.5
    hidden: true
    out: |
      Marea alta: 1.1 m
      Volvió a bajar: 1.0 m
      Marea alta: 1.1 m
      Volvió a bajar: 1.0 m
      Marea alta: 5.5 m
      Avisos: 5
---

`Vigia` revisa la altura del mar y avisa cuando pasa de un límite, y otra vez cuando vuelve. La lógica está bien, pero crea por dentro una `Boya` y una `Sirena` de verdad, así que en un computador que no está en el puerto no hay forma de probarla.

Aplica la inversión de dependencias:

1. Escribe las interfaces `Marea` y `Aviso`, con lo que `Vigia` necesita de cada una.
2. Cambia `Vigia` para que las reciba en el constructor.

```uml
class Vigia
  + Vigia(m: Marea, a: Aviso, limite: double)
  + revisar()

interface Marea
  + altura(): double

interface Aviso
  + avisar(mensaje: String)

Vigia --> "1" Marea
Vigia --> "1" Aviso
fila: Vigia
fila: Marea Aviso
```

`Main` ya está escrito. Usa una marea de prueba, con las alturas de la entrada, y un aviso que escribe en la pantalla y cuenta. La primera línea es el límite. Con esta entrada:

```text
2.5
1.8 2.4 2.6 3.1 2.9 2.5 2.7
```

la salida es:

```output
Marea alta: 2.6 m
Volvió a bajar: 2.5 m
Marea alta: 2.7 m
Avisos: 3
```

`Boya` y `Sirena` pueden quedar como están.

<!-- plantilla -->
```java
import java.io.*;

/** Un detalle: mide la altura del mar, si está en el agua. */
class Boya {
    public double altura() {
        throw new IllegalStateException("la boya no responde");
    }
}

/** Otro detalle: la sirena del puerto. */
class Sirena {
    public void sonar(String mensaje) {
        throw new IllegalStateException("la sirena no está conectada");
    }
}

class Vigia {
    private Boya boya = new Boya();
    private Sirena sirena = new Sirena();
    private double limite;
    private boolean alta;

    public Vigia(double limite) {
        this.limite = limite;
    }

    public void revisar() {
        double altura = boya.altura();
        if (altura > limite && !alta) {
            sirena.sonar("Marea alta: " + altura + " m");
        } else if (altura <= limite && alta) {
            sirena.sonar("Volvió a bajar: " + altura + " m");
        }
        alta = altura > limite;
    }
}

class MareaDePrueba implements Marea {
    private String[] alturas;
    private int siguiente;

    public MareaDePrueba(String[] alturas) {
        this.alturas = alturas;
    }

    @Override
    public double altura() {
        siguiente++;
        return Double.parseDouble(alturas[siguiente - 1]);
    }
}

class AvisoQueCuenta implements Aviso {
    private int cuantos;

    @Override
    public void avisar(String mensaje) {
        cuantos++;
        System.out.println(mensaje);
    }

    public int getCuantos() {
        return cuantos;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        double limite = Double.parseDouble(lector.readLine());
        String[] alturas = lector.readLine().split(" ");
        AvisoQueCuenta aviso = new AvisoQueCuenta();
        Vigia vigia = new Vigia(new MareaDePrueba(alturas), aviso, limite);
        for (int i = 0; i < alturas.length; i++) {
            vigia.revisar();
        }
        System.out.println("Avisos: " + aviso.getCuantos());
    }
}
```

<!-- solucion -->
```java
import java.io.*;

/** Un detalle: mide la altura del mar, si está en el agua. */
class Boya {
    public double altura() {
        throw new IllegalStateException("la boya no responde");
    }
}

/** Otro detalle: la sirena del puerto. */
class Sirena {
    public void sonar(String mensaje) {
        throw new IllegalStateException("la sirena no está conectada");
    }
}

interface Marea {
    double altura();
}

interface Aviso {
    void avisar(String mensaje);
}

class Vigia {
    private Marea marea;
    private Aviso aviso;
    private double limite;
    private boolean alta;

    public Vigia(Marea marea, Aviso aviso, double limite) {
        this.marea = marea;
        this.aviso = aviso;
        this.limite = limite;
    }

    public void revisar() {
        double altura = marea.altura();
        if (altura > limite && !alta) {
            aviso.avisar("Marea alta: " + altura + " m");
        } else if (altura <= limite && alta) {
            aviso.avisar("Volvió a bajar: " + altura + " m");
        }
        alta = altura > limite;
    }
}

class MareaDePrueba implements Marea {
    private String[] alturas;
    private int siguiente;

    public MareaDePrueba(String[] alturas) {
        this.alturas = alturas;
    }

    @Override
    public double altura() {
        siguiente++;
        return Double.parseDouble(alturas[siguiente - 1]);
    }
}

class AvisoQueCuenta implements Aviso {
    private int cuantos;

    @Override
    public void avisar(String mensaje) {
        cuantos++;
        System.out.println(mensaje);
    }

    public int getCuantos() {
        return cuantos;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        double limite = Double.parseDouble(lector.readLine());
        String[] alturas = lector.readLine().split(" ");
        AvisoQueCuenta aviso = new AvisoQueCuenta();
        Vigia vigia = new Vigia(new MareaDePrueba(alturas), aviso, limite);
        for (int i = 0; i < alturas.length; i++) {
            vigia.revisar();
        }
        System.out.println("Avisos: " + aviso.getCuantos());
    }
}
```

<!-- explicacion -->
La lógica no cambió ni una condición. Lo que cambió es quién decide con qué aparatos trabaja: antes `Vigia`, ahora `Main`. Para usarla en el puerto se escribe un adaptador por aparato, como `class MareaConBoya implements Marea`, y `Vigia` queda igual que en las pruebas. El método se llama `avisar` y no `sonar`, porque el nombre sale de lo que se necesita y no de una sirena.

<!-- pasos -->
1. Escribe una interfaz con lo único que Vigia le pide a la boya: la altura.
2. Escribe otra con lo único que le pide a la sirena: avisar un mensaje.
3. En Vigia, cambia los tipos de los dos atributos por esas interfaces, y no crees nada ahí.
4. Agrega los dos parámetros al constructor, en el orden del diagrama.
5. En el resto de la clase usa los nombres nuevos. La lógica no cambia.

<!-- ojo -->
El diagrama dice cómo se llama cada método, y la sirena de la plantilla usa otro nombre.

<!-- pregunta -->
```quiz
question: Después del cambio, ¿quién decide de dónde salen las alturas?
options:
  - Vigia
  - Main
  - La boya
answer: 1
explain: Vigia recibe el objeto en su constructor, y Main es quien se lo entrega.
```
