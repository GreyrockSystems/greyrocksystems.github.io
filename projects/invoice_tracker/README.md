# Invoice & Payment Tracker

## What it does
Reads invoice records, validates dates and amounts, summarizes paid/unpaid invoices, and lists overdue items for follow-up.

## Run
```bash
python track_invoices.py sample_invoices.csv --as-of 2026-12-10 --output invoice_report.txt
```

Required columns: `invoice_id`, `client`, `due_date`, `amount`, `status`.

## Good demo
Use the fixed `--as-of` date to make the demonstration repeatable. Show overdue invoice follow-up output and malformed date validation.

## Client adaptation
Could be adapted to a client's exported invoice file. It is not an accounting system and does not send payment reminders or connect to a bank.
