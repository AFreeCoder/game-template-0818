"use client";
import React from 'react';
import type { SectionConfig } from "@/config/site-config";
import { registry } from "@/components/registry";
import { useContent } from "@/components/content-provider";

export function PageRenderer({ sections }: { sections: SectionConfig[] }) {
  const content = useContent();
  
  return (
    <>
      {sections.filter(s => s.visible ?? true).map((s, i) => {
        const Cmp = registry[s.key];
        if (!Cmp) return null;
        
        // 如果section指定了使用内容配置，则注入相应的内容
        let props = { ...(s.props || {}) };
        if (s.props?.useContent && content) {
          const contentKey = s.props.useContent;
          if (contentKey in content) {
            props.content = (content as any)[contentKey];
          }
        }
        
        return <Cmp key={`${s.key}-${i}`} {...props} />;
      })}
    </>
  );
}


