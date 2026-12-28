---
title: Deshacer en un editor
difficulty: media
minutes: 15
tags:
  - ArrayDeque
  - pilas
summary: Escribe un editor de texto que guarda en una pila cómo estaba antes de cada cambio para poder deshacerlo.
hints:
  - La pila guarda cómo estaba el texto antes de cada cambio. escribir y borrar hacen push(texto) antes de cambiar nada, y deshacer hace pop.
  - text: Como un String no cambia nunca, push(texto) guarda una foto que los cambios siguientes no tocan.
    after: 2
  - text: Para borrar, texto.substring(0, Math.max(0, texto.length() - n)) no se pasa a un índice negativo cuando n es más largo que el texto.
    after: 3
tests:
  - in: |-
      escribir hola
      escribir mundo
      ver
      borrar 3
      ver
      deshacer
      deshacer
      ver
      escribir Pip
      ver
      deshacer
      deshacer
      deshacer
      ver
      fin
    out: |
      Texto: [hola mundo]
      Texto: [hola mu]
      Texto: [hola]
      Texto: [hola Pip]
      Nada que deshacer
      Texto: []
  - in: |-
      deshacer
      borrar 5
      ver
      deshacer
      ver
      fin
    out: |
      Nada que deshacer
      Texto: []
      Texto: []
  - in: |-
      escribir ab
      escribir cd
      borrar 10
      ver
      escribir x
      ver
      deshacer
      deshacer
      ver
      fin
    hidden: true
    out: |
      Texto: []
      Texto: [x]
      Texto: [ab cd]
  - in: |-
      escribir a
      borrar 1
      escribir b
      ver
      fin
    hidden: true
    out: |
      Texto: [b]
---

Casi todos los editores permiten deshacer el último cambio, y después el anterior, y así hacia atrás. Escribe una clase `Editor` que guarde el texto en un `String` privado y, en una pila (`ArrayDeque<String>`), cómo estaba el texto antes de cada cambio:

- `escribir(palabra)` agrega la palabra al final, con un espacio antes si el texto no está vacío;
- `borrar(n)` quita los últimos `n` caracteres, o todos si son menos;
- `deshacer()` vuelve el texto a como estaba antes del último `escribir` o `borrar` que no se haya deshecho, y devuelve si pudo;
- `getTexto()` entrega el texto.

Cada `escribir` y cada `borrar` se puede deshacer, aunque no haya cambiado nada. Después, lee órdenes hasta `fin`. `ver` muestra el texto entre corchetes, y un `deshacer` sin cambios por deshacer muestra `Nada que deshacer`.

Con esta entrada:

```text
escribir hola
escribir mundo
ver
borrar 3
ver
deshacer
deshacer
ver
escribir Pip
ver
deshacer
deshacer
deshacer
ver
fin
```

la salida es:

```output
Texto: [hola mundo]
Texto: [hola mu]
Texto: [hola]
Texto: [hola Pip]
Nada que deshacer
Texto: []
```

<!-- solucion -->
```java
import java.util.ArrayDeque;
import java.util.Scanner;

class Editor {
    private String texto = "";
    private ArrayDeque<String> historial = new ArrayDeque<>();

    public void escribir(String palabra) {
        historial.push(texto);
        if (texto.isEmpty()) {
            texto = palabra;
        } else {
            texto = texto + " " + palabra;
        }
    }

    public void borrar(int n) {
        historial.push(texto);
        texto = texto.substring(0, Math.max(0, texto.length() - n));
    }

    public boolean deshacer() {
        if (historial.isEmpty()) {
            return false;
        }
        texto = historial.pop();
        return true;
    }

    public String getTexto() {
        return texto;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Editor editor = new Editor();
        String orden = sc.next();
        while (!orden.equals("fin")) {
            if (orden.equals("escribir")) {
                editor.escribir(sc.next());
            } else if (orden.equals("borrar")) {
                editor.borrar(sc.nextInt());
            } else if (orden.equals("ver")) {
                System.out.println("Texto: [" + editor.getTexto() + "]");
            } else if (!editor.deshacer()) {
                System.out.println("Nada que deshacer");
            }
            orden = sc.next();
        }
    }
}
```

<!-- explicacion -->
La pila deja arriba el último estado guardado, así que cada `pop` retrocede un paso más, en el orden contrario al de los cambios. Guardar el texto completo en vez del cambio hace que deshacer sea solo recuperar la foto. Esto funciona porque un `String` no cambia nunca: `texto + " " + palabra` crea un texto nuevo y deja intacto el que quedó en la pila. Si guardaras el texto en un `StringBuilder`, tendrías que apilar una copia, con `toString()`, en vez del objeto mismo.

<!-- pasos -->
1. Antes de cada cambio, guarda en la pila cómo está el texto.
2. Al escribir, agrega la palabra, con un espacio antes si ya había texto.
3. Al borrar, quédate con el comienzo del texto. Si piden borrar más de lo que hay, queda vacío.
4. Al deshacer, si la pila tiene algo, sácalo: ese vuelve a ser el texto.

<!-- ojo -->
Un cambio que no modificó nada también se guarda.
