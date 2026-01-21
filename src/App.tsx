import { useMemo } from 'react';
import { TopBar } from './components/TopBar';
import { QueryBuilderPanel } from './components/QueryBuilder';
import { AggregationBuilderPanel } from './components/AggregationBuilder';
import { JsonPreviewPanel } from './components/JsonPreview';
import { ResultsPanel } from './components/Results';
import { useQueryStore } from './store/queryStore';
import type { FieldMapping } from './types';

function App() {
  const { selectedIndex, indexMappings } = useQueryStore();

  // Get the fields for the selected index
  const fields: FieldMapping[] = useMemo(() => {
    if (!selectedIndex || !indexMappings[selectedIndex]) {
      // Return demo fields if no index is selected
      return [
        { name: 'mmsi', type: 'keyword', path: 'mmsi' },
        { name: 'timestamp', type: 'date', path: 'timestamp' },
        { name: 'latitude', type: 'float', path: 'latitude' },
        { name: 'longitude', type: 'float', path: 'longitude' },
        { name: 'speed', type: 'float', path: 'speed' },
        { name: 'heading', type: 'integer', path: 'heading' },
        { name: 'status', type: 'keyword', path: 'status' },
        { name: 'vessel_name', type: 'text', path: 'vessel_name' },
        { name: 'location', type: 'geo_point', path: 'location' },
      ];
    }
    return indexMappings[selectedIndex].fields;
  }, [selectedIndex, indexMappings]);

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Top Bar */}
      <TopBar />

      {/* Main content area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel: Query Builder */}
        <div className="w-[400px] flex-shrink-0 overflow-hidden">
          <QueryBuilderPanel fields={fields} />
        </div>

        {/* Middle Panel: Aggregation Builder */}
        <div className="w-[400px] flex-shrink-0 overflow-hidden">
          <AggregationBuilderPanel fields={fields} />
        </div>

        {/* Right Panel: JSON Preview */}
        <div className="flex-1 min-w-[300px] overflow-hidden">
          <JsonPreviewPanel />
        </div>
      </div>

      {/* Bottom Panel: Query Results (optional) */}
      <div className="h-64 border-t border-gray-200 overflow-hidden">
        <ResultsPanel />
      </div>
    </div>
  );
}

export default App;