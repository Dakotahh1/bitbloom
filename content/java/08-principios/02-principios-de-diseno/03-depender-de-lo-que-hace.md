---
title: Depender de lo que hace
minutes: 18
---

Este programa resume la lluvia de la semana:

```java
class InformeDeLluvia {
    public void generar() throws IOException {
        Archivo archivo = new Archivo("lluvia.txt");
        int total = 0;
        for (int mm : archivo.leer()) {
            total += mm;
        }
        Impresora impresora = new Impresora();
        impresora.imprimir("Cayeron " + total + " mm");
    }
}
```

Lo importante aquí es sumar y escribir el resumen. Sin embargo, esa parte no se puede usar sola: viene pegada a un archivo con ese nombre y a una impresora. No sirve si los datos llegan por internet, si el resumen va a la pantalla, ni para probarlo sin gastar papel.

## El principio

Se llama **inversión de dependencias**, o DIP, por *dependency inversion principle*, y dice dos cosas:

1. Lo importante no debería depender de los detalles. Los dos deberían depender de **abstracciones**.
2. Las abstracciones no deberían depender de los detalles. Son los detalles los que dependen de ellas.

En la práctica: la clase con la lógica declara, en interfaces, **lo que necesita**, y recibe los objetos ya creados.

```java run
interface Fuente {
    int[] leer();
}

interface Salida {
    void escribir(String linea);
}

class InformeDeLluvia {
    private Fuente fuente;
    private Salida salida;

    public InformeDeLluvia(Fuente fuente, Salida salida) {
        this.fuente = fuente;
        this.salida = salida;
    }

    public void generar() {
        int total = 0;
        for (int mm : fuente.leer()) {
            total += mm;
        }
        salida.escribir("Cayeron " + total + " mm");
    }
}

class Pantalla implements Salida {
    @Override
    public void escribir(String linea) {
        System.out.println(linea);
    }
}

class SemanaDePrueba implements Fuente {
    @Override
    public int[] leer() {
        return new int[] {0, 12, 30, 4, 0, 0, 1};
    }
}

public class Main {
    public static void main(String[] args) {
        new InformeDeLluvia(new SemanaDePrueba(), new Pantalla()).generar();
    }
}
```

```output
Cayeron 47 mm
```

```uml
class InformeDeLluvia

interface Fuente
  + leer(): int[]

interface Salida
  + escribir(linea: String)

class Archivo
class SemanaDePrueba
class Pantalla
class Impresora

InformeDeLluvia --> Fuente
InformeDeLluvia --> Salida
Fuente <|.. Archivo
Fuente <|.. SemanaDePrueba
Salida <|.. Pantalla
Salida <|.. Impresora
fila: InformeDeLluvia
fila: Fuente Salida
fila: Archivo SemanaDePrueba Pantalla Impresora
```

Fíjate en las flechas. Antes salían de `InformeDeLluvia` hacia el archivo y la impresora. Ahora **ninguna flecha baja hasta un detalle**: el informe apunta a las interfaces, y los detalles también apuntan hacia arriba. Esa es la inversión.

```pip
idea: La clase importante dice qué necesita. Los detalles se acomodan a ella, y no al revés.
question: El resumen ahora tiene que salir por correo. ¿Qué cambia en InformeDeLluvia?
options:
  - Su método generar
  - Su constructor
  - Nada
answer: 2
explain: Se escribe una Salida que manda correos, y Main se la entrega.
```

## Recibir en vez de crear

El cambio más visible está en el constructor. La clase no hace `new` de lo que usa: lo recibe. Eso se llama **inyección de dependencias**, y trae varias ventajas:

- El constructor dice la verdad: se ve de qué depende la clase.
- `Main` arma el programa. Para cambiar de fuente se toca una línea.
- Se puede probar con objetos hechos para eso, como `SemanaDePrueba`. No hacen falta archivos ni esperar a que llueva.

```pip
idea: "Mira los new que hay dentro de una clase: cada uno es una decisión que no se puede cambiar desde afuera."
```

Compáralo con el Singleton del tema anterior, donde la dependencia queda escondida dentro de los métodos.

## Cuándo no hace falta

No hay que ponerle una interfaz a todo. `String`, `ArrayList` y `Math` son detalles que no van a cambiar, y depender de ellos no molesta. El principio importa en los **bordes** del programa: archivos, pantalla, red, fecha y hora, azar. Son lo que más cambia y lo que más cuesta probar.

```quiz
question: "Un juego hace int dado = new Random().nextInt(6) + 1 dentro de su método jugar. ¿Qué gana si recibe una interfaz Dado en el constructor?"
options:
  - Que el juego corre más rápido
  - Que se puede probar con un dado que entrega números conocidos
  - Que los números son más al azar
  - Que ya no necesita constructor
answer: 1
explain: Con el azar escondido adentro, dos ejecuciones nunca son iguales y no hay forma de escribir una prueba. Con un Dado que entrega 3, 1, 6 se sabe exactamente qué debe pasar.
```

```quiz
question: En el diagrama del informe, ¿quién debería decidir qué métodos tiene Fuente?
options:
  - Quien escribe Archivo, según lo que hay en el archivo
  - Quien escribe InformeDeLluvia, según lo que necesita
  - Quien escribe Main
  - Da lo mismo
answer: 1
explain: Si la interfaz copiara lo que ofrece el archivo, con nombres de rutas y líneas, el informe volvería a depender de ese detalle. La abstracción se escribe desde quien la usa.
```
