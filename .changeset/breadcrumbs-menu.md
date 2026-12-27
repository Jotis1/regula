---
"@jotis-me/react": minor
---

**Cambio que rompe:** `Breadcrumbs` ya no lleva dentro el desplegable de cuentas, así que él y `PageHeader` pesan mucho menos. Si usas `accounts`, `defaultAccount` u `onAccountChange` en un elemento, cámbialos por `menu: <Dropdown variant="account-breadcrumb" items={[{ accounts: true }]} accounts={cuentas} aria-label="Cuenta" />`, con esas mismas props en el `Dropdown`.
