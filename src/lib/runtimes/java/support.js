// Java classes compiled next to the student's file. Plain JS on purpose: the content validator
// (Node) uses the same sources as the browser.
//
// TeaVM's Scanner reads the whole input the first time it is used, and its System.in has no line
// discipline, so the judge could not tell where each value was read (prompts like "Ingrese un
// número:" are removed using those positions). The student's System.in and Scanner are replaced,
// in the source, by these classes, which read one line (or one token, in the judge) at a time like
// a terminal does. TeaVM has no System.exit either; BitbloomInicio provides it.

/** Package line for the helpers, so they sit next to a student's class that declares one. */
const head = (pkg) => (pkg ? `package ${pkg};\n` : '');

/**
 * Runs the student's main and reports an uncaught exception in a form the host can read:
 * \u0001EXC class \u0002 message \u0002 frame;frame;... \u0002 cause \u0001
 * The markers are appended as chars: TeaVM misreads a string concatenation ("a" + x) whose
 * literal contains \u0001, the tag javac uses for arguments in its concatenation recipes.
 * @param {string} pkg
 * @param {string} main
 */
export const inicioSource = (pkg, main) => `${head(pkg)}final class BitbloomInicio {
    static final class Salida extends Error {
        final int codigo;
        Salida(int codigo) {
            super("System.exit(" + codigo + ")");
            this.codigo = codigo;
        }
    }

    static void salir(int codigo) {
        throw new Salida(codigo);
    }

    private static String texto(String s) {
        return s == null ? "" : s.replace('\\u0001', ' ').replace('\\u0002', ' ');
    }

    public static void main(String[] args) {
        try {
            ${main}.main(args);
        } catch (Salida s) {
            System.out.flush();
            System.err.print(new StringBuilder().append('\\u0001').append("EXIT ").append(s.codigo).append('\\u0001'));
        } catch (Throwable t) {
            System.out.flush();
            StringBuilder sb = new StringBuilder().append('\\u0001').append("EXC ");
            sb.append(t.getClass().getName()).append('\\u0002').append(texto(t.getMessage())).append('\\u0002');
            for (StackTraceElement f : t.getStackTrace()) {
                sb.append(f.getClassName()).append('.').append(f.getMethodName()).append(':').append(f.getLineNumber()).append(';');
            }
            Throwable c = t.getCause();
            if (c != null) sb.append('\\u0002').append(c.getClass().getName()).append(": ").append(texto(c.getMessage()));
            System.err.print(sb.append('\\u0001'));
        }
    }
}
`;

/**
 * TeaVM's PrintWriter and PrintStream have no constructor that takes a file name or a File, the
 * usual way to write a file in a course. In the student's source, `new PrintWriter(...)` and
 * `new PrintStream(...)` become calls to these methods, which take every argument those
 * constructors take and throw what they throw.
 * @param {string} pkg
 */
export const archivoSource = (pkg) => `${head(pkg)}final class BitbloomArchivo {
    private BitbloomArchivo() {}

    static java.io.PrintWriter printWriter(String nombre) throws java.io.FileNotFoundException {
        return new java.io.PrintWriter(new java.io.FileOutputStream(nombre));
    }

    static java.io.PrintWriter printWriter(java.io.File archivo) throws java.io.FileNotFoundException {
        return new java.io.PrintWriter(new java.io.FileOutputStream(archivo));
    }

    static java.io.PrintWriter printWriter(java.io.Writer destino) {
        return new java.io.PrintWriter(destino);
    }

    static java.io.PrintWriter printWriter(java.io.Writer destino, boolean autoFlush) {
        return new java.io.PrintWriter(destino, autoFlush);
    }

    static java.io.PrintWriter printWriter(java.io.OutputStream destino) {
        return new java.io.PrintWriter(destino);
    }

    static java.io.PrintWriter printWriter(java.io.OutputStream destino, boolean autoFlush) {
        return new java.io.PrintWriter(destino, autoFlush);
    }

    static java.io.PrintStream printStream(String nombre) throws java.io.FileNotFoundException {
        return new java.io.PrintStream(new java.io.FileOutputStream(nombre));
    }

    static java.io.PrintStream printStream(java.io.File archivo) throws java.io.FileNotFoundException {
        return new java.io.PrintStream(new java.io.FileOutputStream(archivo));
    }

    static java.io.PrintStream printStream(java.io.OutputStream destino) {
        return new java.io.PrintStream(destino);
    }

    static java.io.PrintStream printStream(java.io.OutputStream destino, boolean autoFlush) {
        return new java.io.PrintStream(destino, autoFlush);
    }
}
`;

/**
 * System.out handed to something else (new PrintWriter(System.out), a variable): TeaVM's console
 * stream fails when another stream flushes it, so it gets this one instead. It writes through to
 * System.out, which shows every write at once, so flushing has nothing left to do.
 * @param {string} pkg
 */
export const salidaSource = (pkg) => `${head(pkg)}final class BitbloomSalida extends java.io.OutputStream {
    static final java.io.PrintStream OUT = new java.io.PrintStream(new BitbloomSalida(), true);

    @Override
    public void write(int b) {
        System.out.write(b);
    }

    @Override
    public void write(byte[] b, int off, int len) {
        System.out.write(b, off, len);
    }

    @Override
    public void flush() {}
}
`;

/** System.in with a terminal's line discipline: the host ends each line (or token) with a 0 byte. */
export const entradaSource = (pkg) => `${head(pkg)}final class BitbloomEntrada extends java.io.InputStream {
    static final BitbloomEntrada IN = new BitbloomEntrada();
    private final java.io.InputStream raw = System.in;
    private boolean cerrada;

    @Override
    public int read() throws java.io.IOException {
        if (cerrada) return -1;
        int c;
        do {
            c = raw.read();
        } while (c == 0);
        return c;
    }

    @Override
    public int read(byte[] b, int off, int len) throws java.io.IOException {
        if (cerrada) return -1;
        if (len == 0) return 0;
        int n = 0;
        while (n < len) {
            int c = raw.read();
            if (c < 0) return n == 0 ? -1 : n;
            if (c == 0) {
                if (n > 0) return n;
                continue;
            }
            b[off + n++] = (byte) c;
        }
        return n;
    }

    @Override
    public void close() {
        cerrada = true;
    }
}
`;

/**
 * A Scanner that reads as it goes, like the JDK's: next, nextLine, nextInt and friends, hasNext...
 * with the JDK's rules (a failed nextInt leaves the token there; nextLine after nextInt returns the
 * rest of that line).
 *
 * The usual Scanner(System.in) gets a lean class. Only a program that scans something else (a
 * String, a File, a Path, a Reader) or changes the delimiter gets the `full` one, which hands those
 * to TeaVM's Scanner: it reads them whole, which is fine for them, but it brings TeaVM's regular
 * expressions along and makes the program three times longer to build. BigInteger and BigDecimal
 * come only with `big`.
 * @param {string} pkg
 * @param {{ full?: boolean, big?: boolean }} [opts]
 */
export function scannerSource(pkg, opts = {}) {
  const full = !!opts.full;
  /** The line that hands a call to TeaVM's Scanner, in the full class. */
  const to = (call) => (full ? `        if (otro != null) return otro.${call};\n` : '');
  const fullOnly = (text) => (full ? text : '');
  const bigOnly = (text) => (opts.big ? text : '');
  return `${head(pkg)}final class BitbloomScanner implements java.io.Closeable, java.util.Iterator<String> {
${fullOnly('    private java.util.Scanner otro;\n')}    private java.io.Reader in;
    private final StringBuilder buf = new StringBuilder();
    private int pos;
    private boolean fin;
    private boolean cerrado;
    private char decimal = '.';
    private char grupo = ',';

    BitbloomScanner(java.io.InputStream source) {
        in = new java.io.InputStreamReader(java.util.Objects.requireNonNull(source), java.nio.charset.StandardCharsets.UTF_8);
    }

    BitbloomScanner(java.io.InputStream source, String charset) {
        this(source);
    }
${fullOnly(`
    BitbloomScanner(String source) {
        otro = new java.util.Scanner(source);
    }

    BitbloomScanner(java.io.File source) throws java.io.FileNotFoundException {
        otro = new java.util.Scanner(source);
    }

    BitbloomScanner(java.io.File source, String charset) throws java.io.FileNotFoundException {
        otro = new java.util.Scanner(source, charset);
    }

    BitbloomScanner(java.nio.file.Path source) throws java.io.IOException {
        otro = new java.util.Scanner(source);
    }

    BitbloomScanner(Readable source) {
        otro = new java.util.Scanner(source);
    }
`)}
    private void abierto() {
        if (cerrado) throw new IllegalStateException("Scanner closed");
    }

    private boolean leerMas() {
        if (fin) return false;
        char[] cb = new char[1024];
        try {
            int n = in.read(cb, 0, cb.length);
            if (n < 0) {
                fin = true;
                return false;
            }
            buf.append(cb, 0, n);
            return true;
        } catch (java.io.IOException e) {
            fin = true;
            return false;
        }
    }

    private void compactar() {
        if (pos > 4096) {
            buf.delete(0, pos);
            pos = 0;
        }
    }

    private int inicioToken() {
        int i = pos;
        while (true) {
            while (i < buf.length() && Character.isWhitespace(buf.charAt(i))) i++;
            if (i < buf.length()) return i;
            if (!leerMas()) return -1;
        }
    }

    private int finToken(int s) {
        int i = s;
        while (true) {
            while (i < buf.length() && !Character.isWhitespace(buf.charAt(i))) i++;
            if (i < buf.length() || !leerMas()) return i;
        }
    }

    /** The next token, after skipping the delimiters before it (as the JDK does), without taking it. */
    private String verToken() {
        int s = inicioToken();
        if (s < 0) return null;
        pos = s;
        return buf.substring(s, finToken(s));
    }

    private String siguiente() {
        String t = verToken();
        if (t == null) throw new java.util.NoSuchElementException();
        return t;
    }

    private void tomar(String t) {
        pos += t.length();
        compactar();
    }

    private static boolean digitos(String s) {
        if (s.isEmpty()) return false;
        for (int i = 0; i < s.length(); i++) if (!Character.isDigit(s.charAt(i))) return false;
        return true;
    }

    /** An integer as the JDK accepts it ("-12", "+7", "1,234"), without signs or separators to parse; null if it is not one. */
    private String entero(String t) {
        String s = t;
        String signo = "";
        if (s.startsWith("-") || s.startsWith("+")) {
            signo = s.startsWith("-") ? "-" : "";
            s = s.substring(1);
        }
        if (digitos(s)) return signo + s;
        StringBuilder sb = new StringBuilder(signo);
        int grupoActual = 0;
        int grupos = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == grupo) {
                if (grupoActual == 0 || (grupos == 0 && grupoActual > 3) || (grupos > 0 && grupoActual != 3)) return null;
                grupos++;
                grupoActual = 0;
            } else if (Character.isDigit(c)) {
                sb.append(c);
                grupoActual++;
            } else return null;
        }
        return grupos > 0 && grupoActual == 3 ? sb.toString() : null;
    }

    private Long largo(String t) {
        String s = entero(t);
        if (s == null) return null;
        try {
            return Long.valueOf(s);
        } catch (NumberFormatException e) {
            throw new java.util.InputMismatchException("For input string: \\"" + t + "\\"");
        }
    }

    private Double real(String t) {
        String s = t;
        if (s.equals("NaN") || s.equals("+NaN") || s.equals("-NaN")) return Double.NaN;
        if (s.equals("Infinity") || s.equals("+Infinity")) return Double.POSITIVE_INFINITY;
        if (s.equals("-Infinity")) return Double.NEGATIVE_INFINITY;
        String signo = "";
        if (s.startsWith("-") || s.startsWith("+")) {
            signo = s.startsWith("-") ? "-" : "";
            s = s.substring(1);
        }
        String exp = "";
        int e = Math.max(s.indexOf('e'), s.indexOf('E'));
        if (e >= 0) {
            exp = s.substring(e + 1);
            s = s.substring(0, e);
            String d = exp.startsWith("-") || exp.startsWith("+") ? exp.substring(1) : exp;
            if (!digitos(d)) return null;
            exp = "e" + exp;
        }
        int punto = s.indexOf(decimal);
        String ent = punto >= 0 ? s.substring(0, punto) : s;
        String frac = punto >= 0 ? s.substring(punto + 1) : "";
        if (ent.isEmpty() && frac.isEmpty()) return null;
        if (!ent.isEmpty()) {
            ent = entero(ent);
            if (ent == null) return null;
        }
        if (!frac.isEmpty() && !digitos(frac)) return null;
        return Double.valueOf(signo + (ent.isEmpty() ? "0" : ent) + "." + (frac.isEmpty() ? "0" : frac) + exp);
    }

    private long enRango(long min, long max) {
        String t = siguiente();
        Long v = largo(t);
        if (v == null) throw new java.util.InputMismatchException();
        if (v < min || v > max) throw new java.util.InputMismatchException("For input string: \\"" + t + "\\"");
        tomar(t);
        return v;
    }

    public String next() {
${to('next()')}        abierto();
        String t = siguiente();
        tomar(t);
        return t;
    }

    public boolean hasNext() {
${to('hasNext()')}        abierto();
        return inicioToken() >= 0;
    }

    public String nextLine() {
${to('nextLine()')}        abierto();
        int i = pos;
        while (true) {
            while (i < buf.length()) {
                char c = buf.charAt(i);
                if (c == '\\n' || c == '\\r' || c == '\\u2028' || c == '\\u2029' || c == '\\u0085') {
                    String linea = buf.substring(pos, i);
                    int sig = i + 1;
                    if (c == '\\r') {
                        if (sig >= buf.length()) leerMas();
                        if (sig < buf.length() && buf.charAt(sig) == '\\n') sig++;
                    }
                    pos = sig;
                    compactar();
                    return linea;
                }
                i++;
            }
            if (!leerMas()) break;
        }
        if (i == pos) throw new java.util.NoSuchElementException("No line found");
        String linea = buf.substring(pos, i);
        pos = i;
        return linea;
    }

    public boolean hasNextLine() {
${to('hasNextLine()')}        abierto();
        while (pos >= buf.length()) {
            if (!leerMas()) return false;
        }
        return true;
    }

    public int nextInt() {
${to('nextInt()')}        abierto();
        return (int) enRango(Integer.MIN_VALUE, Integer.MAX_VALUE);
    }

    public long nextLong() {
${to('nextLong()')}        abierto();
        return enRango(Long.MIN_VALUE, Long.MAX_VALUE);
    }

    public short nextShort() {
${to('nextShort()')}        abierto();
        return (short) enRango(Short.MIN_VALUE, Short.MAX_VALUE);
    }

    public byte nextByte() {
${to('nextByte()')}        abierto();
        return (byte) enRango(Byte.MIN_VALUE, Byte.MAX_VALUE);
    }

    public double nextDouble() {
${to('nextDouble()')}        abierto();
        String t = siguiente();
        Double v = real(t);
        if (v == null) throw new java.util.InputMismatchException();
        tomar(t);
        return v;
    }

    public float nextFloat() {
${to('nextFloat()')}        return (float) nextDouble();
    }

    public boolean nextBoolean() {
${to('nextBoolean()')}        abierto();
        String t = siguiente();
        if (!t.equalsIgnoreCase("true") && !t.equalsIgnoreCase("false")) throw new java.util.InputMismatchException();
        tomar(t);
        return t.equalsIgnoreCase("true");
    }
${bigOnly(`
    public java.math.BigInteger nextBigInteger() {
${to('nextBigInteger()')}        abierto();
        String t = siguiente();
        String s = entero(t);
        if (s == null) throw new java.util.InputMismatchException();
        tomar(t);
        return new java.math.BigInteger(s);
    }

    public java.math.BigDecimal nextBigDecimal() {
${to('nextBigDecimal()')}        abierto();
        String t = siguiente();
        if (real(t) == null) throw new java.util.InputMismatchException();
        tomar(t);
        return new java.math.BigDecimal(t.replace(String.valueOf(grupo), "").replace(decimal, '.'));
    }
`)}
    private static final int INT = 0, LONG = 1, DOUBLE = 2, BOOLEAN = 3;

    private boolean hay(int tipo) {
        abierto();
        int antes = pos;
        String t = verToken();
        pos = antes;
        if (t == null) return false;
        try {
            switch (tipo) {
                case INT: {
                    Long v = largo(t);
                    return v != null && v >= Integer.MIN_VALUE && v <= Integer.MAX_VALUE;
                }
                case LONG:
                    return largo(t) != null;
                case DOUBLE:
                    return real(t) != null;
                default:
                    return t.equalsIgnoreCase("true") || t.equalsIgnoreCase("false");
            }
        } catch (RuntimeException e) {
            return false;
        }
    }

    public boolean hasNextInt() {
${to('hasNextInt()')}        return hay(INT);
    }

    public boolean hasNextLong() {
${to('hasNextLong()')}        return hay(LONG);
    }

    public boolean hasNextDouble() {
${to('hasNextDouble()')}        return hay(DOUBLE);
    }

    public boolean hasNextFloat() {
${to('hasNextFloat()')}        return hay(DOUBLE);
    }

    public boolean hasNextBoolean() {
${to('hasNextBoolean()')}        return hay(BOOLEAN);
    }

    public BitbloomScanner useLocale(java.util.Locale locale) {
${fullOnly(`        if (otro != null) {
            otro.useLocale(locale);
            return this;
        }
`)}        String l = locale.getLanguage();
        String pais = locale.getCountry();
        boolean coma = l.equals("es") || l.equals("pt") || l.equals("fr") || l.equals("de") || l.equals("it") || l.equals("nl");
        if (l.equals("es") && (pais.equals("MX") || pais.equals("US"))) coma = false;
        decimal = coma ? ',' : '.';
        grupo = coma ? '.' : ',';
        return this;
    }
${fullOnly(`
    public BitbloomScanner useDelimiter(String pattern) {
        resto().useDelimiter(pattern);
        return this;
    }

    public BitbloomScanner useDelimiter(java.util.regex.Pattern pattern) {
        resto().useDelimiter(pattern);
        return this;
    }

    /** From here on, TeaVM's Scanner over what is left of the input. */
    private java.util.Scanner resto() {
        if (otro == null) {
            abierto();
            while (leerMas()) {}
            otro = new java.util.Scanner(buf.substring(pos));
        }
        return otro;
    }
`)}
    @Override
    public void close() {
${fullOnly(`        if (otro != null) otro.close();
        else
`)}        try {
            in.close();
        } catch (java.io.IOException e) {
            // nothing to do
        }
        cerrado = true;
    }

    @Override
    public void remove() {
        throw new UnsupportedOperationException();
    }
}
`;
}
