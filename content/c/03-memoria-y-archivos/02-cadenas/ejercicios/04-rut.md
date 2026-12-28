---
title: Validar un RUT
difficulty: dificil
minutes: 20
tags:
  - cadenas
  - descomposición
  - módulo 11
summary: Revisa si el dígito verificador de un RUT chileno es correcto con el algoritmo del módulo 11.
hints:
  - Separa la cadena en dos partes. Todo lo que está antes del guion es el número; el carácter después del guion es el verificador.
  - text: Recorre los dígitos del número de derecha a izquierda, multiplicándolos por 2, 3, 4, 5, 6, 7 y volviendo a 2. Suma los productos.
    after: 2
  - text: Calcula 11 - (suma % 11). Si da 11, el verificador es '0'; si da 10, es 'K'; si no, es ese dígito. Compara sin importar mayúsculas.
    after: 3
tests:
  - in: 12345678-5
    out: |
      RUT válido
  - in: 12345678-4
    out: |
      RUT inválido
  - in: 11111111-1
    hidden: true
    out: |
      RUT válido
  - in: 7654321-6
    hidden: true
    out: |
      RUT válido
  - in: 10000013-k
    hidden: true
    out: |
      RUT válido
  - in: 19-1
    hidden: true
    out: |
      RUT válido
---

El RUT chileno tiene un dígito verificador que se calcula con el algoritmo del **módulo 11**:

1. Se toman los dígitos del número de derecha a izquierda y se multiplican por la serie 2, 3, 4, 5, 6, 7, que se repite si hay más dígitos.
2. Se suman todos los productos.
3. Se calcula `11 - (suma % 11)`. Si el resultado es 11, el verificador es `0`; si es 10, es `K`; en otro caso, es ese número.

Por ejemplo, para 12345678: 8·2 + 7·3 + 6·4 + 5·5 + 4·6 + 3·7 + 2·2 + 1·3 = 138. Como 138 % 11 = 6 y 11 - 6 = 5, el RUT completo es 12345678-5.

Lee un RUT con el formato `número-verificador`, sin puntos (el verificador puede ser `k` o `K`). Muestra `RUT válido` o `RUT inválido`.

Con la entrada `12345678-5`:

```output
RUT válido
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char rut[20];
    scanf("%19s", rut);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

char calcularVerificador(const char numero[], int largo) {
    int suma = 0, factor = 2;
    for (int i = largo - 1; i >= 0; i--) {
        suma += (numero[i] - '0') * factor;
        factor++;
        if (factor > 7) {
            factor = 2;
        }
    }
    int resultado = 11 - suma % 11;
    if (resultado == 11) return '0';
    if (resultado == 10) return 'K';
    return '0' + resultado;
}

int main(void) {
    char rut[20];
    scanf("%19s", rut);

    char *guion = strchr(rut, '-');
    if (guion == NULL || guion == rut || guion[1] == '\0') {
        printf("RUT inválido\n");
        return 0;
    }

    int largo = guion - rut;
    for (int i = 0; i < largo; i++) {
        if (!isdigit(rut[i])) {
            printf("RUT inválido\n");
            return 0;
        }
    }

    char dado = toupper(guion[1]);
    if (calcularVerificador(rut, largo) == dado && guion[2] == '\0') {
        printf("RUT válido\n");
    } else {
        printf("RUT inválido\n");
    }
    return 0;
}
```

<!-- explicacion -->
`strchr` busca el guion y devuelve un puntero a él; restándole el inicio de la cadena se obtiene cuántos dígitos tiene el número. Cada dígito se convierte a número restando `'0'`, y el factor da la vuelta de 7 a 2. Al final, `toupper` permite aceptar tanto `k` como `K`. Además se revisa que haya algo antes y después del guion y que el verificador sea un solo carácter.

<!-- pasos -->
1. Separa el número del verificador: están a los dos lados del guion.
2. Recorre el número desde el último dígito, multiplicando por 2, 3, 4 y así hasta 7, para volver a 2.
3. Suma los productos y calcula el verificador, con sus dos casos especiales.
4. Compáralo con el que venía escrito, sin importar si la k es mayúscula.

<!-- ojo -->
La serie va de derecha a izquierda. Y cada dígito que lees es un carácter, no un número.

<!-- pregunta -->
```quiz
question: La suma de los productos es 44. ¿Cuál es el dígito verificador?
options:
  - "0"
  - K
  - "11"
answer: 0
explain: "44 % 11 es 0, y 11 - 0 es 11: ese caso corresponde al 0."
```
