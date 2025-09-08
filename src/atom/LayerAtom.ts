import { atom } from "jotai";

// imagery options
export const mapTileActiveAtom = atom<string>("dataviz-light"); // light, dark, satellite, light2, ol, google

// current cycling conditions
export const cyclingMetricsOnAtom = atom<boolean>(false);
export const severeCyclingCrashesOnAtom = atom<boolean>(false);

// cycling and road infrastructure
