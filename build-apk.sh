#!/bin/bash

# Script para generar el APK de Android
# Requisitos: Java JDK 17+ instalado

echo "🔨 Generando APK para Android..."

# Verificar que Java esté instalado
if ! command -v java &> /dev/null; then
    echo "❌ Error: Java no está instalado."
    echo "Por favor, instala Java JDK 17 o superior:"
    echo "  sudo apt install openjdk-17-jdk"
    exit 1
fi

# Verificar versión de Java
JAVA_VERSION=$(java -version 2>&1 | head -n 1 | cut -d'"' -f2 | sed '/^1\./s///' | cut -d'.' -f1)
if [ "$JAVA_VERSION" -lt 17 ]; then
    echo "❌ Error: Se requiere Java 17 o superior. Versión actual: $JAVA_VERSION"
    exit 1
fi

echo "✅ Java encontrado: $(java -version 2>&1 | head -n 1)"

# Construir la aplicación web
echo "📦 Construyendo la aplicación web..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Error al construir la aplicación web"
    exit 1
fi

# Sincronizar con Capacitor
echo "🔄 Sincronizando con Capacitor..."
npx cap sync android

if [ $? -ne 0 ]; then
    echo "❌ Error al sincronizar con Capacitor"
    exit 1
fi

# Generar APK de debug
echo "🔨 Generando APK de debug..."
cd android
./gradlew assembleDebug

if [ $? -ne 0 ]; then
    echo "❌ Error al generar el APK"
    exit 1
fi

# Mostrar ubicación del APK
APK_PATH="app/build/outputs/apk/debug/app-debug.apk"
if [ -f "$APK_PATH" ]; then
    APK_SIZE=$(du -h "$APK_PATH" | cut -f1)
    echo ""
    echo "✅ APK generado exitosamente!"
    echo "📱 Ubicación: android/$APK_PATH"
    echo "📊 Tamaño: $APK_SIZE"
    echo ""
    echo "Para instalar en un dispositivo:"
    echo "  adb install android/$APK_PATH"
else
    echo "❌ El APK no se encontró en la ubicación esperada"
    exit 1
fi

