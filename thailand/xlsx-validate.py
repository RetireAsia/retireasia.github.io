from pathlib import Path
from openpyxl import load_workbook

path = Path("/tmp/retireasia-thailand-forecast.xlsx")
assert path.is_file(), "Browser acceptance did not provide the XLSX fixture"

book = load_workbook(path, read_only=False, data_only=False)
assert book.sheetnames == ["Forecast"], f"Unexpected sheets: {book.sheetnames}"
sheet = book["Forecast"]
rows = list(sheet.iter_rows(values_only=True))
assert len(rows) >= 2, "Forecast must contain a header and at least one data row"
assert rows[0] == (
    "Age",
    "Pillar 1 employment / provident scenario (THB)",
    "Pillar 2 cash and bank (THB)",
    "Pillar 3 investments (THB)",
    "Combined wealth (THB)",
    "Combined wealth in today’s money (THB)",
), f"Unexpected forecast headers: {rows[0]}"
assert len(rows[1]) == 6
assert isinstance(rows[1][0], (int, float)), "Age must be a numeric cell"
assert all(isinstance(value, (int, float)) for value in rows[1][1:]), "Forecast balances must be numeric cells"
assert sheet.freeze_panes == "A2", f"Expected frozen header row at A2, got {sheet.freeze_panes}"
assert sheet.auto_filter.ref, "Forecast worksheet should have an auto-filter range"
assert sheet.max_row == len(rows)
book.close()
print(f"Independent XLSX parser passed: {len(rows)-1} forecast rows, 6 columns, frozen header and filter.")
