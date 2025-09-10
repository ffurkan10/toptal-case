import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { NewUser, UserState } from "./types";
import { showModal } from "../modal/modalSlice";

export const getUsers = createAsyncThunk( "user/getUsers", async () => {
    try {
      const { data } = await axios.get("https://jsonplaceholder.typicode.com/users");
        console.log("Fetched users:", data);

      return data;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  }
);

export const addNewUser = createAsyncThunk( "user/addNewUser", async (userData: NewUser, thunkAPI) => {
    try {
      const { data } = await axios.post("https://jsonplaceholder.typicode.com/users", userData);
        console.log("Created user:", data);

        if (data){
          thunkAPI.dispatch(showModal(null));
        }

      return data;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  }
);

export const updateUser = createAsyncThunk( "user/updateUser", async (userData: NewUser, thunkAPI) => {
    try {
      const { data } = await axios.put(`https://jsonplaceholder.typicode.com/users/${userData?.id}`, userData);
        console.log("Updated user:", data);

        if (data){
          thunkAPI.dispatch(showModal(null));
        }

      return data;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  }
);

const initialState: UserState = {
    users: [],
    selectedUser: null,
    isLoading: false,
    isError: false,
}

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setSelectedUser(state, action) {
      state.selectedUser = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
    //! getUsers
    .addCase(getUsers.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
    })
    .addCase(getUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.users = action.payload;
    })
    .addCase(getUsers.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
    })

    //! addNewUser
    .addCase(addNewUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
    })
    .addCase(addNewUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.users = [action.payload, ...state.users];
    })
    .addCase(addNewUser.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
    })

    //! updateUser
    .addCase(updateUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
    })
    .addCase(updateUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.users = state.users.map(user => user.id === action.payload.id ? {...user, ...action.payload} : user);
    })
    .addCase(updateUser.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
    })

  }
});

export const { setSelectedUser } = userSlice.actions;

export default userSlice.reducer;