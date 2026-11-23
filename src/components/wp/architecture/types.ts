/** Kind of box in a diagram, sets its colour and its legend entry */
export type NodeKind =
  | "client"
  | "gateway"
  | "service"
  | "bus"
  | "data"
  | "external"
  | "entity"
  /** Where untrusted code runs: drawn in red with a lock */
  | "sandbox";

/** A side, optionally with a position along it in %: "b", "t15", "t32", "t68", "t85" */
export type Side = "t" | "b" | "l" | "r" | `${"t" | "b" | "l" | "r"}${15 | 32 | 68 | 85}`;

export type GraphNode = {
  id: string;
  label: string;
  /** Second line: port, technology or key fields */
  sub?: string;
  kind: NodeKind;
  /** Position relative to its group (or to the canvas when there is no group) */
  x: number;
  y: number;
  w?: number;
  group?: string;
  /** Shown in the side panel when the node is clicked */
  details?: {
    about: string;
    tech?: string;
    talksTo?: string[];
    points?: string[];
  };
};

export type GraphGroup = {
  id: string;
  label: string;
  kind: NodeKind;
  x: number;
  y: number;
  w: number;
  h: number;
};

export type GraphEdge = {
  from: string;
  to: string;
  label?: string;
  /** Publish and consume (arrows at both ends) */
  both?: boolean;
  /** Force the sides the edge leaves from / arrives at (otherwise picked from the positions) */
  fromSide?: Side;
  toSide?: Side;
  /** Where the line turns (absolute canvas coordinates), to keep lines apart */
  cx?: number;
  cy?: number;
};

/** One step of the replayed request. A step starts once every step in `after` is done. */
export type SimStep = {
  id: string;
  node: string;
  after?: string[];
  /** Edges travelled during this step, as "from>to" */
  edges?: string[];
  log: string;
  /** Random duration range in ms */
  ms?: [number, number];
};

export type ArchitectureGraph = {
  id: string;
  title: string;
  /** Moving dashed lines when idle */
  animated?: boolean;
  nodes: GraphNode[];
  groups?: GraphGroup[];
  edges: GraphEdge[];
  sim?: {
    title: string;
    button: string;
    steps: SimStep[];
    done: string;
  };
};
