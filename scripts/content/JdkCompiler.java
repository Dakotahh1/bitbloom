import java.io.BufferedReader;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.util.Base64;
import javax.tools.JavaCompiler;
import javax.tools.ToolProvider;

// javac for the content validator (run-java.mjs), kept open: starting it for each program takes
// longer than compiling it. Each line of the input is a folder and a file name, separated by a tab;
// the classes go to the folder's `out`, and the answer is the exit code and what javac printed.
public class JdkCompiler {
    public static void main(String[] args) throws IOException {
        JavaCompiler javac = ToolProvider.getSystemJavaCompiler();
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in, StandardCharsets.UTF_8));
        PrintStream out = new PrintStream(System.out, true, StandardCharsets.UTF_8);
        String line;
        while ((line = in.readLine()) != null) {
            String[] job = line.split("\t");
            Path dir = Path.of(job[0]);
            ByteArrayOutputStream messages = new ByteArrayOutputStream();
            int status = javac.run(null, messages, messages, "-encoding", "UTF-8", "-nowarn",
                "-d", dir.resolve("out").toString(), dir.resolve(job[1]).toString());
            out.println(status + "\t" + Base64.getEncoder().encodeToString(messages.toByteArray()));
        }
    }
}
