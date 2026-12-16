// Chart titles — folio + harbour scene, 864 named charts.
const SCENES=['Low Water','First Light','The Long Quay','Salt Weather','Harbour Mouth',
 'Gull Hour','The Night Ferry','Tide Turning','Brass and Brine','The Salt Store',
 'Winter Mooring','The Beacon Watch','Market Morning','The Outer Roads','Still Water',
 'The Chart Room','Fog Bell','The Last Tender','High Water','The Stone Jetty',
 'Evening Tide','The Pilot House','Storm Glass','The Home Berth'];
export const chartTitle=(folio,idx)=>SCENES[idx%24]+' — '+folio.name+' Folio';
