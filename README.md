# Finanzas Iglesia

Aplicación Android para llevar el control financiero de una iglesia pequeña. Está construida con HTML, CSS y JavaScript, empaquetada para Android mediante Capacitor 6.

## Qué hace actualmente

- Administra tres cajas independientes: **Ofrendas del día**, **Ventas** y **Caja general**.
- Registra ingresos y egresos en quetzales (Q), con fecha, detalle y responsable opcional.
- Calcula automáticamente el diezmo de ofrendas y ventas cuando se activa esa opción; permite ajustar el porcentaje.
- Permite registrar pagos de servicios, gastos, deudas/otros, promesas, ofrendas extra y saldos iniciales.
- Permite trasladar dinero entre cajas, registrando el envío y la recepción vinculados.
- Muestra saldos acumulados, movimientos del mes e historial con filtros.
- Permite editar registros y revisar resúmenes por caja.
- Permite guardar cierres mensuales como fotografías del estado; quitar un cierre no elimina los movimientos.
- Incluye respaldo/restauración JSON y transferencia mediante código de texto.
- Genera reportes en PDF y Excel (librerías incluidas en `www/lib`).
- Funciona localmente y sin conexión; los datos viven en el almacenamiento local del dispositivo/navegador.

## Qué no hace todavía

No tiene cuentas ni autenticación de usuarios, servidor, sincronización automática entre teléfonos, contabilidad fiscal ni firma Android permanente configurada. Los módulos de auditoría completa, presupuestos, conciliación persistente, recibos internos independientes y panel estadístico avanzado están planificados, no deben darse por implementados.

## Tecnología y compilación

- Android: Capacitor `^6.2.0`
- Web: `www/index.html`, JavaScript sin framework.
- Integración nativa: `src/native.js` y `www/native.js`.
- Plugins: Filesystem y Share de Capacitor.
- Dependencias de reportes: SheetJS y jsPDF.
- Workflow: `.github/workflows/android.yml`.

Para generar APK, abre **Actions → Compilar APK** en GitHub y ejecuta el workflow. El APK debug se publica como artifact. Para APK release instalable como actualización, configura la firma permanente descrita en `docs/GUIA-FIRMA-ANDROID.md`.

## Identidad y compatibilidad de datos

**No cambiar sin una migración planificada y probada:**
- Android applicationId: `org.iglesia.controlofrendas`
- Almacenamiento principal: `control_ofrendas_v1`
- Claves adicionales existentes: `ofr_pct`, `ofr_closes`; `ofr_prev` se usa para recuperación tras restauración.

El formato de respaldo actual es v4: `{app:"control-de-ofrendas", v:4, fecha, pct, datos, cierres}`.

## Rama de trabajo

La evolución integral se trabaja en `mejoras/finanzas-iglesia-integral`. No fusionar con `main` ni con otras ramas sin autorización expresa del propietario. Consultar `docs/ESTADO-PROYECTO.md` y `docs/PLAN-MEJORAS-INTEGRALES.md` antes de modificar.
