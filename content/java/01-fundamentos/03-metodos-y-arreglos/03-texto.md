---
title: Trabajar con texto
minutes: 20
---

Un `String` es una secuencia de caracteres, y se recorre con un `for` y `charAt`, como un arreglo:

```java run
public class Main {
    public static void main(String[] args) {
        String palabra = "Bitbloom";
        int oes = 0;
        for (int i = 0; i < palabra.length(); i++) {
            if (palabra.charAt(i) == 'o') {
                oes++;
            }
        }
        System.out.println("Letras o: " + oes);
    }
}
```

```output
Letras o: 2
```

## Un char es un número

Como en C, un `char` guarda el código de un carácter, así que se puede comparar y sumar. Las letras de la `a` a la `z` tienen códigos seguidos, y lo mismo los dígitos:

```java run
public class Main {
    public static void main(String[] args) {
        char c = 'a';
        System.out.println(c + 1);
        System.out.println((char) (c + 1));
        char d = '7';
        System.out.println(d - '0');
        System.out.println(c >= 'a' && c <= 'z');
    }
}
```

```output
98
b
7
true
```

`c + 1` es un `int`; para volver a tener un carácter hay que convertirlo con `(char)`. Y `d - '0'` entrega el valor del dígito: `'7'` menos `'0'` es 7.

```pip
idea: "Un `char` guarda un código, así que se puede restar: `d - '0'` convierte el carácter `'7'` en el número 7."
question: ¿Cuánto da 'c' - 'a'?
options:
  - "1"
  - "2"
  - Un error
answer: 1
explain: Las letras tienen códigos seguidos, y la c está dos lugares después de la a.
```

La clase `Character` trae preguntas listas:

| Método | Pregunta |
| --- | --- |
| `Character.isDigit(c)` | ¿es un dígito? |
| `Character.isLetter(c)` | ¿es una letra? |
| `Character.isUpperCase(c)` | ¿es mayúscula? |
| `Character.isWhitespace(c)` | ¿es un espacio, tabulación o salto de línea? |
| `Character.toUpperCase(c)` | la mayúscula de `c` |

## Buscar y cambiar dentro de un texto

| Método | Entrega |
| --- | --- |
| `s.indexOf("ab")` | la posición donde aparece por primera vez, o `-1` si no está |
| `s.contains("ab")` | si aparece o no |
| `s.startsWith("ab")` y `s.endsWith("ab")` | si empieza o termina así |
| `s.replace("a", "o")` | el texto con cada `a` cambiada por `o` |
| `s.trim()` | el texto sin espacios al principio ni al final |
| `s.isEmpty()` | si tiene largo 0 |
| `s.compareTo(t)` | negativo si `s` va antes que `t` en orden alfabético, 0 si son iguales y positivo si va después |

```java run
public class Main {
    public static void main(String[] args) {
        String correo = "  pip@bitbloom.cl ";
        correo = correo.trim();
        System.out.println(correo.indexOf("@"));
        System.out.println(correo.substring(0, correo.indexOf("@")));
        System.out.println(correo.endsWith(".cl"));
        System.out.println(correo.replace(".cl", ".com"));
        System.out.println("ana".compareTo("beto") < 0);
    }
}
```

```output
3
pip
true
pip@bitbloom.com
true
```

## Separar con split

`split` corta un texto donde aparezca un separador y entrega un arreglo con los pedazos:

```java run
public class Main {
    public static void main(String[] args) {
        String linea = "manzana,pera,uva";
        String[] frutas = linea.split(",");
        System.out.println(frutas.length);
        for (String f : frutas) {
            System.out.println(f);
        }
    }
}
```

```output
3
manzana
pera
uva
```

Si las palabras pueden venir separadas por más de un espacio, usa `split("\\s+")`. El argumento de `split` es un patrón, y `\\s+` significa "uno o más espacios".

## Varios números en una línea

Con `split` y `Integer.parseInt` puedes sacar todos los números de una línea, sin un `Scanner`. No hace falta saber cuántos vienen: el largo del arreglo sale de la cantidad de pedazos.

```java run
public class Main {
    static int[] aEnteros(String linea) {
        String[] partes = linea.trim().split("\\s+");
        int[] numeros = new int[partes.length];
        for (int i = 0; i < partes.length; i++) {
            numeros[i] = Integer.parseInt(partes[i]);
        }
        return numeros;
    }

    public static void main(String[] args) {
        int[] v = aEnteros("12 7  30 1");
        System.out.println("Cantidad: " + v.length);
        System.out.println("Último: " + v[v.length - 1]);
    }
}
```

```output
Cantidad: 4
Último: 1
```

En un programa de verdad, la línea sería `lector.readLine()`. El `trim()` importa porque `Integer.parseInt` no perdona los espacios: `Integer.parseInt(" 12")` se detiene con un `NumberFormatException`. Para el camino inverso está `String.valueOf(42)`, o simplemente `"" + 42`.

## StringBuilder

Un `String` no se puede modificar: cada `+=` crea un texto nuevo y copia todo. Para armar un texto de a poco, sobre todo dentro de un ciclo, usa un `StringBuilder`, que sí se puede cambiar:

```java run
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 5; i++) {
            sb.append(i);
            if (i < 5) {
                sb.append("-");
            }
        }
        System.out.println(sb.toString());
        System.out.println(sb.reverse());
        System.out.println(sb.length());
    }
}
```

```output
1-2-3-4-5
5-4-3-2-1
9
```

`append` agrega al final, `reverse` lo da vuelta, `insert(0, "x")` agrega en una posición y `toString` entrega el `String` terminado. Está en `java.lang`, como `String`, así que no se importa.

```pip
idea: Para armar un texto dentro de un ciclo usa `StringBuilder`. Con `+=`, Java copia el texto completo en cada vuelta.
```

```quiz
question: ¿Qué muestra System.out.println("a,b,,c".split(",").length);?
options:
  - "3"
  - "4"
  - "5"
  - "6"
answer: 1
explain: Entre las dos comas seguidas hay un pedazo vacío, que también cuenta. Los pedazos son "a", "b", "" y "c".
```
