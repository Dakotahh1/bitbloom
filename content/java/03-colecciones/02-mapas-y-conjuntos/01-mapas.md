---
title: Mapas
minutes: 20
---

Un **mapa** guarda pares de clave y valor, como un diccionario de Python. En vez de buscar un elemento recorriendo una lista, le pides al mapa el valor de una clave y lo entrega de inmediato.

```java run
import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        HashMap<String, Integer> stock = new HashMap<>();
        stock.put("Cuaderno", 30);
        stock.put("Lápiz", 100);
        stock.put("Cuaderno", 25);
        System.out.println(stock.get("Cuaderno"));
        System.out.println(stock.get("Goma"));
        System.out.println(stock.getOrDefault("Goma", 0));
        System.out.println(stock.containsKey("Lápiz"));
        stock.remove("Lápiz");
        System.out.println(stock.size());
    }
}
```

```output
25
null
0
true
1
```

- `HashMap<String, Integer>` se lee "mapa de textos a enteros": el primer tipo es el de las claves y el segundo el de los valores.
- `put` agrega un par. Si la clave ya estaba, reemplaza su valor: un mapa nunca tiene claves repetidas.
- `get` entrega el valor de una clave, o `null` si no está. `getOrDefault` entrega el valor que le digas cuando la clave no está.

```pip
idea: "Un mapa no repite claves: `put` con una que ya está le cambia el valor."
question: ¿Qué entrega get con una clave que no está?
options:
  - "0"
  - "null"
  - Detiene el programa
answer: 1
explain: "Cuidado al guardarlo en un int: ahí sí se detiene. Para eso está getOrDefault."
```

| Método | Hace |
| --- | --- |
| `put(k, v)` | guarda `v` bajo la clave `k` |
| `get(k)` | el valor de `k`, o `null` |
| `getOrDefault(k, d)` | el valor de `k`, o `d` si no está |
| `containsKey(k)` | si la clave está |
| `remove(k)` | quita la clave y su valor |
| `size()`, `isEmpty()` | cuántos pares hay, y si no hay ninguno |
| `keySet()`, `values()` | las claves, y los valores |

## Recorrer un mapa y el orden

Un `HashMap` no guarda sus claves en ningún orden en particular: al recorrerlo pueden salir en cualquier orden, que además puede cambiar entre versiones de Java. Cuando el orden importa, usa una de sus variantes, que se usan exactamente igual:

- `TreeMap` mantiene las claves ordenadas: alfabéticamente si son textos, de menor a mayor si son números.
- `LinkedHashMap` las mantiene en el orden en que se agregaron.

El ejemplo clásico es contar cuántas veces aparece cada cosa:

```java run
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        String[] votos = {"pera", "uva", "pera", "kiwi", "pera", "uva"};
        TreeMap<String, Integer> conteo = new TreeMap<>();
        for (String v : votos) {
            conteo.put(v, conteo.getOrDefault(v, 0) + 1);
        }
        System.out.println(conteo);
        for (Map.Entry<String, Integer> par : conteo.entrySet()) {
            System.out.println(par.getKey() + ": " + par.getValue());
        }
    }
}
```

```output
{kiwi=1, pera=3, uva=2}
kiwi: 1
pera: 3
uva: 2
```

`getOrDefault(v, 0) + 1` resuelve las dos situaciones en una línea: si la fruta no estaba, parte de 0. `entrySet()` entrega los pares de clave y valor, cada uno como un `Map.Entry`, y por eso se importa `java.util.Map`. Si solo necesitas las claves, recorre `keySet()` y pide cada valor con `get`.

```pip
idea: Para contar, toma lo que llevas, o cero si es la primera vez, y súmale uno.
question: ¿Qué pasa con put(v, get(v) + 1) si v todavía no está en el mapa?
options:
  - Queda en 1
  - Queda en 0
  - El programa se detiene
answer: 2
explain: get entrega null, y a null no se le puede sumar 1.
```

## Mapas de objetos

Los valores pueden ser objetos. Un mapa de código a producto reemplaza la búsqueda con un ciclo que hacías en una lista:

```java run
import java.util.HashMap;

class Producto {
    private String nombre;
    private int precio;

    public Producto(String nombre, int precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    @Override
    public String toString() {
        return nombre + " $" + precio;
    }
}

public class Main {
    public static void main(String[] args) {
        HashMap<String, Producto> catalogo = new HashMap<>();
        catalogo.put("C01", new Producto("Cuaderno", 1990));
        catalogo.put("L07", new Producto("Lápiz", 350));
        String pedido = "L07";
        Producto p = catalogo.get(pedido);
        if (p == null) {
            System.out.println("No existe " + pedido);
        } else {
            System.out.println(p);
        }
    }
}
```

```output
Lápiz $350
```

Con 10 productos da lo mismo, pero con un millón la diferencia es enorme: la lista revisa los productos uno por uno, y el `HashMap` llega directo, sin importar cuántos haya.

> [!NOTE]
> Las claves de un mapa casi siempre son textos o números. Usar objetos de tus propias clases como claves requiere que la clase defina cómo se comparan, algo que vas a ver en el módulo de herencia.

```quiz
question: ¿Qué contiene m después de m.put("a", 1); m.put("b", 2); m.put("a", 3);?
options:
  - Tres pares
  - "a=1 y b=2"
  - "a=3 y b=2"
  - "a=1, a=3 y b=2"
answer: 2
explain: Un mapa no repite claves. El segundo put con la clave "a" reemplaza su valor, así que quedan dos pares, a=3 y b=2.
```
