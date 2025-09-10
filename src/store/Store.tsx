import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/users/userSlice";
import postReducer from "../features/posts/postSlice";
import modalReducer from "../features/modal/modalSlice";
import layoutReducer from "../features/layout/layoutSlice";

const Store = configureStore({
    reducer: {
        user: userReducer,
        post: postReducer,
        modal: modalReducer,
        layout: layoutReducer,
    },
});

export type RootState = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;

export default Store
