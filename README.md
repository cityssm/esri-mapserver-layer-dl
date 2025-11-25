# ESRI MapServer Layer Download

[![npm (scoped)](https://img.shields.io/npm/v/@cityssm/esri-mapserver-layer-download)](https://www.npmjs.com/package/@cityssm/esri-mapserver-layer-download)
[![DeepSource](https://app.deepsource.com/gh/cityssm/esri-mapserver-layer-download.svg/?label=active+issues&show_trend=true&token=6maAxK6rec6Mm-oAaAqfiqpl)](https://app.deepsource.com/gh/cityssm/esri-mapserver-layer-download/)
[![codecov](https://codecov.io/gh/cityssm/esri-mapserver-layer-download/graph/badge.svg?token=JH0QZP7AT2)](https://codecov.io/gh/cityssm/esri-mapserver-layer-download)
[![Coverage Testing](https://github.com/cityssm/esri-mapserver-layer-download/actions/workflows/coverage.yml/badge.svg)](https://github.com/cityssm/esri-mapserver-layer-download/actions/workflows/coverage.yml)

A quick and easy way to download data for a GIS layer on an ESRI MapServer.
Handles server record limitations by making paged requests automatically.

## Installation

```sh
npm install @cityssm/esri-mapserver-layer-download
```

## Usage

```javascript
import downloadLayer from '@cityssm/esri-mapserver-layer-download'

const response = await downloadLayer('https://gis.example.com/MapServer/0', {
  where: "streetName = 'QUEEN STREET'"
})

console.log(response)

/*
[
  {
    civicNumber: '10',
    streetName: 'QUEEN STREET',
    'geometry.x': 698005.6099999994,
    'geometry.y": 5160237.6699999999
  },
  ...
  {
    civicNumber: '12',
    streetName: 'QUEEN STREET',
    'geometry.x': 698005.6099999994,
    'geometry.y": 5160237.6699999999
  }
]
 */
```
