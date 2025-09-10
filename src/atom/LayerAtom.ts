import { atom } from "jotai";

// imagery options
export const mapTileActiveAtom = atom<string>("dataviz-light"); // light, dark, satellite, light2, ol, google

// current cycling conditions
export const cyclingMetricsOnAtom = atom<boolean>(false);
export const severeCyclingCrashesOnAtom = atom<boolean>(false);

// poi layers
export const poiServiceOnAtom = atom<boolean>(false);
export const poiTransitOnAtom = atom<boolean>(false);
export const poiSchoolOnAtom = atom<boolean>(false);
export const poiShoppingOnAtom = atom<boolean>(false);
