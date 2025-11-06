# 🎨 Portfolio de Plantillas Múltiples

**Portfolio profesional con 8 diseños diferentes - Desarrollado por Douglas Natha Arias**

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Deployed-success?style=for-the-badge&logo=github)](https://rickgx90.github.io/portfolio-douglas-natha/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge&logo=nodedotjs)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

## ✨ Características Principales

### 🎭 8 Plantillas de Diseño Únicas
- **Modern Dark** - Tema oscuro profesional (default)
- **Estilo Consola** - Interfaz tipo terminal
- **CV Tradicional** - Diseño clásico de curriculum
- **Corporativo** - Estilo empresarial profesional
- **Blanco Elegante** - Tema claro y elegante
- **Minimal Dark** - Tema oscuro minimalista
- **Minimal Claro** - Tema claro minimalista
- **First Design** - Diseño original personal

### 🚀 Tecnologías Utilizadas
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Build Tool**: Node.js con script personalizado
- **Iconos**: Font Awesome 6
- **Fuentes**: Google Fonts (Poppins)
- **Deployment**: GitHub Pages + GitHub Actions

### ⚡ Características Técnicas
- ✅ **Datos Dinámicos** desde JSON
- ✅ **SEO Optimizado** con meta tags
- ✅ **Responsive Design** (mobile-first)
- ✅ **CSS Variables** para theming
- ✅ **Animaciones CSS** suaves
- ✅ **Minificación** automática
- ✅ **CI/CD** con GitHub Actions

## 🛠️ Instalación y Configuración

### Prerrequisitos
- Node.js 18+ 
- npm o yarn
- Git

### 1. Clonar el Repositorio
```bash
git clone https://github.com/Rickygx90/portfolio-douglas-natha.git
cd portfolio-douglas-natha
```

### 2. Instalar Dependencias
```bash
npm install
```

### 3. Personalizar Datos

Edita el archivo data/profile.json con tu información personal:
```json

{
  "personal": {
    "name": "Tu Nombre Completo",
    "title": "Tu Título Profesional",
    "subtitle": "Tu Especialización",
    "description": "Tu descripción profesional...",
    "contact": {
      "email": "tu@email.com",
      "phone": "+1234567890",
      "linkedin": "tu-perfil-linkedin",
      "website": "tu-sitio-web"
    }
  }
}
```

### 4. Desarrollo Local
``` bash

# Servidor de desarrollo con live-reload
npm run dev

# Esto abrirá http://localhost:3000 en tu navegador
```

### 🎯 Comandos Disponibles
```bash

# Desarrollo
npm run dev          # Servidor local en puerto 3000

# Build y Producción
npm run build        # Genera build optimizado en carpeta dist/
npm run preview      # Preview del build de producción
npm run clean        # Limpia carpeta dist/

# Utilidades
npm run deploy       # Build + instrucciones para deploy
```

### 📁 Estructura del Proyecto
```text

portfolio-douglas-natha/
├── .github/
│   └── workflows/
│       └── deploy.yml          # CI/CD con GitHub Actions
├── css/
│   └── styleSelector.css      # Estilos del selector de plantillas
├── js/
│   └── styleSelector.js       # Lógica del selector de plantillas
├── src/                       # Plantillas HTML fuente
│   ├── consola.html
│   ├── cv.html
│   ├── corpprofesional.html
│   ├── miniblancoele.html
│   ├── minidarktheme.html
│   ├── minclaro.html
│   └── first.html
├── assets/                    # Imágenes y recursos
├── data/
│   └── profile.json           # Datos del portfolio (JSON)
├── dist/                      # Build de producción (generado)
├── build.js                   # Script de build personalizado
├── index.html                 # Plantilla principal (Modern Dark)
├── package.json               # Dependencias y scripts
└── README.md                  # Este archivo
```
### 🚀 Deployment
GitHub Pages (Automático)

El proyecto está configurado con GitHub Actions para despliegue automático:

    Push a main → Despliegue automático a producción

    Push a develop → Build de prueba (sin despliegue)

    Pull Requests → Build de verificación

URL de producción: https://rickgx90.github.io/portfolio-douglas-natha/
Deployment Manual
bash

# Generar build de producción
npm run build

# La carpeta 'dist/' contiene todo listo para producción
# Puedes subir esta carpeta a cualquier hosting estático:
# - Netlify
# - Vercel
# - Firebase Hosting
# - Servidor web tradicional

### 🎨 Uso de Plantillas
Selector de Plantillas

El portfolio incluye un selector interactivo (ícono de paleta en esquina inferior derecha) que permite cambiar entre las 8 plantillas:

    Haz clic en el ícono 🎨 de la paleta

    Selecciona la plantilla deseada

    La página se recargará con el nuevo diseño

### Personalización de Plantillas

Cada plantilla puede personalizarse editando:

    Estilos CSS: Modifica las variables CSS en cada archivo HTML

    Estructura HTML: Edita los archivos en la carpeta src/

    Datos: Actualiza data/profile.json para cambiar el contenido

### 🔧 Configuración Avanzada
Agregar Nueva Plantilla

    Crea un nuevo archivo HTML en la carpeta src/

    Agrega la ruta al array en build.js:

javascript

CONFIG.templates.push('src/tu-nueva-plantilla.html');

    Actualiza el selector en index.html

    Ejecuta npm run build para incluirla en el build

### Modificar Variables CSS

Cada plantilla usa variables CSS personalizables:
css

:root {
  --primary: #6C63FF;
  --primary-dark: #564FD8;
  --dark: #1A1A2E;
  --light: #F7F7F7;
  --card-bg: #22223D;
}

### Estructura de Datos JSON

El archivo profile.json contiene todas las secciones:

    personal: Información personal y de contacto

    services: Servicios ofrecidos

    projects: Proyectos realizados

    experience: Experiencia laboral

    skills: Habilidades técnicas

    social: Redes sociales

    education: Formación académica

📱 Responsive Design

### Todas las plantillas son completamente responsivas y están optimizadas para:

    📱 Mobile (320px - 768px)

    📟 Tablet (768px - 1024px)

    💻 Desktop (1024px+)

🔍 SEO Optimizado

    Meta tags dinámicos desde JSON

    Open Graph tags para redes sociales

    Schema markup estructurado

    URLs canónicas

    Sitemap.xml incluido

    Robots.txt configurado

🤝 Contribuciones

### ¡Las contribuciones son bienvenidas!

    Haz fork del proyecto

    Crea una rama para tu feature (git checkout -b feature/AmazingFeature)

    Commit tus cambios (git commit -m 'Add AmazingFeature')

    Push a la rama (git push origin feature/AmazingFeature)

    Abre un Pull Request

📄 Licencia

### Distribuido bajo licencia MIT. Ver LICENSE para más información.
👨‍💻 Autor

Douglas Natha Arias

    🌐 Portfolio

    💼 LinkedIn

    🐙 GitHub

    📧 Email

### 🙏 Agradecimientos

    Font Awesome por los íconos

    Google Fonts por las tipografías

    GitHub por GitHub Pages y Actions

### ⭐ Si este proyecto te ayuda, no olvides darle una estrella en GitHub!