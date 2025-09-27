
export interface Story {
    id: number;
    title: string;
    author: string;
    content: string;
    excerpt: string;
    coverImage: string;
    tags: string[];
    likes: number;
    ratings: number[];
    createdAt: string;
}

export interface NewStory {
    title: string;
    content: string;
    excerpt: string;
    coverImage: string;
    tags: string[];
}

export enum Tab {
    Write = 'write',
    Library = 'library',
    Profile = 'profile'
}
