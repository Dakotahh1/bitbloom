# Runs inside Pyodide before any student code. Defines how input(), files and
# errors behave so the app can show a terminal-like transcript.
import builtins
import io
import json
import linecache
import os
import shutil
import sys
import traceback

import js

_WORK = "/home/pyodide/work"


class _BBStdin(io.TextIOBase):
    def __init__(self, text):
        super().__init__()
        self._buf = io.StringIO(text)

    def readable(self):
        return True

    def isatty(self):
        return False

    def readline(self, size=-1):
        line = self._buf.readline(size)
        if line:
            js.bbEcho(line)
        else:
            js.bbEof()
        return line

    def read(self, size=-1):
        data = self._buf.read(size)
        if data:
            js.bbEcho(data)
        if not data or size is None or size < 0:
            js.bbEof()
        return data

    def readlines(self, hint=-1):
        lines = self._buf.readlines(hint)
        for line in lines:
            js.bbEcho(line)
        js.bbEof()
        return lines

    def __iter__(self):
        return self

    def __next__(self):
        line = self.readline()
        if not line:
            raise StopIteration
        return line


def _bb_input(prompt=""):
    if prompt != "":
        sys.stdout.write(str(prompt))
    sys.stdout.flush()
    line = sys.stdin.readline()
    if not line:
        raise EOFError("EOF when reading a line")
    return line[:-1] if line.endswith("\n") else line


def _bb_syntax(e):
    return {
        "type": type(e).__name__,
        "message": e.msg,
        "line": e.lineno,
        "col": e.offset,
        "text": (e.text or "").rstrip("\n"),
        "trace": "".join(traceback.format_exception_only(type(e), e)),
    }


def _bb_exception(e):
    te = traceback.TracebackException.from_exception(e)
    frames = [f for f in te.stack if f.filename == "main.py"]
    te.stack = traceback.StackSummary.from_list(frames)
    return {
        "type": type(e).__name__,
        "message": str(e),
        "line": frames[-1].lineno if frames else None,
        "col": None,
        "text": (frames[-1].line or "") if frames else "",
        "trace": "".join(te.format()),
    }


def _bb_prepare(files):
    os.chdir("/home/pyodide")
    shutil.rmtree(_WORK, ignore_errors=True)
    os.makedirs(_WORK, exist_ok=True)
    os.chdir(_WORK)
    for name, text in files.items():
        with open(name, "w", encoding="utf-8") as f:
            f.write(text)


def _bb_collect():
    out = {}
    for name in sorted(os.listdir(".")):
        if os.path.isfile(name):
            try:
                with open(name, encoding="utf-8", errors="replace") as f:
                    out[name] = f.read()
            except OSError:
                pass
    return out


def _bb_run(code, stdin_text, files_json):
    _bb_prepare(json.loads(files_json))
    linecache.cache["main.py"] = (len(code), None, code.splitlines(True), "main.py")
    sys.stdin = _BBStdin(stdin_text)
    builtins.input = _bb_input
    result = {"exit": 0, "error": None}
    try:
        compiled = compile(code, "main.py", "exec")
    except SyntaxError as e:
        result["error"] = _bb_syntax(e)
        result["exit"] = 1
        result["files"] = {}
        return json.dumps(result)
    scope = {"__name__": "__main__", "__builtins__": builtins, "__file__": "main.py"}
    try:
        exec(compiled, scope)
    except SystemExit as e:
        if isinstance(e.code, int):
            result["exit"] = e.code
        elif e.code is not None:
            print(e.code, file=sys.stderr)
            result["exit"] = 1
    except BaseException as e:  # noqa: BLE001 - report everything to the student
        result["error"] = _bb_exception(e)
        result["exit"] = 1
    finally:
        try:
            sys.stdout.flush()
            sys.stderr.flush()
        except Exception:  # noqa: BLE001
            pass
    result["files"] = _bb_collect()
    return json.dumps(result)


def _bb_check(code):
    try:
        compile(code, "main.py", "exec")
        return "null"
    except SyntaxError as e:
        return json.dumps(_bb_syntax(e))
