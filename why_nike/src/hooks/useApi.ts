import { useState } from 'react';
import { Order, Sneaker } from '../types';

// Mock API functions
export const useApi = () => {
  const [loading, setLoading] = useState(false);

  const submitOrder = async (orderData: Omit<Order, 'id' | 'date' | 'status'>): Promise<Order> => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const order: Order = {
      ...orderData,
      id: Date.now().toString(),
      date: new Date().toISOString(),
      status: 'pending'
    };

    setLoading(false);
    return order;
  };

  const addSneakerToDatabase = async (sneaker: Omit<Sneaker, 'id'>): Promise<Sneaker> => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newSneaker: Sneaker = {
      ...sneaker,
      id: Date.now().toString()
    };

    setLoading(false);
    return newSneaker;
  };

  return {
    submitOrder,
    addSneakerToDatabase,
    loading
  };
};