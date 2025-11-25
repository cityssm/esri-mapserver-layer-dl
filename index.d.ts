import { type IParams } from '@esri/arcgis-rest-request';
import type { GeometryRecord } from './types.js';
declare const DEFAULT_OPTIONS: {
    resultRecordCount: number;
    limit: number;
};
/**
 * Downloads all records from a layer on an ArcGIS MapServer.
 * @param layerUrl - The URL for the layer on the MapServer
 * ex. https://gis.example.com/MapServer/0
 * @param parameters - Query parameters to filter the request
 * @param options - Options to control the download behavior
 * @returns A promise that resolves to an array of records with geometry properties prefixed with "geometry."
 */
export default function downloadLayer<T>(layerUrl: string, parameters?: Partial<IParams>, options?: Partial<typeof DEFAULT_OPTIONS>): Promise<Array<GeometryRecord & T>>;
export {};
