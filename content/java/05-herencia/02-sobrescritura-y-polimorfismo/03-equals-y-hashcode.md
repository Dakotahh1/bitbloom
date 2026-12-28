---
title: equals y hashCode
minutes: 15
---

El `equals` que todo objeto hereda de `Object` compara referencias, como `==`: dos objetos son iguales solo si son el mismo. Por eso `contains`, `remove` e `indexOf` de una lista no encuentran un producto igual a otro. Para comparar por contenido, sobrescribe `equals`:

```java run
import java.util.ArrayList;
import java.util.HashSet;
import java.util.Objects;

class Butaca {
    private char fila;
    private int numero;

    public Butaca(char fila, int numero) {
        this.fila = fila;
        this.numero = numero;
    }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof Butaca)) {
            return false;
        }
        Butaca otra = (Butaca) o;
        return fila == otra.fila && numero == otra.numero;
    }

    @Override
    public int hashCode() {
        return Objects.hash(fila, numero);
    }
}

public class Main {
    public static void main(String[] args) {
        ArrayList<Butaca> elegidas = new ArrayList<>();
        elegidas.add(new Butaca('C', 7));
        System.out.println(elegidas.contains(new Butaca('C', 7)));

        HashSet<Butaca> vendidas = new HashSet<>();
        vendidas.add(new Butaca('A', 1));
        vendidas.add(new Butaca('A', 1));
        System.out.println(vendidas.size());
    }
}
```

```output
true
1
```

- `equals` recibe un `Object`, porque así está declarado en `Object`. Si recibiera una `Butaca`, sería una sobrecarga y las colecciones no la usarían.
- Primero pregunta con `instanceof`, que también responde `false` si llega un `null`. Después convierte y compara los datos que importan.
- Los textos y otros objetos que haya dentro se comparan con su propio `equals`, no con `==`.

```pip
idea: "equals tiene siempre la misma forma: pregunta por la clase, convierte y compara los datos que importan."
question: ¿Qué responde new Butaca('C', 7).equals("C7")?
options:
  - "true"
  - "false"
  - Se detiene con un ClassCastException
answer: 1
explain: El instanceof dice que un texto no es una Butaca, y sale antes del cast.
```

## Por qué va siempre con hashCode

`hashCode` entrega un número calculado a partir de los mismos datos que compara `equals`. Un `HashSet` y un `HashMap` lo usan para saber en qué lugar guardar cada objeto, y buscan solo en ese lugar.

La regla es una: **dos objetos iguales deben tener el mismo `hashCode`**. Si sobrescribes `equals` y olvidas `hashCode`, dos butacas iguales pueden ir a lugares distintos, y el conjunto guarda las dos sin enterarse. `Objects.hash` hace el cálculo por ti, con los mismos atributos.

Al revés no se exige: dos objetos distintos pueden tener el mismo `hashCode` por casualidad, y para eso está `equals`.

```pip
idea: equals y hashCode van siempre juntos y usan los mismos datos. Así, dos objetos iguales se buscan en el mismo lugar.
```

> [!WARNING]
> No cambies los datos que usa `hashCode` mientras el objeto esté en un `HashSet` o sea clave de un mapa. Quedaría guardado en el lugar que le correspondía antes, y ya no se podría encontrar.

```quiz
question: Una clase Libro sobrescribe equals comparando el código, pero no hashCode. ¿Qué puede pasar?
options:
  - No compila
  - contains de un ArrayList falla
  - Un HashSet puede guardar dos libros con el mismo código
  - Nada, hashCode es opcional
answer: 2
explain: ArrayList recorre y usa solo equals, así que funciona. HashSet elige el lugar con hashCode, y el heredado es distinto para cada objeto, por lo que puede no comparar nunca los dos libros.
```
