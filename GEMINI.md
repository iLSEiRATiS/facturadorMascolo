# Mascolo Químicos - Facturador Local (Ex NexusARCA)

Este archivo sirve como memoria central para el desarrollo del **Facturador Local de Mascolo Químicos**, asegurando la continuidad del contexto técnico y de negocio en su rol como gestor fiscal y de clientes.

## Objetivo del Proyecto
Desarrollar un sistema personalizado para la gestión de stock y ventas de químicos industriales, con integración directa para facturación electrónica.

## Arquitectura de Separación Física
Este proyecto reside en la carpeta `Mascolo Quimicos Facturador` y es totalmente independiente de la aplicación de stock.

### Responsabilidades del Facturador (Local)
- **Gestión de Clientes:** CUIT, domicilios, historial de compras.
- **Cuentas Corrientes:** Seguimiento de deudas (saldos negativos) y cobros.
- **Facturación Electrónica:** Integración con Web Services de ARCA (AFIP) mediante `afip.js`.
- **Importación:** Carga de ventas logísticas mediante archivos CSV generados por la app de stock.

## Stack Tecnológico
- **Backend:** Node.js con TypeScript y Express.
- **Base de Datos:** SQLite con Prisma ORM.
- **Frontend:** React (Vite) con TypeScript y Tailwind CSS.
- **Integración Fiscal:** `@afipsdk/afip.js`.

## Lógica de Negocio Implementada

### 1. Sistema de Cuentas Corrientes (Saldos Negativos)
- **Concepto:** Las deudas se almacenan como números negativos. Una venta de $1000 genera un saldo de `-$1000`. Un cobro de $1000 suma al saldo, llevándolo a `$0`.
- **Saldos Separados:**
    - **Saldo Blanco (Oficial):** Deuda acumulada por facturas electrónicas.
    - **Saldo Negro (EnGroncho):** Deuda acumulada por presupuestos o ventas informales.
    - **Saldo Deuda:** Suma total real adeudada por el cliente.

### 2. Facturación Electrónica (ARCA)
- **Servicio:** `AfipService` gestiona la obtención del CAE.
- **Tipos de Comprobante:** Factura A, B, C, Notas de Crédito.
- **Puntos de Venta:** Configurado por defecto para el Punto de Venta 1.

## Estado de Carpetas (Junio 2026)
- `C:\Users\facun\OneDrive\Escritorio\Proyectos\Mascolo Quimicos` -> **STOCK / LOGÍSTICA**
- `C:\Users\facun\OneDrive\Escritorio\Proyectos\Mascolo Quimicos Facturador` -> **FISCAL / CLIENTES**

---
*Este documento reemplaza las versiones anteriores de NexusARCA para reflejar la nueva identidad de marca Mascolo Químicos.*
