# Google Sheets & Apps Script Schema Reference (`Master_Code.gs`)

`Master_Code.gs` manages all 7 learning units in a single Google Spreadsheet with 7 auto-created tabs.

## Key Functions in `Master_Code.gs`

- `doGet(e)`: Health check or duplicate check (`?action=check&unit=N&studentId=ID`).
- `doPost(e)`: Uses `LockService.getScriptLock()`, resolves `unit` via `detectUnit(data)` (prioritizing explicit `data.unit`), checks column C (`Student ID`) for duplicates, appends the row, and formats the score cell with `.setNumberFormat("0")`.
- `getOrCreateUnitSheet(ss, unitNum)`: Creates the unit tab if missing, and auto-syncs Row 1 headers if `sheet.getLastColumn() < cfg.headers.length`.
- `setupAllUnitHeaders()`: Teacher 1-click function in Apps Script editor to create/repair headers across all 7 tabs without deleting student data.
- `parseNumericScore(val)`: Strips non-numeric text (e.g., `"4 / 5"` -> `4`) so scores are always stored as pure numbers.

## Unit Tab Schemas

| Unit | Sheet Tab Name | Total Cols | Score Col (1-based) | Columns (After A: Timestamp, B: Name, C: Student ID, D: Group) |
| :---: | :--- | :---: | :---: | :--- |
| **1** | `Unit 1 - Switching Devices` | 7 | Col 6 (F) | E: Activity, F: Quiz Score, G: Status / Note |
| **2** | `Unit 2 - Controlled Rectifiers` | 10 | Col 9 (I) | E: Circuit Topology, F: Firing Angle α, G: V_dc (V), H: I_dc (A), I: Quiz Score, J: Status / Note |
| **3** | `Unit 3 - DC-DC Converters` | 14 | Col 13 (M) | E: Topology, F: Duty Cycle (%), G: f_sw (kHz), H: L (µH), I: Mode, J: V_out (V), K: I_out (A), L: Efficiency (%), M: Quiz Score, N: Status |
| **4** | `Unit 4 - Inverters` | 14 | Col 13 (M) | E: Topology, F: m_a, G: f_out (Hz), H: f_sw (kHz), I: Dead-Time (µs), J: V_rms (V), K: I_rms (A), L: THD (%), M: Quiz Score, N: Status |
| **5** | `Unit 5 - UPS & Emergency` | 13 | Col 12 (L) | E: Topology, F: Transfer Time (ms), G: Load Power (W), H: Battery (Ah), I: Backup Time (min), J: Charge Stage, K: Emergency Lamp, L: Quiz Score, M: Status |
| **6** | `Unit 6 - Motor Drive & VFD` | 15 | Col 14 (N) | E: Control Mode, F: Set Freq (Hz), G: Target RPM, H: Actual RPM, I: Motor Current (A), J: Torque (Nm), K: V/f Ratio, L: Acc/Dec (s), M: Fault Status, N: Quiz Score, O: Status |
| **7** | `Unit 7 - PLC & Maintenance` | 14 | Col 13 (M) | E: Modbus Command, F: Set Freq (Hz), G: RPM & Current, H: LOTO Status, I: DC Bus Discharge (V), J: Thermoscan Temp (°C), K: Hotspot ΔT / NETA, L: Fault Diagnosis, M: Quiz Score, N: Status |

## Deployment Reminder for Teachers

Whenever `Master_Code.gs` is updated:
1. Paste into Google Sheets -> **Extensions > Apps Script**.
2. Run `setupAllUnitHeaders` once to sync headers on existing tabs.
3. Click **Deploy > Manage deployments > Edit (pencil) > New version > Deploy**.
