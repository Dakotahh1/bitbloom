---
title: Usuario y correo
difficulty: dificil
minutes: 12
tags:
  - substring
  - toLowerCase
  - Math.min
summary: Arma el nombre bien escrito, el usuario y el correo de un estudiante.
hints:
  - 'Para dejar una palabra con la primera letra en mayúscula: palabra.substring(0, 1).toUpperCase() + palabra.substring(1).toLowerCase(). substring con un solo número entrega desde esa posición hasta el final.'
  - text: Un apellido corto no tiene 7 letras. Math.min(7, apellido.length()) da el largo que sí se puede cortar.
    after: 2
  - text: Pasa el usuario completo a minúsculas al final, después de unir la inicial con el pedazo del apellido.
    after: 3
tests:
  - in: |-
      martina
      ROJAS
    out: |
      Nombre: Martina Rojas
      Usuario: mrojas
      Correo: mrojas@alumnos.cl
  - in: |-
      IGNACIO
      fuenzalida
    out: |
      Nombre: Ignacio Fuenzalida
      Usuario: ifuenzal
      Correo: ifuenzal@alumnos.cl
  - in: |-
      ana
      PAZ
    hidden: true
    out: |
      Nombre: Ana Paz
      Usuario: apaz
      Correo: apaz@alumnos.cl
  - in: |-
      tomas
      BARRIENTOS
    hidden: true
    out: |
      Nombre: Tomas Barrientos
      Usuario: tbarrien
      Correo: tbarrien@alumnos.cl
---

Cada estudiante recibe una cuenta que se arma con su nombre y su apellido. Lee los dos, uno por línea, que pueden venir escritos con cualquier mezcla de mayúsculas y minúsculas, y muestra:

- el nombre completo, con la primera letra de cada palabra en mayúscula y el resto en minúscula;
- el usuario: la inicial del nombre seguida de las primeras 7 letras del apellido, o del apellido entero si es más corto, todo en minúsculas;
- el correo: el usuario seguido de `@alumnos.cl`.

Con esta entrada:

```text
martina
ROJAS
```

la salida es:

```output
Nombre: Martina Rojas
Usuario: mrojas
Correo: mrojas@alumnos.cl
```

Con `IGNACIO` y `fuenzalida`:

```output
Nombre: Ignacio Fuenzalida
Usuario: ifuenzal
Correo: ifuenzal@alumnos.cl
```

<!-- solucion -->
```java
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String nombre = lector.readLine();
        String apellido = lector.readLine();
        String nombreBien = nombre.substring(0, 1).toUpperCase() + nombre.substring(1).toLowerCase();
        String apellidoBien = apellido.substring(0, 1).toUpperCase() + apellido.substring(1).toLowerCase();
        String usuario = (nombre.substring(0, 1) + apellido.substring(0, Math.min(7, apellido.length()))).toLowerCase();
        System.out.println("Nombre: " + nombreBien + " " + apellidoBien);
        System.out.println("Usuario: " + usuario);
        System.out.println("Correo: " + usuario + "@alumnos.cl");
    }
}
```

<!-- explicacion -->
`apellido.substring(0, 7)` funciona con `Fuenzalida`, pero con `Paz` detiene el programa con un `StringIndexOutOfBoundsException`, porque la posición 7 no existe. `Math.min` elige el menor entre 7 y el largo real, así que el mismo código sirve para los dos casos sin necesidad de un `if`. Cada método entrega un texto nuevo, así que puedes encadenarlos: `nombre.substring(1).toLowerCase()` primero corta y después pasa a minúsculas lo que cortó.

<!-- pasos -->
1. Lee el nombre y el apellido.
2. Escribe bien cada uno: la primera letra en mayúscula y el resto en minúsculas.
3. Calcula cuántas letras del apellido vas a usar: el menor entre 7 y su largo.
4. Arma el usuario con la inicial del nombre y esas letras, todo en minúsculas.
5. Muestra las tres líneas. El correo es el usuario seguido del dominio.

<!-- ojo -->
Si el apellido tiene menos de 7 letras, pedirle 7 detiene el programa.

<!-- pregunta -->
```quiz
question: ¿Qué usuario le toca a Pedro Soto?
options:
  - pesoto
  - psoto
  - psotoxx
answer: 1
explain: Es la inicial del nombre y el apellido entero, porque tiene menos de 7 letras.
```
