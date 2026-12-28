---
title: Arreglos de objetos
minutes: 25
---

Un arreglo puede guardar objetos de cualquier clase y se crea igual que uno de números. Pero en cada posición no hay un objeto, sino una referencia, y eso cambia varias cosas.

## Crear el arreglo no crea los objetos

```java run
class Lampara {
    private boolean encendida;

    public void alternar() {
        encendida = !encendida;
    }

    @Override
    public String toString() {
        return encendida ? "*" : ".";
    }
}

public class Main {
    public static void main(String[] args) {
        Lampara[] guirnalda = new Lampara[5];
        System.out.println(guirnalda[0]);
        for (int i = 0; i < guirnalda.length; i++) {
            guirnalda[i] = new Lampara();
        }
        guirnalda[1].alternar();
        guirnalda[4].alternar();
        for (Lampara l : guirnalda) {
            System.out.print(l);
        }
        System.out.println();
    }
}
```

```output
null
.*..*
```

Son dos pasos: `new Lampara[5]` crea cinco posiciones en `null`, y cada `new Lampara()` crea una lámpara.

Para llenar el arreglo necesitas el índice. Con un for-each no resulta: `for (Lampara l : guirnalda) l = new Lampara();` cambia solo la variable `l`, y el arreglo sigue en `null`. Para usar los objetos que ya están, en cambio, el for-each es lo más cómodo.

```pip
idea: "Son dos pasos: un `new` hace los espacios y otro `new` por cada posición crea los objetos."
question: ¿Cuántas veces se ejecuta new para tener un arreglo con 5 lámparas?
options:
  - "1"
  - "5"
  - "6"
answer: 2
explain: Una crea el arreglo y cinco crean las lámparas.
```

## El mismo objeto en varias posiciones

Como cada posición es una flecha, dos pueden apuntar al mismo objeto. A veces es justo lo que quieres. Otras veces es un error difícil de ver:

```java run
class Lampara {
    private boolean encendida;

    public void alternar() {
        encendida = !encendida;
    }

    @Override
    public String toString() {
        return encendida ? "*" : ".";
    }
}

public class Main {
    public static void main(String[] args) {
        Lampara una = new Lampara();
        Lampara[] v = new Lampara[4];
        for (int i = 0; i < v.length; i++) {
            v[i] = una;
        }
        v[0].alternar();
        System.out.println("" + v[0] + v[1] + v[2] + v[3]);
        System.out.println(v[0] == v[3]);
    }
}
```

```output
****
true
```

Hay cuatro posiciones y una sola lámpara, porque `new` se ejecutó una vez, fuera del ciclo. Para tener cuatro, el `new` va adentro.

## Un arreglo a medio llenar

Cuando no sabes cuántos objetos van a llegar, la clase que tiene el arreglo lleva también una `cantidad`, como hacía `Curso` en el tema anterior. Con esa cuenta puedes agregar, sacar y hasta crecer:

```java run
class Maceta {
    private String planta;

    public Maceta(String planta) {
        this.planta = planta;
    }

    public String getPlanta() {
        return planta;
    }
}

class Balcon {
    private Maceta[] macetas = new Maceta[2];
    private int cantidad;

    public void agregar(Maceta m) {
        if (cantidad == macetas.length) {
            crecer();
        }
        macetas[cantidad] = m;
        cantidad++;
    }

    public void agregar(String planta) {
        agregar(new Maceta(planta));
    }

    public boolean sacar(String planta) {
        int pos = buscar(planta);
        if (pos < 0) {
            return false;
        }
        for (int i = pos; i < cantidad - 1; i++) {
            macetas[i] = macetas[i + 1];
        }
        cantidad--;
        macetas[cantidad] = null;
        return true;
    }

    private int buscar(String planta) {
        for (int i = 0; i < cantidad; i++) {
            if (macetas[i].getPlanta().equals(planta)) {
                return i;
            }
        }
        return -1;
    }

    private void crecer() {
        Maceta[] mas = new Maceta[macetas.length * 2];
        for (int i = 0; i < cantidad; i++) {
            mas[i] = macetas[i];
        }
        macetas = mas;
    }

    @Override
    public String toString() {
        String texto = cantidad + " de " + macetas.length + ":";
        for (int i = 0; i < cantidad; i++) {
            texto += " " + macetas[i].getPlanta();
        }
        return texto;
    }
}

public class Main {
    public static void main(String[] args) {
        Balcon b = new Balcon();
        b.agregar("menta");
        b.agregar("cactus");
        b.agregar(new Maceta("aloe"));
        System.out.println(b);
        System.out.println(b.sacar("cactus"));
        System.out.println(b.sacar("rosa"));
        System.out.println(b);
    }
}
```

```output
3 de 4: menta cactus aloe
true
false
2 de 4: menta aloe
```

- **Sacar** corre un lugar a la izquierda a todos los que venían después. La última posición se deja en `null` para no guardar una flecha de más.
- **Crecer** crea un arreglo más grande y copia las flechas. Las macetas son las mismas de antes.
- `buscar` y `crecer` son `private`, porque son detalles del balcón que nadie de afuera necesita.

```pip
idea: Al sacar un objeto del medio, los que venían después se corren un lugar. Así nunca quedan huecos.
question: Hay 5 objetos y sacas el de la posición 1. ¿Cuántos se corren?
options:
  - "1"
  - "3"
  - "4"
answer: 1
explain: Los que estaban en las posiciones 2, 3 y 4.
```

## Ordenar objetos

`Arrays.sort` no sabe cuál de dos objetos tuyos va primero. Una solución es que la propia clase lo responda en un método, y que el ordenamiento se lo pregunte:

```java run
class Corredora {
    private String nombre;
    private int segundos;

    public Corredora(String nombre, int segundos) {
        this.nombre = nombre;
        this.segundos = segundos;
    }

    public boolean vaAntesQue(Corredora otra) {
        if (segundos != otra.segundos) {
            return segundos < otra.segundos;
        }
        return nombre.compareTo(otra.nombre) < 0;
    }

    @Override
    public String toString() {
        return nombre + " " + segundos;
    }
}

public class Main {
    public static void main(String[] args) {
        Corredora[] llegada = {
            new Corredora("Rocío", 312),
            new Corredora("Elisa", 298),
            new Corredora("Belén", 312)
        };
        for (int i = 0; i < llegada.length - 1; i++) {
            int primera = i;
            for (int j = i + 1; j < llegada.length; j++) {
                if (llegada[j].vaAntesQue(llegada[primera])) {
                    primera = j;
                }
            }
            Corredora aux = llegada[i];
            llegada[i] = llegada[primera];
            llegada[primera] = aux;
        }
        for (Corredora c : llegada) {
            System.out.println(c);
        }
    }
}
```

```output
Elisa 298
Belén 312
Rocío 312
```

El ciclo es una ordenación por selección como cualquier otra, y al intercambiar solo se mueven flechas. No sabe nada de segundos ni de nombres: el criterio completo, con su desempate, está en `vaAntesQue`. Más adelante vas a ver la forma estándar que tiene Java de hacer esa misma pregunta.

```quiz
question: 'Libro[] estante = new Libro[3]; for (Libro l : estante) { l = new Libro("Cuentos"); } ¿Qué hay después en estante[0]?'
options:
  - El libro Cuentos
  - 'null'
  - Un libro sin título
  - Nada, porque el programa se detiene
answer: 1
explain: En cada vuelta, l es una copia de la flecha que hay en el arreglo. Hacer que l apunte a un libro nuevo no cambia el arreglo, que sigue lleno de null.
```

```quiz
question: Taza t = new Taza(); Taza[] v = {t, new Taza(), t}; ¿Cuántas tazas hay?
options:
  - "1"
  - "2"
  - "3"
  - "4"
answer: 1
explain: Hay tantos objetos como veces se ejecutó new, y fueron dos. Las posiciones 0 y 2 apuntan a la misma taza.
```
