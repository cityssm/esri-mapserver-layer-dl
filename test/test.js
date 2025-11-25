import { describe, it } from 'node:test';
import downloadLayer from '../index.js';
const layerURL = 'https://enterprise.ssmic.com/server/rest/services/SooMaps/SooMaps_GeneralLayers/MapServer/0';
await describe('downloadLayer', async () => {
    const limit = 2500;
    await it(`should download ${limit} records`, async () => {
        const data = await downloadLayer(layerURL, {}, { limit });
        if (data.length !== limit) {
            throw new Error(`Expected ${limit} records, got ${data.length}`);
        }
    });
});
