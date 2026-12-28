// The collections a Java exercise can give, already written: the student uses them from their
// methods alone, as in an exam that says "these collections exist". They keep plain Objects.
// Plain JS on purpose, like support.js: the content validator (Node) uses the same sources.
//
// None of them throws: a position that does not exist gives null, so an error always points at a
// line of the student's program.

const BOLSA = `class Bolsa {
    private Object[] datos = new Object[8];
    private int total;

    public void meter(Object o) {
        if (total == datos.length) {
            Object[] mas = new Object[total * 2];
            for (int i = 0; i < total; i++) {
                mas[i] = datos[i];
            }
            datos = mas;
        }
        datos[total] = o;
        total++;
    }

    public Object ver(int i) {
        if (i < 0 || i >= total) {
            return null;
        }
        return datos[i];
    }

    public Object sacar(int i) {
        if (i < 0 || i >= total) {
            return null;
        }
        Object o = datos[i];
        total--;
        for (int k = i; k < total; k++) {
            datos[k] = datos[k + 1];
        }
        datos[total] = null;
        return o;
    }

    public int cuantos() {
        return total;
    }
}
`;

const RIEL = `class Riel {
    private static class Carro {
        Object dato;
        Carro anterior;
        Carro siguiente;
    }

    private Carro primero;
    private Carro ultimo;
    private Carro actual;
    private boolean pasado = true;

    public void enganchar(Object o) {
        Carro c = new Carro();
        c.dato = o;
        c.anterior = ultimo;
        if (ultimo == null) {
            primero = c;
            actual = c;
            pasado = false;
        } else {
            ultimo.siguiente = c;
        }
        ultimo = c;
    }

    public void alInicio() {
        actual = primero;
        pasado = primero == null;
    }

    public void avanzar() {
        if (!pasado) {
            actual = actual.siguiente;
            pasado = actual == null;
        }
    }

    public boolean seAcabo() {
        return pasado;
    }

    public Object actual() {
        return pasado ? null : actual.dato;
    }

    public Object quitar() {
        if (pasado) {
            return null;
        }
        Carro c = actual;
        if (c.anterior == null) {
            primero = c.siguiente;
        } else {
            c.anterior.siguiente = c.siguiente;
        }
        if (c.siguiente == null) {
            ultimo = c.anterior;
        } else {
            c.siguiente.anterior = c.anterior;
        }
        actual = c.siguiente;
        pasado = actual == null;
        return c.dato;
    }
}
`;

const ESTANTE = `class Estante {
    private Object[] datos = new Object[8];
    private int total;
    private int lugar = 1;

    public void poner(Object o) {
        ponerEn(total + 1, o);
    }

    public void ponerEn(int donde, Object o) {
        donde = Math.max(1, Math.min(donde, total + 1));
        if (total == datos.length) {
            Object[] mas = new Object[total * 2];
            for (int i = 0; i < total; i++) {
                mas[i] = datos[i];
            }
            datos = mas;
        }
        for (int k = total; k >= donde; k--) {
            datos[k] = datos[k - 1];
        }
        datos[donde - 1] = o;
        total++;
    }

    public int largo() {
        return total;
    }

    public void ir(int donde) {
        lugar = donde;
    }

    public Object aqui() {
        if (lugar < 1 || lugar > total) {
            return null;
        }
        return datos[lugar - 1];
    }

    public Object retirar() {
        Object o = aqui();
        if (lugar >= 1 && lugar <= total) {
            total--;
            for (int k = lugar - 1; k < total; k++) {
                datos[k] = datos[k + 1];
            }
            datos[total] = null;
        }
        return o;
    }
}
`;

const FICHERO = `class Fichero {
    private String[] claves = new String[8];
    private Object[] datos = new Object[8];
    private int total;

    private int posicion(String clave) {
        for (int i = 0; i < total; i++) {
            if (claves[i].equals(clave)) {
                return i;
            }
        }
        return -1;
    }

    public boolean archivar(String clave, Object o) {
        if (clave == null || posicion(clave) != -1) {
            return false;
        }
        if (total == datos.length) {
            String[] masClaves = new String[total * 2];
            Object[] masDatos = new Object[total * 2];
            for (int i = 0; i < total; i++) {
                masClaves[i] = claves[i];
                masDatos[i] = datos[i];
            }
            claves = masClaves;
            datos = masDatos;
        }
        claves[total] = clave;
        datos[total] = o;
        total++;
        return true;
    }

    public Object buscar(String clave) {
        int i = posicion(clave);
        return i == -1 ? null : datos[i];
    }

    public Object botar(String clave) {
        int i = posicion(clave);
        if (i == -1) {
            return null;
        }
        Object o = datos[i];
        total--;
        for (int k = i; k < total; k++) {
            claves[k] = claves[k + 1];
            datos[k] = datos[k + 1];
        }
        datos[total] = null;
        return o;
    }

    public Bolsa todos() {
        Bolsa copia = new Bolsa();
        for (int i = 0; i < total; i++) {
            copia.meter(datos[i]);
        }
        return copia;
    }
}
`;

const FILA_POR_FECHA = `class FilaPorFecha {
    public static final int CUPO = 3;
    private Object[] datos = new Object[CUPO];
    private String[] fechas = new String[CUPO];
    private int total;

    public boolean formar(Object o, String fecha) {
        if (fecha == null || total == CUPO) {
            return false;
        }
        int i = total;
        while (i > 0 && fechas[i - 1].compareTo(fecha) > 0) {
            datos[i] = datos[i - 1];
            fechas[i] = fechas[i - 1];
            i--;
        }
        datos[i] = o;
        fechas[i] = fecha;
        total++;
        return true;
    }

    public Object atender() {
        if (total == 0) {
            return null;
        }
        Object o = datos[0];
        total--;
        for (int k = 0; k < total; k++) {
            datos[k] = datos[k + 1];
            fechas[k] = fechas[k + 1];
        }
        datos[total] = null;
        return o;
    }
}
`;

/** @type {Record<string, { source: string, needs?: string[] }>} */
export const LIBRARY = {
  Bolsa: { source: BOLSA },
  Riel: { source: RIEL },
  Estante: { source: ESTANTE },
  Fichero: { source: FICHERO, needs: ['Bolsa'] },
  FilaPorFecha: { source: FILA_POR_FECHA },
};

/**
 * The given collections a program names and does not write itself, as files to compile next to it.
 * @param {string} code source from codeOnly
 * @param {string[]} own the types the program declares
 * @param {string} pkg the program's package, or ''
 * @returns {Record<string, string>}
 */
export function libraryFiles(code, own, pkg) {
  const names = new Set();
  const add = (name) => {
    if (names.has(name) || own.includes(name)) return;
    names.add(name);
    LIBRARY[name].needs?.forEach(add);
  };
  for (const name of Object.keys(LIBRARY))
    if (new RegExp(`(?<![\\w$.])${name}(?![\\w$])`).test(code)) add(name);
  const head = pkg ? `package ${pkg};\n` : '';
  return Object.fromEntries([...names].map((name) => [`${name}.java`, head + LIBRARY[name].source]));
}
