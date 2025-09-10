export const getFirstLabelLayerId = (
  map: maplibregl.Map,
): string | undefined => {
  const layers = map.getStyle().layers;
  if (!layers) return undefined;

  for (let i = 0; i < layers.length; i++) {
    if (layers[i].type === "symbol") {
      return layers[i].id;
    }
  }
  return undefined;
};
