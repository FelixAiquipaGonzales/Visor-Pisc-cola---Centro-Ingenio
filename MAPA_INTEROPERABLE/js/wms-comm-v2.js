/**
 * WMS Communication Handler for iframe
 * Listens for messages from parent page and manages WMS layers on the map
 */

// Global variable to store WMS layers
var wmsLayers = {};
var wmsLayerControl;

// Wait for map to be ready
function initWMSCommunication() {
    console.log('🚀 Initializing WMS Communication...');

    // Listen for messages from parent window
    window.addEventListener('message', function (event) {
        console.log('📨 Message received from parent:', event.data);

        // Verify origin if needed (for security)
        // if (event.origin !== 'expected-origin') return;

        var data = event.data;

        if (!data || !data.action) {
            console.warn('⚠️  Invalid message data:', data);
            return;
        }

        console.log('✉️  Processing action:', data.action);

        switch (data.action) {
            case 'addWMSLayer':
                console.log('➕ Calling addWMSLayerToMap for layer:', data.layerName);
                addWMSLayerToMap(data.url, data.layerName, data.description, data.id);
                break;
            case 'removeWMSLayer':
                console.log('➖ Calling removeWMSLayerFromMap for ID:', data.id);
                removeWMSLayerFromMap(data.id);
                break;
            case 'toggleWMSLayer':
                console.log('🔄 Calling toggleWMSLayer for ID:', data.id, 'enabled:', data.enabled);
                toggleWMSLayer(data.id, data.enabled);
                break;
            default:
                console.warn('⚠️  Unknown action:', data.action);
        }
    });

    console.log('✅ WMS Communication initialized');
}

// Add WMS layer to map
function addWMSLayerToMap(url, layerName, description, id) {
    console.log('📍 addWMSLayerToMap called with:', { url, layerName, id });

    // Wait for map to be ready if it's not available yet
    if (typeof map === 'undefined' || !map) {
        console.warn('⚠️  Map not ready yet, retrying in 500ms...');
        setTimeout(() => addWMSLayerToMap(url, layerName, description, id), 500);
        return;
    }

    console.log('✅ Map is ready, proceeding to add layer');

    // Remove existing layer if it exists
    if (wmsLayers[id]) {
        console.log('🗑️  Removing existing layer:', id);
        map.removeLayer(wmsLayers[id]);
    }

    // Create a custom pane for this WMS layer with high z-index
    const paneName = 'pane_wms_' + id;
    if (!map.getPane(paneName)) {
        console.log('🎨 Creating pane:', paneName);
        map.createPane(paneName);
        map.getPane(paneName).style.zIndex = 1000; // Higher than base maps (400-402)
        console.log('📊 Pane z-index set to 1000');
    }

    // Create WMS layer
    console.log('🌍 Creating WMS tile layer...');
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

    console.log('✨ WMS Layer added successfully:', layerName, 'at z-index 1000');
    console.log('📦 Active WMS layers:', Object.keys(wmsLayers).length);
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
