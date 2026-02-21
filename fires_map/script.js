mapboxgl.accessToken = 'pk.eyJ1IjoiYWlzc2Fldml0Y2giLCJhIjoiY21rNzkyYWNxMDZpMzNkb2pmNzEzdDlzbSJ9.RtIdGAdIhKDSr9Xtm-GcrA';

const laCenter = [-118.2437, 34.0522];

// BEFORE map: only fires layer
const beforeMap = new mapboxgl.Map({
    container: 'before',
    style: 'mapbox://styles/mapbox/light-v11', // basemap
    center: laCenter,
    zoom: 9
});

// AFTER map: only repeated burns layer
const afterMap = new mapboxgl.Map({
    container: 'after',
    style: 'mapbox://styles/mapbox/light-v11', // basemap
    center: laCenter,
    zoom: 9
});

// Wait for both maps to load
Promise.all([
    new Promise(resolve => beforeMap.on('load', resolve)),
    new Promise(resolve => afterMap.on('load', resolve))
]).then(() => {

    // 🔴 BEFORE layer
    beforeMap.addSource('fires', {
        type: 'vector',
        url: 'mapbox://aissaevitch.4uszm900'
    });
    beforeMap.addLayer({
        id: 'fires-layer',
        type: 'fill',
        source: 'fires',
        'source-layer': 'fires_2-84d3ze',
        paint: { 'fill-color': '#ff0000', 'fill-opacity': 1 }
    });

    // 🔵 AFTER layer
    afterMap.addSource('repeated', {
        type: 'vector',
        url: 'mapbox://aissaevitch.ahyrfgm0'
    });
    afterMap.addLayer({
        id: 'repeated-layer',
        type: 'fill',
        source: 'repeated',
        'source-layer': 'repeated_burns-36dzyd',
        paint: { 'fill-color': '#0000ff', 'fill-opacity': 0.6 }
    });

    // Force both maps to redraw
    beforeMap.resize();
    afterMap.resize();

    // Initialize Compare
    new mapboxgl.Compare(beforeMap, afterMap, document.getElementById('comparison-container'), {
        initialPosition: 0.5,
        showSlider: true
    });
});