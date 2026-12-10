# Estado del proyecto y guía de continuidad

Última actualización: 2026-12-09.

## Repositorio y rama

- Repositorio: https://github.com/anibal-source/control-de-ofrendas
- Rama activa para continuar: `mejoras/finanzas-iglesia-integral`
- No trabajar estas mejoras directamente en `main`.
- No fusionar ramas ni PR sin autorización explícita.

## Descripción funcional actual

La aplicación es un libro de control financiero local para una iglesia. La interfaz está en `www/index.html`; el código nativo de Capacitor está en `src/native.js`. Usa tres cajas: A (ofrendas del día), V (ventas) y G (general). Los movimientos tienen tipo, fecha, monto, detalle, responsable opcional e identificador. Los traslados generan dos registros (salida y entrada) vinculados mediante referencia. El diezmo puede generarse automáticamente al registrar ofrendas o ventas, usando un porcentaje configurable.

Pantallas principales:
- **Inicio:** saldos acumulados por caja, ingresos y egresos del mes, resumen de conceptos y comparación manual del saldo con efectivo contado (esta comparación es visual/temporal; no crea una conciliación guardada).
- **Registrar:** ingresos, egresos, saldo inicial, diezmo, pagos, promesas, ofrendas extra y otros conceptos; edición de registros; traslado entre cajas.
- **Historial:** consulta mensual, filtro por tipo y edición.
- **Reportes:** resúmenes y exportaciones PDF/Excel.
- **Ajustes:** porcentaje del diezmo, respaldos/restauración JSON, copia/restauración mediante texto y cierres mensuales.

## Datos y compatibilidad: instrucciones críticas

- `appId` Android: `org.iglesia.controlofrendas`.
- Clave principal de movimientos: `control_ofrendas_v1`.
- Otras claves actuales: `ofr_pct`, `ofr_closes`, `ofr_prev`.
- El respaldo exportado tiene versión/formato v4.
- El código actual elimina claves antiguas `ofr_pin` y `ofr_users` al iniciar; no reintroducir PIN ni gestión de usuarios sin solicitud explícita.
- Los datos de la APK y de un navegador web se almacenan por separado. La transferencia entre instalaciones se hace exportando y restaurando respaldo.
- No cambiar nombres de claves, formato de movimientos, reglas de saldo, cálculo de diezmo o relaciones de traslado sin pruebas de regresión y estrategia de migración.
- Restaurar un respaldo reemplaza los movimientos actuales; la aplicación conserva una copia previa temporal en `ofr_prev` para deshacer la última restauración. Mejorar esta protección antes de ampliar el formato.

## Estado de la rama

Esta rama hereda la eliminación de PIN/usuarios y contiene documentación del plan integral y configuración de CI. El último build de esta rama (GitHub Actions run `48463050692`) terminó correctamente y generó un artifact **debug**. No generó APK release porque todavía no están configurados los secretos de firma. El icono azul cielo se genera durante el workflow.

El build debug no equivale a una firma permanente. Para distribuir actualizaciones compatibles de release hay que crear y custodiar un keystore y configurar los secretos enumerados en `docs/GUIA-FIRMA-ANDROID.md`. Nunca subir el keystore ni contraseñas al repositorio o al chat.

## Plan de trabajo

Ver `docs/PLAN-MEJORAS-INTEGRALES.md`. La dirección acordada es local-first: un teléfono administra; otros responsables reciben informes o respaldos exportados. Sin backend, cuentas, sincronización automática ni servicios externos en esta fase.

Orden recomendado:
1. Base segura, validación de datos y pruebas de respaldo/restauración v4.
2. Auditoría de altas, ediciones, eliminaciones, diezmos y traslados.
3. Conciliación persistente por caja.
4. Presupuestos mensuales/anuales por caja/categoría.
5. Comprobantes PDF internos y correlativo separado de IDs contables.
6. Estadísticas mensuales/anuales.
7. Pruebas integrales y actualización desde instalaciones existentes.

## Instrucciones para otra IA o desarrollador

Antes de editar:
1. Leer este archivo, `README.md` y `docs/PLAN-MEJORAS-INTEGRALES.md`.
2. Revisar `www/index.html`, `src/native.js`, `package.json`, `capacitor.config.json` y `.github/workflows/android.yml`.
3. Trabajar en una rama nueva basada en `mejoras/finanzas-iglesia-integral`, salvo que el propietario indique otra cosa.
4. Hacer cambios pequeños, explicar archivos y comportamiento, y ejecutar build/pruebas.
5. No borrar datos ni cambiar identificadores/claves.
6. No afirmar que un módulo está terminado hasta que exista código, pruebas y validación en Android.
7. No fusionar ni publicar release sin aprobación del propietario.

## Pendientes conocidos

- Firma Android permanente: pendiente.
- Pruebas automatizadas de regresión para saldos, diezmos, traslados y restauración: pendientes.
- Mejorar la protección de restauración y validar rigurosamente datos importados.
- Implementar los módulos del plan integral; por ahora son especificación, no funcionalidad existente.
- Verificar adaptación de interfaz en diferentes tamaños y áreas seguras en dispositivos reales.
