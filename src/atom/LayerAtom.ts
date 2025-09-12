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

// network layers
export const roadNetworkOnAtom = atom<boolean>(false);
export const roadNetworkCyclingOnAtom = atom<boolean>(false);
export const roadNetworkIslandOnAtom = atom<boolean>(false);

// density layers
export const populationDensityOnAtom = atom<boolean>(false);
export const jobDensityOnAtom = atom<boolean>(false);

// bikespot layers
export const bikespotPositiveOnAtom = atom<boolean>(false);
export const bikespotNegativeOnAtom = atom<boolean>(false);
