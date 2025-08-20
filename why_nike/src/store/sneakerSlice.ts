import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Sneaker } from '../types';
import { sneakers as initialSneakers } from '../data/sneakers';

interface SneakerState {
  sneakers: Sneaker[];
  selectedSneaker: Sneaker | null;
  loading: boolean;
}

const initialState: SneakerState = {
  sneakers: initialSneakers,
  selectedSneaker: null,
  loading: false,
};

const sneakerSlice = createSlice({
  name: 'sneakers',
  initialState,
  reducers: {
    setSneakers: (state, action: PayloadAction<Sneaker[]>) => {
      state.sneakers = action.payload;
    },
    addSneaker: (state, action: PayloadAction<Sneaker>) => {
      state.sneakers.push(action.payload);
    },
    setSelectedSneaker: (state, action: PayloadAction<Sneaker | null>) => {
      state.selectedSneaker = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { setSneakers, addSneaker, setSelectedSneaker, setLoading } = sneakerSlice.actions;
export default sneakerSlice.reducer;