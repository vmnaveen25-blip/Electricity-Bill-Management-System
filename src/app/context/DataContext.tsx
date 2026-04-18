import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Consumer {
  id: string;
  name: string;
  address: string;
  phone: string;
}

export interface MeterReading {
  id: string;
  consumerId: string;
  previousReading: number;
  currentReading: number;
  date: string;
  units: number;
  billAmount: number;
}

interface DataContextType {
  consumers: Consumer[];
  readings: MeterReading[];
  addConsumer: (consumer: Omit<Consumer, 'id'>) => void;
  updateConsumer: (id: string, consumer: Omit<Consumer, 'id'>) => void;
  deleteConsumer: (id: string) => void;
  addReading: (reading: Omit<MeterReading, 'id'>) => void;
  getConsumerById: (id: string) => Consumer | undefined;
  getReadingsByConsumerId: (consumerId: string) => MeterReading[];
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  const [consumers, setConsumers] = useState<Consumer[]>([
    {
      id: 'C001',
      name: 'Rajesh Kumar',
      address: '123 MG Road, Bangalore',
      phone: '9876543210',
    },
    {
      id: 'C002',
      name: 'Priya Sharma',
      address: '456 Park Street, Delhi',
      phone: '9876543211',
    },
    {
      id: 'C003',
      name: 'Amit Patel',
      address: '789 Lake View, Mumbai',
      phone: '9876543212',
    },
  ]);

  const [readings, setReadings] = useState<MeterReading[]>([
    {
      id: 'R001',
      consumerId: 'C001',
      previousReading: 1000,
      currentReading: 1250,
      date: '2026-03-15',
      units: 250,
      billAmount: 1875,
    },
    {
      id: 'R002',
      consumerId: 'C002',
      previousReading: 2000,
      currentReading: 2300,
      date: '2026-03-18',
      units: 300,
      billAmount: 2250,
    },
    {
      id: 'R003',
      consumerId: 'C003',
      previousReading: 1500,
      currentReading: 1680,
      date: '2026-03-20',
      units: 180,
      billAmount: 1350,
    },
  ]);

  const login = (username: string, password: string): boolean => {
    // Simple authentication - admin/admin
    if (username === 'admin' && password === 'admin') {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const addConsumer = (consumer: Omit<Consumer, 'id'>) => {
    const newId = `C${String(consumers.length + 1).padStart(3, '0')}`;
    setConsumers([...consumers, { ...consumer, id: newId }]);
  };

  const updateConsumer = (id: string, consumer: Omit<Consumer, 'id'>) => {
    setConsumers(consumers.map(c => c.id === id ? { ...consumer, id } : c));
  };

  const deleteConsumer = (id: string) => {
    setConsumers(consumers.filter(c => c.id !== id));
    setReadings(readings.filter(r => r.consumerId !== id));
  };

  const addReading = (reading: Omit<MeterReading, 'id'>) => {
    const newId = `R${String(readings.length + 1).padStart(3, '0')}`;
    setReadings([...readings, { ...reading, id: newId }]);
  };

  const getConsumerById = (id: string) => {
    return consumers.find(c => c.id === id);
  };

  const getReadingsByConsumerId = (consumerId: string) => {
    return readings.filter(r => r.consumerId === consumerId);
  };

  return (
    <DataContext.Provider
      value={{
        consumers,
        readings,
        addConsumer,
        updateConsumer,
        deleteConsumer,
        addReading,
        getConsumerById,
        getReadingsByConsumerId,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
