export type PostRecord = {
  id: string;
  title: string;
  category: string;
  style: string;
  content: string;
  youtubeUrl: string;
  likes: number;
};

export type ApiPostRecord = {
  id: number;
  category: string;
  title: string;
};

const storageKey = 'learning-manager-posts';

export const initialPosts: PostRecord[] = [
  { 
    id: 'attention', 
    title: 'ATTENTION ', 
    category: 'STUDY', 
    style: 'morning', 
    content: 'Attention is a mental process by which we select only one stimulus among a number of stimuli and attend to it. It is not possible for an individual to pay attention to several things at a time. He always selects one thing among various  things and then attends to it. Attention is a must for knowing (Cognition), feeling (Affection) and doing (Conation).Attention improves efficiency, sensation, perception, retention and as such is a must for acquiring knowledge and skill.', 
    youtubeUrl: 'https://youtu.be/nc8seEvHGHw?si=mwXtP8SXyZp4Kppd', 
    likes: 1 
  },
  { 
    id: 'prashat', 
    title: 'PRASHAST  App for inclusive education ', 
    category: 'STUDY', 
    style: 'color', 
    content: 'The PRASHAST (Pre-Assessment Holistic Screening Tool) app is a school-based screening tool developed by CIET-NCERT under the Ministry of Education to help educators identify students who may need further evaluation for 21 disability categories recognized under the Rights of Persons with Disabilities (RPwD) Act, 2016. ', 
    youtubeUrl: 'https://youtu.be/sZvy9cwyki8?si=oZN7Ig31nBllNzIF', 
    likes: 3 
  },
  { 
    id: 'folk-pedagogy', 
    title: 'Folk Pedagogy ', 
    category: 'STUDY', 
    style: 'weekend', 
    content: `Folk pedagogy refers to both the culturally inherited wisdom of communities and the intuitive, everyday beliefs teachers hold about how students learn. In educational theory and classroom practice, this concept shapes a teacher's daily activities in two distinct ways: through cultural tools used in instruction and through implicit mental models that guide classroom behavior.`, 
    youtubeUrl: '', 
    likes: 1 
  },
  { 
    id: 'somewhere-outside', 
    title: 'Somewhere outside', 
    category: 'TRAVEL', 
    style: 'outside', 
    content: 'A reminder to get outside and explore somewhere new.', 
    youtubeUrl: '', 
    likes: 0 
  },
  { 
    id: 'the-everyday-edit', 
    title: 'The everyday edit', 
    category: 'INSPIRATION', 
    style: 'edit', 
    content: 'A few useful ideas for the everyday.', 
    youtubeUrl: '', 
    likes: 0 
  },
  { 
    id: 'small-things', 
    title: 'Small things', 
    category: 'JOURNAL', 
    style: 'small', 
    content: 'Noticing the little things that make a day.', 
    youtubeUrl: '', 
    likes: 0 
  },
];

export const getPosts = (): PostRecord[] => {
  const savedPosts = window.localStorage.getItem(storageKey);

  if (!savedPosts) {
    return initialPosts;
  }

  const parsedPosts: unknown = JSON.parse(savedPosts);
  if (!Array.isArray(parsedPosts)) {
    throw new Error('Saved post data has an invalid format.');
  }

  return parsedPosts as PostRecord[];
};

export const savePost = (updatedPost: PostRecord): void => {
  const posts = getPosts();
  const updatedPosts = posts.map((post) => (
    post.id === updatedPost.id ? updatedPost : post
  ));

  if (!updatedPosts.some((post) => post.id === updatedPost.id)) {
    throw new Error('The post could not be found.');
  }

  window.localStorage.setItem(storageKey, JSON.stringify(updatedPosts));
};

export const updatePostLikes = (postId: string, liked: boolean): number => {
  const posts = getPosts();
  const post = posts.find((item) => item.id === postId);

  if (!post) {
    throw new Error('The post could not be found.');
  }

  const likes = Math.max(0, post.likes + (liked ? 1 : -1));
  savePost({ ...post, likes });
  return likes;
};

export const fetchApiPosts = async (): Promise<ApiPostRecord[]> => {
  const response = await fetch('https://back-stack-0cff.onrender.com/post');

  if (!response.ok) {
    throw new Error(`Unable to load posts (${response.status}).`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Post data has an invalid format.');
  }

  return data.filter((item): item is ApiPostRecord => (
    typeof item === 'object'
    && item !== null
    && typeof (item as ApiPostRecord).id === 'number'
    && typeof (item as ApiPostRecord).category === 'string'
    && typeof (item as ApiPostRecord).title === 'string'
  ));
};
