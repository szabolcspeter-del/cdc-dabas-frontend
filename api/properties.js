import {published,signRecords} from '../lib/supabase.cjs';
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const all = await published(false);
    const id = typeof req.query?.id === 'string' ? req.query.id : '';
    const records = all.filter(record => {
      const f=record.fields||{};
      return String(f['Ingatlan státusza']||'').trim().toLowerCase()==='aktív' && f['Publikálva a weboldalon']===true && (!id || String(record.id)===id);
    });
    if(id&&!records.length)return res.status(404).json({error:'Property not found'});
    // The catalog needs only a cover image; fetch the selected gallery on demand.
    if(!id)for(const r of records){const f=r.fields||{};if(Array.isArray(f['Fotók']))f['Fotók']=f['Fotók'].slice(0,1);delete f['Alaprajz'];}
    await signRecords(records,{tolerant:true});
    const properties = records
      .filter(record => {
        const f = record.fields || {};
        const status = String(f['Ingatlan státusza'] || '').trim().toLowerCase();
        const published = f['Publikálva a weboldalon'] === true;
        return status === 'aktív' && published;
      })
      .map(record => {
        const f = record.fields || {};
        const photos = Array.isArray(f['Fotók'])
          ? f['Fotók'].map(x => x.url || x.thumbnails?.large?.url).filter(Boolean)
          : [];

        let floorplan = null;
        const rawPlan = f['Alaprajz'];
        if (Array.isArray(rawPlan) && rawPlan.length) {
          floorplan = rawPlan[0]?.url || rawPlan[0]?.thumbnails?.large?.url || null;
        } else if (rawPlan && typeof rawPlan === 'string') {
          floorplan = rawPlan;
        }

        return {
          id: record.id,
          ingatlanId: f['Ingatlan ID'] ?? null,
          createdAt: record.createdTime || f['Létrehozás dátuma copy copy'] || null,
          title: f['Cím'] || '',
          city: f['Település'] || '',
          type: f['Ingatlantípus'] || '',
          deal: f['Eladó / Kiadó'] || '',
          price: Number(f['Ár'] || 0),
          area: Number(
            f['Alapterület'] ??
            f['Négyzetméter'] ??
            f['Alapterület (m²)'] ??
            0
          ),
          lot: Number(f['Telekméret'] || 0),
          rooms: Number(f['Szobák száma'] || 0),
          bathrooms: Number(f['Fürdőszobák száma'] || 0),
          description: f['Leírás'] || '',
          descriptionEn: f['Leírás EN'] || '',
          descriptionDe: f['Leírás DE'] || '',
          mediaIncomplete: (Array.isArray(f['Fotók'])&&f['Fotók'].some(x=>x.unavailable))||(Array.isArray(rawPlan)&&rawPlan.some(x=>x.unavailable)),
          photos,
          photo: photos[0] || null,
          floorplan,
          map: f['Helyszín / térkép'] || '',
          featured: f['Kiemelt ingatlan'] === true,
          isNew: f['Új'] === true || f['ÚJ'] === true || f['Új ingatlan'] === true,
          exclusive: f['Kizárólagos'] === true || f['KIZÁRÓLAGOS'] === true || f['Kizárólagos ingatlan'] === true,
          address: f['Cím'] || '',
          code: f['Ingatlan kód'] || '',
          label: f['Label'] ?? '',
          extra: {
            "Ingatlan állapota": f['Állapot'],
            "Építés éve": f['Építés éve'],
            "Komfort": f['Komfort'],
            "Emelet": f['Emelet'],
            "Épület szintjei": f['Épület szintjei'],
            "Lift": f['Lift'],
            "Légkondicionáló": f['Klíma'],
            "Fürdő és wc": f['Fürdő és WC'],
            "Fűtés típusa": f['Fűtés'],
          }
        };
      });

    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    return res.status(200).json(id?{property:properties[0]}:{properties, totalRecords: records.length});
  } catch (error) {
    return res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
}
