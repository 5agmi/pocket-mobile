export interface VideoInterface {
  id: string;
  name: string;
  size: number;
  duration: number;
  width: number;
  height: number;
  modifiedAt: Date;
  type: string;
  url: string;
  thumbnail?: string;
}

export interface ImageInterface {
  id: string;
  name: string;
  size: number;
  modifiedAt: Date;
  type: string;
  url: string;
}

export interface DirectoryInterface {
  id: string;
  name: string;
  type: 'directory';
  modifiedAt: Date;
  url: string;
}

export type DataType = VideoInterface | DirectoryInterface | ImageInterface

export interface FilterState {
  type: 'name' | 'date' | 'size' 
  order: 'ascending' | 'descending'
  dirFirst: boolean
}

export interface UpdateFilter {
    (next: FilterState | ((prev: FilterState) => FilterState)): Promise<void>
}

export interface RenderItemInterface {
  (items: Record<string, any>): React.JSX.Element | null
}