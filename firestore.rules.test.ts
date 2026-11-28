import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const rulesContent = fs.readFileSync(new URL('./firestore.rules', import.meta.url), 'utf8');

test('Dirty Dozen Security Invariants in firestore.rules', () => {
  // 0. Global default-deny catch-all exists
  assert.ok(rulesContent.includes('match /{document=**} {\n      allow read, write: if false;\n    }'));

  // 1. Shadow field guard via hasOnly() on all 4 entities
  assert.ok(rulesContent.includes("data.keys().hasOnly(['id', 'title', 'slug', 'category', 'shortDesc', 'schedule', 'instructor', 'imageUrl', 'featured', 'createdAt'])"));
  assert.ok(rulesContent.includes("data.keys().hasOnly(['id', 'title', 'date', 'time', 'location', 'category', 'imageUrl', 'featured', 'createdAt'])"));
  assert.ok(rulesContent.includes("data.keys().hasOnly(['id', 'fullName', 'email', 'phone', 'workshopId', 'workshopTitle', 'status', 'createdAt'])"));
  assert.ok(rulesContent.includes("data.keys().hasOnly(['id', 'name', 'email', 'subject', 'message', 'read', 'createdAt'])"));

  // 2. ID Poisoning guard via isValidId
  assert.ok(rulesContent.includes("id.size() >= 1 && id.size() <= 128 && id.matches('^[a-zA-Z0-9_\\\\-]+$')"));

  // 3. Orphaned inscription guard via exists()
  assert.ok(rulesContent.includes('exists(/databases/$(database)/documents/workshops/$(incoming().workshopId))'));

  // 4. PII isolation on inscriptions & contactMessages
  assert.ok(rulesContent.includes("allow list: if isAdmin() && resource.data.status in ['PENDIENTE', 'CONFIRMADA', 'BAJA'];"));
  assert.ok(rulesContent.includes('allow list: if isAdmin() && resource.data.read is bool;'));

  // 5. Email verification required for admin auth
  assert.ok(rulesContent.includes('request.auth.token.email_verified == true'));

  // 6. Temporal integrity via request.time
  assert.ok(rulesContent.includes('incoming().createdAt == request.time'));
});
