export interface Artifact {
  id: string;
  name: string;
  era: string;
  dynasty: string;
  purpose: string;
  location: string;
  kiln: string;
  glaze: string;
  shape: string;
  process: string;
  images: string[];
  description: string;
  craftDetail: {
    glaze: string;
    shape: string;
    firing: string;
  };
}

export interface Kiln {
  id: string;
  name: string;
  location: string;
  era: string;
  description: string;
  image: string;
}

export interface Glaze {
  id: string;
  name: string;
  color: string;
  description: string;
  image: string;
}

export interface Shape {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
}

export interface Process {
  id: string;
  name: string;
  steps: string[];
  description: string;
  image: string;
}

export interface WorkshopRoute {
  id: string;
  name: string;
  duration: string;
  description: string;
  steps: RouteStep[];
}

export interface RouteStep {
  order: number;
  title: string;
  description: string;
  duration: string;
}

export interface BookingInfo {
  methods: string[];
  price: string;
  capacity: string;
  notice: string[];
}

export interface SafetyRule {
  category: string;
  items: string[];
}

export type FilterCategory = 'kiln' | 'glaze' | 'shape' | 'process' | 'all';

export interface FilterState {
  kiln: string | null;
  glaze: string | null;
  shape: string | null;
  process: string | null;
}
