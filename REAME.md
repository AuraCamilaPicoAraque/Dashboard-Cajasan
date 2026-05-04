# Sistema de Automatización Contable - Cajasan

Este proyecto es una solución inteligente diseñada para la recepción, extracción y visualización automática de documentos contables (Facturas Electrónicas, Nómina, Notas Crédito) recibidos vía correo electrónico.

## Propósito
Optimizar el tiempo del equipo contable de **Cajasan** al centralizar la información clave de los proveedores (como Servientrega) en un Dashboard web interactivo, eliminando la necesidad de abrir cada correo manualmente para conocer el NIT o el número de factura[cite: 1].

## Estructura del Proyecto
El proyecto sigue una arquitectura limpia para facilitar su mantenimiento:

*   `/index.html`: Interfaz principal del Dashboard.
*   `/style/style.css`: Estilos visuales corporativos.
*   `/script/script.js`: Lógica de filtrado, búsqueda y consumo de datos.
*   `/storage/data.json`: Base de datos dinámica (actualizada automáticamente).

## Flujo de Automatización (Backend)
El sistema opera de forma autónoma mediante el siguiente flujo:

1.  **Recepción:** Power Automate monitorea la bandeja de entrada vinculada.
2.  **Extracción:** Se utiliza lógica de filtrado para capturar datos específicos del cuerpo del correo:
    *   **NIT:** Identificación tributaria del proveedor[cite: 1].
    *   **No. Factura:** Número consecutivo del documento[cite: 1].
    *   **Empresa:** Nombre del remitente[cite: 1].
3.  **Sincronización:** Power Automate realiza una petición `PUT` a la API de GitHub para actualizar el archivo `storage/data.json` utilizando un Token de Acceso Personal (PAT).

## Uso del Dashboard
Los usuarios pueden interactuar con la herramienta de la siguiente manera:

*   **Filtros de Selección:** Filtrar instantáneamente por empresa específica o tipo de documento.
*   **Búsqueda Rápida:** Localizar documentos específicos ingresando el NIT o número de factura.
*   **Visualización Total:** El sistema muestra el asunto completo del correo para evitar ambigüedades.
*   **Actualización en Tiempo Real:** Los datos se refrescan automáticamente sin necesidad de recargar el código manualmente.

## Configuración del Token (Mantenimiento)
Para que el flujo de Power Automate tenga permisos de escritura en este repositorio:
1.  Generar un **Fine-grained Personal Access Token** en GitHub.
2.  Permisos requeridos: `Contents: Read and Write`.
3.  Vincular el token en el encabezado `Authorization` del flujo HTTP de Power Automate.

---
**Desarrollado para el área de Contabilidad - Cajasan**  
*Automatizando procesos, facilitando resultados.*