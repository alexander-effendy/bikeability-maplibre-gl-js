import { lgaBoundaryConfig } from "./CCLayer";
import {
  poiSchoolConfig,
  poiServiceConfig,
  poiShoppingConfig,
  poiTransitConfig,
} from "./POILayer";

export const layersConfig = [
  poiSchoolConfig,
  poiTransitConfig,
  poiServiceConfig,
  poiShoppingConfig,

  lgaBoundaryConfig,
  // add 19 more…
];
