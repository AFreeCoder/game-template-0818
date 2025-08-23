"use client";

import React from 'react';
import type { ContentConfig, GamePageContent } from '@/config/content-types';

// 内容上下文
const ContentContext = React.createContext<ContentConfig | GamePageContent | null>(null);

// 内容提供器组件
interface ContentProviderProps {
  content: ContentConfig | GamePageContent;
  children: React.ReactNode;
}

export function ContentProvider({ content, children }: ContentProviderProps) {
  return (
    <ContentContext.Provider value={content}>
      {children}
    </ContentContext.Provider>
  );
}

// 使用内容的Hook
export function useContent() {
  const content = React.useContext(ContentContext);
  return content;
}

// 获取特定section内容的Hook
export function useSectionContent<T = any>(sectionKey: string): T | null {
  const content = useContent();
  if (!content || !(sectionKey in content)) {
    return null;
  }
  return (content as any)[sectionKey];
}
