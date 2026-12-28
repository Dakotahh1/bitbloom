---
title: De camelCase a snake_case
difficulty: media
minutes: 12
tags:
  - StringBuilder
  - Character
summary: Convierte nombres de variables de Java al estilo de Python con un StringBuilder.
hints:
  - Recorre el nombre con charAt. Character.isUpperCase(c) dice si una letra es mayúscula.
  - text: Por cada mayúscula agrega al StringBuilder un '_' y después la letra en minúscula, con Character.toLowerCase(c). Las demás letras van tal cual.
    after: 2
  - text: El método devuelve sb.toString(), y el main lo muestra.
    after: 3
tests:
  - in: |-
      notaFinal
      calcularPromedio
      x
      esMayorDeEdad
      fin
    out: |
      nota_final
      calcular_promedio
      x
      es_mayor_de_edad
  - in: |-
      getNombre
      fin
    out: |
      get_nombre
  - in: |-
      aB
      getURL
      total
      fin
    hidden: true
    out: |
      a_b
      get_u_r_l
      total
---

En Java, las variables y los métodos se nombran en **camelCase**: `notaFinal`, `calcularPromedio`. En Python se usa **snake_case**: `nota_final`, `calcular_promedio`. Lee nombres en camelCase hasta `fin` y muestra cada uno en snake_case: cada mayúscula se cambia por un guion bajo seguido de la misma letra en minúscula.

Haz el cambio en un método `aSnake(String nombre)`, que arme el resultado con un `StringBuilder` y lo devuelva.

Con esta entrada:

```text
notaFinal
calcularPromedio
x
esMayorDeEdad
fin
```

la salida es:

```output
nota_final
calcular_promedio
x
es_mayor_de_edad
```

<!-- solucion -->
```java
import java.io.*;

public class Main {
    static String aSnake(String nombre) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < nombre.length(); i++) {
            char c = nombre.charAt(i);
            if (Character.isUpperCase(c)) {
                sb.append('_');
                sb.append(Character.toLowerCase(c));
            } else {
                sb.append(c);
            }
        }
        return sb.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String nombre = lector.readLine();
        while (!nombre.equals("fin")) {
            System.out.println(aSnake(nombre));
            nombre = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Un `StringBuilder` se puede modificar, así que cada `append` agrega al mismo objeto. Con un `String` y `+=`, cada vuelta crearía un texto nuevo y copiaría todo lo anterior. `Character.toLowerCase` es la pareja de `Character.toUpperCase`: recibe un `char` y entrega otro. Fíjate en que `getURL` queda como `get_u_r_l`: la regla cambia cada mayúscula, aunque vengan seguidas.

<!-- pasos -->
1. En el método, parte con un texto vacío que puedas ir armando.
2. Recorre el nombre letra por letra.
3. Si la letra es mayúscula, agrega un guion bajo y la letra en minúscula. Si no, agrégala igual.
4. Devuelve el texto armado.
5. En el principal, lee nombres y muéstralos convertidos hasta la palabra de término.

<!-- ojo -->
El método devuelve el texto. Quien lo muestra es el main.
