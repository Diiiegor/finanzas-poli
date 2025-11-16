# Instrucciones para Generar el APK de Android

## Requisitos Previos

1. **Java JDK 17 o superior**
   ```bash
   sudo apt install openjdk-17-jdk
   ```

2. **Verificar instalación de Java**
   ```bash
   java -version
   ```

## Método 1: Usando el Script Automatizado (Recomendado)

Ejecuta el script que se ha creado:

```bash
./build-apk.sh
```

Este script:
- Verifica que Java esté instalado
- Construye la aplicación web
- Sincroniza con Capacitor
- Genera el APK de debug

El APK se encontrará en: `android/app/build/outputs/apk/debug/app-debug.apk`

## Método 2: Pasos Manuales

### 1. Construir la aplicación web
```bash
npm run build
```

### 2. Sincronizar con Capacitor
```bash
npx cap sync android
```

### 3. Generar el APK de debug
```bash
cd android
./gradlew assembleDebug
```

El APK se generará en: `android/app/build/outputs/apk/debug/app-debug.apk`

### 4. Generar APK de release (requiere configuración de firma)

Primero, configura la firma en `android/app/build.gradle` y luego:

```bash
cd android
./gradlew assembleRelease
```

El APK de release estará en: `android/app/build/outputs/apk/release/app-release.apk`

## Método 3: Usando Android Studio

1. Abre Android Studio
2. Selecciona "Open an Existing Project"
3. Navega a la carpeta `android` del proyecto
4. Espera a que Gradle sincronice
5. Ve a `Build > Build Bundle(s) / APK(s) > Build APK(s)`
6. El APK se generará en la misma ubicación que en el método manual

## Instalar el APK en un dispositivo

### Usando ADB (Android Debug Bridge)
```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

### Transferencia manual
1. Copia el archivo APK a tu dispositivo Android
2. Abre el archivo en el dispositivo
3. Permite la instalación desde fuentes desconocidas si es necesario
4. Sigue las instrucciones de instalación

## Notas Importantes

- El APK de **debug** es para pruebas y desarrollo
- El APK de **release** es para distribución (requiere firma)
- Asegúrate de tener suficiente espacio en disco
- El proceso puede tardar varios minutos la primera vez

