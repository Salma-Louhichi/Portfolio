"use client";

import "@xyflow/react/dist/style.css";
import React, {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import {
  BaseEdge,
  getSmoothStepPath,
  type EdgeProps,
  Background,
  BackgroundVariant,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type ReactFlowInstance,
  type NodeProps,
} from "@xyflow/react";
import { useTheme } from "next-themes";
import { Lock, Maximize2, MousePointerClick, Play, RotateCcw, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { architectureGraphs } from "./graphs";
import type { ArchitectureGraph, GraphNode, NodeKind, Side } from "./types";
import { ARCH_UI, SIM_I18N, type ArchLang } from "./i18n";
import { useTranslation } from "@/hooks/useTranslation";

import type { GraphOverlay, GraphOverlays } from "./i18n/types";

// translated node details, layer names, edge labels and replay lines, loaded per language
const OVERLAYS: Partial<Record<ArchLang, () => Promise<{ default: GraphOverlays }>>> = {
  fr: () => import("./i18n/fr"),
  de: () => import("./i18n/de"),
  ar: () => import("./i18n/ar"),
};

const localize = (graph: ArchitectureGraph, o?: GraphOverlay): ArchitectureGraph => {
  if (!o) return graph;
  return {
    ...graph,
    groups: graph.groups?.map((g) => ({ ...g, label: o.groups?.[g.id] ?? g.label })),
    nodes: graph.nodes.map((n) => {
      const d = o.nodes?.[n.id];
      return d && n.details ? { ...n, details: { ...n.details, ...d } } : n;
    }),
    edges: graph.edges.map((e) => ({ ...e, label: o.edges?.[`${e.from}>${e.to}`] ?? e.label })),
    sim: graph.sim && {
      ...graph.sim,
      steps: graph.sim.steps.map((st) => ({ ...st, log: o.steps?.[st.id] ?? st.log })),
    },
  };
};

/** The graph with its text in the visitor's language (English while loading or when missing) */
const useLocalizedGraph = (graph?: ArchitectureGraph) => {
  const { lang } = useTranslation();
  const [overlays, setOverlays] = useState<GraphOverlays | null>(null);
  useEffect(() => {
    const load = OVERLAYS[lang as ArchLang];
    if (!load) return setOverlays(null);
    let alive = true;
    load().then((m) => alive && setOverlays(m.default));
    return () => {
      alive = false;
    };
  }, [lang]);
  return useMemo(
    () => (graph ? localize(graph, overlays?.[graph.id]) : graph),
    [graph, overlays],
  );
};

/** Interface text in the visitor's language */
const useArchText = (graph?: ArchitectureGraph) => {
  const { lang } = useTranslation();
  const l = (lang ?? "en") as ArchLang;
  const ui = ARCH_UI[l] ?? ARCH_UI.en;
  const simT = (graph && SIM_I18N[graph.id]?.[l]) || graph?.sim;
  const title = graph
    ? `${graph.title.split(" — ")[0]} — ${graph.id.endsWith("-data") ? ui.dataModel : ui.systemArchitecture}`
    : "";
  return { ui, simT, title };
};

// ─── Look ────────────────────────────────────────────────────────────────────

const KIND: Record<NodeKind, { color: string; label: string }> = {
  client: { color: "#0ea5e9", label: "Client" },
  gateway: { color: "#f59e0b", label: "Gateway" },
  service: { color: "#ec4899", label: "Service" },
  bus: { color: "#f97316", label: "Event bus" },
  data: { color: "#10b981", label: "Data store" },
  external: { color: "#8b5cf6", label: "External API" },
  entity: { color: "#ec4899", label: "Collection" },
  sandbox: { color: "#dc2626", label: "Sandbox" },
};

const NODE_W = 168;
const NODE_H = 56;
/** Sizes are known, so React Flow must not hide and re-measure the boxes each time they change
 *  (they sometimes stayed hidden) */
const fixedSize = (width: number, height: number) => ({
  style: { width, height },
  measured: { width, height },
});
const PINK = "#ec4899";
// keeps the drawing clear of the zoom buttons on the left
const FIT_PADDING = { top: "16px", bottom: "16px", left: "52px", right: "16px" } as const;

type Status = "idle" | "running" | "done";

type BoxData = {
  node: GraphNode;
  showStatus: boolean;
  status: Status;
  dimmed: boolean;
  selected: boolean;
};

type LayerData = { label: string; kind: NodeKind; dimmed: boolean };

// Each side has invisible source/target handles at 15, 32, 50, 68 and 85 % so that
// several lines can reach one box without overlapping
const SIDES: { side: "t" | "b" | "l" | "r"; pos: Position }[] = [
  { side: "t", pos: Position.Top },
  { side: "b", pos: Position.Bottom },
  { side: "l", pos: Position.Left },
  { side: "r", pos: Position.Right },
];
const STOPS = [15, 32, 50, 68, 85];
const Handles = () => (
  <>
    {SIDES.flatMap(({ side, pos }) =>
      STOPS.map((pct) => {
        const id = pct === 50 ? side : `${side}${pct}`;
        const style =
          side === "t" || side === "b"
            ? { left: `${pct}%` }
            : { top: `${pct}%` };
        return (
          <React.Fragment key={id}>
            <Handle
              id={id}
              type="source"
              position={pos}
              style={style}
              className="!opacity-0 !pointer-events-none"
            />
            <Handle
              id={`${id}-in`}
              type="target"
              position={pos}
              style={style}
              className="!opacity-0 !pointer-events-none"
            />
          </React.Fragment>
        );
      }),
    )}
  </>
);

/** Right-angled line that can turn at a fixed x / y */
type RouteData = { cx?: number; cy?: number };
const RouteEdge = memo((props: EdgeProps<Edge<RouteData>>) => {
  const [path, labelX, labelY] = getSmoothStepPath({
    sourceX: props.sourceX,
    sourceY: props.sourceY,
    sourcePosition: props.sourcePosition,
    targetX: props.targetX,
    targetY: props.targetY,
    targetPosition: props.targetPosition,
    borderRadius: 10,
    centerX: props.data?.cx,
    centerY: props.data?.cy,
  });
  return (
    <BaseEdge
      path={path}
      labelX={labelX}
      labelY={labelY}
      label={props.label}
      labelStyle={props.labelStyle}
      labelShowBg
      labelBgStyle={props.labelBgStyle}
      labelBgPadding={props.labelBgPadding}
      labelBgBorderRadius={props.labelBgBorderRadius}
      markerEnd={props.markerEnd}
      markerStart={props.markerStart}
      style={props.style}
      interactionWidth={0}
    />
  );
});
RouteEdge.displayName = "RouteEdge";
const edgeTypes = { route: RouteEdge };

const BoxNode = memo(({ data }: NodeProps<Node<BoxData>>) => {
  const { node, status, dimmed, selected, showStatus } = data;
  const color = KIND[node.kind].color;
  return (
    <div
      className={cn(
        "relative flex h-full w-full cursor-pointer flex-col justify-center rounded-lg border bg-white ps-3 pe-5 font-poppins shadow-sm transition-all duration-300 dark:bg-zinc-900",
        "border-zinc-300/80 dark:border-zinc-700/80 hover:shadow-md",
        dimmed && "opacity-35",
        status === "running" && "shadow-[0_0_0_3px_rgba(236,72,153,0.25)]",
        selected && "ring-2 ring-pink-500/70",
        node.kind === "sandbox" && "outline outline-2 outline-offset-[5px] outline-dashed outline-red-500/50",
      )}
      style={{ borderInlineStartWidth: 4, borderInlineStartColor: color }}
    >
      <Handles />
      <span className="flex items-center gap-1 truncate text-[12.5px] font-semibold leading-tight text-zinc-900 dark:text-zinc-100">
        {node.kind === "sandbox" && <Lock size={11} strokeWidth={2.6} className="shrink-0 text-red-600" />}
        {node.label}
      </span>
      {node.sub && (
        <span className="truncate font-mono text-[10.5px] leading-tight text-zinc-500 dark:text-zinc-400 mt-0.5">
          {node.sub}
        </span>
      )}
      {/* status dot */}
      {showStatus && (
        <span className="absolute end-2.5 top-2.5 flex size-2">
          {status === "running" && (
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-pink-500 opacity-75" />
          )}
          <span
            className={cn(
              "relative inline-flex size-2 rounded-full",
              status === "running"
                ? "bg-pink-500"
                : status === "done"
                  ? "bg-emerald-500"
                  : "bg-zinc-300 dark:bg-zinc-600",
            )}
          />
        </span>
      )}
    </div>
  );
});
BoxNode.displayName = "BoxNode";

const LayerNode = memo(({ data }: NodeProps<Node<LayerData>>) => {
  const color = KIND[data.kind].color;
  return (
    <div
      className={cn(
        "h-full w-full rounded-xl border transition-opacity duration-300",
        data.dimmed && "opacity-50",
      )}
      style={{ background: `${color}0d`, borderColor: `${color}40` }}
    >
      <Handles />
      <span
        dir="auto" className="absolute start-3 top-2.5 font-poppins text-[10px] font-bold uppercase tracking-[0.14em]"
        style={{ color }}
      >
        {data.label}
      </span>
    </div>
  );
});
LayerNode.displayName = "LayerNode";

const nodeTypes = { box: BoxNode, layer: LayerNode };

// ─── Replay of a request (walks the steps in dependency order) ──────────────

type LogLine = { id?: string; t: number; node: string; text: string; done?: boolean };

const useSimulation = (graph: ArchitectureGraph) => {
  const [status, setStatus] = useState<Record<string, Status>>({});
  const [activeEdges, setActiveEdges] = useState<string[]>([]);
  const [visitedEdges, setVisitedEdges] = useState<string[]>([]);
  const [log, setLog] = useState<LogLine[]>([]);
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clear, []);

  const run = useCallback(() => {
    const steps = graph.sim?.steps;
    if (!steps) return;
    clear();
    setStatus({});
    setActiveEdges([]);
    setVisitedEdges([]);
    setLog([]);
    setPhase("running");
    const t0 = performance.now();
    const started = new Set<string>();
    const finished = new Set<string>();

    const launch = () => {
      for (const s of steps) {
        if (started.has(s.id) || !(s.after ?? []).every((d) => finished.has(d)))
          continue;
        started.add(s.id);
        const edges = s.edges ?? [];
        setStatus((st) => ({ ...st, [s.node]: "running" }));
        setActiveEdges((a) => [...a, ...edges]);
        setLog((l) => [
          ...l,
          { t: performance.now() - t0, id: s.id, node: s.node, text: s.log },
        ]);
        const [min, max] = s.ms ?? [650, 1050];
        timers.current.push(
          setTimeout(
            () => {
              finished.add(s.id);
              setStatus((st) => ({ ...st, [s.node]: "done" }));
              setActiveEdges((a) => a.filter((e) => !edges.includes(e)));
              setVisitedEdges((v) => [...v, ...edges]);
              if (finished.size === steps.length) {
                setLog((l) => [
                  ...l,
                  {
                    t: performance.now() - t0,
                    node: "",
                    text: graph.sim!.done,
                    done: true,
                  },
                ]);
                setPhase("done");
              } else launch();
            },
            min + Math.random() * (max - min),
          ),
        );
      }
    };
    launch();
  }, [graph]);

  const reset = useCallback(() => {
    clear();
    setStatus({});
    setActiveEdges([]);
    setVisitedEdges([]);
    setLog([]);
    setPhase("idle");
  }, []);

  return { status, activeEdges, visitedEdges, log, phase, run, reset };
};

// ─── Graph → React Flow ──────────────────────────────────────────────────────

const absolutePos = (graph: ArchitectureGraph, id: string) => {
  const g = graph.groups?.find((x) => x.id === id);
  if (g) return { x: g.x, y: g.y, w: g.w, h: g.h };
  const n = graph.nodes.find((x) => x.id === id)!;
  const parent = graph.groups?.find((x) => x.id === n.group);
  return {
    x: n.x + (parent?.x ?? 0),
    y: n.y + (parent?.y ?? 0),
    w: n.w ?? NODE_W,
    h: NODE_H,
  };
};

/** Sides facing each other, when the edge does not set them */
const pickSides = (
  graph: ArchitectureGraph,
  from: string,
  to: string,
): [Side, Side] => {
  const a = absolutePos(graph, from);
  const b = absolutePos(graph, to);
  const dx = b.x + b.w / 2 - (a.x + a.w / 2);
  const dy = b.y + b.h / 2 - (a.y + a.h / 2);
  if (Math.abs(dy) > Math.abs(dx) * 0.5)
    return dy > 0 ? ["b", "t"] : ["t", "b"];
  return dx > 0 ? ["r", "l"] : ["l", "r"];
};

// ─── Canvas ──────────────────────────────────────────────────────────────────

type SimState = ReturnType<typeof useSimulation>;

const Canvas = ({
  graph,
  sim,
  selected,
  onSelect,
  expanded,
  height,
}: {
  graph: ArchitectureGraph;
  sim: SimState;
  selected: string | null;
  onSelect: (id: string | null) => void;
  expanded: boolean;
  height?: number;
}) => {
  const { resolvedTheme } = useTheme();
  const flow = useRef<ReactFlowInstance | null>(null);
  // refit after a resize, once React Flow has measured the new size
  useEffect(() => {
    const id = setTimeout(
      () => flow.current?.fitView({ padding: FIT_PADDING, duration: 150 }),
      80,
    );
    return () => clearTimeout(id);
  }, [height]);
  const isDark = resolvedTheme === "dark";
  const simOn = sim.phase !== "idle";

  const involved = useMemo(
    () => new Set(graph.sim?.steps.map((s) => s.node)),
    [graph],
  );

  const nodes = useMemo<Node[]>(() => {
    const groups: Node[] = (graph.groups ?? []).map((g) => ({
      id: g.id,
      type: "layer",
      position: { x: g.x, y: g.y },
      data: { label: g.label, kind: g.kind, dimmed: false },
      ...fixedSize(g.w, g.h),
      selectable: false,
      draggable: false,
      zIndex: 0,
    }));
    const boxes: Node[] = graph.nodes.map((n) => ({
      id: n.id,
      type: "box",
      position: { x: n.x, y: n.y },
      parentId: n.group,
      extent: n.group ? ("parent" as const) : undefined,
      data: {
        node: n,
        showStatus: !!graph.sim,
        status: sim.status[n.id] ?? "idle",
        dimmed: simOn && !involved.has(n.id),
        selected: selected === n.id,
      },
      ...fixedSize(n.w ?? NODE_W, NODE_H),
      zIndex: 1,
    }));
    return [...groups, ...boxes];
  }, [graph, sim.status, simOn, involved, selected]);

  const edges = useMemo<Edge[]>(() => {
    const idle = isDark ? "#685462" : "#b9a0ae";
    return graph.edges.map((e) => {
      const id = `${e.from}>${e.to}`;
      const active = sim.activeEdges.includes(id);
      const visited = sim.visitedEdges.includes(id);
      const [auto0, auto1] = pickSides(graph, e.from, e.to);
      const fs = e.fromSide ?? auto0;
      const ts = e.toSide ?? auto1;
      const color = active ? PINK : visited ? "rgba(236,72,153,0.55)" : idle;
      const marker = {
        type: MarkerType.ArrowClosed,
        color,
        width: 14,
        height: 14,
      };
      return {
        id,
        source: e.from,
        target: e.to,
        sourceHandle: fs,
        targetHandle: `${ts}-in`,
        type: "route",
        data: { cx: e.cx, cy: e.cy },
        animated: active || (!!graph.animated && !simOn),
        label: e.label,
        markerEnd: marker,
        markerStart: e.both ? marker : undefined,
        zIndex: active ? 3 : 2,
        style: {
          stroke: color,
          strokeWidth: active ? 2.4 : 1.4,
          opacity: simOn && !active && !visited ? 0.3 : 1,
          transition: "opacity 300ms, stroke 300ms",
        },
        labelStyle: {
          fontSize: 10,
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          fill: active ? PINK : isDark ? "#e3c8d6" : "#685462",
        },
        labelBgStyle: {
          fill: isDark ? "#21181e" : "#ffffff",
          fillOpacity: 0.95,
        },
        labelBgPadding: [5, 2] as [number, number],
        labelBgBorderRadius: 4,
      };
    });
  }, [graph, sim.activeEdges, sim.visitedEdges, simOn, isDark]);

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      edgeTypes={edgeTypes}
      colorMode={isDark ? "dark" : "light"}
      fitView
      fitViewOptions={{ padding: FIT_PADDING }}
      onInit={(inst) => (flow.current = inst)}
      minZoom={0.2}
      maxZoom={2}
      nodesConnectable={false}
      elementsSelectable={false}
      // inline, the wheel scrolls the page; in full screen it zooms
      zoomOnScroll={expanded}
      preventScrolling={expanded}
      zoomOnDoubleClick={false}
      onNodeClick={(_, n) =>
        n.type === "box" && onSelect(n.id === selected ? null : n.id)
      }
      onPaneClick={() => onSelect(null)}
      proOptions={{ hideAttribution: true }}
      style={{ background: "transparent" }}
    >
      <Background
        variant={BackgroundVariant.Dots}
        gap={18}
        size={1}
        color={isDark ? "#4f3f4a" : "#e3c8d6"}
      />
      <Controls showInteractive={false} position="bottom-left" />
    </ReactFlow>
  );
};

// ─── Side panels ─────────────────────────────────────────────────────────────

const Details = ({
  graph,
  id,
}: {
  graph: ArchitectureGraph;
  id: string | null;
}) => {
  const { ui } = useArchText(graph);
  const node = graph.nodes.find((n) => n.id === id);
  if (!node)
    return (
      <div className="flex h-full min-h-28 flex-col items-center justify-center gap-2 text-center text-[13px] text-muted-foreground">
        <MousePointerClick size={18} strokeWidth={1.6} />
        {ui.clickBox}
      </div>
    );
  const d = node.details;
  return (
    <div className="flex flex-col gap-2 text-[13px] leading-relaxed">
      <div className="flex items-center gap-2">
        <span
          className="size-2.5 shrink-0 rounded-sm"
          style={{ background: KIND[node.kind].color }}
        />
        <span className="font-semibold text-foreground">{node.label}</span>
        <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
          {ui.kinds[node.kind][0]}
        </span>
      </div>
      {d?.about && <p className="text-muted-foreground">{d.about}</p>}
      {d?.points?.length ? (
        <ul className="flex flex-col gap-1 text-muted-foreground">
          {d.points.map((p) => (
            <li
              key={p}
              className="relative ps-3.5 before:absolute before:start-0 before:top-[0.6em] before:size-1.5 before:rounded-full before:bg-pink-500"
            >
              {p}
            </li>
          ))}
        </ul>
      ) : null}
      {d?.tech && (
        <p className="text-[12px]">
          <span className="font-semibold text-foreground">{ui.tech} · </span>
          <span className="text-muted-foreground">{d.tech}</span>
        </p>
      )}
      {d?.talksTo?.length ? (
        <p className="text-[12px]">
          <span className="font-semibold text-foreground">{ui.talksTo} · </span>
          <span className="text-muted-foreground">{d.talksTo.join(", ")}</span>
        </p>
      ) : null}
    </div>
  );
};

const fmt = (ms: number) => `+${(ms / 1000).toFixed(2)}s`;

const Feed = ({ graph, sim }: { graph: ArchitectureGraph; sim: SimState }) => {
  const { ui, simT } = useArchText(graph);
  const { lang } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.scrollTo({
      top: ref.current.scrollHeight,
      behavior: "smooth",
    });
  }, [sim.log.length]);
  const label = (id: string) =>
    graph.nodes.find((n) => n.id === id)?.label ?? id;
  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} className="flex h-full flex-col overflow-hidden rounded-lg bg-zinc-950 font-mono text-[11.5px] leading-relaxed text-zinc-300 ring-1 ring-zinc-800">
      <div className="flex items-center gap-2 border-b border-zinc-800 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-zinc-500">
        <span
          className={cn(
            "size-1.5 rounded-full",
            sim.phase === "running"
              ? "bg-pink-500 animate-pulse"
              : "bg-zinc-600",
          )}
        />
        {ui.eventFeed}
      </div>
      <div ref={ref} className="min-h-0 flex-1 overflow-y-auto px-3 py-2">
        {!sim.log.length && (
          <p className="text-zinc-500">
            {ui.waiting}{" "}
            <span className="text-pink-400">{simT?.button}</span>
          </p>
        )}
        {sim.log.map((l, i) => (
          <p
            key={i}
            className={cn(
              "animate-[fadeIn_.25s_ease]",
              l.done && "text-emerald-400",
            )}
          >
            <span dir="ltr" className="inline-block text-zinc-500">{fmt(l.t)}</span>{" "}
            {!l.done && <span className="text-pink-400">{label(l.node)} </span>}
            {/* looked up here: the replay can start before the translation has loaded */}
            {l.done ? simT?.done : (graph.sim?.steps.find((s) => s.id === l.id)?.log ?? l.text)}
          </p>
        ))}
      </div>
    </div>
  );
};

const Legend = ({ graph }: { graph: ArchitectureGraph }) => {
  const { ui } = useArchText(graph);
  const counts = graph.nodes.reduce<Partial<Record<NodeKind, number>>>(
    (acc, n) => {
      acc[n.kind] = (acc[n.kind] ?? 0) + 1;
      return acc;
    },
    {},
  );
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11.5px] text-muted-foreground">
      {(Object.keys(counts) as NodeKind[]).map((k) => (
        <span key={k} className="inline-flex items-center gap-1.5">
          <span
            className="size-2.5 rounded-sm"
            style={{ background: KIND[k].color }}
          />
          <span className="font-semibold text-foreground">{counts[k]}</span>
          {ui.kinds[k][counts[k]! > 1 ? 1 : 0]}
        </span>
      ))}
    </div>
  );
};

// ─── Component ───────────────────────────────────────────────────────────────

/** Size of the whole drawing, to give the inline canvas the right height */
const bounds = (graph: ArchitectureGraph) => {
  const boxes = [
    ...(graph.groups ?? []),
    ...graph.nodes
      .filter((n) => !n.group)
      .map((n) => ({ x: n.x, y: n.y, w: n.w ?? NODE_W, h: NODE_H })),
  ];
  const w =
    Math.max(...boxes.map((b) => b.x + b.w)) -
    Math.min(...boxes.map((b) => b.x));
  const h =
    Math.max(...boxes.map((b) => b.y + b.h)) -
    Math.min(...boxes.map((b) => b.y));
  return { w, h };
};

export function ArchitectureFlow({ graph: graphId }: { graph: string }) {
  const graph = useLocalizedGraph(architectureGraphs[graphId]) as ArchitectureGraph;
  const sim = useSimulation(graph);
  const { ui, simT, title: graphTitle } = useArchText(graph);
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const autoPlayed = useRef(false);
  const [height, setHeight] = useState(420);

  // Height follows the width so the drawing fills the canvas. Measured before the
  // first paint so React Flow starts at the right size.
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el || !graph) return;
    const { w, h } = bounds(graph);
    const fit = (width: number) => {
      // phones get a taller canvas (zoom with the buttons or open full screen)
      const min = width < 640 ? 380 : 300;
      setHeight(Math.round(Math.min(640, Math.max(min, (width * h) / w + 40))));
    };
    fit(el.clientWidth);
    const ro = new ResizeObserver(([entry]) => fit(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [graph]);

  // Play the request once, the first time the diagram is on screen
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !graph?.sim) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !autoPlayed.current) {
          autoPlayed.current = true;
          sim.run();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [graph, sim.run]);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setExpanded(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [expanded]);

  if (!graph) return null;

  const toolbar = (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <Legend graph={graph} />
      <div className="flex items-center gap-1.5">
        {graph.sim && (
          <button
            type="button"
            onClick={sim.phase === "running" ? sim.reset : sim.run}
            className="inline-flex items-center gap-1.5 rounded-full bg-pink-500 px-3 py-1.5 text-[12px] font-semibold text-white shadow-sm transition hover:bg-pink-600"
          >
            {sim.phase === "running" ? (
              <RotateCcw size={13} />
            ) : (
              <Play size={13} fill="currentColor" />
            )}
            {sim.phase === "running" ? ui.stop : simT?.button}
          </button>
        )}
        <button
          type="button"
          onClick={() => setExpanded((x) => !x)}
          aria-label={expanded ? ui.closeFullScreen : ui.fullScreen}
          className="inline-flex size-8 items-center justify-center rounded-full border border-zinc-500/25 text-muted-foreground transition hover:text-foreground"
        >
          {expanded ? <X size={15} /> : <Maximize2 size={14} />}
        </button>
      </div>
    </div>
  );

  const canvas = (
    <Canvas
      graph={graph}
      sim={sim}
      selected={selected}
      onSelect={setSelected}
      expanded={expanded}
      height={expanded ? undefined : height}
    />
  );

  return (
    <div
      ref={rootRef}
      className="not-prose my-2 flex flex-col gap-3 font-poppins"
    >
      {toolbar}
      <div
        dir="ltr"
        className="relative overflow-hidden rounded-xl border border-zinc-500/20 bg-zinc-50/60 dark:bg-zinc-900/40"
        style={{ height }}
      >
        {!expanded && canvas}
        {graph.sim && sim.phase !== "idle" && (
          <span className="pointer-events-none absolute end-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-zinc-700 shadow-sm ring-1 ring-zinc-500/15 dark:bg-zinc-900/90 dark:text-zinc-300">
            {simT?.title}
          </span>
        )}
      </div>
      <p className="-mt-1 text-[12px] text-muted-foreground sm:hidden">
        Tip: open it full screen to zoom in and read the details.
      </p>
      <div className={cn("grid gap-3", graph.sim && "sm:grid-cols-2")}>
        <div className="rounded-lg border border-zinc-500/20 p-3">
          <Details graph={graph} id={selected} />
        </div>
        {graph.sim && (
          <div className="h-56">
            <Feed graph={graph} sim={sim} />
          </div>
        )}
      </div>

      {expanded &&
        createPortal(
          <div
            dir="ltr"
            className="fixed inset-0 z-[300] flex flex-col gap-3 bg-background/95 p-4 font-poppins backdrop-blur-sm md:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={graphTitle}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-foreground">
                {graphTitle}
              </h3>
              <span className="hidden text-[11px] text-muted-foreground md:inline">
                {ui.scrollHint}
              </span>
            </div>
            {toolbar}
            <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-[1fr_360px]">
              <div className="relative min-h-[50vh] overflow-hidden rounded-xl border border-zinc-500/20 bg-zinc-50/60 dark:bg-zinc-900/40">
                {canvas}
              </div>
              <div className="flex min-h-0 flex-col gap-3">
                <div className="rounded-lg border border-zinc-500/20 p-3">
                  <Details graph={graph} id={selected} />
                </div>
                {graph.sim && (
                  <div className="min-h-48 flex-1">
                    <Feed graph={graph} sim={sim} />
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
