import { useData } from '../context/DataContext';
import { Users, FileText, Zap, DollarSign, TrendingUp } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function Dashboard() {
  const { consumers, readings } = useData();

  const totalRevenue = readings.reduce((sum, reading) => sum + reading.billAmount, 0);
  const totalUnits = readings.reduce((sum, reading) => sum + reading.units, 0);

  const monthlyData = [
    { month: 'Jan', units: 4200, revenue: 31500 },
    { month: 'Feb', units: 3800, revenue: 28500 },
    { month: 'Mar', units: 4500, revenue: 33750 },
    { month: 'Apr', units: 5000, revenue: 37500 },
  ];

  const consumerUsage = consumers.slice(0, 5).map(consumer => {
    const consumerReadings = readings.filter(r => r.consumerId === consumer.id);
    const units = consumerReadings.reduce((sum, r) => sum + r.units, 0);
    return {
      name: consumer.name.split(' ')[0],
      units: units || Math.floor(Math.random() * 400) + 100,
    };
  });

  const stats = [
    {
      title: 'Total Consumers',
      value: consumers.length,
      icon: Users,
      color: 'bg-blue-500',
      change: '+12%',
    },
    {
      title: 'Bills Generated',
      value: readings.length,
      icon: FileText,
      color: 'bg-green-500',
      change: '+8%',
    },
    {
      title: 'Monthly Units',
      value: totalUnits.toLocaleString(),
      icon: Zap,
      color: 'bg-yellow-500',
      change: '+15%',
    },
    {
      title: 'Total Revenue',
      value: `₹${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-purple-500',
      change: '+23%',
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-1 text-green-600 text-sm">
                  <TrendingUp className="w-4 h-4" />
                  <span>{stat.change}</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Usage Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Monthly Electricity Usage</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Line type="monotone" dataKey="units" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Consumer Usage Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Top Consumers by Usage</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={consumerUsage}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="units" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-6 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-semibold text-gray-900 mb-4">Recent Bills</h3>
        <div className="space-y-3">
          {readings.slice(0, 5).map((reading) => {
            const consumer = consumers.find(c => c.id === reading.consumerId);
            return (
              <div key={reading.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{consumer?.name}</p>
                    <p className="text-sm text-gray-500">{reading.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">₹{reading.billAmount}</p>
                  <p className="text-sm text-gray-500">{reading.units} units</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
