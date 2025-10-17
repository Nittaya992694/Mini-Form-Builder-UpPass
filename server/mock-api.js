/**
 * Dev-only mock API server.
 * Run automatically via `npm run dev` (concurrently).
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '1mb' }));

// Simple obfuscate/deobfuscate implementation matching client
function obfuscate(plain, key) {
  key = key || 'dev-key';
  const plainBuf = Buffer.from(plain, 'utf8');
  const keyBuf = Buffer.from(key, 'utf8');
  const out = Buffer.alloc(plainBuf.length);
  for (let i = 0; i < plainBuf.length; i++) {
    out[i] = plainBuf[i] ^ keyBuf[i % keyBuf.length];
  }
  return out.toString('base64');
}

function deobfuscate(payload, key) {
  key = key || 'dev-key';
  const buf = Buffer.from(payload, 'base64');
  const keyBuf = Buffer.from(key, 'utf8');
  const out = Buffer.alloc(buf.length);
  for (let i = 0; i < buf.length; i++) {
    out[i] = buf[i] ^ keyBuf[i % keyBuf.length];
  }
  return out.toString('utf8');
}

const DB = {
  schemas: {},
  submissions: []
};

// load sample schema
const samplePath = path.join(__dirname, '..', 'src', 'schemas', 'sample-form.json');
try {
  const sample = JSON.parse(fs.readFileSync(samplePath, 'utf8'));
  DB.schemas[sample.id] = sample;
} catch (e) {
  DB.schemas['sample'] = {
    id: 'sample',
    title: 'Sample',
    description: 'Fallback sample schema',
    fields: [],
    createdAt: new Date().toISOString()
  };
}

const PORT = process.env.PORT || 3000;

app.get('/api/schema/:id', (req, res) => {
  const id = req.params.id;
  const schema = DB.schemas[id];
  if (!schema) {
    res.status(404).json({ success: false, error: 'Not found' });
    return;
  }
  const key = process.env.VITE_OBFUSCATION_KEY || 'dev-key';
  const payload = obfuscate(JSON.stringify(schema), key);
  res.json({ success: true, data: { payload } });
});

app.get('/api/schema/:id/export', (req, res) => {
  const id = req.params.id;
  const schema = DB.schemas[id];
  if (!schema) {
    res.status(404).json({ success: false, error: 'Not found' });
    return;
  }
  res.json(schema);
});

app.post('/api/schema', (req, res) => {
  const { schema } = req.body || {};
  if (!schema || typeof schema.id !== 'string' || !Array.isArray(schema.fields)) {
    res.status(400).json({ success: false, error: 'Invalid schema' });
    return;
  }
  // basic validation for fields
  for (const f of schema.fields) {
    if (!f.id || !f.type || !f.label) {
      res.status(400).json({ success: false, error: 'Invalid field in schema' });
      return;
    }
    if (!['text', 'number', 'select', 'date'].includes(f.type)) {
      res.status(400).json({ success: false, error: 'Invalid field type' });
      return;
    }
  }
  schema.createdAt = new Date().toISOString();
  DB.schemas[schema.id] = schema;
  res.json({ success: true, data: { id: schema.id } });
});

function serverValidate(schema, payload) {
  const errors = {};
  for (const f of schema.fields) {
    if (f.validation && f.validation.required) {
      const v = payload[f.id];
      if (v === undefined || v === null || v === '') {
        errors[f.id] = ['Required'];
      }
    }
    if (f.type === 'number') {
      const v = payload[f.id];
      if (v !== undefined && v !== null && v !== '') {
        const n = Number(v);
        if (Number.isNaN(n)) {
          errors[f.id] = errors[f.id] || [];
          errors[f.id].push('Not a number');
        } else {
          if (f.validation && f.validation.min !== undefined && n < f.validation.min) {
            errors[f.id] = errors[f.id] || [];
            errors[f.id].push(`Min ${f.validation.min}`);
          }
          if (f.validation && f.validation.max !== undefined && n > f.validation.max) {
            errors[f.id] = errors[f.id] || [];
            errors[f.id].push(`Max ${f.validation.max}`);
          }
        }
      }
    }
  }
  return errors;
}

app.post('/api/submit', (req, res) => {
  const { schemaId, payload } = req.body || {};
  const schema = DB.schemas[schemaId];
  if (!schema) {
    res.status(400).json({ success: false, error: 'Schema not found' });
    return;
  }
  const fieldErrors = serverValidate(schema, payload);
  if (Object.keys(fieldErrors).length > 0) {
    res.json({ success: false, error: 'validation failed', data: { fieldErrors } });
    return;
  }
  const savedId = `sub-${Date.now()}`;
  DB.submissions.push({ id: savedId, schemaId, payload, createdAt: new Date().toISOString() });
  res.json({ success: true, data: { savedId } });
});

app.listen(PORT, () => {
  console.log(`Mock API server listening on http://localhost:${PORT}`);
});
