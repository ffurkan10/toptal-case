import type { Post } from "../features/posts/types";
import type { User } from "../features/users/types";

interface UserWithPosts extends User {
  posts: Post[];
}

function mergeUsersWithPosts(users: User[], posts: Post[]): UserWithPosts[] {
  return users.map(u => ({
    ...u,
    posts: posts.filter(p => p.userId === u.id),
  }));
}

export default mergeUsersWithPosts;
