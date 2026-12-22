import {published,signRecords} from '../lib/supabase.cjs';
const ORIGIN = 'https://www.dabasingatlan.hu';

function cleanText(value = '') {
  return String(value).replace(/\s+/g, ' ').trim();
}

function slugify(value = '') {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' es ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-+/g, '-');
}

function propertySlug(f, recordId) {
  const code = slugify(f['Ingatlan kód'] || f['Ingatlan ID'] || recordId);
  const type = slugify(f['Ingatlantípus'] || '');
  const city = slugify(f['Település'] || '');
  const title = slugify(f['Cím'] || '');
  const descriptive = (type && city) ? `${type}-${city}` : (title || city || type || 'ingatlan');
  return `${code}-${descriptive}`.replace(/-+/g, '-');
}

async function getPublishedProperties(){ return published(false); }

function findProperty(records, slug) {
  const normalized = slugify(slug);
  let record = records.find(r => propertySlug(r.fields || {}, r.id) === normalized);
  if (record) return record;

  const dash = normalized.indexOf('-');
  const codePart = dash > 0 ? normalized.slice(0, dash) : normalized;
  const descriptivePart = dash > 0 ? normalized.slice(dash + 1) : '';
  return records.find(r => {
    const f = r.fields || {};
    const codes = [f['Ingatlan kód'], f['Ingatlan ID'], r.id]
      .filter(v => v !== undefined && v !== null && String(v).trim() !== '')
      .map(slugify);
    if (!codes.includes(codePart)) return false;
    const type = slugify(f['Ingatlantípus'] || '');
    const city = slugify(f['Település'] || '');
    const title = slugify(f['Cím'] || '');
    const suffixes = [type && city ? `${type}-${city}` : '', title, city, type].filter(Boolean);
    return !descriptivePart || suffixes.some(s => s === descriptivePart || s.endsWith(`-${descriptivePart}`));
  }) || null;
}

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).send('Method not allowed');
  try {
    const slug = cleanText(req.query?.slug || '').replace(/^\/+|\/+$/g, '');
    if (!slug) return res.status(400).send('Missing property slug');

    const records = await getPublishedProperties();
    const code=slugify(slug).split('-')[0];
    const record = findProperty(records, slug)||records.find(r=>/^\d+$/.test(code)?String(r.fields['Ingatlan ID'])===code:slugify(r.fields.Label)===code);
    if (!record) return res.status(404).send('Property not found');

    if(Array.isArray(record.fields?.['Fotók']))record.fields['Fotók']=record.fields['Fotók'].slice(0,1);
    delete record.fields['Alaprajz'];
    await signRecords([record],{tolerant:true});
    const photos = Array.isArray(record.fields?.['Fotók'])
      ? record.fields['Fotók'].map(x => x?.url || x?.thumbnails?.large?.url).filter(Boolean)
      : [];
    const imageUrl = photos[0];
    if (!imageUrl) return res.status(404).send('Property image not found');

    const imageResponse = await fetch(imageUrl, {
      headers: { 'User-Agent': 'CDC-Dabas-Facebook-Image-Proxy/1.0' }
    });
    if (!imageResponse.ok) return res.status(imageResponse.status).send('Image fetch failed');

    const contentType = imageResponse.headers.get('content-type') || 'image/jpeg';
    if (!contentType.toLowerCase().startsWith('image/')) {
      return res.status(415).send('Unsupported image type');
    }

    const body = await imageResponse.arrayBuffer();
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Length', String(body.byteLength));
    res.setHeader('Content-Disposition', 'inline');
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=300');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.status(200).send(Buffer.from(body));
  } catch (error) {
    console.error('Property image proxy failed:', error);
    return res.status(500).send('Internal server error');
  }
}
