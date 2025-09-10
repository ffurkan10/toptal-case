import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import type { NewPost, Post, PostState, UpdatePost } from "./types";
import { showModal } from "../modal/modalSlice";

export const getAllPosts = createAsyncThunk( "post/getAllPosts", async () => {
    try {
      const { data } = await axios.get("https://jsonplaceholder.typicode.com/posts");
        console.log("Fetched posts:", data);

      return data;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  }
);

export const getPostDetail = createAsyncThunk( "post/getPostDetail", async (postId: number) => {
    try {
      const { data } = await axios.get(`https://jsonplaceholder.typicode.com/posts/${postId}`);
        console.log("Post detail:", data);

      return data;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  }
);

export const addNewPost = createAsyncThunk( "post/addNewPost", async (postData: NewPost, thunkAPI) => {
    try {
      const { data } = await axios.post("https://jsonplaceholder.typicode.com/posts", postData);
        console.log("Added new post:", data);
        if(data) {
          thunkAPI.dispatch(showModal(null));
        }

      return data;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  }
);

export const updatePost = createAsyncThunk( "post/updatePost", async ({postId, postData}: {postId: number|undefined, postData: UpdatePost}, thunkAPI) => {
    try {
      console.log(postId, postData);
      
      const { data } = await axios.put(`https://jsonplaceholder.typicode.com/posts/${postId}`, postData);
      console.log("Updated post:", data);

      if(data) {
        thunkAPI.dispatch(showModal(null));
      }

      return data;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  }
);

export const deletePost = createAsyncThunk( "post/deletePost", async (postId: number) => {
    try {
      const { data } = await axios.delete(`https://jsonplaceholder.typicode.com/posts/${postId}`);
        console.log("Deleted post:", data);

      return data;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  }
);

const initialState: PostState = {
    posts: [],
    selectedPost: null,
    userPosts: [],
    isLoading: false,
    isError: false,
}

const postSlice = createSlice({
  name: "post",
  initialState,
  reducers: {
    setSelectedPost: (state, action: PayloadAction<Post | null>) => {
      state.selectedPost = action.payload;
    },
    setUserPosts: (state, action) => {
      state.userPosts = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
    //! userPosts
    .addCase(getAllPosts.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
    })
    .addCase(getAllPosts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.posts = action.payload;
    })
    .addCase(getAllPosts.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
    })

    //! postDetail
    .addCase(getPostDetail.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
    })
    .addCase(getPostDetail.fulfilled, (state) => {
        state.isLoading = false;
        state.isError = false;
    })
    .addCase(getPostDetail.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
    })

    //! updatePost
    .addCase(updatePost.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
    })
    .addCase(updatePost.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.selectedPost = action.payload;
        state.posts = state.posts.map((post:Post) => post.id === action.payload.id ? action.payload : post);
        state.userPosts = state.userPosts.map((post:Post) => post.id === action.payload.id ? action.payload : post);
    })
    .addCase(updatePost.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
    })

    //! deletePost
    .addCase(deletePost.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
    })
    .addCase(deletePost.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.posts = state.posts.filter((post:Post) => post.id !== action.payload.id);
    })
    .addCase(deletePost.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
    })

    //! addNewPost
    .addCase(addNewPost.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
    })
    .addCase(addNewPost.fulfilled, (state, action : PayloadAction<Post>) => {
        state.isLoading = false;
        state.isError = false;
        state.posts = [action.payload, ...state.posts];
        state.userPosts = [action.payload, ...state.userPosts];
    })
    .addCase(addNewPost.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
    })

  }
});

export const { setSelectedPost, setUserPosts } = postSlice.actions;

export default postSlice.reducer;