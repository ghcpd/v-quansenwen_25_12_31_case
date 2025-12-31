let idCounter = 0;

export const generateId = (prefix: string = 'id'): string => {
  idCounter++;
  return `${prefix}-${Date.now()}-${idCounter}`;
};

export const generatePostId = (): string => generateId('post');
export const generateCommentId = (): string => generateId('comment');
export const generateUserId = (): string => generateId('user');
