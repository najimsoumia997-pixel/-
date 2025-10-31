'use client';

import dynamic from 'next/dynamic';
import StatsCard from '@/components/StatsCard';
import { LineChart, BarChart, DoughnutChart } from '@/components/Charts';
import { motion } from 'framer-motion';

const Scene3D = dynamic(() => import('@/components/Scene3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
      <div className="text-white text-xl">جاري التحميل...</div>
    </div>
  ),
});

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            عرض احترافي على{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              BLACKBOX AI
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            تجربة تفاعلية ثلاثية الأبعاد مع إحصائيات مفصلة وتصميم عصري
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <Scene3D />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatsCard
            title="إجمالي المستخدمين"
            value="45,231"
            change="+12.5%"
            isPositive={true}
            icon="👥"
            delay={0.3}
          />
          <StatsCard
            title="الإيرادات الشهرية"
            value="$89,432"
            change="+23.1%"
            isPositive={true}
            icon="💰"
            delay={0.4}
          />
          <StatsCard
            title="معدل التحويل"
            value="3.24%"
            change="-2.4%"
            isPositive={false}
            icon="📊"
            delay={0.5}
          />
          <StatsCard
            title="رضا العملاء"
            value="4.8/5"
            change="+0.3"
            isPositive={true}
            icon="⭐"
            delay={0.6}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12"
        >
          <LineChart />
          <BarChart />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          <div className="lg:col-span-1">
            <DoughnutChart />
          </div>
          <div className="lg:col-span-2 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-8 shadow-lg text-white">
            <h2 className="text-3xl font-bold mb-4">ميزات العرض</h2>
            <ul className="space-y-3 text-lg">
              <li className="flex items-center gap-3">
                <span className="text-2xl">✨</span>
                <span>عناصر ثلاثية الأبعاد تفاعلية مع Three.js</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-2xl">📈</span>
                <span>رسوم بيانية ديناميكية متعددة الأنواع</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-2xl">🎨</span>
                <span>تصميم عصري مع تدرجات لونية جذابة</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-2xl">⚡</span>
                <span>تأثيرات حركية سلسة مع Framer Motion</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-2xl">📱</span>
                <span>تصميم متجاوب لجميع الأجهزة</span>
              </li>
            </ul>
          </div>
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center mt-12 text-gray-600"
        >
          <p className="text-lg">
            تم الإنشاء بواسطة{' '}
            <span className="font-bold text-indigo-600">BLACKBOX AI</span>
          </p>
        </motion.footer>
      </div>
    </div>
  );
}
