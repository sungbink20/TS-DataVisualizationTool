import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { ChartCard } from './ChartCard';
import {
  timeSeriesData,
  categoricalData,
  salesData2023,
  salesData2024,
  productA,
  productB,
  productC,
} from '../data/sampleData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const lineData = {
  labels: timeSeriesData.map((d) => d.x),
  datasets: [
    {
      label: 'Sales',
      data: timeSeriesData.map((d) => d.y),
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.4,
      fill: false,
    },
  ],
};

const barData = {
  labels: categoricalData.map((d) => d.x),
  datasets: [
    {
      label: 'Quarters',
      data: categoricalData.map((d) => d.y),
      backgroundColor: '#10b981',
      borderColor: '#10b981',
      borderWidth: 1,
    },
  ],
};

const areaData = {
  labels: timeSeriesData.map((d) => d.x),
  datasets: [
    {
      label: 'Revenue',
      data: timeSeriesData.map((d) => d.y),
      borderColor: '#8b5cf6',
      backgroundColor: 'rgba(139, 92, 246, 0.3)',
      tension: 0.4,
      fill: true,
    },
  ],
};

const multiSeriesData = {
  labels: salesData2023.map((d) => d.x),
  datasets: [
    {
      label: '2023',
      data: salesData2023.map((d) => d.y),
      backgroundColor: '#ef4444',
      borderColor: '#ef4444',
      borderWidth: 1,
    },
    {
      label: '2024',
      data: salesData2024.map((d) => d.y),
      backgroundColor: '#3b82f6',
      borderColor: '#3b82f6',
      borderWidth: 1,
    },
  ],
};

const stackedBarData = {
  labels: productA.map((d) => d.x),
  datasets: [
    {
      label: 'Product A',
      data: productA.map((d) => d.y),
      backgroundColor: '#f59e0b',
      borderColor: '#f59e0b',
      borderWidth: 1,
    },
    {
      label: 'Product B',
      data: productB.map((d) => d.y),
      backgroundColor: '#10b981',
      borderColor: '#10b981',
      borderWidth: 1,
    },
    {
      label: 'Product C',
      data: productC.map((d) => d.y),
      backgroundColor: '#3b82f6',
      borderColor: '#3b82f6',
      borderWidth: 1,
    },
  ],
};

export function ExampleCharts() {
  return (
    <div className="charts-grid">
      <ChartCard title="1️⃣ Line Chart (Time Series)">
        <Line
          data={lineData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: true, position: 'top' }, tooltip: { enabled: true } },
            scales: { y: { beginAtZero: true, max: 200 } },
          }}
        />
      </ChartCard>

      <ChartCard title="2️⃣ Bar Chart (Categorical)">
        <Bar
          data={barData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: true, position: 'top' }, tooltip: { enabled: true } },
            scales: { y: { beginAtZero: true, max: 700 } },
          }}
        />
      </ChartCard>

      <ChartCard title="3️⃣ Area Chart">
        <Line
          data={areaData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: true, position: 'top' }, tooltip: { enabled: true } },
            scales: { y: { beginAtZero: true, max: 200 } },
          }}
        />
      </ChartCard>

      <ChartCard title="4️⃣ Multi-Series Chart">
        <Bar
          data={multiSeriesData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: true, position: 'top' }, tooltip: { enabled: true } },
            scales: { y: { beginAtZero: true, max: 2000 } },
          }}
        />
      </ChartCard>

      <ChartCard title="5️⃣ Stacked Bar Chart">
        <Bar
          data={stackedBarData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: true, position: 'top' }, tooltip: { enabled: true } },
            scales: {
              x: { stacked: true },
              y: { stacked: true, beginAtZero: true, max: 600 },
            },
          }}
        />
      </ChartCard>
    </div>
  );
}
