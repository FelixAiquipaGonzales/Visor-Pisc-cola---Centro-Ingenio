// ===============================================
// PROFESSIONAL WMS MANAGEMENT PLATFORM
// Dynamic Layer Management System
// ===============================================

// ===================
// State Management
// ===================
const WMSManager = {
    layers: [],
    storageKey: 'wms_layers',

    // Initialize the application
    init() {
        this.loadLayersFromStorage();
        this.renderLayers();
        this.attachEventListeners();
        this.showWelcomeMessage();
        this.syncLayersToIframe();
    },

    // Load saved layers from localStorage
    loadLayersFromStorage() {
        try {
            const saved = localStorage.getItem(this.storageKey);
            if (saved) {
                this.layers = JSON.parse(saved);
                console.log('✅ Loaded', this.layers.length, 'layers from storage');
            }
        } catch (error) {
            console.error('❌ Error loading layers:', error);
            this.layers = [];
        }
    },

    // Save layers to localStorage
    saveLayersToStorage() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.layers));
            console.log('💾 Saved', this.layers.length, 'layers to storage');
        } catch (error) {
            console.error('❌ Error saving layers:', error);
            this.showNotification('Error guardando capas', 'error');
        }
    },

    // Add a new WMS layer
    addLayer(url, layerName, description = '') {
        // Validate inputs
        if (!url || !layerName) {
            this.showNotification('URL y nombre de capa son requeridos', 'error');
            return false;
        }

        // Validate URL format
        if (!this.isValidUrl(url)) {
            this.showNotification('URL inválida', 'error');
            return false;
        }

        // Check for duplicates
        const duplicate = this.layers.find(layer =>
            layer.url === url && layer.layerName === layerName
        );

        if (duplicate) {
            this.showNotification('Esta capa ya existe', 'warning');
            return false;
        }

        // Create new layer object
        const newLayer = {
            id: Date.now().toString(),
            url: url.trim(),
            layerName: layerName.trim(),
            description: description.trim(),
            addedAt: new Date().toISOString(),
            active: true
        };

        // Add to layers array
        this.layers.unshift(newLayer);

        // Save and render
        this.saveLayersToStorage();
        this.renderLayers();

        // Send to iframe
        this.sendToIframe('addWMSLayer', newLayer);

        // Show success message
        this.showNotification(`✅ Capa "${layerName}" agregada exitosamente`, 'success');

        // Log for debugging
        console.log('➕ Added layer:', newLayer);

        return true;
    },

    // Remove a layer
    removeLayer(layerId) {
        const layer = this.layers.find(l => l.id === layerId);

        if (!layer) {
            this.showNotification('Capa no encontrada', 'error');
            return;
        }

        // Confirm deletion
        if (confirm(`¿Eliminar la capa "${layer.layerName}"?`)) {
            this.layers = this.layers.filter(l => l.id !== layerId);
            this.saveLayersToStorage();
            this.renderLayers();

            // Send to iframe
            this.sendToIframe('removeWMSLayer', { id: layerId });

            this.showNotification(`🗑️ Capa "${layer.layerName}" eliminada`, 'success');
            console.log('➖ Removed layer:', layer);
        }
    },

    // Toggle layer active state
    toggleLayer(layerId) {
        const layer = this.layers.find(l => l.id === layerId);

        if (layer) {
            layer.active = !layer.active;
            this.saveLayersToStorage();
            this.renderLayers();

            // Send to iframe
            this.sendToIframe('toggleWMSLayer', { id: layerId, enabled: layer.active });

            const status = layer.active ? 'activada' : 'desactivada';
            this.showNotification(`Capa ${status}`, 'success');
        }
    },

    // Render layers to the DOM
    renderLayers() {
        const container = document.getElementById('layersList');

        if (!container) {
            console.warn('⚠️ Layers container not found');
            return;
        }

        // Clear container
        container.innerHTML = '';

        // Show empty state if no layers
        if (this.layers.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📭</div>
                    <p>No hay capas WMS agregadas aún.</p>
                    <p class="text-muted" style="font-size: 0.75rem; margin-top: 0.5rem;">
                        Usa el formulario arriba para agregar tu primera capa WMS.
                    </p>
                </div>
            `;
            return;
        }

        // Render each layer
        this.layers.forEach(layer => {
            const layerElement = this.createLayerElement(layer);
            container.appendChild(layerElement);
        });

        // Update counter
        this.updateLayerCount();
    },

    // Create layer DOM element
    createLayerElement(layer) {
        const div = document.createElement('div');
        div.className = 'layer-item';
        div.setAttribute('data-layer-id', layer.id);

        const statusBadge = layer.active
            ? '<span class="badge badge-success">● Activa</span>'
            : '<span class="badge badge-warning">○ Inactiva</span>';

        div.innerHTML = `
            <div class="layer-info">
                <div class="layer-name" title="${this.escapeHtml(layer.layerName)}">
                    ${this.escapeHtml(layer.layerName)}
                </div>
                <div class="layer-url" title="${this.escapeHtml(layer.url)}">
                    ${this.escapeHtml(this.truncateUrl(layer.url))}
                </div>
                ${layer.description ? `<div class="layer-description">${this.escapeHtml(layer.description)}</div>` : ''}
                <div style="margin-top: 0.5rem;">
                    ${statusBadge}
                </div>
            </div>
            <div class="layer-actions">
                <button class="btn-icon" onclick="WMSManager.toggleLayer('${layer.id}')" title="${layer.active ? 'Desactivar' : 'Activar'}">
                    ${layer.active ? '👁️' : '🚫'}
                </button>
                <button class="btn-icon" onclick="WMSManager.copyLayerInfo('${layer.id}')" title="Copiar información">
                    📋
                </button>
                <button class="btn-icon" onclick="WMSManager.removeLayer('${layer.id}')" title="Eliminar">
                    🗑️
                </button>
            </div>
        `;

        return div;
    },

    // Copy layer information to clipboard
    copyLayerInfo(layerId) {
        const layer = this.layers.find(l => l.id === layerId);

        if (layer) {
            const info = `WMS Layer: ${layer.layerName}\nURL: ${layer.url}\nLayer: ${layer.layerName}`;

            navigator.clipboard.writeText(info).then(() => {
                this.showNotification('📋 Información copiada al portapapeles', 'success');
            }).catch(() => {
                this.showNotification('Error copiando información', 'error');
            });
        }
    },

    // Update layer count display
    updateLayerCount() {
        const countElement = document.getElementById('layerCount');
        if (countElement) {
            const activeCount = this.layers.filter(l => l.active).length;
            countElement.textContent = `${this.layers.length} capas (${activeCount} activas)`;
        }
    },

    // Attach event listeners
    attachEventListeners() {
        const form = document.getElementById('addLayerForm');

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit();
            });
        }

        // Clear form button
        const clearBtn = document.getElementById('clearForm');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => this.clearForm());
        }
    },

    // Handle form submission
    handleFormSubmit() {
        const urlInput = document.getElementById('wmsUrl');
        const layerInput = document.getElementById('layerName');
        const descInput = document.getElementById('layerDescription');

        if (!urlInput || !layerInput) {
            console.error('❌ Form inputs not found');
            return;
        }

        const url = urlInput.value.trim();
        const layerName = layerInput.value.trim();
        const description = descInput ? descInput.value.trim() : '';

        // Add layer
        const success = this.addLayer(url, layerName, description);

        // Clear form if successful
        if (success) {
            this.clearForm();
        }
    },

    // Clear the form
    clearForm() {
        const form = document.getElementById('addLayerForm');
        if (form) {
            form.reset();

            // Remove focus from any focused element
            if (document.activeElement) {
                document.activeElement.blur();
            }
        }
    },

    // Show notification
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;

        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '1rem 1.5rem',
            borderRadius: '12px',
            backgroundColor: type === 'success' ? 'rgba(0, 255, 136, 0.1)' :
                type === 'error' ? 'rgba(255, 56, 96, 0.1)' :
                    'rgba(0, 240, 255, 0.1)',
            border: `1px solid ${type === 'success' ? 'var(--color-success)' :
                type === 'error' ? 'var(--color-danger)' :
                    'var(--color-primary)'}`,
            color: 'white',
            fontFamily: 'var(--font-body)',
            fontSize: '0.875rem',
            fontWeight: '600',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
            zIndex: '1000',
            animation: 'slideInDown 0.3s ease-out',
            maxWidth: '400px'
        });

        // Add to body
        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutUp 0.3s ease-out';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    },

    // Show welcome message
    showWelcomeMessage() {
        setTimeout(() => {
            this.showNotification('👋 Bienvenido a la Plataforma WMS Professional', 'info');
        }, 500);
    },

    // Utility: Validate URL
    isValidUrl(urlString) {
        try {
            const url = new URL(urlString);
            return url.protocol === 'http:' || url.protocol === 'https:';
        } catch (e) {
            return false;
        }
    },

    // Utility: Escape HTML
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    // Utility: Truncate URL for display
    truncateUrl(url, maxLength = 50) {
        if (url.length <= maxLength) return url;
        return url.substring(0, maxLength - 3) + '...';
    },

    // Export layers as JSON
    exportLayers() {
        const dataStr = JSON.stringify(this.layers, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `wms-layers-${Date.now()}.json`;
        link.click();

        URL.revokeObjectURL(url);
        this.showNotification('📥 Capas exportadas exitosamente', 'success');
    },

    // Clear all layers
    clearAllLayers() {
        if (this.layers.length === 0) {
            this.showNotification('No hay capas para eliminar', 'info');
            return;
        }

        if (confirm(`¿Eliminar todas las ${this.layers.length} capas?`)) {
            const layerIds = this.layers.map(l => l.id);
            this.layers = [];
            this.saveLayersToStorage();
            this.renderLayers();

            // Remove all from iframe
            layerIds.forEach(id => this.sendToIframe('removeWMSLayer', { id }));

            this.showNotification('🗑️ Todas las capas eliminadas', 'success');
        }
    },

    // Send message to iframe map
    sendToIframe(action, data) {
        const iframe = document.querySelector('.map-iframe');
        if (iframe && iframe.contentWindow) {
            iframe.contentWindow.postMessage({
                action: action,
                ...data
            }, '*');
            console.log('📤 Sent to iframe:', action, data);
        } else {
            console.warn('⚠️ Iframe not found or not loaded');
        }
    },

    // Sync all layers to iframe on load
    syncLayersToIframe() {
        setTimeout(() => {
            this.layers.forEach(layer => {
                // Ensure layer has active property (default to true for syncing)
                if (layer.active === undefined) {
                    layer.active = true;
                }

                if (layer.active) {
                    console.log('📤 Sending layer to iframe:', layer.layerName);
                    this.sendToIframe('addWMSLayer', layer);
                }
            });
            console.log('🔄 Synced all layers to iframe');

            // Save updated layers with active property
            if (this.layers.length > 0) {
                this.saveLayersToStorage();
            }
        }, 1000); // Wait for iframe to load
    }
};

// ===================
// Animation Styles
// ===================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInDown {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideOutUp {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
    
    .layer-description {
        font-size: 0.75rem;
        color: var(--color-text-muted);
        margin-top: 0.25rem;
        font-style: italic;
    }
`;
document.head.appendChild(style);

// ===================
// Initialize on DOM Ready
// ===================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => WMSManager.init());
} else {
    WMSManager.init();
}

// Make WMSManager globally accessible
window.WMSManager = WMSManager;

// Log initialization
console.log('🚀 WMS Management Platform initialized');
console.log('📦 Version: 1.0.0');
console.log('🎨 Design: Ultra-Premium Dark Theme');
