/**
 * Factory for the OpenLayers map used by MapComponent (the only caller), plus the two lon/lat
 * helpers it uses (EPSG:4326 <-> the map's EPSG:3857). The base layer is the public OpenStreetMap
 * raster tile server (no key; requested with CORS so the offline worker can keep them). The zoom buttons and the rotate widget are
 * switched off: the app draws its own compass and locate buttons.
 */
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import XYZ from 'ol/source/XYZ';
import { defaults as defaultControls } from 'ol/control';
import * as proj from 'ol/proj';
import { Coordinate } from 'ol/coordinate';

export const getCoordinatesfromLonLat = (lon: number, lat: number) => proj.fromLonLat([lon, lat]);
export const getCoordinatesfromPixel = (arr: Array<number>) => proj.toLonLat(arr);

const createView = (center: Coordinate, zoom: number) => new View({
    center,
    zoom,
    maxZoom: 20,
});

export const createMap = (center: Coordinate, zoom: number, target: string) => new Map({
    target,
    controls: defaultControls({ rotate: false, zoom: false }),
    layers: [
        new TileLayer({
            // Own class so the base map renders to its own canvas: the warm, softer look in
            // styles.scss (.ol-layer-base) then filters the streets and never the pins above.
            className: 'ol-layer-base',
            // Standard OpenStreetMap raster tiles — keyless. Replaced CARTO Voyager,
            // which retired free anonymous tiles and now stamps unauthenticated
            // requests with an "API KEY REQUIRED" watermark. To restore the cleaner
            // Voyager look, get a free key at carto.com/basemaps/apikey and append
            // `?api_key=…` to the rastertiles/voyager URLs.
            source: new XYZ({
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
                attributions: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',
                // CORS request (tile.openstreetmap.org answers Access-Control-Allow-Origin: *): without it the
                // tiles arrive as opaque no-cors responses, which src/sw.js cannot tell from errors and never
                // caches, so the "saved map" offline was a grey background.
                crossOrigin: 'anonymous',
                // OpenStreetMap serves tiles to zoom 19; the view below allows 20, so the last level is stretched.
                maxZoom: 19,
            })
        })
    ],
    view: createView(center, zoom)
});