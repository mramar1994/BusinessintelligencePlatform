# Plan

This file lists the modules planned on top of the current POC. The POC today has a drag and drop builder with a sample dataset, auto chart selection, bar and table rendering, and a chart type override. Everything below is what comes next.

## Modules to build

### 1. Filters module

A fourth shelf below rows, columns and values where the user drags a dimension and picks which values to include or exclude. Supports date range filters for the month field. Every chart and aggregation downstream re runs against the filtered rows. Filter pills show the current selection and open a small popover to edit it.

### 2. Dataset switcher

A dropdown at the top of the page to switch between two or three sample datasets like sales, orders and website visits. Each dataset brings its own fields into the sidebar. All shelves reset when the dataset changes. Lays the groundwork for the real data source connection layer that comes later.

### 3. Expanded chart types

The picker today has bar, line, table and auto, but only bar and table actually render. Add:

- Line for time series with one dimension on time and one measure
- Stacked bar for two dimensions plus one measure
- Pie for one dimension plus one measure where values sum to a whole
- Scatter for two measures
- Heatmap for two dimensions plus one measure

The auto picker is extended with rules for each new shape.

### 4. Sort and top N

Each pill on a shelf gets a small menu with sort ascending, sort descending, keep top five, keep top ten and keep top twenty. The aggregation result is ordered and trimmed before rendering. Sort order survives when the user switches chart type.

### 5. Calculated field

A small text box in the sidebar where the user types an expression like `revenue / units` and gives it a name like `avg_price`. The expression is parsed into an abstract tree, validated against existing fields, and added to the field list as a new measure. Start with plus, minus, multiply and divide between numeric fields. Later add if, coalesce and date arithmetic.

### 6. Generated SQL preview panel

A collapsible panel next to the chart that shows the SQL the drag and drop choices would translate to. For a real database this becomes the executed query. For the POC it is a readable string generated from the state object. Teaches the user what the tool is doing underneath and gives us a head start on the real query engine.

### 7. Save and load views

Save the current shelves, filters, chart type and dataset into local storage under a name the user picks. A dropdown at the top lists saved views and lets the user switch between them or delete one. First taste of the dashboard experience without building the full grid yet.

### 8. Dashboard grid

A second page where the user drops multiple saved views onto a grid and resizes each tile. The grid is twelve columns wide. Clicking a bar in one tile filters the other tiles on the same page by the clicked dimension value. A global date range filter at the top applies to every tile that has a time column. The full layout, filter state and parameter values survive a browser refresh.

### 9. Number and date formatting

A small format panel in the chart header lets the user pick currency, percentage or plain number for each measure, and short or long format for the month dimension. Format choices apply live to both the chart and any underlying table. Format choices save with the view.

### 10. Theme toggle

Light and dark mode toggle in the top bar. Pure CSS variable swap. Every chart, pill, panel and table respects the theme. The user choice is stored in local storage.

### 11. Export buttons

Below each chart, a button to download the current chart as a PNG and another button to download the underlying rows as a CSV. Both are done fully client side using the canvas API for PNG and a blob download for CSV. The CSV uses the current number format.

### 12. Mock connection flow

A connections page where the user fills a form with host, port, database, user and password for a fake Postgres connection. The form validates required fields, simulates a connect test, and on success adds a new dataset to the sidebar from a preset. Builds the UI shell for the real connection layer that lands after the POC phase.

## Order to build

The right order is filters, expanded chart types, sort and top N, save and load views, calculated field, generated SQL preview, export buttons, dataset switcher, dashboard grid, number and date formatting, theme toggle, mock connection flow. Filters and chart types unlock the most visible value early. Dashboard grid is the point where the product starts feeling like the real Tableau analogy.

## Out of scope for the POC

Real database connections, server side rendering, authentication, workspaces, row level security and scheduled refresh are all deliberately out of scope for the POC. They belong in the server phase that follows, once the client side feel is solid.
