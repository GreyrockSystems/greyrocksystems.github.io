// Public module descriptions and industry recommendations from the Greyrock 3.0 catalog.
const greyrockCatalog = {
  "modules": {
    "suppliers": {
      "name": "Suppliers",
      "desc": "Vendor directory, pricing and delivery notes.",
      "needs": []
    },
    "inventory": {
      "name": "Inventory",
      "desc": "Stock by SKU, lot and storage location. Track receipts, issues and reorder points.",
      "needs": []
    },
    "orders": {
      "name": "Purchase orders",
      "desc": "Approve an order and receive partial deliveries into a linked stock record.",
      "needs": [
        "inventory",
        "suppliers"
      ]
    },
    "payables": {
      "name": "Vendor bills",
      "desc": "Track approved vendor invoices, due dates and payments.",
      "needs": [
        "suppliers"
      ]
    },
    "expenses": {
      "name": "Expenses",
      "desc": "Submit categorized expenses for owner review.",
      "needs": []
    },
    "employees": {
      "name": "Employees",
      "desc": "Work contacts, departments and positions. Exclude sensitive HR data.",
      "needs": []
    },
    "shifts": {
      "name": "Shifts",
      "desc": "Schedule staff and validate overlapping shift assignments.",
      "needs": [
        "employees"
      ]
    },
    "leave": {
      "name": "Time off",
      "desc": "Review leave requests and date ranges.",
      "needs": [
        "employees"
      ]
    },
    "time": {
      "name": "Timesheets",
      "desc": "Record hours by day and project for review.",
      "needs": [
        "employees"
      ]
    },
    "projects": {
      "name": "Projects",
      "desc": "Track milestones, budgets, deadlines and progress.",
      "needs": []
    },
    "tasks": {
      "name": "Tasks",
      "desc": "Assign work and track deadlines, priorities and dependencies.",
      "needs": []
    },
    "assets": {
      "name": "Assets",
      "desc": "Track assignments, inspection and maintenance history.",
      "needs": []
    },
    "tickets": {
      "name": "Service requests",
      "desc": "Route and resolve internal or customer requests.",
      "needs": []
    },
    "contacts": {
      "name": "Relationships",
      "desc": "Follow up on contacts and sales opportunities.",
      "needs": []
    },
    "sales": {
      "name": "Sales",
      "desc": "Monitor pipeline value and sales by rep, product or service.",
      "needs": []
    },
    "quotes": {
      "name": "Quotations",
      "desc": "Approve and convert a single-line estimate into a sales invoice.",
      "needs": []
    },
    "contracts": {
      "name": "Contracts",
      "desc": "Review agreements and plan renewals.",
      "needs": []
    },
    "consents": {
      "name": "Authorizations",
      "desc": "Document business approvals, scope, expiry and evidence references.",
      "needs": []
    }
  },
  "presets": {
    "general": {
      "name": "General small business",
      "field": "Branch",
      "modules": [
        "tasks",
        "expenses",
        "projects",
        "contacts",
        "tickets"
      ]
    },
    "medical": {
      "name": "Medical office administration",
      "field": "Office wing",
      "modules": [
        "tasks",
        "expenses",
        "inventory",
        "orders",
        "payables",
        "assets",
        "contracts",
        "suppliers"
      ]
    },
    "dental": {
      "name": "Dental office administration",
      "field": "Supply zone",
      "modules": [
        "tasks",
        "expenses",
        "inventory",
        "orders",
        "assets",
        "shifts",
        "suppliers",
        "employees"
      ]
    },
    "veterinary": {
      "name": "Veterinary office administration",
      "field": "Location code",
      "modules": [
        "tasks",
        "expenses",
        "inventory",
        "orders",
        "shifts",
        "assets",
        "suppliers",
        "employees"
      ]
    },
    "construction": {
      "name": "Construction",
      "field": "Site permit",
      "modules": [
        "tasks",
        "expenses",
        "projects",
        "assets",
        "orders",
        "time",
        "quotes",
        "contracts",
        "inventory",
        "suppliers",
        "employees"
      ]
    },
    "contractor": {
      "name": "Contractors",
      "field": "Job site",
      "modules": [
        "tasks",
        "expenses",
        "quotes",
        "projects",
        "time",
        "assets",
        "employees"
      ]
    },
    "retail": {
      "name": "Retail",
      "field": "Aisle",
      "modules": [
        "tasks",
        "expenses",
        "inventory",
        "orders",
        "sales",
        "shifts",
        "suppliers",
        "employees"
      ]
    },
    "ecommerce": {
      "name": "E-commerce",
      "field": "Channel",
      "modules": [
        "tasks",
        "expenses",
        "sales",
        "inventory",
        "orders",
        "tickets",
        "suppliers"
      ]
    },
    "warehouse": {
      "name": "Warehousing",
      "field": "Bay",
      "modules": [
        "tasks",
        "expenses",
        "inventory",
        "orders",
        "assets",
        "shifts",
        "suppliers",
        "employees"
      ]
    },
    "logistics": {
      "name": "Logistics",
      "field": "Route",
      "modules": [
        "tasks",
        "expenses",
        "assets",
        "shifts",
        "tickets",
        "contracts",
        "employees"
      ]
    },
    "trucking": {
      "name": "Trucking",
      "field": "Fleet code",
      "modules": [
        "tasks",
        "expenses",
        "assets",
        "time",
        "contracts",
        "tickets",
        "employees"
      ]
    },
    "manufacturing": {
      "name": "Manufacturing",
      "field": "Line",
      "modules": [
        "tasks",
        "expenses",
        "orders",
        "projects",
        "assets",
        "shifts",
        "inventory",
        "suppliers",
        "employees"
      ]
    },
    "automotive": {
      "name": "Automotive repair",
      "field": "Service bay",
      "modules": [
        "tasks",
        "expenses",
        "quotes",
        "inventory",
        "orders",
        "assets",
        "tickets",
        "suppliers"
      ]
    },
    "dealership": {
      "name": "Dealerships",
      "field": "Stock tag",
      "modules": [
        "tasks",
        "expenses",
        "sales",
        "contacts",
        "inventory",
        "contracts"
      ]
    },
    "restaurant": {
      "name": "Restaurants",
      "field": "Station",
      "modules": [
        "tasks",
        "expenses",
        "inventory",
        "shifts",
        "orders",
        "payables",
        "employees",
        "suppliers"
      ]
    },
    "hospitality": {
      "name": "Hospitality",
      "field": "Service area",
      "modules": [
        "tasks",
        "expenses",
        "shifts",
        "tickets",
        "assets",
        "contracts",
        "employees"
      ]
    },
    "hotel": {
      "name": "Hotels",
      "field": "Floor",
      "modules": [
        "tasks",
        "expenses",
        "tickets",
        "shifts",
        "assets",
        "inventory",
        "employees"
      ]
    },
    "realestate": {
      "name": "Real estate",
      "field": "Listing area",
      "modules": [
        "tasks",
        "expenses",
        "contacts",
        "sales",
        "contracts",
        "projects"
      ]
    },
    "property": {
      "name": "Property management",
      "field": "Building",
      "modules": [
        "tasks",
        "expenses",
        "tickets",
        "assets",
        "contracts",
        "suppliers"
      ]
    },
    "accounting": {
      "name": "Accounting firms",
      "field": "Review cycle",
      "modules": [
        "tasks",
        "expenses",
        "projects",
        "time",
        "contracts",
        "consents",
        "employees"
      ]
    },
    "professional": {
      "name": "Professional services",
      "field": "Practice area",
      "modules": [
        "tasks",
        "expenses",
        "projects",
        "time",
        "quotes",
        "contacts",
        "employees"
      ]
    },
    "cleaning": {
      "name": "Cleaning services",
      "field": "Site",
      "modules": [
        "tasks",
        "expenses",
        "shifts",
        "inventory",
        "quotes",
        "tickets",
        "employees"
      ]
    },
    "landscaping": {
      "name": "Landscaping",
      "field": "Lot",
      "modules": [
        "tasks",
        "expenses",
        "projects",
        "assets",
        "shifts",
        "quotes",
        "employees"
      ]
    },
    "security": {
      "name": "Security services",
      "field": "Post code",
      "modules": [
        "tasks",
        "expenses",
        "shifts",
        "time",
        "assets",
        "contracts",
        "employees"
      ]
    },
    "agriculture": {
      "name": "Agriculture",
      "field": "Field block",
      "modules": [
        "tasks",
        "expenses",
        "inventory",
        "assets",
        "orders",
        "projects",
        "suppliers"
      ]
    },
    "ranch": {
      "name": "Ranches and farms",
      "field": "Pasture code",
      "modules": [
        "tasks",
        "expenses",
        "assets",
        "inventory",
        "orders",
        "time",
        "suppliers",
        "employees"
      ]
    },
    "nonprofit": {
      "name": "Nonprofit",
      "field": "Program code",
      "modules": [
        "tasks",
        "expenses",
        "projects",
        "contacts",
        "consents",
        "contracts"
      ]
    },
    "education": {
      "name": "Education administration",
      "field": "Building code",
      "modules": [
        "tasks",
        "expenses",
        "assets",
        "inventory",
        "orders",
        "shifts",
        "suppliers",
        "employees"
      ]
    },
    "tech": {
      "name": "Technology companies",
      "field": "Team",
      "modules": [
        "tasks",
        "expenses",
        "tickets",
        "projects",
        "contracts",
        "time",
        "employees"
      ]
    },
    "agency": {
      "name": "Freelancers and agencies",
      "field": "Campaign code",
      "modules": [
        "tasks",
        "expenses",
        "projects",
        "time",
        "quotes",
        "sales",
        "contacts",
        "employees"
      ]
    }
  }
};
