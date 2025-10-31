'use client';

import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const lineData = {
  labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
  datasets: [
    {
      label: 'الإيرادات',
      data: [12000, 19000, 15000, 25000, 22000, 30000],
      borderColor: 'rgb(79, 70, 229)',
      backgroundColor: 'rgba(79, 70, 229, 0.1)',
      fill: true,
      tension: 0.4,
    },
  ],
};

const barData = {
  labels: ['المنتج أ', 'المنتج ب', 'المنتج ج', 'المنتج د', 'المنتج هـ'],
  datasets: [
    {
      label: 'المبيعات',
      data: [65, 59, 80, 81, 56],
      backgroundColor: [
        'rgba(79, 70, 229, 0.8)',
        'rgba(129, 140, 248, 0.8)',
        'rgba(165, 180, 252, 0.8)',
        'rgba(199, 210, 254, 0.8)',
        'rgba(224, 231, 255, 0.8)',
      ],
    },
  ],
};

const doughnutData = {
  labels: ['التسويق', 'التطوير', 'المبيعات', 'الدعم'],
  datasets: [
    {
      data: [30, 40, 20, 10],
      backgroundColor: [
        'rgba(79, 70, 229, 0.8)',
        'rgba(129, 140, 248, 0.8)',
        'rgba(165, 180, 252, 0.8)',
        'rgba(199, 210, 254, 0.8)',
      ],
      borderWidth: 2,
      borderColor: '#fff',
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top' as const,
    },
  },
};

export function LineChart() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-lg h-[300px]">
      <h3 className="text-xl font-bold text-gray-800 mb-4">نمو الإيرادات الشهرية</h3>
      <div className="h-[220px]">
        <Line data={lineData} options={options} />
      </div>
    </div>
  );
}

export function BarChart() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-lg h-[300px]">
      <h3 className="text-xl font-bold text-gray-800 mb-4">أداء المنتجات</h3>
      <div className="h-[220px]">
        <Bar data={barData} options={options} />
      </div>
    </div>
  );
}

export function DoughnutChart() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-lg h-[300px]">
      <h3 className="text-xl font-bold text-gray-800 mb-4">توزيع الميزانية</h3>
      <div className="h-[220px]">
        <Doughnut data={doughnutData} options={options} />
      </div>
    </div>
  );
}
