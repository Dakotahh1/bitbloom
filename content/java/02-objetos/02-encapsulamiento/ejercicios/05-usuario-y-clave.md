---
title: Usuario y clave
difficulty: media
minutes: 15
tags:
  - encapsulamiento
  - String
summary: Una clave que se revisa y se cambia, pero nunca se muestra.
hints:
  - La clave es private y no tiene getter. Los métodos ingresar y cambiarClave la comparan por dentro con equals.
  - text: Lleva la cuenta de los intentos fallidos seguidos. Un ingreso correcto la vuelve a 0, y al llegar a 3 el usuario queda bloqueado para siempre.
    after: 2
  - text: 'Una clave es segura si tiene 8 caracteres o más, al menos un dígito y al menos una mayúscula: recórrela con Character.isDigit y Character.isUpperCase.'
    after: 3
tests:
  - in: |-
      pip Secreta1
      ingresar hola
      ingresar Secreta1
      cambiar Secreta1 corta
      cambiar Otra Nueva2026
      cambiar Secreta1 Nueva2026
      ingresar Nueva2026
      fin
    out: |
      Clave incorrecta
      Bienvenido, pip
      Clave insegura
      Clave actual incorrecta
      Clave cambiada
      Bienvenido, pip
  - in: |-
      ana Clave123
      ingresar a
      ingresar b
      ingresar c
      ingresar Clave123
      cambiar Clave123 OtraClave9
      fin
    out: |
      Clave incorrecta
      Clave incorrecta
      Clave incorrecta
      Usuario bloqueado
      Usuario bloqueado
  - in: |-
      luis Inicial0
      cambiar Inicial0 sinmayusculas1
      cambiar Inicial0 SINDIGITOS
      cambiar Inicial0 Valida99
      ingresar Inicial0
      ingresar Valida99
      fin
    hidden: true
    out: |
      Clave insegura
      Clave insegura
      Clave cambiada
      Clave incorrecta
      Bienvenido, luis
---

Escribe una clase `Usuario` con nombre y clave privados. La clave no se puede leer desde afuera:

- `boolean ingresar(String clave)`: devuelve si la clave es correcta. Después de 3 intentos fallidos seguidos, el usuario queda bloqueado y ya no puede ingresar, ni con la clave correcta.
- `String cambiarClave(String actual, String nueva)`: devuelve un mensaje. Si el usuario está bloqueado, `Usuario bloqueado`; si `actual` no es la clave, `Clave actual incorrecta`; si la nueva no es segura, `Clave insegura`; si todo está bien, cambia la clave y devuelve `Clave cambiada`.
- `boolean isBloqueado()`.

Una clave es segura si tiene al menos 8 caracteres, un dígito y una mayúscula.

Lee el nombre y la clave inicial, y después órdenes hasta `fin`: `ingresar clave` muestra `Bienvenido, nombre`, `Clave incorrecta` o `Usuario bloqueado`, y `cambiar actual nueva` muestra el mensaje de `cambiarClave`.

Con esta entrada:

```text
pip Secreta1
ingresar hola
ingresar Secreta1
cambiar Secreta1 corta
cambiar Otra Nueva2026
cambiar Secreta1 Nueva2026
ingresar Nueva2026
fin
```

la salida es:

```output
Clave incorrecta
Bienvenido, pip
Clave insegura
Clave actual incorrecta
Clave cambiada
Bienvenido, pip
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Usuario {

}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

    }
}
```

<!-- solucion -->
```java
import java.util.Scanner;

class Usuario {
    private String nombre;
    private String clave;
    private int fallidos;

    public Usuario(String nombre, String clave) {
        this.nombre = nombre;
        this.clave = clave;
    }

    public String getNombre() {
        return nombre;
    }

    public boolean isBloqueado() {
        return fallidos >= 3;
    }

    public boolean ingresar(String intento) {
        if (isBloqueado()) {
            return false;
        }
        if (clave.equals(intento)) {
            fallidos = 0;
            return true;
        }
        fallidos++;
        return false;
    }

    public String cambiarClave(String actual, String nueva) {
        if (isBloqueado()) {
            return "Usuario bloqueado";
        }
        if (!clave.equals(actual)) {
            return "Clave actual incorrecta";
        }
        if (!esSegura(nueva)) {
            return "Clave insegura";
        }
        clave = nueva;
        return "Clave cambiada";
    }

    private static boolean esSegura(String c) {
        boolean digito = false;
        boolean mayuscula = false;
        for (int i = 0; i < c.length(); i++) {
            if (Character.isDigit(c.charAt(i))) {
                digito = true;
            }
            if (Character.isUpperCase(c.charAt(i))) {
                mayuscula = true;
            }
        }
        return c.length() >= 8 && digito && mayuscula;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Usuario u = new Usuario(sc.next(), sc.next());
        String orden = sc.next();
        while (!orden.equals("fin")) {
            if (orden.equals("ingresar")) {
                String clave = sc.next();
                if (u.isBloqueado()) {
                    System.out.println("Usuario bloqueado");
                } else if (u.ingresar(clave)) {
                    System.out.println("Bienvenido, " + u.getNombre());
                } else {
                    System.out.println("Clave incorrecta");
                }
            } else {
                System.out.println(u.cambiarClave(sc.next(), sc.next()));
            }
            orden = sc.next();
        }
    }
}
```

<!-- explicacion -->
La clave entra a la clase y nunca sale: no hay `getClave()`. Cualquier revisión se hace por dentro. `esSegura` es `private` porque es un detalle de cómo trabaja la clase, no algo que ofrezca a los demás, y `static` porque no usa los datos de ningún usuario. Fíjate en el segundo ejemplo: el tercer fallo bloquea y el cuarto intento ya muestra `Usuario bloqueado`, aunque la clave sea correcta.

<!-- pasos -->
1. Guarda el nombre, la clave y cuántos fallos seguidos lleva. Con tres queda bloqueado.
2. Al ingresar, revisa primero si está bloqueado. Si acierta, los fallos vuelven a cero. Si no, suma uno.
3. Para cambiar la clave, revisa en el orden del enunciado y entrega el mensaje del primer problema.
4. Un método aparte revisa si una clave es segura, letra por letra.
5. En el principal, elige el mensaje según lo que respondió el usuario.

<!-- ojo -->
Los fallos tienen que ser seguidos: un ingreso correcto borra los anteriores.
