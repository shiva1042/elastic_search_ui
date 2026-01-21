# ElasticQueryDesigner

A visual Elasticsearch query builder built with React. Design complex Elasticsearch queries using an intuitive UI/UX without writing JSON manually.

## Features

### Query Builder (Left Panel)
- Add unlimited filters with support for:
  - Basic operators: equals, not equals, in, exists
  - Text search: match, wildcard, regex
  - Range queries: numeric and date ranges
  - Geo queries: bounding box, distance, polygon
  - Script queries: custom Painless scripts
- AND/OR grouping with nested bool queries
- Must / Should / Must_not / Filter clause support
- Drag and drop filter reordering
- Toggle filters on/off

### Aggregation Builder (Middle Panel)
- Support for all major aggregation types:
  - Bucket: terms, date_histogram, geohash_grid, geotile_grid, composite
  - Metric: sum, avg, min, max, cardinality
  - Pipeline: bucket_script, bucket_selector
  - Special: top_hits
- Recursive sub-aggregations
- Custom configuration for each aggregation type
- Analytics presets for common patterns:
  - Unique value count (cardinality)
  - First/Latest record per group
  - Deduplication
  - Time-based sampling

### JSON Preview (Right Panel)
- Real-time query preview using Monaco Editor
- Syntax highlighting
- Query validation with error messages
- Copy to clipboard

### Query Execution
- Connect to any Elasticsearch instance
- Auto-load available indices
- Auto-fetch field mappings
- Execute queries and view results
- Results viewer with hits, aggregations, and raw JSON views

## Tech Stack

- **React 18** with functional components and hooks
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Zustand** for state management
- **Monaco Editor** for JSON preview
- **dnd-kit** for drag and drop
- **Axios** for API calls
- **Lucide React** for icons

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Elasticsearch instance (optional, for running queries)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Usage

1. **Configure Elasticsearch Connection** (optional)
   - Click the settings icon in the top bar
   - Enter your Elasticsearch URL (default: http://localhost:9200)
   - Click "Connect" to load available indices

2. **Select an Index**
   - Use the dropdown in the top bar to select an index
   - Field mappings will be loaded automatically

3. **Build Your Query**
   - Click "Filter" to add a new filter condition
   - Click "Group" to create nested bool groups
   - Select field, operator, and value for each filter
   - Drag filters to reorder them

4. **Add Aggregations**
   - Use the Quick Add dropdown or click + to add aggregations
   - Configure aggregation settings using the gear icon
   - Add sub-aggregations to bucket aggregations
   - Use Analytics Presets for common patterns

5. **Preview and Execute**
   - View the generated JSON in the right panel
   - Click "Run Query" to execute against Elasticsearch
   - View results in the bottom panel

## Project Structure

```
src/
├── components/
│   ├── QueryBuilder/      # Query filter components
│   ├── AggregationBuilder/# Aggregation components
│   ├── JsonPreview/       # Monaco editor preview
│   ├── TopBar/           # Header with controls
│   ├── Results/          # Query results display
│   └── Common/           # Shared UI components
├── engine/
│   └── QueryBuilderEngine.ts  # Converts UI state to ES Query DSL
├── store/
│   └── queryStore.ts     # Zustand state management
├── types/
│   └── index.ts          # TypeScript definitions
└── App.tsx               # Main application component
```

## Query Engine

The QueryBuilderEngine converts the UI state into valid Elasticsearch Query DSL:

```typescript
// UI state is converted to ES query like:
{
  "query": {
    "bool": {
      "must": [
        { "term": { "status": "active" } }
      ],
      "filter": [
        { "range": { "timestamp": { "gte": "2024-01-01" } } }
      ]
    }
  },
  "aggs": {
    "by_status": {
      "terms": { "field": "status", "size": 10 }
    }
  },
  "size": 10
}
```

## Sample Queries

### Basic Filter
Select status equals "active":
```json
{
  "query": {
    "bool": {
      "must": [
        { "term": { "status": "active" } }
      ]
    }
  }
}
```

### Geo Distance Query
Find records within 10km of a point:
```json
{
  "query": {
    "bool": {
      "filter": [
        {
          "geo_distance": {
            "distance": "10km",
            "location": { "lat": 40.7128, "lon": -74.0060 }
          }
        }
      ]
    }
  }
}
```

### Terms Aggregation with Sub-aggregation
```json
{
  "aggs": {
    "by_mmsi": {
      "terms": { "field": "mmsi", "size": 100 },
      "aggs": {
        "latest": {
          "top_hits": {
            "size": 1,
            "sort": [{ "timestamp": "desc" }]
          }
        }
      }
    }
  }
}
```

## Backend Integration

The UI sends structured query state to the backend. For Spring Boot integration:

1. Create a DTO matching the query state structure
2. Use the QueryBuilderEngine logic on the server side
3. Validate and execute queries through the Elasticsearch client

## Security Considerations

- The UI never sends raw JSON to the backend
- Implement server-side validation of query structure
- Enforce max bucket limits and query size limits
- Use authentication for Elasticsearch connections in production

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## License

MIT