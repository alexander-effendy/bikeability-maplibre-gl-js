import { atom } from "jotai";

export const openSidebarAtom = atom<boolean>(false);
export const sidebarActiveAtom = atom<string>("layers"); // or 'modelling'

export const sidebarImageryOptionsOpenAtom = atom<boolean>(false);
export const sidebarCurrentCyclingConditionsOpenAtom = atom<boolean>(false);
export const sidebarCyclingAndRoadInfrastructureOpenAtom = atom<boolean>(false);
export const sidebarPopulationOpenAtom = atom<boolean>(false);
export const sidebarPOIOpenAtom = atom<boolean>(false);
export const sidebarAccessibilityOpenAtom = atom<boolean>(false);

export const isDarkModeAtom = atom<boolean>(false);
