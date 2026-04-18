import { useState } from 'react';
import { useData } from '../context/DataContext';
import { useNavigate } from 'react-router';
import { Users, Plus, Edit2, Trash2, Search } from 'lucide-react';

export function ConsumerList() {
  const navigate = useNavigate();
  const { consumers, deleteConsumer } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const filteredConsumers = consumers.filter(consumer =>
    consumer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    consumer.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    consumer.phone.includes(searchTerm)
  );

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      deleteConsumer(id);
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Consumer List</h1>
          <p className="text-gray-600">Manage all registered consumers</p>
        </div>
        <button
          onClick={() => navigate('/add-consumer')}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Consumer
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        {/* Search Bar */}
        <div className="p-6 border-b border-gray-100">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, ID, or phone number..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="text-left py-4 px-6 font-semibold text-gray-700">Consumer ID</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-700">Name</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-700">Address</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-700">Phone</th>
                <th className="text-center py-4 px-6 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredConsumers.map((consumer) => (
                <tr key={consumer.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700">
                      {consumer.id}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {consumer.name.charAt(0)}
                      </div>
                      <span className="font-medium text-gray-900">{consumer.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-600">{consumer.address}</td>
                  <td className="py-4 px-6 text-gray-600">{consumer.phone}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => setEditingId(consumer.id)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(consumer.id, consumer.name)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredConsumers.length === 0 && (
          <div className="p-12 text-center">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">
              {searchTerm ? 'No consumers found matching your search' : 'No consumers registered yet'}
            </p>
            {!searchTerm && (
              <button
                onClick={() => navigate('/add-consumer')}
                className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
              >
                Add your first consumer
              </button>
            )}
          </div>
        )}

        {/* Summary */}
        {filteredConsumers.length > 0 && (
          <div className="p-4 bg-gray-50 border-t border-gray-100">
            <p className="text-sm text-gray-600">
              Showing <span className="font-semibold text-gray-900">{filteredConsumers.length}</span> of{' '}
              <span className="font-semibold text-gray-900">{consumers.length}</span> consumers
            </p>
          </div>
        )}
      </div>

      {/* Edit Modal - Simple Implementation */}
      {editingId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Edit Consumer</h3>
            <p className="text-gray-600 mb-4">
              Consumer editing functionality would be implemented here.
            </p>
            <button
              onClick={() => setEditingId(null)}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
