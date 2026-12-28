---
title: Valores fijos con enum
minutes: 15
---

Algunos datos solo pueden tomar unos pocos valores conocidos: los días de la semana, los tamaños de un café o el estado de un pedido. Guardarlos como textos invita a errores, porque `"pagado"`, `"Pagado"` y `"pagdo"` son distintos y el compilador no los revisa. Un `enum` define un tipo con una lista cerrada de valores:

```java run
enum Dia {
    LUNES, MARTES, MIERCOLES, JUEVES, VIERNES, SABADO, DOMINGO
}

public class Main {
    public static void main(String[] args) {
        Dia hoy = Dia.SABADO;
        System.out.println(hoy);
        System.out.println(hoy.ordinal());
        System.out.println(hoy == Dia.SABADO);
        System.out.println(Dia.valueOf("MARTES"));
        for (Dia d : Dia.values()) {
            System.out.print(d.name().charAt(0));
        }
        System.out.println();
    }
}
```

```output
SABADO
5
true
MARTES
LMMJVSD
```

- Los valores se escriben en mayúsculas, como las constantes, y se usan con el nombre del enum: `Dia.SABADO`.
- Una variable de tipo `Dia` solo puede tener uno de esos siete valores. Si escribes `Dia.SABDO`, el programa no compila.
- `ordinal()` entrega la posición del valor en la lista, desde 0, y `name()` su nombre.
- `Dia.values()` entrega un arreglo con todos los valores, en orden, y `Dia.valueOf("MARTES")` convierte un texto en el valor con ese nombre. Si ningún valor se llama así, el programa se detiene con un `IllegalArgumentException`.
- Cada valor existe una sola vez, así que se compara con `==`.

```pip
idea: Un enum es un tipo con una lista cerrada de valores. El compilador revisa que no uses otro.
question: ¿Qué entrega Dia.MARTES.ordinal()?
options:
  - "1"
  - "2"
  - MARTES
answer: 0
explain: Las posiciones parten en 0, y LUNES es el primero.
```

## enum en un switch

```java run
enum Estado {
    PENDIENTE, PAGADO, ENVIADO
}

public class Main {
    static String mensaje(Estado e) {
        switch (e) {
            case PENDIENTE:
                return "Esperando el pago";
            case PAGADO:
                return "Preparando el envío";
            default:
                return "En camino";
        }
    }

    public static void main(String[] args) {
        for (Estado e : Estado.values()) {
            System.out.println(e + ": " + mensaje(e));
        }
    }
}
```

```output
PENDIENTE: Esperando el pago
PAGADO: Preparando el envío
ENVIADO: En camino
```

Dentro del `switch`, los casos se escriben sin el nombre del enum: `case PAGADO`, no `case Estado.PAGADO`.

## Un enum con datos

Un enum es una clase especial: sus valores pueden tener atributos, y el enum puede tener un constructor y métodos.

```java run
enum Planeta {
    MERCURIO(0.38), TIERRA(1.0), MARTE(0.38), JUPITER(2.53);

    private final double gravedad;

    Planeta(double gravedad) {
        this.gravedad = gravedad;
    }

    public double pesoDe(double kilos) {
        return kilos * gravedad;
    }
}

public class Main {
    public static void main(String[] args) {
        for (Planeta p : Planeta.values()) {
            System.out.printf("%s: %.1f kg%n", p, p.pesoDe(60));
        }
    }
}
```

```output
MERCURIO: 22.8 kg
TIERRA: 60.0 kg
MARTE: 22.8 kg
JUPITER: 151.8 kg
```

- Cada valor se declara con sus datos entre paréntesis, y la lista termina en punto y coma porque después vienen más cosas.
- El constructor no lleva `public`: solo Java lo llama, una vez por cada valor, al cargar el enum.
- Los atributos suelen ser `final`, porque los datos de un valor no cambian.

```pip
idea: Cada valor de un enum puede traer sus propios datos. Así no necesitas un if por cada uno.
```

En un diagrama de clases, un enum lleva `«enum»` sobre su nombre, y sus valores van en una sección propia, antes de los atributos.

```quiz
question: Un enum Dia tiene el valor LUNES. ¿Qué pasa con Dia d = Dia.valueOf("lunes");?
options:
  - d queda en LUNES
  - d queda en null
  - El programa se detiene con un IllegalArgumentException
  - No compila
answer: 2
explain: valueOf busca un valor con exactamente ese nombre y distingue mayúsculas. Ningún valor se llama "lunes", así que el programa se detiene. Por eso conviene pasar el texto a mayúsculas antes.
```
