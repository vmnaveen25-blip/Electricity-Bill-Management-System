import { useState } from 'react';
import { useData } from '../context/DataContext';
import { useNavigate } from 'react-router';
import { Gauge, Calculator } from 'lucide-react';

export function MeterReading() {
  const navigate = useNavigate();
  const { consumers, addReading } = useData();
  const [formData, setFormData] = useState({
    consumerId: '',
    previousReading: '',
    currentReading: '',
  });
  const [calculatedUnits, setCalculatedUnits] = useState<number | null>(null);
  const [billAmount, setBillAmount] = useState<number | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const RATE_PER_UNIT = 7.5; // ₹7.5 per unit

  const handleCalculate = () => {
    const previous = parseFloat(formData.previousReading);
    const current = parseFloat(formData.currentReading);

    if (current < previous) {
      alert('Current reading cannot be less than previous reading');
      return;
    }

    const units = current - previous;
    const amount = units * RATE_PER_UNIT;
    
    setCalculatedUnits(units);
    setBillAmount(amount);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (calculatedUnits === null || billAmount === null) {
      alert('Please calculate units first');
      return;
    }

    const today = new Date().toISOString().split('T')[0];
    
    addReading({
      consumerId: formData.consumerId,
      previousReading: parseFloat(formData.previousReading),
      currentReading: parseFloat(formData.currentReading),
      date: today,
      units: calculatedUnits,
      billAmount: billAmount,
    });

    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      navigate('/bills');
    }, 2000);
  };

  const handleReset = () => {
    setFormData({
      consumerId: '',
      previousReading: '',
      currentReading: '',
    });
    setCalculatedUnits(null);
    setBillAmount(null);
  };

  return (
    <div className="p-8">
      <div className="max-w-2xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Meter Reading Entry</h1>
          <p className="text-gray-600">Enter meter readings to generate bills</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Gauge className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">Reading Details</h2>
              <p className="text-sm text-gray-500">Select consumer and enter readings</p>
            </div>
          </div>

          {showSuccess && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 font-medium">✓ Meter reading saved successfully!</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="consumer" className="block text-sm font-medium text-gray-700 mb-2">
                Select Consumer <span className="text-red-500">*</span>
              </label>
              <select
                id="consumer"
                value={formData.consumerId}
                onChange={(e) => setFormData({ ...formData, consumerId: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                required
              >
                <option value="">Choose a consumer</option>
                {consumers.map((consumer) => (
                  <option key={consumer.id} value={consumer.id}>
                    {consumer.id} - {consumer.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="previous" className="block text-sm font-medium text-gray-700 mb-2">
                  Previous Reading <span className="text-red-500">*</span>
                </label>
                <input
                  id="previous"
                  type="number"
                  value={formData.previousReading}
                  onChange={(e) => setFormData({ ...formData, previousReading: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  placeholder="0"
                  min="0"
                  step="0.01"
                  required
                />
              </div>

              <div>
                <label htmlFor="current" className="block text-sm font-medium text-gray-700 mb-2">
                  Current Reading <span className="text-red-500">*</span>
                </label>
                <input
                  id="current"
                  type="number"
                  value={formData.currentReading}
                  onChange={(e) => setFormData({ ...formData, currentReading: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  placeholder="0"
                  min="0"
                  step="0.01"
                  required
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleCalculate}
              disabled={!formData.previousReading || !formData.currentReading}
              className="w-full bg-yellow-500 text-white py-3 rounded-lg hover:bg-yellow-600 transition-colors font-medium flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              <Calculator className="w-5 h-5" />
              Calculate Units
            </button>

            {calculatedUnits !== null && billAmount !== null && (
              <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Units Consumed:</span>
                  <span className="text-xl font-bold text-gray-900">{calculatedUnits} units</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Rate per Unit:</span>
                  <span className="font-semibold text-gray-900">₹{RATE_PER_UNIT}</span>
                </div>
                <div className="pt-3 border-t border-blue-300 flex justify-between items-center">
                  <span className="font-medium text-gray-900">Total Bill Amount:</span>
                  <span className="text-2xl font-bold text-blue-600">₹{billAmount.toFixed(2)}</span>
                </div>
              </div>
            )}

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={calculatedUnits === null}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Save Reading
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
