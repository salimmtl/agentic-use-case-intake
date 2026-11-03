# Value estimation rubric

Rubric version: **2026.11-v2**. Use it in the assessment to estimate the **annual value** of an agentic use
case and to set the **value score**. Amounts are in the environment's base currency.

Estimates are **indicative planning figures, not a business case**. Always say so. The CoE validates
the value during review (*Validated Annual Value*).

## Inputs (from the interview)

| Input | Field | Notes |
|---|---|---|
| Value drivers (pick all that apply) | `sams_valuedrivers` | Time saved · Cost reduction · Revenue growth · Risk / compliance · Customer experience · Employee experience |
| Hours saved per month, across **all** users | `sams_hourssavedpermonth` | Optional. If the user gives a per-person or per-item figure, do the arithmetic and show it, e.g. 400 invoices × 20 min = 133 h/month |
| Annual cost savings range | `sams_costsavingsband` | Optional, rough range |
| Annual revenue impact range | `sams_revenueimpactband` | Optional, rough range |

Ranges (`sams_annualvalueband`) and the **midpoint** used in calculations:

| Range | Value | Midpoint |
|---|---|---|
| Under 10,000 | 726410000 | 5,000 |
| 10,000 to 50,000 | 726410001 | 30,000 |
| 50,000 to 250,000 | 726410002 | 150,000 |
| 250,000 to 1 million | 726410003 | 600,000 |
| Over 1 million | 726410004 | 1,500,000 |
| Not sure | 726410005 | 0 |

## Formula

```
estimated annual value = hours saved per month × 12 × blended hourly cost
                       + midpoint(annual cost savings range)
                       + midpoint(annual revenue impact range)
```

- **Blended hourly cost** is a planning value of **50 per hour** (fully loaded cost). State it as an
  assumption in the value notes. Customers can change it in this file.
- **Don't double count.** If the user's cost savings *is* the value of the time saved (for example
  "it saves about 40k a year in staff time"), use the larger of the two, not both.
- Round to the nearest 1,000. Write **0** when nothing quantifiable was given, and rely on the
  qualitative drivers.

## Value score (1–5)

| Estimated annual value | Score |
|---|---|
| Under 10,000 | 1 |
| 10,000 to 50,000 | 2 |
| 50,000 to 250,000 | 3 |
| 250,000 to 1 million | 4 |
| Over 1 million | 5 |

- **No quantified value** (no hours, both ranges "Not sure"): fall back to reach and frequency.
  1 = few users occasionally · 3 = hundreds of users weekly · 5 = thousands of users daily.
- **Qualitative uplift (+1, maximum 5)**: Risk / compliance is a driver *and* the data is regulated or
  financial, or Customer experience is a driver *and* the audience is external with 500+ users. Say why
  in the value notes.
- **Priority score** = value score × feasibility score (1–25).

## Value confidence (`sams_valueconfidence`)

- **High**: hours or amounts were given *with a basis* (volumes × time per item, known costs).
- **Medium**: rough guesses or ranges without a basis.
- **Low**: mostly "Not sure", or qualitative drivers only.

## Value notes (`sams_valuenotes`)

2–4 short bullets:
1. The arithmetic, e.g. "133 h/month × 12 × 50 ≈ 80,000 time value + 30,000 cost savings ≈ 110,000/year".
2. The assumptions (blended hourly cost, what the ranges cover).
3. Qualitative benefits that aren't quantified (risk, customer or employee experience).
4. Always end with: "Indicative estimate. To be validated by the CoE."

## Worked examples

1. Invoice exceptions: 25 analysts, about 120 h/month saved, cost savings "Not sure", Time saved +
   Cost reduction → 120 × 12 × 50 = 72,000 → **72,000/year**, score **3**, confidence Medium.
2. Public website FAQ: Customer experience + Cost reduction, call deflection savings "50,000 to 250,000",
   external audience with more than 5,000 users → 150,000 → score 3, +1 uplift (customer experience,
   external at scale) → **4**.
3. HR policy Q&A: Employee experience only, everything "Not sure", 2,000 employees weekly → 0 quantified
   → fallback on reach and frequency → score **3**, confidence Low.
