import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { type User } from '../types/types';

interface UserState {
  user: User | null;
}

const initialState: UserState = { user: null };

const userSlice = createSlice({
  name: 'userAuth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<User>) => { state.user = action.payload; },
    logout: (state) => { state.user = null; },
  },
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;
