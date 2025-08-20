import { configureStore } from '@reduxjs/toolkit';
import sneakerSlice from './sneakerSlice';
import orderSlice from './orderSlice';
import authSlice from './authSlice';

export const store = configureStore({
  reducer: {
    sneakers: sneakerSlice,
    orders: orderSlice,
    auth: authSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;