export interface NotebookItem {
  id: string;
  src: string;
  title: string;
  description: string;
  category: string;
  alt: string;
  date?: string;
  width?: number;
  height?: number;
}

export interface NotebookDocument {
  id: string;
  title: string;
  description?: string;
  url: string;
}
