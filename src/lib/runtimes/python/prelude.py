# Runs inside Pyodide before any student code. Defines how input(), files, figures
# and errors behave so the app can show a terminal-like transcript.
import base64
import builtins
import importlib
import io
import json
import linecache
import os
import re
import shutil
import struct
import sys
import traceback
import warnings

import js

_WORK = "/home/pyodide/work"
_LIB = "/home/pyodide/bb"
_WARNINGS = warnings.filters[:]
_PNG = b"\x89PNG\r\n\x1a\n"

# Matplotlib backend that hands every figure shown to the app, the way a notebook shows it
# below the cell. Written to a file so it is only imported by programs that draw.
_MPL_BACKEND = """
import base64, io, struct, sys

import js
from matplotlib.backend_bases import FigureManagerBase
from matplotlib.backends.backend_agg import FigureCanvasAgg

MAX = 20
DPI = 144
shown = 0


def show_all():
    global shown
    import matplotlib.pyplot as plt

    try:
        sys.stdout.flush()
    except Exception:
        pass
    for num in plt.get_fignums():
        if shown >= MAX:
            break
        fig = plt.figure(num)
        buf = io.BytesIO()
        fig.savefig(buf, format="png", dpi=DPI, bbox_inches="tight")
        data = buf.getvalue()
        width, height = struct.unpack(">II", data[16:24])
        js.bbFigure(base64.b64encode(data).decode("ascii"), width, height, "", 100 / DPI, title(fig))
        shown += 1
    plt.close("all")


def title(fig):
    sup = getattr(fig, "_suptitle", None)
    texts = [sup.get_text()] if sup is not None else []
    texts += [ax.get_title() for ax in fig.axes]
    texts += [t.get_text() for t in fig.texts]
    return next((t for t in texts if t and t.strip()), "")


class FigureManager(FigureManagerBase):
    @classmethod
    def pyplot_show(cls, *, block=None):
        show_all()


class FigureCanvas(FigureCanvasAgg):
    manager_class = FigureManager
"""

os.makedirs(_LIB, exist_ok=True)
with open(os.path.join(_LIB, "_bb_mpl.py"), "w", encoding="utf-8") as _f:
    _f.write(_MPL_BACKEND)
if _LIB not in sys.path:
    sys.path.append(_LIB)
os.environ["MPLBACKEND"] = "module://_bb_mpl"

# NumPy's documented print defaults, restored before every program.
_NUMPY_PRINT = {
    "precision": 8,
    "threshold": 1000,
    "edgeitems": 3,
    "linewidth": 75,
    "suppress": False,
    "nanstr": "nan",
    "infstr": "inf",
    "sign": "-",
    "floatmode": "maxprec",
    "formatter": None,
    "legacy": False,
}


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


# Libraries pandas imports by itself for some calls, so the program's import lines do not show
# them: rank correlations come from SciPy and .plot() draws with matplotlib.
_IMPLIED = [
    ("pandas", re.compile(r"\b(?:spearman|kendall)\b"), "scipy"),
    ("pandas", re.compile(r"\.(?:plot|plotting|hist|boxplot)\b"), "matplotlib"),
]


def _bb_imports(code):
    """Top-level modules a program uses, so the worker can fetch the libraries first."""
    try:
        from pyodide.code import find_imports

        names = find_imports(code)
    except SyntaxError:
        return "[]"
    for module, pattern, needed in _IMPLIED:
        if module in names and needed not in names and pattern.search(code):
            names.append(needed)
    return json.dumps(names)


def _bb_warm_plotnine():
    # The first plot plotnine draws takes seconds (themes, fonts, scales); later ones do not.
    import pandas as pd
    import matplotlib.pyplot as plt
    from plotnine import aes, geom_point, ggplot

    fig = (ggplot(pd.DataFrame({"x": [0, 1], "y": [0, 1]}), aes("x", "y")) + geom_point()).draw()
    fig.savefig(io.BytesIO(), format="png")
    plt.close(fig)


def _bb_pandas_display():
    # Plain Python counts as a terminal for pandas, which then cuts wide tables to fit 80
    # columns. Here, as with print() in a notebook, every column shows and long rows wrap.
    pd = sys.modules["pandas"]
    pd.reset_option("^display")
    pd.set_option("display.max_columns", 20)


# What to load ahead for each library a program uses: the first import of pandas or pyplot
# takes seconds that are not the program's, so it happens before its clock starts.
_WARM = {
    "numpy": ["numpy"],
    "pandas": ["pandas", _bb_pandas_display],
    "matplotlib": ["matplotlib.pyplot"],
    "plotnine": ["plotnine", _bb_warm_plotnine],
    "scipy": ["scipy"],
    "scipy.stats": ["scipy.stats"],
    "statsmodels": ["statsmodels.api"],
    "sklearn": ["sklearn"],
}

# Slow parts loaded ahead only when the code uses them: plotnine's regression lines come from
# statsmodels, and scipy.stats alone takes longer to import than all of pandas.
_WARM_WHEN = [
    ("plotnine", re.compile(r"\b(?:geom|stat)_smooth\b"), "statsmodels"),
    ("scipy", re.compile(r"\bstats\b"), "scipy.stats"),
    ("pandas", re.compile(r"\b(?:spearman|kendall)\b"), "scipy.stats"),
]

_WARMED = set()


def _bb_cold(imports_json, code):
    """The libraries a program uses that still have to be loaded ahead."""
    names = json.loads(imports_json)
    for module, pattern, part in _WARM_WHEN:
        if module in names and pattern.search(code):
            names.append(part)
    return json.dumps([n for n in dict.fromkeys(names) if n in _WARM and n not in _WARMED])


def _bb_warm(names_json):
    """Loads ahead the libraries _bb_cold named."""
    for name in json.loads(names_json):
        for step in _WARM[name]:
            try:
                if callable(step):
                    step()
                elif step not in sys.modules:
                    importlib.import_module(step)
            except Exception:  # noqa: BLE001 - the program itself will report it
                pass
        _WARMED.add(name)


def _bb_reset_libs():
    """Options and figures a program left behind must not leak into the next one."""
    warnings.filters[:] = _WARNINGS
    mods = sys.modules
    steps = []
    if "matplotlib.pyplot" in mods:
        steps.append(lambda: mods["matplotlib.pyplot"].close("all"))
        steps.append(lambda: mods["matplotlib"].rc_file_defaults())
    if "_bb_mpl" in mods:
        steps.append(lambda: setattr(mods["_bb_mpl"], "shown", 0))
    if "pandas" in mods:
        # Only how things print: other option groups have side effects (plotting backends).
        steps.append(_bb_pandas_display)
    if "numpy" in mods:
        steps.append(lambda: mods["numpy"].set_printoptions(**_NUMPY_PRINT))
    for step in steps:
        try:
            with warnings.catch_warnings():
                warnings.simplefilter("ignore")
                step()
        except Exception:  # noqa: BLE001 - a reset that fails must not stop the program
            pass


def _bb_show_leftover_figures():
    """Figures still open when the program ends are shown, as a notebook would."""
    plt = sys.modules.get("matplotlib.pyplot")
    if plt is not None and plt.get_fignums():
        import _bb_mpl

        _bb_mpl.show_all()


def _bb_send_png(data, name):
    width, height = struct.unpack(">II", data[16:24])
    js.bbFigure(base64.b64encode(data).decode("ascii"), width, height, name, 1)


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
        if not os.path.isfile(name):
            continue
        try:
            with open(name, "rb") as f:
                data = f.read()
        except OSError:
            continue
        if data.startswith(_PNG) and len(data) > 24:
            _bb_send_png(data, name)
        elif b"\x00" in data:
            out[name] = f"(archivo binario de {len(data)} bytes)"
        else:
            text = data.decode("utf-8", errors="replace")
            out[name] = text.replace("\r\n", "\n").replace("\r", "\n")
    return out


def _bb_run(code, stdin_text, files_json):
    _bb_reset_libs()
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
            _bb_show_leftover_figures()
        except Exception as e:  # noqa: BLE001 - a figure that cannot be drawn is an error too
            if result["error"] is None:
                result["error"] = _bb_exception(e)
                result["exit"] = 1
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
