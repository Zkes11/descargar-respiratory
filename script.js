function showDownloadOptions() {
    const downloadSection = document.getElementById('downloadSection');
    downloadSection.style.display = 'block';
    
    // Scroll suave hacia la sección de descarga
    downloadSection.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
    });
}

function downloadApp(platform) {
    if (platform === 'android') {
        // Descarga directa del archivo APK
        const link = document.createElement('a');
        link.href = 'respiratory-alert.apk'; // Asegúrate de que el archivo esté en la misma carpeta
        link.download = 'Respiratory-Alert.apk';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Mostrar mensaje de instrucciones
        setTimeout(() => {
            alert('⚠️ Instrucciones para Android:\n\n' +
                  '1. Una vez descargado el archivo APK\n' +
                  '2. Ve a Configuración > Seguridad\n' +
                  '3. Activa "Fuentes desconocidas" o "Instalar apps desconocidas"\n' +
                  '4. Abre el archivo descargado para instalar');
        }, 500);
        
    } else if (platform === 'ios') {
    // Descarga directa del archivo ZIP con los archivos iOS
    const link = document.createElement('a');
    link.href = 'Respiratory-Alert.zip'; // 👈 nombre real del archivo ZIP
    link.download = 'Respiratory-Alert.zip';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Mostrar mensaje de instrucciones
    setTimeout(() => {
        alert('🍎 Instrucciones para iOS:\n\n' +
              '1. El archivo descargado es un ZIP con los archivos internos de la app iOS.\n' +
              '2. No puede instalarse directamente en un iPhone.\n' +
              '3. Puedes abrirlo en tu PC o Mac para ver su contenido.');
    }, 500);
}

}

// Agregar efecto de parallax sutil al scroll
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('header');
    if (header) {
        header.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});
```

// **Estructura de tu proyecto:**
// ```
// proyecto/
// │
// ├── index.html
// ├── styles.css
// ├── script.js
// ├── respiratory-alert.apk    ← Coloca tu APK aquí
// └── respiratory-alert.ipa    ← Coloca tu IPA aquí cuando lo tengas