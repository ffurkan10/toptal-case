export interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

export interface PostState {
    posts: Post[];
    isLoading: boolean;
    isError: boolean;
    selectedPost: Post | null;
    userPosts: Post[];
}

export interface NewPost {
    userId: number;
    title: string;
    body: string;
}

export interface UpdatePost {
    userId?: number;
    id?: number;
    title?: string;
    body?: string;
}