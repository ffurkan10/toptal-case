import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  //! seçili input name
  activeSelect: "",

};

const layoutSlice = createSlice({
  name: "layout",
  initialState,
  reducers: {
    setActiveSelect: (state, action) => {
      state.activeSelect = action.payload;
    },
  },
});

export const { setActiveSelect } = layoutSlice.actions;

export default layoutSlice.reducer;