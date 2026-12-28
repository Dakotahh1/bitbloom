---
title: Del problema a las clases
minutes: 18
---

Hasta ahora los enunciados te decían qué clases escribir. En un proyecto real nadie lo dice: llega una persona con un problema y hay que decidirlo todo. Ese camino tiene tres etapas:

- **Análisis**: entender el problema. ¿Qué tiene que hacer el programa?
- **Diseño**: decidir qué clases hay, qué hace cada una y cómo se relacionan.
- **Implementación**: escribir el código.

La tentación es partir por la última. Pero lo que la gente pide casi nunca llega completo: falta información, hay partes mal explicadas y otras cambian a mitad de camino. Un buen diseño no adivina esos cambios, y aun así deja el programa en condiciones de recibirlos.

## Sustantivos y verbos

Para problemas chicos hay una técnica simple: subrayar el enunciado. Los **sustantivos** son candidatos a clases o atributos, y los **verbos**, a métodos. Mira este encargo:

> [!NOTE]
> Un gimnasio tiene casilleros numerados. Un socio ocupa un casillero libre con un código que él elige. Para abrirlo hay que escribir el código, y después de tres intentos fallidos se bloquea.

| Candidato | Decisión |
| --- | --- |
| gimnasio | clase: tiene los casilleros y encuentra uno libre |
| casillero | clase: tiene un estado y cosas que hacer con él |
| número, código, intentos | atributos |
| socio | nada por ahora; si después importan su nombre o su plan, será una clase |
| ocupar, abrir, bloquear | métodos |

No todo sustantivo merece una clase. Vale la pena cuando tiene **datos propios y algo que hacer con ellos**.

```pip
idea: Subrayar entrega candidatos, no clases. Lo que solo es un número o un texto queda como atributo.
question: En «una piscina recibe grupos y cuenta cuántas personas hay adentro», ¿qué es una clase?
options:
  - La piscina
  - La cantidad de personas
  - Contar
answer: 0
explain: Guarda datos y hace algo con ellos. La cantidad es uno de esos datos, y contar, un método.
```

## Quién hace qué

Con las clases elegidas, falta repartir el trabajo. En esta versión, `Gimnasio` lo hace todo y el casillero es solo un paquete de datos:

```java
// En Gimnasio
public boolean abrir(int numero, String codigo) {
    Casillero c = casilleros.get(numero - 1);
    if (c.getFallos() == 3) {
        return false;
    }
    if (!c.getCodigo().equals(codigo)) {
        c.setFallos(c.getFallos() + 1);
        return false;
    }
    c.setFallos(0);
    return true;
}
```

Funciona, pero `Casillero` tuvo que mostrar todo lo que guarda, incluso el código secreto. Y si mañana los casilleros también se abren desde otra parte del programa, habrá que copiar las reglas ahí.

En esta otra, cada objeto responde por lo suyo:

```java run
import java.util.ArrayList;

class Casillero {
    private String codigo;
    private int fallos;

    public boolean estaLibre() {
        return codigo == null;
    }

    public void ocupar(String codigo) {
        this.codigo = codigo;
        fallos = 0;
    }

    public boolean abrir(String intento) {
        if (estaLibre() || fallos == 3) {
            return false;
        }
        boolean correcto = codigo.equals(intento);
        fallos = correcto ? 0 : fallos + 1;
        return correcto;
    }
}

class Gimnasio {
    private ArrayList<Casillero> casilleros = new ArrayList<>();

    public Gimnasio(int cantidad) {
        for (int i = 0; i < cantidad; i++) {
            casilleros.add(new Casillero());
        }
    }

    /** Ocupa el primer casillero libre y devuelve su número, o 0 si no quedan. */
    public int ocupar(String codigo) {
        for (int i = 0; i < casilleros.size(); i++) {
            if (casilleros.get(i).estaLibre()) {
                casilleros.get(i).ocupar(codigo);
                return i + 1;
            }
        }
        return 0;
    }

    public boolean abrir(int numero, String codigo) {
        return casilleros.get(numero - 1).abrir(codigo);
    }
}

public class Main {
    public static void main(String[] args) {
        Gimnasio g = new Gimnasio(2);
        int mio = g.ocupar("azul");
        System.out.println("Casillero " + mio);
        System.out.println(g.abrir(mio, "rojo"));
        System.out.println(g.abrir(mio, "azul"));
        System.out.println(g.abrir(2, "azul"));
    }
}
```

```output
Casillero 1
false
true
false
```

`Gimnasio.abrir` quedó de una línea: encuentra el casillero y le pasa el encargo. Eso se llama **delegar**. El código secreto ya no sale de `Casillero`, y no hace falta ningún `get` ni `set`.

```pip
idea: Cada dato tiene un dueño, y las reglas sobre ese dato viven con él. Los demás solo le piden.
question: Ahora un casillero se bloquea al quinto intento. ¿Qué clase cambia?
options:
  - Gimnasio
  - Casillero
  - Las dos
answer: 1
explain: Los intentos son suyos, y la regla que los cuenta también.
```

Es la diferencia entre un paseo en que una persona carga las mochilas de todos y uno en que cada cual lleva la suya. En el primero, agregar un paseante le complica la vida al que carga.

## Pide, no preguntes

Una señal para reconocer el primer estilo: un método que le pregunta varias cosas a otro objeto para decidir algo por él.

```java
if (c.getFallos() < 3 && c.getCodigo().equals(codigo)) {   // pregunta y decide afuera
if (c.abrir(codigo)) {                                     // pide
```

Cuando te pase, prueba a mover esa decisión a la clase que tiene los datos.

```quiz
question: "En «una biblioteca de barrio presta libros por 14 días y cobra una multa por atraso», ¿qué es «14 días»?"
options:
  - Una clase Dias
  - Un dato, como una constante de Libro o de Prestamo
  - Un método
  - Una clase Plazo con un atributo
answer: 1
explain: Es un sustantivo, pero no tiene datos propios ni algo que hacer. Basta una constante en la clase que calcula el atraso.
```

```quiz
question: "Un método de Tienda hace p.setStock(p.getStock() - n) después de revisar que p.getStock() >= n. ¿Qué conviene?"
options:
  - Dejarlo así, porque Tienda es la que vende
  - Hacer público el atributo stock
  - "Un método vender(n) en Producto que revise y descuente"
  - Copiar el stock en un atributo de Tienda
answer: 2
explain: El stock es un dato de Producto, y la regla de no vender más de lo que hay también. Con vender(n), nadie puede saltarse la revisión y Tienda solo delega.
```
