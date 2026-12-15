---
title: Cupón de descuento
difficulty: media
minutes: 14
tags:
  - split
  - Character
  - Integer.parseInt
summary: Revisa el formato de un cupón con split y Character antes de aplicar su descuento.
tests:
  - in: 20000 VERANO-15
    out: |
      Descuento: $3000
      Total: $17000
  - in: 20000 VERANO-60
    out: |
      Cupón inválido
      Total: $20000
  - in: 9990 pip-5
    hidden: true
    out: |
      Descuento: $499
      Total: $9491
  - in: 5000 OFERTA-1O
    hidden: true
    out: |
      Cupón inválido
      Total: $5000
  - in: 5000 -10
    hidden: true
    out: |
      Cupón inválido
      Total: $5000
  - in: 5000 NAVIDAD10
    hidden: true
    out: |
      Cupón inválido
      Total: $5000
  - in: 5000 a-50
    hidden: true
    out: |
      Descuento: $2500
      Total: $2500
  - in: 5000 PIP-100
    hidden: true
    out: |
      Cupón inválido
      Total: $5000
  - in: 5000 PIP-4
    hidden: true
    out: |
      Cupón inválido
      Total: $5000
  - in: 5000 PI3-10
    hidden: true
    out: |
      Cupón inválido
      Total: $5000
---

Una tienda en línea acepta cupones como `VERANO-15`: una palabra de solo letras, mayúsculas o minúsculas, un guion y un porcentaje de una o dos cifras, entre 5 y 50. Lee el precio de la compra y el cupón.

Si el cupón es válido, muestra el descuento, `precio * porcentaje / 100` con división entera, y el total. Si no lo es, muestra `Cupón inválido` y el total sin descuento.

Con la entrada `20000 VERANO-15`, la salida es:

```output
Descuento: $3000
Total: $17000
```

Con `20000 VERANO-60`:

```output
Cupón inválido
Total: $20000
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    static boolean soloLetras(String texto) {
        if (texto.isEmpty()) {
            return false;
        }
        for (int i = 0; i < texto.length(); i++) {
            if (!Character.isLetter(texto.charAt(i))) {
                return false;
            }
        }
        return true;
    }

    static boolean soloDigitos(String texto) {
        if (texto.isEmpty()) {
            return false;
        }
        for (int i = 0; i < texto.length(); i++) {
            if (!Character.isDigit(texto.charAt(i))) {
                return false;
            }
        }
        return true;
    }

    // Devuelve el porcentaje del cupón, o -1 si no es válido.
    static int porcentaje(String cupon) {
        String[] partes = cupon.split("-");
        if (partes.length != 2 || !soloLetras(partes[0])) {
            return -1;
        }
        if (partes[1].length() > 2 || !soloDigitos(partes[1])) {
            return -1;
        }
        int valor = Integer.parseInt(partes[1]);
        if (valor < 5 || valor > 50) {
            return -1;
        }
        return valor;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int precio = sc.nextInt();
        String cupon = sc.next();
        int pct = porcentaje(cupon);
        if (pct == -1) {
            System.out.println("Cupón inválido");
            System.out.println("Total: $" + precio);
        } else {
            int descuento = precio * pct / 100;
            System.out.println("Descuento: $" + descuento);
            System.out.println("Total: $" + (precio - descuento));
        }
    }
}
```

<!-- explicacion -->
`Integer.parseInt` detiene el programa con un `NumberFormatException` si el texto no es un número, así que primero se revisa que sean solo dígitos y que no pasen de dos. `-10` se corta en un primer pedazo vacío y un `10`, y `soloLetras` rechaza el vacío. Separar las revisiones en métodos deja `porcentaje` corto y fácil de leer, y cada método se puede probar por separado.
