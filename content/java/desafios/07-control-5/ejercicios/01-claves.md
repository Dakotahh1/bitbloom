---
title: Claves seguras
difficulty: facil
minutes: 10
tags:
  - excepciones propias
  - texto
summary: Revisa claves con un método que lanza una excepción con el motivo.
tests:
  - in: |-
      hola
      Bitbloom2026
      bitbloom2026
      Mi clave 123
      Valparaiso
      SeguraYLarga9
    out: |
      Clave 1: insegura, tiene menos de 8 caracteres
      Clave 2: segura
      Clave 3: insegura, le falta una mayúscula
      Clave 4: insegura, no puede tener espacios
      Clave 5: insegura, le falta un número
      Clave 6: segura
      Seguras: 2 de 6
  - in: ABCDEFG1
    out: |
      Clave 1: segura
      Seguras: 1 de 1
  - in: |-
      12345678
      Corta1A
      sinmayus99
      Con Espacio9
    hidden: true
    out: |
      Clave 1: insegura, le falta una mayúscula
      Clave 2: insegura, tiene menos de 8 caracteres
      Clave 3: insegura, le falta una mayúscula
      Clave 4: insegura, no puede tener espacios
      Seguras: 0 de 4
---

Escribe una excepción propia `ClaveInvalidaException` y un método `static void validar(String clave) throws ClaveInvalidaException` que revise estas reglas en orden y lance la excepción con el motivo de la primera que no se cumpla:

1. tener al menos 8 caracteres: `tiene menos de 8 caracteres`;
2. no tener espacios: `no puede tener espacios`;
3. tener al menos un dígito: `le falta un número`;
4. tener al menos una mayúscula: `le falta una mayúscula`.

Lee claves, una por línea, hasta que se acabe la entrada. Muestra cada una numerada como `Clave N: segura` o `Clave N: insegura, ` y el motivo, y al final cuántas fueron seguras.

Con esta entrada:

```text
hola
Bitbloom2026
bitbloom2026
Mi clave 123
Valparaiso
SeguraYLarga9
```

la salida es:

```output
Clave 1: insegura, tiene menos de 8 caracteres
Clave 2: segura
Clave 3: insegura, le falta una mayúscula
Clave 4: insegura, no puede tener espacios
Clave 5: insegura, le falta un número
Clave 6: segura
Seguras: 2 de 6
```

<!-- solucion -->
```java
import java.util.Scanner;

class ClaveInvalidaException extends Exception {
    public ClaveInvalidaException(String motivo) {
        super(motivo);
    }
}

public class Main {
    static void validar(String clave) throws ClaveInvalidaException {
        if (clave.length() < 8) {
            throw new ClaveInvalidaException("tiene menos de 8 caracteres");
        }
        boolean digito = false;
        boolean mayuscula = false;
        for (int i = 0; i < clave.length(); i++) {
            char c = clave.charAt(i);
            if (c == ' ') {
                throw new ClaveInvalidaException("no puede tener espacios");
            }
            if (Character.isDigit(c)) {
                digito = true;
            }
            if (Character.isUpperCase(c)) {
                mayuscula = true;
            }
        }
        if (!digito) {
            throw new ClaveInvalidaException("le falta un número");
        }
        if (!mayuscula) {
            throw new ClaveInvalidaException("le falta una mayúscula");
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int numero = 0;
        int seguras = 0;
        while (sc.hasNextLine()) {
            String clave = sc.nextLine();
            numero++;
            try {
                validar(clave);
                System.out.println("Clave " + numero + ": segura");
                seguras++;
            } catch (ClaveInvalidaException e) {
                System.out.println("Clave " + numero + ": insegura, " + e.getMessage());
            }
        }
        System.out.println("Seguras: " + seguras + " de " + numero);
    }
}
```

<!-- explicacion -->
Un solo recorrido revisa los espacios y anota si hay dígitos y mayúsculas; las reglas que dependen de toda la clave se revisan después del ciclo. Como el espacio se detecta dentro del ciclo, se informa antes que los otros dos motivos, igual que pide el orden. La clave se lee con `nextLine` porque puede traer espacios, y `next` la cortaría.
