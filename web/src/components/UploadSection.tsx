import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ScatterController,
  RadarController,
  TimeScale,
} from 'chart.js';
import 'chartjs-adapter-date-fns';
import zoomPlugin from 'chartjs-plugin-zoom';
import { Line, Bar, Scatter, Radar } from 'react-chartjs-2';
import { parseCSV, parseJSON, type ParsedData, type ColumnType } from '../utils/parseFile';

ChartJS.register(
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ScatterController,
  RadarController,
  TimeScale,
  zoomPlugin
);

const SERIES_COLORS = [
  '#3b82f6',
  '#ef4444',
  '#10b981',
  '#f59e0b',
  '#8b5cf6',
  '#ec4899',
];

type ChartType =
  | 'line'
  | 'bar'
  | 'barGrouped'
  | 'barStacked'
  | 'barHorizontal'
  | 'area'
  | 'areaStacked'
  | 'scatter'
  | 'radar';

type XScaleType = 'auto' | 'category' | 'linear' | 'time';
type YScaleType = 'linear' | 'log';

const CHART_TYPES: { value: ChartType; label: string }[] = [
  { value: 'line', label: 'Line' },
  { value: 'bar', label: 'Bar' },
  { value: 'barGrouped', label: 'Bar (grouped)' },
  { value: 'barStacked', label: 'Bar (stacked)' },
  { value: 'barHorizontal', label: 'Bar (horizontal)' },
  { value: 'area', label: 'Area' },
  { value: 'areaStacked', label: 'Area (stacked)' },
  { value: 'scatter', label: 'Scatter' },
  { value: 'radar', label: 'Radar' },
];

const SAVED_CONFIGS_KEY = 'chart-saved-configs';

interface SavedConfigItem {
  id: string;
  name: string;
  chartType: ChartType;
  xColumn: string;
  yColumns: string[];
  xScaleType: XScaleType;
  yScaleType: YScaleType;
  xAxisLabel: string;
  yAxisLabel: string;
}

function toNumeric(val: string | number): number {
  return typeof val === 'number' ? val : parseFloat(String(val)) || 0;
}

export function UploadSection() {
  const [file, setFile] = useState<File | null>(null);
  const [parsed, setParsed] = useState<ParsedData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [chartType, setChartType] = useState<ChartType>('line');
  const [xColumn, setXColumn] = useState<string>('');
  const [yColumns, setYColumns] = useState<string[]>([]);
  const [xScaleType, setXScaleType] = useState<XScaleType>('auto');
  const [yScaleType, setYScaleType] = useState<YScaleType>('linear');
  const [xAxisLabel, setXAxisLabel] = useState('');
  const [yAxisLabel, setYAxisLabel] = useState('');
  const [showChart, setShowChart] = useState(false);
  const [tooltipFullRow, setTooltipFullRow] = useState(true);
  const chartRef = useRef<HTMLDivElement | null>(null);

  const [savedConfigs, setSavedConfigs] = useState<SavedConfigItem[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_CONFIGS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [dashboardCharts, setDashboardCharts] = useState<SavedConfigItem[]>([]);

  const shareableState = useMemo(() => {
    if (!parsed || !xColumn || yColumns.length === 0) return null;
    return {
      chartType,
      xColumn,
      yColumns,
      xScaleType,
      yScaleType,
      xAxisLabel,
      yAxisLabel,
    };
  }, [parsed, chartType, xColumn, yColumns, xScaleType, yScaleType, xAxisLabel, yAxisLabel]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const stateStr = params.get('state');
    if (!stateStr) return;
    try {
      const state = JSON.parse(atob(stateStr)) as {
        chartType?: ChartType;
        xColumn?: string;
        yColumns?: string[];
        xScaleType?: XScaleType;
        yScaleType?: YScaleType;
        xAxisLabel?: string;
        yAxisLabel?: string;
      };
      if (state.chartType) setChartType(state.chartType);
      if (state.xColumn) setXColumn(state.xColumn);
      if (Array.isArray(state.yColumns)) setYColumns(state.yColumns);
      if (state.xScaleType) setXScaleType(state.xScaleType);
      if (state.yScaleType) setYScaleType(state.yScaleType);
      if (state.xAxisLabel !== undefined) setXAxisLabel(state.xAxisLabel);
      if (state.yAxisLabel !== undefined) setYAxisLabel(state.yAxisLabel);
    } catch {
      // ignore invalid state
    }
  }, []);

  const hideMessages = useCallback(() => {
    setError(null);
    setSuccess(null);
  }, []);

  const handleFileChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFile = e.target.files?.[0];
      if (!selectedFile) return;
      hideMessages();
      setShowChart(false);
      setFile(selectedFile);
      try {
        const text = await selectedFile.text();
        const ext = selectedFile.name.split('.').pop()?.toLowerCase();
        if (ext !== 'csv' && ext !== 'json' && ext !== 'txt') {
          throw new Error('Unsupported file type. Use CSV or JSON.');
        }
        const result =
          ext === 'csv'
            ? parseCSV(text, { maxRows: 10_000 })
            : parseJSON(text, { maxRows: 10_000 });
        setParsed(result);
        setXColumn(result.headers[0] ?? '');
        setYColumns(result.headers.length > 1 ? [result.headers[1]] : []);
        setSuccess(
          `Loaded ${result.data.length} rows, ${result.headers.length} columns${result.truncated ? ` (showing first ${result.maxRows} rows)` : ''}`
        );
      } catch (err) {
        setParsed(null);
        setError(err instanceof Error ? err.message : 'Failed to parse file');
      }
    },
    [hideMessages]
  );

  const toggleYColumn = useCallback((col: string) => {
    setYColumns((prev) =>
      prev.includes(col) ? prev.filter((c) => c !== col) : [...prev, col]
    );
  }, []);

  const handleVisualize = useCallback(() => {
    if (!parsed || !xColumn || yColumns.length === 0) {
      setError('Please select X column and at least one Y column');
      return;
    }
    if (yScaleType === 'log') {
      const allValues = yColumns.flatMap((col) =>
        parsed.data.map((row) => toNumeric(row[col]))
      );
      if (allValues.some((v) => v <= 0)) {
        setError('Log scale requires all Y values to be positive');
        return;
      }
    }
    setError(null);
    setSuccess('Chart created successfully!');
    setShowChart(true);
  }, [parsed, xColumn, yColumns, yScaleType]);

  const handleClear = useCallback(() => {
    setFile(null);
    setParsed(null);
    setError(null);
    setSuccess(null);
    setShowChart(false);
    setXColumn('');
    setYColumns([]);
    (document.getElementById('fileInput') as HTMLInputElement).value = '';
  }, []);

  const saveConfig = useCallback(() => {
    if (!shareableState) return;
    const name = window.prompt('Config name (optional)', '');
    const item: SavedConfigItem = {
      id: crypto.randomUUID(),
      name: name ?? 'Unnamed',
      ...shareableState,
    };
    setSavedConfigs((prev) => {
      const next = [...prev, item];
      try {
        localStorage.setItem(SAVED_CONFIGS_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
    setSuccess('Config saved');
  }, [shareableState]);

  const loadConfig = useCallback((item: SavedConfigItem) => {
    setChartType(item.chartType);
    setXColumn(item.xColumn);
    setYColumns(item.yColumns);
    setXScaleType(item.xScaleType);
    setYScaleType(item.yScaleType);
    setXAxisLabel(item.xAxisLabel);
    setYAxisLabel(item.yAxisLabel);
    setShowChart(true);
    setSuccess(`Loaded "${item.name}"`);
  }, []);

  const addToDashboard = useCallback(() => {
    if (!shareableState) return;
    setDashboardCharts((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name: 'Dashboard chart', ...shareableState },
    ]);
    setSuccess('Added to dashboard');
  }, [shareableState]);

  const removeFromDashboard = useCallback((id: string) => {
    setDashboardCharts((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const xColType: ColumnType | undefined = parsed?.columnTypes[xColumn];
  const effectiveXScaleType: 'category' | 'linear' | 'time' =
    xScaleType === 'auto'
      ? xColType === 'date'
        ? 'time'
        : xColType === 'numeric'
          ? 'linear'
          : 'category'
      : xScaleType === 'time'
        ? 'time'
        : xScaleType === 'linear'
          ? 'linear'
          : 'category';

  const labels = useMemo(
    () => parsed?.data.map((row) => String(row[xColumn] ?? '')) ?? [],
    [parsed, xColumn]
  );

  const datasetsForLineBarAreaScatter = useMemo(() => {
    if (!parsed) return [];
    return yColumns.map((col, i) => ({
      label: col,
      data: parsed.data.map((row) => toNumeric(row[col])),
      borderColor: SERIES_COLORS[i % SERIES_COLORS.length],
      backgroundColor:
        chartType === 'area' || chartType === 'areaStacked'
          ? SERIES_COLORS[i % SERIES_COLORS.length] + '4D'
          : SERIES_COLORS[i % SERIES_COLORS.length],
      borderWidth: chartType === 'bar' || chartType === 'barGrouped' || chartType === 'barStacked' || chartType === 'barHorizontal' ? 1 : 2,
      tension: chartType === 'line' || chartType === 'area' || chartType === 'areaStacked' ? 0.4 : 0,
      fill: chartType === 'area' || chartType === 'areaStacked',
    }));
  }, [parsed, yColumns, chartType]);

  const lineOrAreaData = useMemo(
    () => ({ labels, datasets: datasetsForLineBarAreaScatter }),
    [labels, datasetsForLineBarAreaScatter]
  );

  const barData = useMemo(
    () => ({
      labels,
      datasets: datasetsForLineBarAreaScatter.map((d) => ({
        ...d,
        backgroundColor: d.borderColor,
        borderColor: d.borderColor,
        borderWidth: 1,
      })),
    }),
    [labels, datasetsForLineBarAreaScatter]
  );

  const scatterData = useMemo(() => {
    if (!parsed || yColumns.length === 0) return { datasets: [] };
    return {
      datasets: yColumns.map((col, i) => ({
        label: col,
        data: parsed.data.map((row, idx) => ({
          x:
            effectiveXScaleType === 'linear' && typeof row[xColumn] === 'number'
              ? row[xColumn]
              : idx,
          y: toNumeric(row[col]),
        })),
        borderColor: SERIES_COLORS[i % SERIES_COLORS.length],
        backgroundColor: SERIES_COLORS[i % SERIES_COLORS.length] + '80',
        borderWidth: 2,
      })),
    };
  }, [parsed, xColumn, yColumns, effectiveXScaleType]);

  const radarData = useMemo(() => {
    if (!parsed || yColumns.length === 0) return { labels: [], datasets: [] };
    return {
      labels,
      datasets: yColumns.map((col, i) => ({
        label: col,
        data: parsed.data.map((row) => toNumeric(row[col])),
        borderColor: SERIES_COLORS[i % SERIES_COLORS.length],
        backgroundColor: SERIES_COLORS[i % SERIES_COLORS.length] + '4D',
        borderWidth: 2,
      })),
    };
  }, [parsed, labels, yColumns]);

  const timeLabels = useMemo(() => {
    if (effectiveXScaleType !== 'time' || !parsed) return [];
    return parsed.data.map((row) => {
      const v = row[xColumn];
      if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}/.test(v)) return v;
      return String(v);
    });
  }, [parsed, xColumn, effectiveXScaleType]);

  const zoomEnabled =
    chartType === 'line' ||
    chartType === 'area' ||
    chartType === 'areaStacked' ||
    chartType === 'scatter';

  const commonOptions = useMemo(() => {
    const opts: Record<string, unknown> = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: true, position: 'top' as const },
        tooltip: {
          enabled: true,
          callbacks: {
            afterBody: (tooltipItems: unknown) => {
              if (!tooltipFullRow || !parsed) return '';
              const items = Array.isArray(tooltipItems) ? tooltipItems : [];
              const first = items[0] as { dataIndex?: number } | undefined;
              const i = first?.dataIndex ?? 0;
              const row = parsed.data[i];
              if (!row) return '';
              return parsed.headers.map((h) => `${h}: ${row[h] ?? ''}`).join('\n');
            },
          },
        },
        ...(xAxisLabel || yAxisLabel ? { title: { display: false } } : {}),
        ...(zoomEnabled
          ? {
              zoom: {
                zoom: { wheel: { enabled: true }, pinch: { enabled: true }, mode: 'xy' },
                pan: { enabled: true, mode: 'xy' },
              },
            }
          : {}),
      },
      scales: {
        x: {
          display: true,
          title: { display: !!xAxisLabel, text: xAxisLabel || undefined },
          ...(effectiveXScaleType === 'time'
            ? {
                type: 'time',
                time: { unit: 'day' },
              }
            : effectiveXScaleType === 'linear'
              ? { type: 'linear', position: 'bottom' as const }
              : {}),
        },
        y: {
          beginAtZero: chartType !== 'scatter',
          type: yScaleType,
          title: { display: !!yAxisLabel, text: yAxisLabel || undefined },
        },
      },
    };
    const stacked =
      chartType === 'barStacked' ||
      chartType === 'barHorizontal' ||
      chartType === 'areaStacked';
    if (stacked && opts.scales && typeof opts.scales === 'object') {
      const s = opts.scales as Record<string, unknown>;
      s.x = { ...(s.x as object), stacked: true };
      s.y = { ...(s.y as object), stacked: true };
    }
    if (chartType === 'barHorizontal' && opts.scales && typeof opts.scales === 'object') {
      const s = opts.scales as Record<string, unknown>;
      s.x = { ...(s.x as object), position: 'bottom' };
      s.y = { ...(s.y as object), position: 'left' };
    }
    return opts;
  }, [
    xAxisLabel,
    yAxisLabel,
    effectiveXScaleType,
    chartType,
    yScaleType,
    parsed,
    tooltipFullRow,
    zoomEnabled,
  ]);

  const barOptions = useMemo(() => {
    const base = { ...commonOptions };
    if (chartType === 'barHorizontal') {
      return { ...base, indexAxis: 'y' as const };
    }
    return base;
  }, [commonOptions, chartType]);

  const dataForTime = useMemo(() => {
    if (effectiveXScaleType !== 'time') return lineOrAreaData;
    return {
      labels: timeLabels,
      datasets: datasetsForLineBarAreaScatter.map((d) => ({
        ...d,
        data: parsed?.data.map((_, i) => ({ x: timeLabels[i], y: d.data[i] })) ?? [],
      })),
    };
  }, [effectiveXScaleType, timeLabels, datasetsForLineBarAreaScatter, parsed]);

  return (
    <div className="upload-section">
      <h2 style={{ color: '#333', marginBottom: 20 }}>Upload & Visualize Your Data</h2>
      <p style={{ color: '#666', marginBottom: 15, fontSize: '0.95em' }}>
        Upload a CSV or JSON file. Sample files: <code>/sample-data.csv</code>, <code>/sample-data.json</code>.
      </p>

      <div className="file-input-wrapper">
        <label htmlFor="fileInput" style={{ fontWeight: 600, color: '#333', display: 'block', marginBottom: 8 }}>
          Choose a file (CSV or JSON)
        </label>
        <input id="fileInput" type="file" accept=".csv,.json,.txt" onChange={handleFileChange} />
        {file && (
          <div className="file-info">
            {file.name} ({(file.size / 1024).toFixed(2)} KB)
          </div>
        )}
      </div>

      {error && <div className="error-message show">{error}</div>}
      {success && <div className="success-message show">{success}</div>}

      {parsed && (
        <>
          <div className="upload-controls">
            <div className="control-group">
              <label>Chart type</label>
              <select
                value={chartType}
                onChange={(e) => setChartType(e.target.value as ChartType)}
              >
                {CHART_TYPES.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="control-group">
              <label>X column</label>
              <select value={xColumn} onChange={(e) => setXColumn(e.target.value)}>
                {parsed.headers.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </div>
            <div className="control-group">
              <label>Y columns (multi-series)</label>
              <div className="checkbox-group">
                {parsed.headers
                  .filter((h) => h !== xColumn)
                  .map((h) => (
                    <label key={h} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={yColumns.includes(h)}
                        onChange={() => toggleYColumn(h)}
                      />
                      {h}
                    </label>
                  ))}
              </div>
            </div>
            <div className="control-group">
              <label>X scale</label>
              <select
                value={xScaleType}
                onChange={(e) => setXScaleType(e.target.value as XScaleType)}
              >
                <option value="auto">Auto ({xColType ?? 'string'})</option>
                <option value="category">Category</option>
                <option value="linear">Linear</option>
                {xColType === 'date' && <option value="time">Time</option>}
              </select>
            </div>
            <div className="control-group">
              <label>Y scale</label>
              <select
                value={yScaleType}
                onChange={(e) => setYScaleType(e.target.value as YScaleType)}
              >
                <option value="linear">Linear</option>
                <option value="log">Log</option>
              </select>
            </div>
            <div className="control-group">
              <label>X axis label</label>
              <input
                type="text"
                value={xAxisLabel}
                onChange={(e) => setXAxisLabel(e.target.value)}
                placeholder="Optional"
              />
            </div>
            <div className="control-group">
              <label>Y axis label</label>
              <input
                type="text"
                value={yAxisLabel}
                onChange={(e) => setYAxisLabel(e.target.value)}
                placeholder="Optional"
              />
            </div>
            <div className="control-group" style={{ justifyContent: 'flex-end' }}>
              <button type="button" className="btn" onClick={handleVisualize} style={{ marginTop: 24 }}>
                Visualize Data
              </button>
            </div>
            {shareableState && (
              <div className="control-group" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={saveConfig}>
                  Save config
                </button>
                <button type="button" className="btn btn-secondary" onClick={addToDashboard}>
                  Add to dashboard
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <label style={{ fontSize: '0.9em' }}>Load config:</label>
                  <select
                    onChange={(e) => {
                      const id = e.target.value;
                      if (id) {
                        const item = savedConfigs.find((c) => c.id === id);
                        if (item) loadConfig(item);
                        e.target.value = '';
                      }
                    }}
                    value=""
                    style={{ minWidth: 140 }}
                  >
                    <option value="">Select...</option>
                    {savedConfigs.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>

          {dashboardCharts.length > 0 && (
            <div className="dashboard-section" style={{ marginTop: 24 }}>
              <h3 style={{ color: 'var(--text-primary)', marginBottom: 12 }}>Dashboard</h3>
              <div className="charts-grid">
                {dashboardCharts.map((config) => (
                  <div key={config.id} className="chart-card">
                    <div className="chart-title">
                      {config.name || `${config.chartType} – ${config.yColumns.join(', ')}`}
                    </div>
                    <div style={{ padding: '8px 0', fontSize: '0.9em', color: 'var(--text-secondary)' }}>
                      X: {config.xColumn} · Y: {config.yColumns.join(', ')}
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        style={{ padding: '6px 12px', fontSize: '0.9em' }}
                        onClick={() => loadConfig(config)}
                      >
                        Load
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        style={{ padding: '6px 12px', fontSize: '0.9em' }}
                        onClick={() => removeFromDashboard(config.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {showChart && (
            <div className="uploaded-chart-section">
              <div className="chart-card">
                <div className="chart-title">Your Custom Chart</div>
                <div ref={chartRef} className="chart-container">
                  {chartType === 'radar' && (
                    <Radar data={radarData} options={{ responsive: true, maintainAspectRatio: false }} />
                  )}
                  {chartType === 'scatter' && (
                    <Scatter data={scatterData} options={commonOptions} />
                  )}
                  {(chartType === 'line' || chartType === 'area') && (
                    <Line
                      data={(effectiveXScaleType === 'time' ? dataForTime : lineOrAreaData) as import('chart.js').ChartData<'line'>}
                      options={commonOptions}
                    />
                  )}
                  {chartType === 'areaStacked' && (
                    <Line
                      data={(effectiveXScaleType === 'time' ? dataForTime : lineOrAreaData) as import('chart.js').ChartData<'line'>}
                      options={commonOptions}
                    />
                  )}
                  {(chartType === 'bar' ||
                    chartType === 'barGrouped' ||
                    chartType === 'barStacked' ||
                    chartType === 'barHorizontal') && (
                    <Bar data={barData} options={barOptions} />
                  )}
                </div>
                <div style={{ marginTop: 15, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={tooltipFullRow}
                      onChange={(e) => setTooltipFullRow(e.target.checked)}
                    />
                    Full row tooltip
                  </label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        const canvas = chartRef.current?.querySelector('canvas');
                        if (!canvas) return;
                        const url = (canvas as HTMLCanvasElement).toDataURL('image/png');
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = 'chart.png';
                        a.click();
                      }}
                    >
                      Export PNG
                    </button>
                    {zoomEnabled && (
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => {
                          const canvas = chartRef.current?.querySelector('canvas');
                          const chart = canvas ? ChartJS.getChart(canvas) : null;
                          (chart as { resetZoom?: () => void })?.resetZoom?.();
                        }}
                      >
                        Reset zoom
                      </button>
                    )}
                    {shareableState && (
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => {
                          const stateStr = btoa(JSON.stringify(shareableState));
                          if (stateStr.length > 2000) {
                            setError('State too large to share in URL');
                            return;
                          }
                          const url = new URL(window.location.href);
                          url.searchParams.set('state', stateStr);
                          window.navigator.clipboard.writeText(url.toString()).then(
                            () => setSuccess('Link copied to clipboard'),
                            () => setError('Could not copy link')
                          );
                        }}
                      >
                        Share
                      </button>
                    )}
                    <button type="button" className="btn btn-secondary" onClick={handleClear}>
                      Clear Chart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
