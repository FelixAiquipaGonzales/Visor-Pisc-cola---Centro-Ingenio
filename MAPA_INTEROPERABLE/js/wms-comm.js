/**
 * WMS Communication Handler for iframe
 * Listens for messages from parent page and manages WMS layers on the map
 */

// Global variable to store WMS layers
var wmsLayers = {};
var wmsLayerControl;

// Wait for map to be ready
function initWMSCommunication() {
    // Listen for messages from parent window
    window.addEventListener('message', function (event) {
        // Verify origin if needed (for security)
        // if (event.origin !== 'expected-origin') return;

        var data = event.data;

        if (!data || !data.action) return;

        switch (data.action) {
            case 'addWMSLayer':
                addWMSLayerToMap(data.url, data.layerName, data.description, data.id);
                break;
            case 'removeWMSLayer':
                removeWMSLayerFromMap(data.id);
                break;
            case 'toggleWMSLayer':
                toggleWMSLayer(data.id, data.enabled);
                break;
        }
    });

    console.log('WMS Communication initialized');
}

// Add WMS layer to map
function addWMSLayerToMap(url, layerName, description, id) {
    if (!map) {
        console.error('Map not ready');
        return;
    }

    // Remove existing layer if it exists
    if (wmsLayers[id]) {
        map.removeLayer(wmsLayers[id]);
    }

    // Create a custom pane for this WMS layer with high z-index
    const paneName = 'pane_wms_' + id;
    if (!map.getPane(paneName)) {
        map.createPane(paneName);
        map.getPane(paneName).style.zIndex = 1000; // Higher than base maps (400-402)
    }

    // Create WMS layer
    var wmsLayer = L.tileLayer.wms(url, {
        layers: layerName,
        format: 'image/png',
        transparent: true,
        attribution: description || layerName,
        maxZoom: 28,
        minZoom: 1,
        pane: paneName // Use custom pane
    });

    // Store layer reference
    wmsLayers[id] = wmsLayer;

    // Add to map
    map.addLayer(wmsLayer);

    console.log('WMS Layer added:', layerName, 'from', url, 'at z-index 1000');
}

// Remove WMS layer from map
function removeWMSLayerFromMap(id) {
    if (wmsLayers[id]) {
        map.removeLayer(wmsLayers[id]);
        delete wmsLayers[id];
        console.log('WMS Layer removed:', id);
    }
}

// Toggle WMS layer visibility
function toggleWMSLayer(id, enabled) {
    if (wmsLayers[id]) {
        if (enabled && !map.hasLayer(wmsLayers[id])) {
            map.addLayer(wmsLayers[id]);
        } else if (!enabled && map.hasLayer(wmsLayers[id])) {
            map.removeLayer(wmsLayers[id]);
        }
        console.log('WMS Layer toggled:', id, enabled);
    }
}

// Initialize when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWMSCommunication);
} else {
    initWMSCommunication();
}
