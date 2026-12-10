# CSV Report Generator

## What it does
Reads a sales CSV, validates required fields, calculates revenue, and exports a readable summary.

## Run
```bash
python -m pip install -r requirements.txt
python report.py sample_sales.csv --output sales_summary.txt
```

Required CSV columns: `date`, `product`, `quantity`, `unit_price`.

## Good demo
Run the sample file, open `sales_summary.txt`, then show how the script reports missing columns or skips invalid numeric rows.

## Possible client adaptation
Monthly sales exports, product performance summaries, recurring operations reports, or clean CSV handoffs.
