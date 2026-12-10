# Plan de evolución — Finanzas Iglesia

## Objetivo
Ampliar la aplicación como herramienta financiera de una iglesia pequeña, manteniendo el modelo **local-first**: un teléfono administra los registros; los demás responsables reciben informes o copias exportadas. No se incorpora servidor, cuenta de usuario, sincronización automática ni servicios de terceros en esta etapa.

## Reglas que no se negocian
- Conservar el identificador Android `org.iglesia.controlofrendas`.
- Conservar la clave principal `control_ofrendas_v1` y el formato actual de movimientos.
- No borrar, reemplazar ni reescribir los registros existentes durante la actualización.
- No cambiar el cálculo actual de diezmos, cajas y traslados sin pruebas de regresión y una explicación visible.
- Mantener la app utilizable sin internet.
- Los nuevos módulos usan claves de almacenamiento independientes y migraciones aditivas.
- La restauración de respaldos debe advertir antes de reemplazar datos; ofrecer respaldo previo y recuperación.
- No importar código de terceros de forma directa. Tomar ideas de flujos y modelos, implementar código propio y respetar licencias/atribuciones.

## Referencias funcionales estudiadas
- ChurchCRM: aportes/donaciones, informes, respaldo y restauración. Su aplicación principal es web y requiere alojamiento; se adopta como referencia de flujo, no como base técnica.
- B1Admin: seguimiento de donaciones e informes; requiere una instalación con API y base de datos para autohospedaje, por lo que no encaja como reemplazo offline.
- Churchit: fondos, asignación de donaciones, transferencias y gastos por categoría; referencia para ampliar clasificación y control de fondos.
- ChurchManager: contabilidad por fondos, presupuestos, conciliación, auditoría y cierres; referencia de procesos, pero su stack de escritorio/MariaDB no se copiará.

## Modelo de datos aditivo propuesto
- `control_ofrendas_v1`: sin cambios estructurales obligatorios; movimientos actuales siguen siendo la fuente contable.
- `ofr_audit_v1`: eventos de alta, edición, eliminación, traslado, cierre, reapertura, respaldo y restauración. Guardar fecha ISO, acción, ID del movimiento, valores anteriores/nuevos relevantes y origen local. No guardar secretos.
- `ofr_budgets_v1`: periodos, nombre de categoría/detalle, monto aprobado, notas y estado. Los importes ejecutados se calculan desde movimientos; no se duplican.
- `ofr_reconciliations_v1`: fecha, caja, saldo calculado, efectivo contado, diferencia, nota y estado. Historial inmutable salvo corrección explícita auditada.
- `ofr_receipt_seq_v1`: consecutivo local para comprobantes. Nunca usarlo como ID contable.
- `ofr_settings_v1`: preferencias nuevas, sin duplicar ni migrar la configuración actual de diezmo.

## Alcance completo por módulos

### 1. Auditoría
- Registrar quién anotó (texto opcional) y cuándo se creó/cambió/eliminó cada movimiento.
- Antes/después para cambios de monto, fecha, caja, tipo, detalle y responsable.
- Eliminaciones con confirmación clara y evento de auditoría; no ocultar movimientos borrados del registro de auditoría.
- Los movimientos automáticos de diezmo y las dos caras de un traslado deben quedar vinculados por el mismo evento.
- Vista de historial de cambios y filtro por periodo/acción.
- No presentar el texto “responsable” como autenticación: al ser un solo teléfono, es una anotación declarativa.

### 2. Presupuestos
- Presupuesto mensual/anual por caja y categoría/detalle.
- Comparativo aprobado, ejecutado y disponible; alertas visuales al acercarse o superar el límite.
- El ejecutado se obtiene de egresos reales, excluyendo traslados internos para no duplicar gastos.
- Presupuestos no alteran saldos ni crean movimientos contables.

### 3. Conciliación de efectivo
- Guardar conteo por cada una de las tres cajas.
- Comparar saldo calculado vs. efectivo contado, diferencia y explicación.
- Historial de conciliaciones por fecha y caja.
- No ajustar automáticamente saldos; si se decide corregir, crear un movimiento explícito y auditable.

### 4. Recibos y comprobantes
- PDF con número correlativo, fecha, concepto, monto en quetzales, caja y responsable opcional.
- Tipos de comprobante diferenciados (ingreso, egreso y traslado); marcar claramente que es comprobante interno, no factura tributaria.
- Compartir/guardar mediante el selector nativo de Android, sin requerir WhatsApp o Drive instalados.
- Reimprimir desde el historial sin crear otro movimiento.

### 5. Respaldos
- Formato versionado que incluya movimientos, cierres, diezmo, presupuestos, conciliaciones, auditoría y consecutivos.
- Validar estructura y versión antes de restaurar.
- Crear respaldo de seguridad del estado actual antes de una restauración.
- Añadir exportación CSV para hojas de cálculo y mantener PDF/Excel.
- Incluir comprobación de integridad (hash) si puede generarse/verificarse localmente sin dependencia de red.
- Explicar que compartir un respaldo completo expone datos financieros; el usuario elige destinatario.

### 6. Panel de estadísticas
- Gráficas por mes y año de ingresos, egresos y saldos por caja.
- Diezmos calculados/registrados, gastos por categoría y comparativo de presupuesto.
- Filtros por periodo y caja.
- Evitar mostrar gráficas vacías o inferir tendencias con periodos sin datos.

## Orden de implementación y validación
1. **Base segura:** utilidades de almacenamiento, validadores, respaldo versionado y pruebas de compatibilidad con datos v4 actuales.
2. **Auditoría:** eventos de alta/edición/eliminación y vista de historial; probar movimientos ligados (diezmo/traslado).
3. **Conciliación:** persistencia e historial, sin ajustes automáticos.
4. **Presupuestos:** clasificación y cálculo de ejecución con exclusión de traslados.
5. **Comprobantes:** PDF y selector nativo; verificar consecutivos y reimpresión.
6. **Estadísticas:** resúmenes y gráficas.
7. **Pruebas integrales:** datos de ejemplo, datos históricos, actualización desde APK previa, restauración, modo avión, rotación/tamaño de pantalla y compilación Android.

## Criterios de aceptación
- Una actualización no cambia `appId` ni `control_ofrendas_v1`.
- Al abrir una instalación con registros existentes, el total y contenido de movimientos permanece idéntico.
- El respaldo anterior v4 continúa restaurándose.
- Ningún módulo nuevo cambia los saldos contables por sí solo.
- La auditoría deja evidencia de cambios; los presupuestos comparan pero no contabilizan.
- PDF/CSV/Excel se pueden guardar o compartir desde Android.
- Compilación y pruebas automatizadas pasan antes de ofrecer una APK para uso real.

## Estado
Documento de diseño inicial. La implementación se realizará en esta rama, por etapas, con compilación y revisión antes de solicitar aprobación para integrar. Esta rama no se fusiona automáticamente con `main` ni con el PR anterior.
