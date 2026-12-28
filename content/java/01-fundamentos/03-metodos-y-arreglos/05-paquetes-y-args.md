---
title: Paquetes y argumentos de main
minutes: 12
---

Ya escribiste muchas veces `import` y `String[] args`. Esta lección explica qué son.

## Paquetes

Java viene con miles de clases listas. Están repartidas en **paquetes**, y cada uno junta las que tratan de un mismo tema:

| Paquete | Trae |
| --- | --- |
| `java.lang` | lo básico: `String`, `Math`, `Integer`, `System` |
| `java.util` | `Scanner`, `Arrays` y las colecciones |
| `java.io` | `BufferedReader` y todo lo que lee o escribe archivos |
| `java.math` | `BigInteger` y `BigDecimal`, para números enormes o exactos |
| `java.text` | formatos de números y fechas |

El nombre completo de una clase incluye su paquete: `Arrays` se llama en realidad `java.util.Arrays`. Con `import` le dices al compilador a cuál te refieres, y desde ahí usas el nombre corto:

```java run
import java.math.BigInteger;

public class Main {
    public static void main(String[] args) {
        BigInteger n = new BigInteger("9999999999999999999999");
        System.out.println(n.add(BigInteger.ONE));

        int[] v = {5, 2, 8};
        java.util.Arrays.sort(v);
        System.out.println(java.util.Arrays.toString(v));
    }
}
```

```output
10000000000000000000000
[2, 5, 8]
```

- `import java.util.Arrays;` trae una clase, e `import java.util.*;` trae todas las del paquete. El programa no queda más pesado: el `import` solo sirve para buscar nombres al compilar.
- `java.lang` se importa solo. Por eso nunca escribiste un `import` para `String` ni para `Math`.
- El `*` no entra en otros paquetes. `import java.*;` no trae `java.util` ni `java.io`.

```pip
idea: "`import` solo le dice al compilador dónde buscar un nombre. No agrega código a tu programa."
question: ¿Qué trae import java.util.*;?
options:
  - Las clases de java.util
  - También las de java.io
  - Todo Java
answer: 0
explain: El asterisco vale para ese paquete y no entra en los demás.
```

## Tus propios paquetes

En un proyecto con muchos archivos, tus clases también se ordenan en paquetes. Cada archivo dice en su primera línea a cuál pertenece, y se guarda en una carpeta con ese nombre:

```java
package tienda.ventas;

import java.util.Arrays;

public class Boleta {
}
```

Este archivo sería `tienda/ventas/Boleta.java`. El orden no se puede cambiar: primero `package`, después los `import` y al final la clase. Dos clases del mismo paquete se usan entre sí sin `import`. Aquí todo tu programa va en un solo archivo, así que no lo necesitas.

## Qué es args

`main` recibe un arreglo de textos. Son las palabras que se escriben después del nombre de la clase cuando el programa se ejecuta desde una terminal:

```text
java Main hola 25
```

En ese caso `args.length` es 2, `args[0]` es `"hola"` y `args[1]` es `"25"`. El arreglo lo crea Java antes de llamar a `main`. Si no se escribe nada, queda con largo 0, no en `null`, y eso es lo que pasa al ejecutar aquí:

```java run
public class Main {
    public static void main(String[] args) {
        if (args.length == 0) {
            System.out.println("No llegaron argumentos");
        }
        for (String a : args) {
            System.out.println("Llegó " + a);
        }
    }
}
```

```output
No llegaron argumentos
```

Todos llegan como texto: para calcular con el `25` hay que pasarlo por `Integer.parseInt(args[1])`. Y a diferencia de C, donde `argv[0]` es el nombre del programa, en Java `args[0]` ya es el primer dato.

```quiz
question: Ejecutas java Main uno dos tres en la terminal. ¿Cuánto vale args.length?
options:
  - "4"
  - "3"
  - "1"
  - "0"
answer: 1
explain: Solo cuentan las palabras que van después del nombre de la clase, uno, dos y tres. En C serían 4, porque argv incluye el nombre del programa.
```

```quiz
question: ¿Qué hay que importar para usar Math.sqrt y String?
options:
  - import java.math.*;
  - import java.util.*;
  - import java.lang.Math;
  - Nada
answer: 3
explain: Las dos clases están en java.lang, el único paquete que se importa solo. java.math es otro paquete, con BigInteger y BigDecimal.
```
