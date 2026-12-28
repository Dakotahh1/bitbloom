---
title: Hashtags de una publicación
difficulty: facil
minutes: 8
tags:
  - split
  - startsWith
summary: Separa una publicación en palabras y muestra las que son hashtags.
hints:
  - Lee la línea completa con readLine y córtala con split("\\s+"), que separa por uno o más espacios.
  - text: Una palabra es un hashtag si startsWith("#") y tiene más de un carácter.
    after: 2
  - text: Si la línea empieza con espacios, split deja un primer pedazo vacío. trim() antes de cortar lo evita.
    after: 3
tests:
  - in: 'Hoy aprendí #Java en  #Bitbloom y practiqué #POO'
    out: |
      #java
      #bitbloom
      #poo
      Hashtags: 3
  - in: Sin etiquetas por hoy
    out: |
      Hashtags: 0
  - in: '  # #A #b  '
    hidden: true
    out: |
      #a
      #b
      Hashtags: 2
  - in: '#Valpo es #BKN #valpo'
    hidden: true
    out: |
      #valpo
      #bkn
      #valpo
      Hashtags: 3
---

Lee una publicación, en una sola línea, y muestra sus hashtags: las palabras que empiezan con `#` y tienen al menos un carácter más. Muéstralos en minúsculas, en el orden en que aparecen, y al final cuántos encontraste. Las palabras pueden estar separadas por más de un espacio.

Con la entrada `Hoy aprendí #Java en  #Bitbloom y practiqué #POO`, la salida es:

```output
#java
#bitbloom
#poo
Hashtags: 3
```

<!-- solucion -->
```java
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String publicacion = lector.readLine();
        String[] palabras = publicacion.trim().split("\\s+");
        int cantidad = 0;
        for (String palabra : palabras) {
            if (palabra.startsWith("#") && palabra.length() > 1) {
                System.out.println(palabra.toLowerCase());
                cantidad++;
            }
        }
        System.out.println("Hashtags: " + cantidad);
    }
}
```

<!-- explicacion -->
`split` entrega un arreglo de `String`, y el `for` mejorado lo recorre sin índices. Con `split(" ")`, los dos espacios entre `en` y `#Bitbloom` dejarían una palabra vacía en medio; el patrón `\\s+` los trata como un solo separador. El `#` solo se descarta con `length() > 1`: empieza con `#`, pero no tiene nada después.

<!-- pasos -->
1. Corta la línea en palabras, aunque haya varios espacios seguidos.
2. Recorre las palabras y quédate con las que empiezan con el signo y tienen algo más.
3. Muestra cada una en minúsculas y cuéntala.
4. Al final, muestra cuántas fueron.

<!-- ojo -->
Un signo # suelto no es un hashtag.

<!-- pregunta -->
```quiz
question: "¿Cuántos hashtags hay en: Hoy usé # en #Java y en C#?"
options:
  - "1"
  - "2"
  - "3"
answer: 0
explain: "Solo #Java. El signo suelto no tiene nada después, y C# no empieza con él."
```
