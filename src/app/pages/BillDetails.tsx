import { useData } from '../context/DataContext';
import { FileText, Printer, Calendar, User, Zap } from 'lucide-react';

export function BillDetails() {
  const { consumers, readings } = useData();

  const handlePrint = (reading: any, consumer: any) => {
    const printWindow = window.open('', '', 'height=600,width=800');
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Bill - ${consumer.name}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; }
            .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #3b82f6; padding-bottom: 20px; }
            .header h1 { color: #3b82f6; margin: 0; }
            .info { margin: 20px 0; }
            .info-row { display: flex; justify-content: space-between; padding: 10px; border-bottom: 1px solid #e5e7eb; }
            .label { font-weight: bold; color: #6b7280; }
            .value { color: #111827; }
            .total { background: #eff6ff; padding: 20px; margin-top: 20px; border-radius: 8px; }
            .total-amount { font-size: 24px; font-weight: bold; color: #3b82f6; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>⚡ PowerBill</h1>
            <p>Electricity Bill Management System</p>
          </div>
          <div class="info">
            <div class="info-row">
              <span class="label">Bill ID:</span>
              <span class="value">${reading.id}</span>
            </div>
            <div class="info-row">
              <span class="label">Consumer ID:</span>
              <span class="value">${consumer.id}</span>
            </div>
            <div class="info-row">
              <span class="label">Consumer Name:</span>
              <span class="value">${consumer.name}</span>
            </div>
            <div class="info-row">
              <span class="label">Address:</span>
              <span class="value">${consumer.address}</span>
            </div>
            <div class="info-row">
              <span class="label">Phone:</span>
              <span class="value">${consumer.phone}</span>
            </div>
            <div class="info-row">
              <span class="label">Bill Date:</span>
              <span class="value">${reading.date}</span>
            </div>
            <div class="info-row">
              <span class="label">Previous Reading:</span>
              <span class="value">${reading.previousReading} kWh</span>
            </div>
            <div class="info-row">
              <span class="label">Current Reading:</span>
              <span class="value">${reading.currentReading} kWh</span>
            </div>
            <div class="info-row">
              <span class="label">Units Consumed:</span>
              <span class="value">${reading.units} units</span>
            </div>
          </div>
          <div class="total">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span class="label">Total Amount Payable:</span>
              <span class="total-amount">₹${reading.billAmount}</span>
            </div>
          </div>
          <p style="text-align: center; margin-top: 40px; color: #6b7280; font-size: 12px;">
            Thank you for your payment. This is a computer-generated bill.
          </p>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Bill Details</h1>
        <p className="text-gray-600">View and print electricity bills</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {readings.map((reading) => {
          const consumer = consumers.find(c => c.id === reading.consumerId);
          if (!consumer) return null;

          return (
            <div key={reading.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm opacity-90">Bill ID</p>
                      <p className="font-semibold">{reading.id}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold">₹{reading.billAmount}</p>
                    <p className="text-sm opacity-90">Total Amount</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-500">Consumer Details</p>
                    <p className="font-semibold text-gray-900">{consumer.name}</p>
                    <p className="text-sm text-gray-600">{consumer.id}</p>
                    <p className="text-sm text-gray-600">{consumer.address}</p>
                    <p className="text-sm text-gray-600">{consumer.phone}</p>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <div className="flex items-start gap-3 mb-3">
                    <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-500">Billing Date</p>
                      <p className="font-medium text-gray-900">{reading.date}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <div className="flex items-start gap-3">
                    <Zap className="w-5 h-5 text-yellow-500 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-500 mb-3">Meter Readings</p>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-xs text-gray-500">Previous</p>
                          <p className="text-lg font-semibold text-gray-900">{reading.previousReading}</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-xs text-gray-500">Current</p>
                          <p className="text-lg font-semibold text-gray-900">{reading.currentReading}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Units Consumed</span>
                    <span className="text-xl font-bold text-blue-600">{reading.units} units</span>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-gray-100 p-4">
                <button
                  onClick={() => handlePrint(reading, consumer)}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <Printer className="w-5 h-5" />
                  Print Bill
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {readings.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No bills generated yet</p>
        </div>
      )}
    </div>
  );
}
