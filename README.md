<div align="center">
  
![XGEOSPACE - Centro Piscícola El Ingenio](ingenio.png)

# 🌊 GEOSERVICIOS WMS - Áreas Idóneas para Piscigranjas

### *Plataforma Geoespacial Profesional para la Identificación de Zonas Óptimas de Acuicultura*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=flat&logo=leaflet&logoColor=white)](https://leafletjs.com/)
[![WMS](https://img.shields.io/badge/OGC-WMS-green)](https://www.ogc.org/standards/wms)

</div>

---

## 📋 Tabla de Contenidos

- [Descripción General](#-descripción-general)
- [Características Principales](#-características-principales)
- [Arquitectura del Sistema](#-arquitectura-del-sistema)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Instalación y Configuración](#-instalación-y-configuración)
- [Guía de Uso](#-guía-de-uso)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Capturas de Pantalla](#-capturas-de-pantalla)
- [Contribuciones](#-contribuciones)
- [Licencia](#-licencia)
- [Contacto](#-contacto)

---

## 🌟 Descripción General

**GEOSERVICIOS WMS** es una plataforma geoespacial avanzada diseñada específicamente para la **identificación, análisis y visualización de áreas idóneas para la construcción de piscigranjas** en el Centro Piscícola El Ingenio. 

Este sistema de información geográfica (SIG) web combina tecnologías modernas de mapeo interactivo con servicios WMS (Web Map Service) estándar OGC, permitiendo a profesionales del sector acuícola, planificadores territoriales y tomadores de decisiones:

- 🗺️ **Visualizar** áreas georreferenciadas con aptitud piscícola
- 📊 **Analizar** capas temáticas superpuestas de criterios ambientales
- 🔄 **Integrar** servicios WMS externos de múltiples fuentes
- 📤 **Compartir** y exportar capas personalizadas
- 🎯 **Tomar decisiones** informadas basadas en datos espaciales precisos

### 🎯 Objetivo del Proyecto

Proporcionar una herramienta profesional, accesible y de código abierto para la **planificación estratégica sostenible** de infraestructuras acuícolas, optimizando el uso del territorio mediante análisis geoespacial multicriterio.

---

## ✨ Características Principales

### 🗺️ **Mapa Interactivo de Alta Precisión**
- Interfaz cartográfica basada en Leaflet.js con múltiples capas base
- Visualización de polígonos georreferenciados de áreas aptas
- Herramientas de navegación: zoom, pan, búsqueda de coordenadas
- MiniMap para referencia geográfica contextual

### 🔌 **Gestión Avanzada de Servicios WMS**
- Integración dinámica de servicios WMS compatibles con estándares OGC
- Formulario intuitivo para agregar capas personalizadas
- Validación automática de URLs y nombres de capas
- Sistema de almacenamiento local persistente

### 📊 **Panel de Control Profesional**
- Lista dinámica de capas activas con controles individuales
- Funciones de activar/desactivar capas en tiempo real
- Exportación de configuraciones de capas
- Contador de capas activas

### 🎨 **Diseño Moderno y Responsivo**
- Interfaz limpia con paleta de colores profesional
- Adaptación automática a dispositivos móviles y tablets
- Efectos glassmorphism y transiciones suaves
- Tipografía moderna (Inter, sans-serif)

### 🛡️ **Características Técnicas Avanzadas**
- Comunicación iframe-parent mediante postMessage API
- Manejo robusto de errores y validaciones
- Optimización de rendimiento con lazy loading
- Compatible con todos los navegadores modernos

---

## 🏗️ Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────┐
│                    INTERFAZ DE USUARIO                  │
│  ┌──────────────────────┐    ┌─────────────────────┐   │
│  │   Control Panel      │    │   Mapa Interactivo  │   │
│  │   (Gestión WMS)      │◄──►│   (Leaflet + WMS)   │   │
│  └──────────────────────┘    └─────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                           ▲
                           │ PostMessage API
                           │
┌─────────────────────────────────────────────────────────┐
│                   CAPA DE SERVICIOS                      │
│  ┌──────────────┐  ┌───────────────┐  ┌─────────────┐  │
│  │ WMS Manager  │  │  LocalStorage │  │  Layer API  │  │
│  └──────────────┘  └───────────────┘  └─────────────┘  │
└─────────────────────────────────────────────────────────┘
                           ▲
                           │ HTTP Requests
                           │
┌─────────────────────────────────────────────────────────┐
│               SERVICIOS WMS EXTERNOS (OGC)              │
│  ┌──────────┐  ┌──────────┐  ┌──────────────────────┐  │
│  │GeoServer │  │MapServer │  │ Otros WMS Compatibles│  │
│  └──────────┘  └──────────┘  └──────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tecnologías Utilizadas

### **Frontend**
- **HTML5** - Estructura semántica moderna
- **CSS3** - Estilos avanzados con variables CSS custom properties
- **JavaScript (ES6+)** - Lógica de aplicación orientada a objetos

### **Bibliotecas y Frameworks**
- **[Leaflet.js](https://leafletjs.com/)** v1.9.4 - Motor de mapas interactivos
- **[Leaflet.Control.MiniMap](https://github.com/Norkart/Leaflet-MiniMap)** - Navegación contextual
- **PostMessage API** - Comunicación segura entre iframes

### **Estándares y Protocolos**
- **OGC WMS** (Web Map Service) - Estándar de servicios cartográficos
- **GeoJSON** - Formato de intercambio de datos geoespaciales
- **EPSG:4326** / **EPSG:3857** - Sistemas de referencia de coordenadas

### **Herramientas de Desarrollo**
- **Git** - Control de versiones
- **Visual Studio Code** - Editor de código
- **GitHub** - Hosting y colaboración

---

## 🚀 Instalación y Configuración

### **Requisitos Previos**
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Servidor web local (opcional: Live Server, http-server, Python SimpleHTTPServer)

### **Instalación**

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/geoservicios-wms.git

# 2. Navegar al directorio del proyecto
cd geoservicios-wms

# 3. Abrir con un servidor local (ejemplo con Python 3)
python -m http.server 8000

# O usar Live Server de VS Code (Recomendado)
# Clic derecho en index.html > "Open with Live Server"
```

### **Acceso a la Aplicación**

Abrir el navegador y visitar:
```
http://localhost:8000/index.html
```

### **Configuración Personalizada**

Editar las variables de configuración en `js/main.js`:

```javascript
const CONFIG = {
    defaultBaseMap: 'OpenStreetMap',
    maxZoom: 18,
    center: [-13.1631, -74.2236], // Centro Piscícola El Ingenio
    zoom: 14
};
```

---

## 📖 Guía de Uso

### **1️⃣ Agregar un Servicio WMS**

1. Localiza el panel "➕ Agregar Servicio WMS" en el lado derecho
2. Ingresa la **URL del servidor WMS** (ej: `https://ejemplo.com/geoserver/wms`)
3. Especifica el **nombre de la capa** (formato: `workspace:layer_name`)
4. Agrega una **descripción opcional** para identificar la capa
5. Haz clic en **"✅ Agregar Capa"**

### **2️⃣ Gestionar Capas Activas**

- **Ver capas**: Todas las capas agregadas aparecen en "📊 Capas WMS Activas"
- **Activar/Desactivar**: Usa el botón de toggle junto a cada capa
- **Eliminar capa**: Haz clic en el icono de papelera 🗑️
- **Eliminar todas**: Usa el botón "🗑️ Eliminar Todas"

### **3️⃣ Exportar Configuración**

Haz clic en **"📥 Exportar Capas"** en el header para descargar un archivo JSON con todas tus capas configuradas, útil para respaldo o compartir.

### **4️⃣ Navegar en el Mapa**

- **Zoom**: Usa la rueda del mouse o los botones +/-
- **Pan**: Arrastra el mapa con el mouse
- **MiniMap**: Consulta el minimapa para contexto geográfico
- **Coordenadas**: Visualiza las coordenadas en tiempo real

---

## 📁 Estructura del Proyecto

```
geoservicios/
│
├── index.html                      # Página principal de la aplicación
├── README.md                       # Este archivo
├── ingenio.png                     # Imagen de portada del proyecto
├── icono.jpg                       # Favicon/Logo de XGEOSPACE
├── xgeospace_logo.png              # Logo corporativo
│
├── css/
│   └── style.css                   # Estilos globales de la aplicación
│
├── js/
│   └── main.js                     # Lógica principal y WMS Manager
│
└── MAPA_INTEROPERABLE/
    ├── index.html                  # Mapa iframe embebido
    ├── css/
    │   └── custom-legend.css       # Estilos de leyenda personalizada
    ├── js/
    │   ├── wms-comm.js             # Comunicación WMS
    │   └── wms-comm-v2.js          # Versión mejorada
    ├── data/
    │   └── *.js                    # Capas GeoJSON locales
    └── layers/                     # Recursos de capas adicionales
```

---

## 📸 Capturas de Pantalla

### **Vista Principal - Interfaz Completa**
![Vista Principal](ingenio.png)

*Interfaz profesional mostrando el mapa interactivo de áreas idóneas para piscigranjas en el Centro Piscícola El Ingenio, con panel de control lateral para gestión de capas WMS.*

---

## 🤝 Contribuciones

Las contribuciones son **bienvenidas y apreciadas**. Si deseas mejorar este proyecto:

1. **Fork** el repositorio
2. Crea una **rama feature** (`git checkout -b feature/MejoraMapa`)
3. **Commit** tus cambios (`git commit -m 'Agregar nueva funcionalidad X'`)
4. **Push** a la rama (`git push origin feature/MejoraMapa`)
5. Abre un **Pull Request**

### **Áreas de Mejora Sugeridas**
- 🔍 Implementar búsqueda por nombre de área
- 📊 Agregar gráficos estadísticos de aptitud
- 🌐 Soporte multiidioma (inglés, portugués)
- 📱 Optimización adicional para dispositivos móviles
- 🎨 Temas claros/oscuros personalizables

---

## 📄 Licencia

Este proyecto está licenciado bajo la **Licencia MIT** - consulta el archivo [LICENSE](LICENSE) para más detalles.

```
MIT License

Copyright (c) 2025 XGEOSPACE - GEOM. FELIX ALDIMAR AIQUIPA GONZALES

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files...
```

---

## 📞 Contacto

<div align="center">

### **XGEOSPACE**
*Soluciones Geoespaciales Profesionales*

📞 **Teléfono:** 904 013 678  
📧 **Email:** [aiquipafelix@gmail.com](mailto:aiquipafelix@gmail.com)  
📍 **Ubicación:** Lima, Perú

---

### **Síguenos en Redes Sociales**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/tu-perfil)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/tu-usuario)

---

<sub>**© 2025 XGEOSPACE | GEOM. FELIX ALDIMAR AIQUIPA GONZALES | DERECHOS RESERVADOS**</sub>

</div>

---

<div align="center">

### 🌟 **Si este proyecto te resulta útil, considera darle una ⭐ en GitHub** 🌟

*Desarrollado con 💙 para la comunidad geoespacial y acuícola*

</div>
