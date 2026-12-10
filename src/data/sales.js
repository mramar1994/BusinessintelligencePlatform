export const salesDataset = {
  id: "sales",
  name: "Sales",
  fields: [
    { name: "region", type: "dimension" },
    { name: "category", type: "dimension" },
    { name: "month", type: "dimension" },
    { name: "revenue", type: "measure" },
    { name: "units", type: "measure" }
  ],
  rows: [
    { region: "North", category: "Mobiles", month: "Jan", revenue: 42000, units: 120 },
    { region: "North", category: "Laptops", month: "Jan", revenue: 61000, units: 40 },
    { region: "South", category: "Mobiles", month: "Jan", revenue: 38000, units: 110 },
    { region: "South", category: "Laptops", month: "Jan", revenue: 52000, units: 30 },
    { region: "East",  category: "Mobiles", month: "Jan", revenue: 29000, units: 90 },
    { region: "East",  category: "Laptops", month: "Jan", revenue: 47000, units: 25 },
    { region: "West",  category: "Mobiles", month: "Jan", revenue: 51000, units: 140 },
    { region: "West",  category: "Laptops", month: "Jan", revenue: 68000, units: 45 },
    { region: "North", category: "Mobiles", month: "Feb", revenue: 45000, units: 130 },
    { region: "South", category: "Laptops", month: "Feb", revenue: 55000, units: 32 },
    { region: "East",  category: "Mobiles", month: "Feb", revenue: 31000, units: 95 },
    { region: "West",  category: "Laptops", month: "Feb", revenue: 71000, units: 48 }
  ]
};
