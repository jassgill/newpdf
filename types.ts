import React from 'react';

export interface Tool {
  id: string;
  title: string;
  description: string;
  icon: React.ReactElement<{ className?: string }>;
  color: string;
}

export interface ToolCategory {
  title: string;
  tools: Tool[];
}

export type EditorToolType = 'text' | 'image' | 'signature' | 'shape';

export interface EditorElement {
  id:string;
  type: EditorToolType;
  x: number;
  y: number;
  width: number;
  height: number;
  content: string;
  fontSize: number;
  fontFamily: string;
  isEditing?: boolean;
  rotation?: number;
  opacity?: number;
  color?: string;
  aspectRatio?: number;
  // Shape properties
  shapeType?: 'rectangle' | 'circle';
  fillColor?: string;
  strokeColor?: string;
  strokeWidth?: number;
}

export interface PdfPage {
  id: string;
  file: File;
  pageNumber: number;
  thumbnailUrl: string;
  rotation: 0 | 90 | 180 | 270;
}

export interface ImagePage {
  id: string;
  file: File;
  dataUrl: string;
  rotation: 0 | 90 | 180 | 270;
}

export type CompressionLevel = 'extreme' | 'recommended' | 'high';

// Updated to support thumbnails and rotation for a richer preview
export interface FilePreview {
  id: string;
  file: File;
  thumbnailUrl?: string; // Optional: will be generated for PDFs
  rotation: 0 | 90 | 180 | 270;
}

export type PdfToJpgMode = 'page-to-jpg' | 'extract-images';

export interface GeneratedImagePreview {
  id: string;
  url: string;
  filename: string;
}

export type PageView = 'about' | 'blog' | 'press' | 'legal';
export type NavigationType = 'home' | 'tool' | PageView;
export interface NavigationTarget {
  type: NavigationType;
  id?: string; // toolId for 'tool', pageId for 'page'
}