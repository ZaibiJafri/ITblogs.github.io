import React from 'react';

export interface Post {
    id: number;
    slug: string;
    title: string;
    date: string;
    author: string;
    category: string;
    excerpt: string;
    content: React.ReactNode;
    imageUrl: string;
}
