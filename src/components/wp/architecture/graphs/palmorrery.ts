import type { ArchitectureGraph } from "../types";

/* Everything runs in the visitor's browser: there is no back end, and the camera
   image never leaves the tracking worker. */

export const palmorreryArchitecture: ArchitectureGraph = {
  id: "palmorrery",
  title: "Palmorrery — system architecture",
  animated: true,
  groups: [
    { id: "g-client", label: "Visitor", kind: "client", x: 0, y: 0, w: 812, h: 112 },
    { id: "g-app", label: "Visitor's browser · apps/web", kind: "service", x: 0, y: 152, w: 812, h: 112 },
    { id: "g-pkg", label: "Packages · no DOM", kind: "gateway", x: 0, y: 304, w: 812, h: 112 },
    { id: "g-more", label: "Also in the browser", kind: "service", x: 0, y: 456, w: 812, h: 112 },
    { id: "g-data", label: "Browser storage", kind: "data", x: 0, y: 608, w: 812, h: 112 },
    { id: "g-ext", label: "Outside", kind: "external", x: 852, y: 152, w: 200, h: 568 },
  ],
  nodes: [
    {
      id: "cam", label: "Webcam", sub: "camera frames", kind: "client", group: "g-client", x: 16, y: 40,
      details: { about: "Optional: the app also works with mouse, touch and keyboard. The video is never uploaded.", talksTo: ["Tracking worker"] },
    },
    {
      id: "input", label: "Mouse, touch, keys", sub: "DOM events", kind: "client", group: "g-client", x: 424, y: 40,
      details: { about: "Every gesture has an equivalent without a camera: drag, zoom, click a part, or use the keyboard.", talksTo: ["3D stage"] },
    },
    {
      id: "worker", label: "Tracking worker", sub: "MediaPipe", kind: "service", group: "g-app", x: 16, y: 40,
      details: {
        about: "Finds 21 points per hand in each camera frame, away from the page's main thread, so the 3D scene never freezes.",
        tech: "Web Worker, MediaPipe (WebAssembly + GPU)",
        talksTo: ["gesture-engine, by postMessage"],
        points: ["About 33 ms per frame with a real webcam", "One frame in progress at a time: late frames are dropped, not queued"],
      },
    },
    {
      id: "control", label: "Gesture controller", sub: "8 gestures", kind: "service", group: "g-app", x: 220, y: 40,
      details: { about: "Turns a stable gesture into an action: expand, assemble, rotate, inspect, pull out, zoom, change model or travel in time.", talksTo: ["3D stage"] },
    },
    {
      id: "stage", label: "3D stage", sub: "Three.js · 4 models", kind: "service", group: "g-app", x: 424, y: 40,
      details: {
        about: "Draws the Solar System, the Milky Way, Earth Interior and the Sun as particles that can be taken apart.",
        tech: "Three.js",
        points: ["About 47,000 particles in the Solar System, 112,000 in the Milky Way", "60 fps while tracking a hand (M1 MacBook Air)"],
      },
    },
    {
      id: "class", label: "Classroom", sub: "PeerJS client", kind: "service", group: "g-app", x: 628, y: 40,
      details: {
        about: "The teacher's view travels straight to the students' browsers: messages of about 200 bytes, 15 times a second.",
        tech: "WebRTC data channels, PeerJS",
        talksTo: ["Student browsers", "PeerJS server"],
        points: ["Up to 60 viewers per class", "The teacher can hand control to one student, and take it back"],
      },
    },
    {
      id: "engine", label: "gesture-engine", sub: "published on npm", kind: "gateway", group: "g-pkg", x: 16, y: 40,
      details: {
        about: "Turns the 21 points into features that do not depend on hand size, position or rotation, then applies rules, a 120 ms hold and a One Euro filter.",
        tech: "TypeScript, no DOM",
        points: ["93.6 % of 3,662 scored frames correct, on 4 recorded sessions from one person", "Recorded sessions are replayed in CI"],
      },
    },
    {
      id: "orbital", label: "orbital", sub: "NASA JPL elements", kind: "gateway", group: "g-pkg", x: 424, y: 40,
      details: {
        about: "Planet and Moon positions for any date from 1800 to 2050, and the eclipse finder.",
        tech: "TypeScript, Kepler equation solver",
        points: ["Worst planet error about 0.17° over 80 NASA reference positions", "All 54 eclipses from 2017 to 2028, as in NASA's catalogue"],
      },
    },
    {
      id: "protocol", label: "protocol", sub: "Zod schemas", kind: "gateway", group: "g-pkg", x: 628, y: 40,
      details: { about: "The classroom's message schemas, room codes and rate limiter. Every message is validated on arrival.", tech: "TypeScript, Zod", points: ["8 message types, at most 4,096 bytes each"] },
    },
    {
      id: "trainer", label: "Gesture trainer", sub: "k-NN + TensorFlow.js", kind: "service", group: "g-more", x: 16, y: 40,
      details: {
        about: "Learns a visitor's own hand sign in about 20 seconds. Two models train side by side and the better one is kept.",
        tech: "TensorFlow.js (CPU), loaded on demand",
        talksTo: ["gesture-engine", "IndexedDB"],
        points: ["Trained on the first 80 % of each recording, tested on the last 20 %", "Only hand points are kept, never an image"],
      },
    },
    {
      id: "sw", label: "Service worker", sub: "offline use", kind: "service", group: "g-more", x: 424, y: 40,
      details: { about: "Makes the app installable and usable offline after the first visit.", tech: "Cache API, generated at build time", talksTo: ["GitHub Pages", "Cache Storage"] },
    },
    {
      id: "recite", label: "Recitation", sub: "audio + captions", kind: "service", group: "g-more", x: 628, y: 40,
      details: { about: "Optional Quran recitation with captions. Nothing is requested until it is turned on.", talksTo: ["Verse and audio services"] },
    },
    {
      id: "idb", label: "IndexedDB", sub: "taught gestures", kind: "data", group: "g-data", x: 16, y: 40,
      details: { about: "The gestures a visitor taught, with their samples and the trained model. They stay in this browser." },
    },
    {
      id: "ls", label: "localStorage", sub: "language · camera", kind: "data", group: "g-data", x: 220, y: 40,
      details: { about: "The chosen languages, and the camera angle of each 3D model." },
    },
    {
      id: "cache", label: "Cache Storage", sub: "offline files", kind: "data", group: "g-data", x: 424, y: 40,
      details: { about: "The app's files, kept for offline use." },
    },
    {
      id: "students", label: "Student browsers", sub: "up to 60", kind: "client", group: "g-ext", x: 16, y: 40,
      details: { about: "They join with a code, a link or a QR code, and follow the teacher's view.", talksTo: ["Classroom (WebRTC)", "PeerJS server"] },
    },
    {
      id: "peer", label: "PeerJS server", sub: "public", kind: "external", group: "g-ext", x: 16, y: 192,
      details: { about: "Only introduces the browsers to each other. The lesson itself does not go through it." },
    },
    {
      id: "quran", label: "Verse & audio", sub: "alquran.cloud", kind: "external", group: "g-ext", x: 16, y: 344,
      details: { about: "Verse text and translations (alquran.cloud) and audio (cdn.islamic.network), over HTTPS." },
    },
    {
      id: "pages", label: "GitHub Pages", sub: "static hosting", kind: "external", group: "g-ext", x: 16, y: 496,
      details: { about: "Serves the static app, for $0. The exact build that passed CI is the one deployed." },
    },
  ],
  edges: [
    { from: "cam", to: "worker", label: "ImageBitmap", fromSide: "b", toSide: "t" },
    { from: "input", to: "stage", label: "DOM events", fromSide: "b", toSide: "t" },
    { from: "worker", to: "engine", label: "21 hand points", fromSide: "b", toSide: "t" },
    { from: "engine", to: "control", label: "gestures", fromSide: "r", toSide: "b32" },
    { from: "control", to: "stage", fromSide: "r", toSide: "l" },
    { from: "orbital", to: "stage", label: "positions", fromSide: "t", toSide: "b" },
    { from: "protocol", to: "class", label: "validation", fromSide: "t", toSide: "b" },
    { from: "stage", to: "class", both: true, fromSide: "r", toSide: "l" },
    { from: "class", to: "students", label: "WebRTC", both: true, fromSide: "r", toSide: "l" },
    { from: "class", to: "peer", fromSide: "r85", toSide: "l", cx: 832 },
    { from: "students", to: "peer", label: "HTTPS · WebSocket", fromSide: "b", toSide: "t" },
    { from: "engine", to: "trainer", label: "78 features", fromSide: "b", toSide: "t" },
    { from: "trainer", to: "idb", label: "save · load", both: true, fromSide: "b", toSide: "t" },
    { from: "stage", to: "ls", label: "preferences", fromSide: "b15", toSide: "t68", cy: 284 },
    { from: "sw", to: "cache", label: "Cache API", fromSide: "b", toSide: "t" },
    { from: "sw", to: "pages", label: "HTTPS", fromSide: "b85", toSide: "l" },
    { from: "recite", to: "quran", label: "HTTPS", fromSide: "r", toSide: "l" },
  ],
  sim: {
    title: "A visitor teaches the app a “Thumbs up”",
    button: "Replay the lesson",
    done: "Done: a new gesture learned, tested and saved without one image leaving the browser",
    steps: [
      { id: "s1", node: "cam", log: "“Teach a gesture…” → action “Previous model” → Record · 1.5 s countdown, then 3 s of recording" },
      { id: "s2", node: "worker", after: ["s1"], edges: ["cam>worker"], log: "MediaPipe finds 21 points in each frame; only the points are kept, never the image" },
      { id: "s3", node: "cam", after: ["s2"], log: "3 more seconds of other movements, so the app learns what to ignore" },
      { id: "s4", node: "engine", after: ["s3"], edges: ["worker>engine"], log: "Each hand sample becomes 78 numbers" },
      { id: "s5", node: "trainer", after: ["s4"], edges: ["engine>trainer"], log: "k-NN and a neural network train on the first 80 % and are tested on the last 20 %", ms: [1000, 1300] },
      { id: "s6", node: "trainer", after: ["s5"], log: "The more accurate model is selected · the visitor tries the sign live" },
      { id: "s7", node: "idb", after: ["s6"], edges: ["trainer>idb"], log: "Save → gesture, samples and model written to IndexedDB" },
      { id: "s8", node: "trainer", after: ["s7"], edges: ["trainer>idb"], log: "Next visit: the record is read back and its structure checked" },
      { id: "s9", node: "control", after: ["s8"], edges: ["engine>control"], log: "Sign held for 0.4 s → action fired" },
      { id: "s10", node: "stage", after: ["s9"], edges: ["control>stage"], log: "The previous 3D model comes back" },
    ],
  },
};

export const palmorreryDataModel: ArchitectureGraph = {
  id: "palmorrery-data",
  title: "Palmorrery — data model",
  groups: [
    { id: "d-train", label: "Taught gestures · IndexedDB", kind: "data", x: 0, y: 0, w: 416, h: 290 },
    { id: "d-scene", label: "3D models · in the code", kind: "service", x: 456, y: 0, w: 200, h: 290 },
    { id: "d-class", label: "Classroom · messages only", kind: "client", x: 696, y: 0, w: 416, h: 290 },
  ],
  nodes: [
    { id: "saved", label: "SavedTraining", sub: "one per browser", kind: "entity", group: "d-train", x: 16, y: 130, details: { about: "Everything a visitor taught the app. Its structure is checked each time it is read back." } },
    { id: "gesture", label: "GestureClass", sub: "label · action", kind: "entity", group: "d-train", x: 232, y: 40, details: { about: "A hand sign with its name and one of 8 actions." } },
    { id: "sample", label: "Sample", sub: "63 coordinates", kind: "entity", group: "d-train", x: 232, y: 130, details: { about: "One recorded hand: its label, left or right, and 21 points in 3D. Never an image." } },
    { id: "model", label: "Model", sub: "k-NN or neural net", kind: "entity", group: "d-train", x: 232, y: 220, details: { about: "The better of the two trained models." } },
    { id: "scene", label: "3D model", sub: "4 models", kind: "entity", group: "d-scene", x: 16, y: 40, details: { about: "Solar System, Milky Way, Earth Interior or The Sun." } },
    { id: "part", label: "Part", sub: "name · facts", kind: "entity", group: "d-scene", x: 16, y: 220, details: { about: "A piece that can be pulled out and read about: a planet, a spiral arm or a layer of the Earth." } },
    { id: "room", label: "Class", sub: "6-character code", kind: "entity", group: "d-class", x: 16, y: 130, details: { about: "A live lesson, with at most one student in control at a time. Nothing is stored on a server." } },
    { id: "viewer", label: "Viewer", sub: "maximum 60", kind: "entity", group: "d-class", x: 232, y: 40, details: { about: "A student following the teacher's view. They can point, raise a hand and be given control." } },
    { id: "message", label: "Message", sub: "8 types · versioned", kind: "entity", group: "d-class", x: 232, y: 220, details: { about: "JSON, at most 4,096 bytes, validated with Zod on arrival." } },
  ],
  edges: [
    { from: "saved", to: "gesture", label: "1–N", fromSide: "r32", toSide: "l" },
    { from: "saved", to: "sample", label: "1–N", fromSide: "r", toSide: "l" },
    { from: "saved", to: "model", label: "0..1", fromSide: "r68", toSide: "l" },
    { from: "scene", to: "part", label: "1–N", fromSide: "b", toSide: "t" },
    { from: "room", to: "viewer", label: "1–N", fromSide: "r32", toSide: "l" },
    { from: "room", to: "message", label: "1–N", fromSide: "r68", toSide: "l" },
  ],
};
