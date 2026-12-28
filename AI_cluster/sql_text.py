"""Escape de literales para los archivos .sql/.txt que generan estos scripts."""


def sql_literal(value):
    text = "".join(c for c in str(value) if c >= " " or c == "\t")
    return text.replace("\\", "\\\\").replace("'", "\\'")
