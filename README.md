# Business Intelligence Platform

A self hosted business intelligence platform in the spirit of Tableau. Lets a non technical user connect to their data, explore it visually with drag and drop, and build dashboards they can share with their team. No SQL required, no third party AI, no cloud lock in.

## Status

This is a proof of concept starting point. A small Node server exposes a dataset catalog and a query endpoint. A browser front end lets the user drag fields onto rows, columns and values shelves and see an auto selected chart. The data is a small in memory sample. Real database connections, servers and dashboards will be added as the project grows. See `plan.md` for the full feature plan.

## Setup

Needs Node 20 or later.

```
npm install
npm start
```

Then open `http://localhost:3000` in a browser.

For development with auto reload:

```
npm run dev
```

## Run tests

```
npm test
```

## Project layout

```
src/
  server/server.js        Express server, static assets and API routes
  data/sales.js           Sample sales dataset
  data/index.js           Dataset registry
  engine/aggregate.js     Group by and aggregate logic
  engine/filter.js        Filter rows by equals, in list, between
  engine/autoChart.js     Pick chart type from the query shape
public/
  index.html              Page shell
  styles.css              Light theme
  js/api.js               Fetch helpers
  js/state.js             Tiny pub sub state store
  js/main.js              Wiring
  js/ui/sidebar.js        Field list rendering
  js/ui/shelves.js        Drag drop and pill rendering
  js/ui/chart.js          Bar and table rendering
tests/
  aggregate.test.js       Unit tests for the engine
```

## What it does today

- Serves a sample sales dataset through a REST API
- Lets you drag a dimension onto rows or columns and a measure onto values
- Runs aggregation on the server and returns the grouped result
- Picks a bar chart for one dimension plus one measure, a line for a time dimension, a table otherwise
- Lets you override the chart type from a dropdown

## What is coming next

See `plan.md` for the full roadmap. Highlights:

- Real data source connections with encrypted credentials
- A proper semantic layer with multiple aggregations and derived fields
- More chart types with a theme aware palette and format panel
- Dashboards with grid layout, cross filtering, parameters and scheduled refresh
- Workspaces, roles, row level security, sharing and PDF export

## License

MIT
