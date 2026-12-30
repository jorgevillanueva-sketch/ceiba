import {readFileSync,writeFileSync} from 'fs';import * as tc from 'topojson-client';import * as ts from 'topojson-simplify';import {geoMercator,geoPath,geoBounds} from 'd3-geo';
const j=JSON.parse(readFileSync('node_modules/world-atlas/land-50m.json'));
const s=ts.simplify(ts.presimplify(j),0.0006);let land=tc.feature(s,s.objects.land);land=land.type==='FeatureCollection'?land.features[0]:land;
const P=geoMercator().center([24.2,36.9]).scale(2060).translate([500,300]).clipExtent([[-60,-60],[1060,660]]);
const path=geoPath(P).digits(1);const d=path(land);
const lug={Corinto:[22.88,37.91],Cencreas:[22.99,37.885],Istmo:[22.99,37.92],Efeso:[27.34,37.94],Filipos:[24.28,41.01],Troade:[26.16,39.75],Atenas:[23.73,37.97],Mileto:[27.28,37.53],Cesarea:[34.89,32.50],Jerusalen:[35.23,31.78],Alejandria:[29.90,31.20],Adria:[18.5,35.6],Malta:[14.4,35.93],Roma:[12.49,41.89]};
const o={};for(const k in lug)o[k]=P(lug[k]).map(x=>+x.toFixed(1));
writeFileSync('/home/user/ceiba/arje/mapa.js','/* Costa del Mediterráneo oriental: Natural Earth 1:50m (dominio público), simplificada. Lo genera herramientas/mapa.mjs */\nARJE.MAPA='+JSON.stringify({d,l:o})+';\n');console.log(d.length,o);
