import { request } from '@esri/arcgis-rest-request';
const DEFAULT_PARAMETERS = {
    outFields: '*',
    where: '1=1'
};
const MANDATORY_PARAMETERS = {
    f: 'json'
};
const DEFAULT_OPTIONS = {
    resultRecordCount: 1000,
    limit: Number.POSITIVE_INFINITY
};
/**
 * Downloads all records from a layer on an ArcGIS MapServer.
 * @param layerUrl - The URL for the layer on the MapServer
 * ex. https://gis.example.com/MapServer/0
 * @param parameters - Query parameters to filter the request
 * @param options - Options to control the download behavior
 * @returns A promise that resolves to an array of records with geometry properties prefixed with "geometry."
 */
export default async function downloadLayer(layerUrl, parameters = {}, options = {}) {
    const options_ = { ...DEFAULT_OPTIONS, ...options };
    const layerData = [];
    let resultOffset = 0;
    mainLoop: while (true) {
        const response = await request(`${layerUrl}/query`, {
            params: {
                ...DEFAULT_PARAMETERS,
                ...parameters,
                resultOffset: resultOffset,
                resultRecordCount: Math.min(options_.limit - layerData.length, options_.resultRecordCount),
                ...MANDATORY_PARAMETERS
            }
        });
        const features = response.features;
        for (const feature of features) {
            const geometry = feature.geometry;
            // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
            const attributes = feature.attributes;
            for (const key of Object.keys(geometry)) {
                // eslint-disable-next-line security/detect-object-injection
                attributes['geometry.' + key] = geometry[key];
            }
            layerData.push(attributes);
            if (layerData.length >= options_.limit) {
                break mainLoop;
            }
        }
        if (response.features.length < options_.resultRecordCount) {
            break;
        }
        resultOffset += options_.resultRecordCount;
    }
    return layerData;
}
