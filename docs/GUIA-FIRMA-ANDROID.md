# Firma permanente de Android

Esta guía es para generar APK release que puedan instalarse como actualizaciones de la misma aplicación.

## 1. Crear el keystore (Windows PowerShell)

Ejecutar en una carpeta segura:

```powershell
keytool -genkeypair -v -keystore finanzas-iglesia-release.jks -keyalg RSA -keysize 2048 -validity 10000 -alias finanzas-iglesia
```

Recordar el alias y las contraseñas. Guardar dos copias seguras del archivo `.jks`. Si se pierde el keystore o sus contraseñas, no se podrán firmar actualizaciones compatibles con esa identidad.

## 2. Convertir a Base64

En PowerShell, desde la carpeta donde está el archivo:

```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes("$PWD\finanzas-iglesia-release.jks")) | Set-Clipboard
```

El contenido del portapapeles se pega directamente en el secreto de GitHub. No pegarlo en archivos del repositorio, issues, mensajes o chats.

## 3. Crear secretos en GitHub

Repositorio → Settings → Secrets and variables → Actions → New repository secret.

Crear exactamente estos cuatro secretos:

- `ANDROID_KEYSTORE_BASE64`: contenido Base64 del keystore.
- `ANDROID_KEYSTORE_PASSWORD`: contraseña del keystore.
- `ANDROID_KEY_ALIAS`: `finanzas-iglesia` (o el alias elegido).
- `ANDROID_KEY_PASSWORD`: contraseña de la clave.

No compartir secretos ni keystore con terceros.

## 4. Ejecutar y validar

Ejecutar el workflow **Compilar APK** en la rama de trabajo. Si los secretos son válidos, el workflow debe generar el artifact release y validar su firma. Confirmar que el APK release se instala como actualización sobre una APK release anterior firmada con el mismo keystore.

## Advertencia sobre APK debug existente

Las APK debug generadas por GitHub Actions suelen usar una clave temporal del runner. Android no permite instalar una APK firmada con una clave diferente encima de una aplicación ya instalada con el mismo applicationId. Antes de cambiar de debug a release, respaldar los datos desde la aplicación y confirmar que el respaldo puede restaurarse. La desinstalación puede borrar los datos locales. No desinstalar hasta tener respaldo verificado y autorización del propietario.

## Identidad que debe conservarse

- applicationId: `org.iglesia.controlofrendas`
- Alias de ejemplo: `finanzas-iglesia`

La firma no reemplaza ni modifica el almacenamiento local de la aplicación. Mantener también la clave principal de datos `control_ofrendas_v1`.
