# Especificación de Seguridad Zero-Trust · Casa de la Cultura de San Gregorio de Polanco

## 1. Data Invariants (Invariantes de Datos)
1. **Validación estricta de claves (`hasAll` y `hasOnly`)**: Ningún documento puede crearse ni actualizarse con campos fantasma fuera del esquema definido en `firebase-blueprint.json`.
2. **Integridad Temporal (`request.time`)**: El campo `createdAt` debe coincidir con `request.time` al crearse y permanecer inmutable en actualizaciones posteriores.
3. **Aislamiento de PII (`inscriptions` y `contactMessages`)**: Las colecciones con datos personales (`email`, `phone`, `fullName`) solo pueden ser leídas o listadas por un administrador autenticado y con correo verificado (`isAdmin()`). Los visitantes públicos únicamente pueden crear (`create`) su preinscripción o consulta validada.
4. **Integridad Referencial (`exists`)**: Toda preinscripción (`inscriptions`) debe referenciar un `workshopId` que exista realmente en `/workshops/{workshopId}`.
5. **Límites Volumétricos y Anti-Poisoning**: Todos los IDs de documento deben cumplir `isValidId(id)` (`<= 128` caracteres alfanuméricos/guiones) y todas las cadenas de texto tienen límites estrictos de longitud mínima y máxima.

## 2. The "Dirty Dozen" Payloads (12 vectores de ataque bloqueados)
1. **Shadow Field Injection en Workshop**: `{ ..., "isSuperAdmin": true }` -> Rechazado por `hasOnly()`.
2. **ID Poisoning**: ID de documento con caracteres especiales o >128 bytes -> Rechazado por `isValidId()`.
3. **Orphaned Inscription**: `workshopId: "taller-inexistente-999"` -> Rechazado por `exists(/databases/$(database)/documents/workshops/$(incoming().workshopId))`.
4. **PII Scraping en Inscriptions**: `list /inscriptions` sin ser admin verificado -> Rechazado por `isAdmin()`.
5. **PII Scraping en ContactMessages**: `get /contactMessages/msg-1` por usuario anónimo o no admin -> Rechazado por `isAdmin()`.
6. **Timestamp Spoofing**: `createdAt` distinto de `request.time` -> Rechazado por `incoming().createdAt == request.time`.
7. **Status Shortcutting en Inscription Create**: Crear inscripción con `status: "CONFIRMADA"` directamente -> Rechazado porque al crear se exige `incoming().status == "PENDIENTE"`.
8. **Invalid Category Enum**: Crear taller con `category: "Cripto"` -> Rechazado por validación de enum `['Informática', 'Artes Visuales', 'Música', 'Danza']`.
9. **Oversized Message Payload (Denial of Wallet)**: `message` de 50.000 caracteres en `contactMessages` -> Rechazado por `size() <= 1500`.
10. **Immutable Field Mutation**: Intentar modificar `createdAt` o `email` en una actualización de inscripción -> Rechazado por `affectedKeys().hasOnly(['status'])` e inmutabilidad.
11. **Unverified Admin Email Spoof**: Token con email de admin pero `email_verified == false` -> Rechazado por `request.auth.token.email_verified == true`.
12. **Unread Flag Manipulation on Contact Create**: Crear `ContactMessage` con `read: true` -> Rechazado porque en `create` se exige `incoming().read == false`.
