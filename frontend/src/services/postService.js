import { request } from './http';

export const postService = {
  getPosts: () => request('/posts.php'),
  getMyPosts: () => request('/my-posts.php'),
  getPost: (id) => request(`/post.php?id=${encodeURIComponent(id)}`),
  createPost: (title, content, imageFile) => {
    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    if (imageFile) {
      formData.append('image', imageFile);
    }
    return request('/create-post.php', {
      method: 'POST',
      body: formData,
    });
  },
  updatePost: (id, title, content, imageFile) => {
    const formData = new FormData();
    formData.append('id', String(id));
    formData.append('title', title);
    formData.append('content', content);
    if (imageFile) {
      formData.append('image', imageFile);
    }
    return request('/update-post.php', {
      method: 'POST',
      body: formData,
    });
  },
};
