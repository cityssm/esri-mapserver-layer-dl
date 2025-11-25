export type GeometryRecord = Record<`geometry.${string}`, unknown>;
export interface QueryResponse<T> {
    displayFieldName: string;
    fieldAliases: Record<string, string>;
    geometryType: string;
    spatialReference: {
        latestWkid: number;
        wkid: number;
    };
    features: Array<{
        attributes: T;
        geometry: Record<string, unknown>;
    }>;
}
