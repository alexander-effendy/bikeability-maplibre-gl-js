import { lgaBoundaryConfig, severeCyclingCrashesConfig } from "./CCLayer";
import {
  poiSchoolConfig,
  poiServiceConfig,
  poiShoppingConfig,
  poiTransitConfig,
} from "./POILayer";

import { maskingConfig } from "./GeneralLayer";
import {
  roadNetworkConfig,
  roadNetworkCyclingConfig,
  roadNetworkIslandConfig,
} from "./NetworkLayer";
import { jobDensityConfig, populationDensityConfig } from "./DensityLayer";
import {
  bikespotNegativeConfig,
  bikespotPositiveConfig,
} from "./BikeSpotLayer";

export const layersConfig = [
  lgaBoundaryConfig,
  populationDensityConfig,
  jobDensityConfig,

  severeCyclingCrashesConfig,

  roadNetworkConfig,
  roadNetworkCyclingConfig,
  roadNetworkIslandConfig,

  poiSchoolConfig,
  poiTransitConfig,
  poiServiceConfig,
  poiShoppingConfig,

  bikespotPositiveConfig,
  bikespotNegativeConfig,

  maskingConfig,
];
