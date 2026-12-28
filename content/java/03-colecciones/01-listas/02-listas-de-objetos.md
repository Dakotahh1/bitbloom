---
title: Listas de objetos
minutes: 15
---

Una lista puede guardar objetos de tus propias clases. Es la forma más común de guardar los datos de un programa: los alumnos de un curso, los productos de una tienda, las canciones de una lista de reproducción.

```java run
import java.util.ArrayList;

class Producto {
    private String nombre;
    private int precio;

    public Producto(String nombre, int precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    public String getNombre() {
        return nombre;
    }

    public int getPrecio() {
        return precio;
    }
}

public class Main {
    static Producto buscar(ArrayList<Producto> productos, String nombre) {
        for (Producto p : productos) {
            if (p.getNombre().equals(nombre)) {
                return p;
            }
        }
        return null;
    }

    public static void main(String[] args) {
        ArrayList<Producto> tienda = new ArrayList<>();
        tienda.add(new Producto("Cuaderno", 1990));
        tienda.add(new Producto("Lápiz", 350));
        Producto p = buscar(tienda, "Lápiz");
        if (p != null) {
            System.out.println(p.getNombre() + " cuesta $" + p.getPrecio());
        }
        System.out.println(buscar(tienda, "Goma"));
    }
}
```

```output
Lápiz cuesta $350
null
```

La lista guarda referencias, igual que un arreglo de objetos. `buscar` devuelve una flecha al producto que está en la lista, así que cambiarlo a través de `p` lo cambia en la lista.

## Una clase con una lista adentro

En el módulo anterior, un curso guardaba sus alumnos en un arreglo con un cupo y un contador. Con una lista, el contador desaparece:

```java run
import java.util.ArrayList;

class Curso {
    private String sigla;
    private ArrayList<String> alumnos = new ArrayList<>();

    public Curso(String sigla) {
        this.sigla = sigla;
    }

    public boolean inscribir(String alumno) {
        if (alumnos.contains(alumno)) {
            return false;
        }
        alumnos.add(alumno);
        return true;
    }

    public boolean retirar(String alumno) {
        return alumnos.remove(alumno);
    }

    public ArrayList<String> getAlumnos() {
        return new ArrayList<>(alumnos);
    }

    @Override
    public String toString() {
        return sigla + " " + alumnos;
    }
}

public class Main {
    public static void main(String[] args) {
        Curso c = new Curso("PRG200");
        c.inscribir("Martina");
        c.inscribir("Tomás");
        System.out.println(c.inscribir("Martina"));
        c.retirar("Tomás");
        c.getAlumnos().add("Intruso");
        System.out.println(c);
    }
}
```

```output
false
PRG200 [Martina]
```

- `remove(x)` devuelve `true` si encontró y quitó algo, así que `retirar` puede avisar si el alumno no estaba.
- `getAlumnos` no entrega la lista de adentro, sino una copia: `new ArrayList<>(alumnos)` crea una lista nueva con los mismos elementos. Si devolviera la original, cualquiera podría agregar o quitar alumnos sin pasar por `inscribir`, y el encapsulamiento se perdería. Por eso el "Intruso" no entró al curso.

```pip
idea: Si entregas tu lista, quien la recibe puede cambiarla sin preguntarte. Por eso se devuelve una copia.
question: ¿Qué copia new ArrayList<>(alumnos)?
options:
  - La lista, con los mismos objetos adentro
  - La lista y también cada objeto
  - "Nada: es la misma lista"
answer: 0
explain: Se puede agregar o quitar en la copia sin tocar la original, pero los objetos son los mismos.
```

## En un diagrama

Cuando una clase guarda en una lista objetos que son parte de ella, el diagrama de clases marca la relación con un rombo relleno del lado de la clase que los contiene. Esa relación se llama **composición**. El `1` y el `*` dicen que un pedido tiene muchos ítems:

```uml
class Pedido
  - numero: int
  - items: ArrayList<Item>
  + agregar(item: Item)
  + total(): int

class Item
  - producto: String
  - cantidad: int
  - precio: int
  + subtotal(): int

Pedido "1" *-- "*" Item
```

Un ítem no tiene sentido sin su pedido: si el pedido se borra, sus ítems también. Cuando las partes pueden existir solas, como los alumnos de un curso, el diagrama usa una línea simple, como la del diagrama de `Curso` y `Alumno` del módulo de objetos.

## Quitar mientras recorres

Si quitas elementos de una lista dentro de un for-each, Java detiene el programa con un `ConcurrentModificationException`: la lista cambió mientras se recorría. Una forma segura es recorrer con un índice desde el final, porque al quitar un elemento solo se corren los que ya revisaste:

```java run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> notas = new ArrayList<>();
        notas.add(55);
        notas.add(32);
        notas.add(38);
        notas.add(70);
        for (int i = notas.size() - 1; i >= 0; i--) {
            if (notas.get(i) < 40) {
                notas.remove(i);
            }
        }
        System.out.println(notas);
    }
}
```

```output
[55, 70]
```

Si recorres desde el principio y quitas la posición `i`, el elemento siguiente se corre a la posición `i` y el ciclo se lo salta. En el tema de ordenar vas a ver `removeIf`, que hace todo esto en una línea.

```pip
idea: "Para quitar mientras recorres, ve desde el final: los que se corren ya los revisaste."
question: Recorres [1, 1, 5] desde el principio quitando los 1 por su posición. ¿Qué queda?
options:
  - "[5]"
  - "[1, 5]"
  - El programa se detiene
answer: 1
explain: Al quitar el primero, el otro 1 pasa a la posición 0, y el ciclo ya va en la 1.
```

> [!NOTE]
> `remove(x)` y `contains(x)` usan `equals` para comparar. En los `String` y los `Integer`, `equals` compara contenidos. En tus propias clases, por ahora, `equals` compara referencias, así que `lista.contains(new Producto("Lápiz", 350))` da `false` aunque haya un producto igual. En el módulo de herencia vas a ver cómo cambiar eso.

```quiz
question: Un método getProductos() de la clase Tienda hace return productos; con su lista privada. ¿Qué problema tiene?
options:
  - No compila, porque la lista es private
  - Quien recibe la lista puede agregar o quitar productos sin pasar por los métodos de Tienda
  - Devuelve una copia y los cambios se pierden
  - Ninguno
answer: 1
explain: Devuelve una referencia a la lista de adentro, así que quien la recibe la puede cambiar. Para proteger los datos, devuelve una copia con new ArrayList<>(productos) u ofrece métodos para lo que haga falta.
```
