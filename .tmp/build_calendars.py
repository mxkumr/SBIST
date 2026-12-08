from datetime import date, timedelta
from pathlib import Path
import json

def dname(d: date) -> str:
    return d.strftime("%A")

def fmt(d: date) -> str:
    return d.strftime("%d-%b-%y")

def is_sat_holiday(d: date):
    if d.weekday() != 5:
        return False, None
    sats = []
    cur = date(d.year, d.month, 1)
    while cur.month == d.month:
        if cur.weekday() == 5:
            sats.append(cur)
        cur += timedelta(days=1)
    idx = sats.index(d) + 1
    return idx in (1, 3), idx

HOLIDAYS = {
    date(2026, 9, 14): "Vinayakar Chathurthi",
    date(2026, 10, 2): "Gandhi Jayanthi",
    date(2026, 10, 19): "Ayutha Pooja",
    date(2026, 10, 20): "Vijaya Dasami",
    date(2026, 11, 8): "Deepavali",
    date(2026, 11, 9): "Holiday",
    date(2026, 12, 25): "Christmas",
    date(2027, 1, 1): "New Year",
    date(2027, 1, 15): "Pongal",
    date(2027, 1, 16): "Uzhavar Thirunal",
    date(2027, 1, 22): "Thai Poosam",
    date(2027, 1, 26): "Republic Day",
}

# event -> (eventText, workingOverride, highlight)
# workingOverride:
#   "Induction Programme" | "TPC" | "Training and Placement class (TPC)" | "Exam" | "1" | None
FY_EVENTS = {
    date(2026, 9, 7): ("Monday Reopening for First year.", "Induction Programme", True),
    date(2026, 9, 8): ("Tuesday", "Induction Programme", True),
    date(2026, 9, 9): ("Wednesday", "Induction Programme", True),
    date(2026, 9, 10): ("Thursday", "Induction Programme", True),
    date(2026, 9, 11): ("Friday", "Induction Programme", True),
    date(2026, 9, 15): ("Tuesday Commencement of First year class.", "1", True),
    date(2026, 10, 5): ("Monday", "Training and Placement class (TPC)", False),
    date(2026, 10, 6): ("Tuesday", "TPC", False),
    date(2026, 10, 7): ("Wednesday", "TPC", False),
    date(2026, 10, 8): ("Thursday", "TPC", False),
    date(2026, 10, 9): ("Friday", "TPC", False),
    date(2026, 10, 10): ("Saturday", "Training and Placement class (TPC)", False),
    date(2026, 10, 13): ("Tuesday Completion of unit-I", None, False),
    date(2026, 11, 4): ("Wednesday Completion of unit-II", None, False),
    date(2026, 11, 16): ("Monday — CAT1", None, True),
    date(2026, 11, 17): ("Tuesday — CAT1", None, True),
    date(2026, 11, 18): ("Wednesday — CAT1", None, True),
    date(2026, 11, 19): ("Thursday — CAT1", None, True),
    date(2026, 11, 20): ("Friday — CAT1", None, True),
    date(2026, 11, 23): ("Monday — CAT1", None, True),
    date(2026, 11, 26): ("Thursday Completion of unit-III", None, False),
    date(2026, 12, 16): ("Wednesday Completion of unit-IV", None, False),
    date(2027, 1, 6): ("Wednesday Completion of unit-V", None, False),
    date(2027, 1, 7): ("Thursday — CAT2", None, True),
    date(2027, 1, 8): ("Friday — CAT2", None, True),
    date(2027, 1, 9): ("Saturday — CAT2", None, True),
    date(2027, 1, 11): ("Monday — CAT2", None, True),
    date(2027, 1, 12): ("Tuesday — CAT2", None, True),
    date(2027, 1, 13): ("Wednesday — CAT2", None, True),
    date(2027, 1, 14): ("Thursday — CAT2", None, True),
    date(2027, 1, 18): ("Monday — LAST WORKING DAY", None, True),
    date(2027, 1, 19): ("Tuesday — Commencement of End Semester Practical Examination", "Exam", True),
    date(2027, 1, 20): ("Wednesday — End Semester Practical Examination", "Exam", False),
    date(2027, 1, 21): ("Thursday — End Semester Practical Examination", "Exam", False),
    date(2027, 1, 23): ("Saturday — End Semester Practical Examination end", "Exam", True),
    date(2027, 1, 25): ("Monday — Commencement of End Semester Theory Examination", "Exam", True),
    date(2027, 1, 27): ("Wednesday — End Semester Theory Examination", "Exam", False),
    date(2027, 1, 28): ("Thursday — End Semester Theory Examination", "Exam", False),
    date(2027, 1, 29): ("Friday — End Semester Theory Examination", "Exam", False),
    date(2027, 1, 30): ("Saturday — End Semester Theory Examination", "Exam", False),
    date(2027, 2, 1): ("Monday — End Semester Theory Examination", "Exam", False),
    date(2027, 2, 2): ("Tuesday — End Semester Theory Examination", "Exam", False),
    date(2027, 2, 3): ("Wednesday — End Semester Theory Examination", "Exam", False),
    date(2027, 2, 4): ("Thursday — End Semester Theory Examination", "Exam", False),
    date(2027, 2, 5): ("Friday — End Semester Theory Examination End", "Exam", True),
}

SY_EVENTS = {
    date(2026, 9, 17): ("Thursday Commencement of Second year class.", "1", True),
    date(2026, 10, 5): ("Monday", "Training and Placement class (TPC)", False),
    date(2026, 10, 6): ("Tuesday", "TPC", False),
    date(2026, 10, 7): ("Wednesday", "TPC", False),
    date(2026, 10, 8): ("Thursday", "TPC", False),
    date(2026, 10, 9): ("Friday", "TPC", False),
    date(2026, 10, 10): ("Saturday", "Training and Placement class (TPC)", False),
    date(2026, 10, 15): ("Thursday Completion of unit-I", None, False),
    date(2026, 11, 3): ("Tuesday Completion of unit-II", None, False),
    date(2026, 11, 16): ("Monday — CAT1", None, True),
    date(2026, 11, 17): ("Tuesday — CAT1", None, True),
    date(2026, 11, 18): ("Wednesday — CAT1", None, True),
    date(2026, 11, 19): ("Thursday — CAT1", None, True),
    date(2026, 11, 20): ("Friday — CAT1", None, True),
    date(2026, 11, 23): ("Monday — CAT1", None, True),
    date(2026, 11, 25): ("Wednesday Completion of unit-III", None, False),
    date(2026, 12, 14): ("Monday Completion of unit-IV", None, False),
    date(2027, 1, 6): ("Wednesday Completion of unit-V", None, False),
    date(2027, 1, 7): ("Thursday — CAT2", None, True),
    date(2027, 1, 8): ("Friday — CAT2", None, True),
    date(2027, 1, 9): ("Saturday — CAT2", None, True),
    date(2027, 1, 11): ("Monday — CAT2", None, True),
    date(2027, 1, 12): ("Tuesday — CAT2", None, True),
    date(2027, 1, 13): ("Wednesday — CAT2", None, True),
    date(2027, 1, 14): ("Thursday — LAST WORKING DAY", None, True),
    date(2027, 1, 18): ("Monday — Commencement of End Semester Practical Examination", "Exam", True),
    date(2027, 1, 19): ("Tuesday — End Semester Practical Examination", "Exam", False),
    date(2027, 1, 20): ("Wednesday — End Semester Practical Examination", "Exam", False),
    date(2027, 1, 21): ("Thursday — End Semester Practical Examination End", "Exam", True),
    date(2027, 1, 23): ("Saturday", None, False),
    date(2027, 1, 25): ("Monday — Commencement of End Semester Theory Examination", "Exam", True),
    date(2027, 1, 27): ("Wednesday — End Semester Theory Examination", "Exam", False),
    date(2027, 1, 28): ("Thursday — End Semester Theory Examination", "Exam", False),
    date(2027, 1, 29): ("Friday — End Semester Theory Examination", "Exam", False),
    date(2027, 1, 30): ("Saturday — End Semester Theory Examination", "Exam", False),
    date(2027, 2, 1): ("Monday — End Semester Theory Examination", "Exam", False),
    date(2027, 2, 2): ("Tuesday — End Semester Theory Examination", "Exam", False),
    date(2027, 2, 3): ("Wednesday — End Semester Theory Examination", "Exam", False),
    date(2027, 2, 4): ("Thursday — End Semester Theory Examination", "Exam", False),
    date(2027, 2, 5): ("Friday — End Semester Theory Examination End", "Exam", True),
}


def build(start: date, end: date, events: dict):
    rows = []
    working = 0
    d = start
    while d <= end:
        sat_hol, sat_idx = is_sat_holiday(d)
        hol = HOLIDAYS.get(d)
        ev = events.get(d)

        if d.weekday() == 6:
            rows.append(
                {
                    "date": fmt(d),
                    "event": "Sunday",
                    "workingDay": "Holiday",
                    "holiday": True,
                    "highlight": False,
                }
            )
        elif hol:
            rows.append(
                {
                    "date": fmt(d),
                    "event": f"{dname(d)} ({hol})",
                    "workingDay": "Holiday",
                    "holiday": True,
                    "highlight": False,
                }
            )
        elif sat_hol:
            sat_label = "I" if sat_idx == 1 else "III"
            rows.append(
                {
                    "date": fmt(d),
                    "event": f"Saturday - {sat_label}",
                    "workingDay": "Holiday",
                    "holiday": True,
                    "highlight": False,
                }
            )
        elif ev:
            et, wo, highlight = ev
            if wo == "Induction Programme":
                wd = "Induction Programme"
            elif wo in ("Training and Placement class (TPC)", "TPC"):
                wd = wo
            elif wo == "Exam":
                working += 1
                wd = str(working)
            elif wo == "1":
                working = 1
                wd = "1"
            else:
                working += 1
                wd = str(working)
            rows.append(
                {
                    "date": fmt(d),
                    "event": et,
                    "workingDay": wd,
                    "holiday": False,
                    "highlight": highlight,
                }
            )
        else:
            working += 1
            evlabel = "Saturday" if d.weekday() == 5 else dname(d)
            rows.append(
                {
                    "date": fmt(d),
                    "event": evlabel,
                    "workingDay": str(working),
                    "holiday": False,
                    "highlight": False,
                }
            )
        d += timedelta(days=1)
    return rows, working


fy, fy_w = build(date(2026, 9, 7), date(2027, 2, 5), FY_EVENTS)
sy, sy_w = build(date(2026, 9, 17), date(2027, 2, 5), SY_EVENTS)

print("FY rows", len(fy), "working", fy_w)
print("SY rows", len(sy), "working", sy_w)

checks = [
    ("FY", fy, ["15-Sep-26", "01-Oct-26", "13-Oct-26", "26-Oct-26", "04-Nov-26", "16-Nov-26", "23-Nov-26", "21-Dec-26", "18-Jan-27"]),
    ("SY", sy, ["17-Sep-26", "01-Oct-26", "12-Oct-26", "15-Oct-26", "03-Nov-26", "16-Nov-26", "23-Nov-26", "14-Dec-26", "14-Jan-27"]),
]
for label, rows, keys in checks:
    print("\n", label)
    index = {r["date"]: r for r in rows}
    for k in keys:
        r = index[k]
        print(k, r["workingDay"], "|", r["event"])

out = Path(".tmp/calendars.json")
out.write_text(json.dumps({"firstYear": fy, "secondYear": sy}, indent=2), encoding="utf-8")
print("wrote", out)
