import json
from pathlib import Path

data = json.loads(Path(".tmp/calendars.json").read_text(encoding="utf-8"))


def esc(s: str) -> str:
    return s.replace("\\", "\\\\").replace("'", "\\'")


def to_ts(name: str, rows: list[dict]) -> str:
    lines = [f"export const {name} = ["]
    for r in rows:
        hol = "true" if r["holiday"] else "false"
        hi = "true" if r["highlight"] else "false"
        lines.append(
            "  {"
            f" date: '{r['date']}',"
            f" event: '{esc(r['event'])}',"
            f" workingDay: '{esc(r['workingDay'])}',"
            f" holiday: {hol},"
            f" highlight: {hi}"
            " },"
        )
    lines.append("] satisfies AcademicCalendarRow[];")
    return "\n".join(lines)


header = """export type AcademicCalendarRow = {
  date: string;
  event: string;
  workingDay: string;
  holiday?: boolean;
  highlight?: boolean;
};

"""

out = (
    header
    + to_ts("firstYearCsBmRows", data["firstYear"])
    + "\n\n"
    + to_ts("secondYearCsRows", data["secondYear"])
    + "\n"
)

Path("src/lib/academic-calendar-rows.ts").write_text(out, encoding="utf-8")
print("wrote src/lib/academic-calendar-rows.ts")
