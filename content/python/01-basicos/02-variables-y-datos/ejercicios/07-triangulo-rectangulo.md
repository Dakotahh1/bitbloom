---
title: El triángulo rectángulo
difficulty: media
minutes: 8
tags:
  - potencias
  - f-strings
summary: Calcula la hipotenusa, el perímetro y el área de un triángulo rectángulo a partir de sus catetos.
hints:
  - Por el teorema de Pitágoras, la hipotenusa es la raíz cuadrada de a² + b².
  - text: Sacar raíz cuadrada es lo mismo que elevar a 0.5, así que puedes usar ** 0.5.
    after: 2
tests:
  - in: |-
      3
      4
    out: |
      Hipotenusa: 5.00
      Perímetro: 12.00
      Área: 6.00
  - in: |-
      1
      1
    out: |
      Hipotenusa: 1.41
      Perímetro: 3.41
      Área: 0.50
  - in: |-
      5
      12
    hidden: true
    out: |
      Hipotenusa: 13.00
      Perímetro: 30.00
      Área: 30.00
  - in: |-
      2.5
      6
    hidden: true
    out: |
      Hipotenusa: 6.50
      Perímetro: 15.00
      Área: 7.50
---

Lee los dos catetos de un triángulo rectángulo, cada uno en su línea; pueden tener decimales. Muestra la hipotenusa, el perímetro y el área, todos con dos decimales.

Con la entrada:

```
3
4
```

La salida es:

```output
Hipotenusa: 5.00
Perímetro: 12.00
Área: 6.00
```

<!-- plantilla -->
```python
a = float(input())
b = float(input())
```

<!-- solucion -->
```python
a = float(input())
b = float(input())
hipotenusa = (a ** 2 + b ** 2) ** 0.5
perimetro = a + b + hipotenusa
area = a * b / 2
print(f"Hipotenusa: {hipotenusa:.2f}")
print(f"Perímetro: {perimetro:.2f}")
print(f"Área: {area:.2f}")
```

<!-- explicacion -->
Los paréntesis de `(a ** 2 + b ** 2) ** 0.5` son necesarios: `**` se calcula antes que todo lo demás, así que sin ellos solo `b ** 2` se elevaría a 0.5. Elevar a 0.5 saca la raíz cuadrada sin importar ningún módulo. El área de un triángulo rectángulo es la mitad del producto de sus catetos, porque los catetos son la base y la altura.

<!-- pasos -->
1. Lee los dos catetos como decimales.
2. La hipotenusa es la raíz de la suma de sus cuadrados. Sacar la raíz es elevar a 0.5.
3. El perímetro suma los tres lados.
4. El área es la mitad del producto de los catetos.
5. Muestra todo con dos decimales.

<!-- ojo -->
Los catetos pueden tener decimales, y las sumas van antes que la raíz: usa paréntesis.
