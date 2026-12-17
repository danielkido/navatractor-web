var SERIES=[
 {id:'all',name:'Todos',sub:'Gama completa'},
 {id:'oc',name:'En nave ahora',sub:'John Deere de ocasión'},
 {id:'tel',name:'Telescópicas',sub:'Merlo · JCB · John Deere'},
 {id:'3',name:'Serie 3',sub:'Compactos 25–46 CV'},
 {id:'4',name:'Serie 4',sub:'Compactos 49–75 CV'},
 {id:'5',name:'Serie 5',sub:'Utilitarios 50–125 CV'},
 {id:'5G',name:'Serie 5G',sub:'Viña y frutal'},
 {id:'6',name:'Serie 6',sub:'Polivalentes 90–250 CV'},
 {id:'7',name:'Serie 7',sub:'Alta potencia 270–350 CV'},
 {id:'8',name:'Serie 8',sub:'Gran cultivo 280–410 CV'},
 {id:'9',name:'Serie 9',sub:'Articulados 490–640 CV'}
];
// Datos de Maquinaria Navatractor (stock real 17-10-2026 + gama John Deere nueva + accesorios)
var T=[
 ['3025E','3',25,'3 cil. 1,1 L','Hidrostática 2 gamas','≈ 0,7 t','Fincas, jardinería, pequeñas explotaciones.','ok'],
 ['3038E','3',37,'3 cil. 1,5 L','Hidrostática 2 gamas','≈ 0,8 t','Huerta, ganadería pequeña, mantenimiento.','con'],
 ['3039R','3',37,'3 cil. 1,5 L','eHydro 3 gamas','≈ 1,0 t','Compacto con cabina para uso diario.','con'],
 ['3046R','3',45,'3 cil. 1,8 L','eHydro 3 gamas','≈ 1,1 t','Pala y aperos ligeros con más empuje.','ped'],
 ['4052M','4',49,'3 cil. 2,1 L','eHydro / PowrReverser','≈ 1,6 t','Ganadería, viveros, municipios.','con'],
 ['4066M','4',64,'3 cil. 2,1 L turbo','eHydro / PowrReverser','≈ 1,7 t','Trabajo con pala intensivo.','con'],
 ['4066R','4',64,'3 cil. 2,1 L turbo','eHydro 3 gamas','≈ 1,8 t','Compacto premium con cabina.','ok'],
 ['4075R','4',75,'3 cil. 2,1 L turbo','eHydro 3 gamas','≈ 1,9 t','El compacto más potente de la gama.','con'],
 ['5050E','5',50,'3 cil. 2,9 L','SyncShuttle 9/3','≈ 2,2 t','Tractor sencillo para tareas generales.','ok'],
 ['5067E','5',67,'3 cil. 2,9 L turbo','SyncShuttle / PowrReverser','≈ 2,6 t','Ganadería y explotación mixta.','ok'],
 ['5075E','5',75,'3 cil. 2,9 L turbo','PowrReverser 12/12','≈ 2,7 t','Polivalente económico más vendido.','ped'],
 ['5090M','5',90,'4 cil. 4,5 L','PowrQuad Plus / AutoQuad','≈ 4,0 t','Pala, transporte y aperos medianos.','con'],
 ['5100M','5',100,'4 cil. 4,5 L','PowrQuad Plus / AutoQuad','≈ 4,1 t','Ganadería con pala intensiva.','ok'],
 ['5115M','5',115,'4 cil. 4,5 L','AutoQuad Plus 24/24','≈ 4,3 t','Mixto: campo, forraje y transporte.','con'],
 ['5100R','5',100,'4 cil. 4,5 L','Command8 / AutoPowr','≈ 4,4 t','Utilitario premium y maniobrable.','con'],
 ['5125R','5',125,'4 cil. 4,5 L','Command8 / AutoPowr','≈ 4,6 t','El 5 más completo, listo para precisión.','ped'],
 ['5075GF','5G',75,'4 cil. 3,4 L','PowrReverser 24/12','≈ 2,5 t','Frutal y viña ancha.','con'],
 ['5090GV','5G',90,'4 cil. 3,4 L','PowrReverser 24/12','≈ 2,4 t','Viña estrecha, ancho mínimo.','con'],
 ['5105GN','5G',105,'4 cil. 3,4 L','PowrReverser 24/12','≈ 2,6 t','Frutal y viña con más potencia.','ped'],
 ['6090M','6',90,'4 cil. 4,5 L','PowrQuad Plus / AutoQuad','≈ 4,6 t','El 6 más ligero y ágil.','con'],
 ['6120M','6',120,'4 cil. 4,5 L','AutoQuad Plus / AutoPowr','≈ 5,0 t','Polivalente para ganadería y campo.','ok'],
 ['6155M','6',155,'6 cil. 6,8 L','AutoQuad Plus / AutoPowr','≈ 6,0 t','Potencia de 6 cilindros, chasis medio.','con'],
 ['6195M','6',195,'6 cil. 6,8 L','AutoPowr','≈ 7,0 t','El M más potente: transporte y forraje.','con'],
 ['6R 130','6',130,'4 cil. 4,5 L','DirectDrive / AutoPowr','≈ 5,6 t','Gama alta, cabina y guiado premium.','con'],
 ['6R 150','6',150,'6 cil. 6,8 L','DirectDrive / AutoPowr','≈ 6,9 t','Equilibrio potencia/peso para todo.','ped'],
 ['6R 185','6',185,'6 cil. 6,8 L','DirectDrive / AutoPowr','≈ 7,8 t','Labores pesadas y transporte rápido.','con'],
 ['6R 215','6',215,'6 cil. 6,8 L','AutoPowr','≈ 8,5 t','Gran explotación y contratistas.','con'],
 ['6R 250','6',250,'6 cil. 6,8 L','AutoPowr','≈ 9,0 t','El 6R más potente de la familia.','ped'],
 ['7R 270','7',270,'6 cil. 9,0 L','e23 PowerShift / AutoPowr','≈ 11 t','Grandes superficies, aperos pesados.','con'],
 ['7R 310','7',310,'6 cil. 9,0 L','e23 PowerShift / AutoPowr','≈ 11,5 t','Contratistas y gran cultivo.','con'],
 ['7R 350','7',350,'6 cil. 9,0 L','AutoPowr','≈ 12 t','Máxima potencia en chasis rígido 7.','ped'],
 ['8R 280','8',280,'6 cil. 9,0 L','e23 / AutoPowr','≈ 12,5 t','Tracción de grandes aperos.','con'],
 ['8R 340','8',340,'6 cil. 9,0 L','e23 / AutoPowr','≈ 13 t','Preparación de suelo a gran escala.','con'],
 ['8RX 410','8',410,'6 cil. 13,6 L','e23 PowerShift','≈ 17 t','Cuatro orugas: tracción y poca compactación.','ped'],
 ['9R 490','9',490,'6 cil. 13,6 L','e18 PowerShift','≈ 22 t','Articulado para máxima superficie diaria.','ped'],
 ['9R 590','9',590,'6 cil. 13,6 L','e18 PowerShift','≈ 23 t','Labores profundas y aperos gigantes.','ped'],
 ['9RX 640','9',640,'6 cil. 13,6 L','e18 PowerShift','≈ 26 t','El más potente: cuatro orugas.','ped']
].map(a=>({m:a[0],s:a[1],cv:a[2],mot:a[3],tr:a[4],peso:a[5],uso:a[6],st:a[7],img:a[8]}));
var STOCK=[
 ['6920 S','oc',1,150,0,'6 cil. 6,8 L','AutoPowr / AutoQuad','2003–2007','Tripuntal delantero','6920s',1],
 ['6250R','oc',1,250,0,'6 cil. 6,8 L','AutoPowr / e23','2017–2021','Tripuntal y TDF delanteros','6250r'],
 ['6215R','oc',1,215,252,'6 cil. 6,8 L','AutoPowr / DirectDrive','2015–2021','Tripuntal delantero','6215r-a'],
 ['6195R','oc',1,195,235,'6 cil. 6,8 L','AutoPowr','2014–2021','Tripuntal delantero','6195r'],
 ['6190R','oc',1,190,0,'6 cil. 6,8 L','AutoPowr / DirectDrive','2014–2021','Tripuntal delantero','6190r'],
 ['6175R','oc',2,175,215,'6 cil. 6,8 L','AutoPowr / DirectDrive','2014–2021','Tripuntal delantero','6175r'],
 ['6170R','oc',1,170,0,'6 cil. 6,8 L','AutoPowr / e23','2014–2021','','6170r'],
 ['6155R','oc',1,155,168,'6 cil. 6,8 L','AutoPowr / DirectDrive','2014–2021','Tripuntal delantero','6155r'], // en la lista registrada figura como 6150R; la pegatina (dos lados) dice 6155R
 ['6135R','oc',4,135,0,'4 cil. 4,5 L','AutoQuad Plus / DirectDrive','2014–2021','Contrapeso delantero','6135r'],
 ['6125M','oc',2,125,0,'4 cil. 4,5 L','PowrQuad Plus / AutoQuad Plus','2013–2018','Pala John Deere H340 (≈1,6 t a plena altura)','6125m-pala'],
 ['6115M','oc',2,115,0,'4 cil. 4,5 L','PowrQuad Plus / AutoQuad Plus','2013–2018','Pala John Deere H310','6115m-pala'],
 ['6110RC','oc',1,110,0,'4 cil. 4,5 L','PowrQuad Plus / AutoQuad','2013–2016','','6110rc'],
 ['7820','oc',2,185,0,'6 cil. 6,8 L','AutoPowr / PowrQuad Plus','2003–2007','','7820'],
 ['7530 Premium','oc',1,195,0,'6 cil. 6,8 L','AutoPowr','2006–2010','','7530'],
 ['6930','oc',2,155,0,'6 cil. 6,8 L','AutoPowr / AutoQuad','2006–2010','','6930'],
 ['6830 Premium','oc',1,150,0,'6 cil. 6,8 L','AutoPowr / PowrQuad Plus','2006–2011','Tripuntal delantero','6830'],
 ['6630','oc',3,130,0,'6 cil. 6,8 L','AutoPowr / AutoQuad','2006–2011','','6630'],
 ['6430 Premium','oc',1,115,0,'4 cil. 4,5 L','PowrQuad Plus / AutoQuad','2006–2012','Tripuntal delantero','6430'],
 ['6330','oc',2,105,0,'4 cil. 4,5 L','PowrQuad / AutoQuad','2006–2012','Pala Quicke','6330-pala'],
 ['6820','oc',2,135,0,'6 cil. 6,8 L','PowrQuad Plus / AutoQuad','2003–2006','Tripuntal delantero','6820'],
 ['6220','oc',2,90,0,'4 cil. 4,5 L','PowrQuad Plus / AutoQuad Plus','2002–2006','','6220'],
 ['7720','oc',1,165,0,'6 cil. 6,8 L','AutoPowr / PowrQuad Plus','2003–2007','','ilus-7720'],
 ['6620','oc',1,125,0,'6 cil. 6,8 L','PowrQuad Plus / AutoQuad','2002–2006','','ilus-6620'],
 ['6520','oc',1,115,0,'','PowrQuad Plus / AutoQuad','2002–2006','','ilus-6520'],
 ['5720','oc',1,90,0,'4 cil. 4,5 L','PowrQuad / SyncShuttle','2003–2007','','ilus-5720'],
 ['3350','oc',1,100,0,'6 cil. 5,9 L','Synchron 16/8','1987–1994','Clásico','ilus-3350'],
 ['Merlo','tel',1,0,0,'','','','Horquillas','merlo'],
 ['JCB','tel',2,0,0,'','','','Cazo de gran volumen','jcb']
].map(a=>({m:a[0],s:a[1],uds:a[2],cv:a[3],cvmax:a[4],mot:a[5],tr:a[6],anos:a[7],extra:a[8],img:a[9]?'img/stock/'+a[9]+'.jpg':'',dest:!!a[10],st:'ok',used:true}));
var UDS=STOCK.filter(t=>t.s==='oc').reduce((n,t)=>n+t.uds,0);
var ACC={
 'Palas':[
  ['Pala El León 410E','Cargador frontal con enganche rápido','Serie 6 · 6M · 6030'],
  ['Pala El León','Cargador frontal a estrenar','Según modelo'],
  ['Pala Metal-Technik','Cargador frontal con brazos y soportes','Según modelo']
 ],
 'Cazos':[
  ['Cazos','Para tierra, grano y materiales ligeros','Para las palas']
 ],
 'Pantalla para alpacas':[
  ['Pantalla para alpacas','Para mover alpacas con la pala','Para las palas']
 ],
 'Atomizador':[
  ['Atomizador','Tratamientos en viña y frutal','Tractores con TDF']
 ]
};

// Galerías del álbum «Tractores manuel» (18-10-2026). Sin fotos con matrícula ni personales.
var GAL={"6155R": ["img/g/6155r-1.jpg", "img/g/6155r-2.jpg", "img/g/6155r-3.jpg", "img/g/6155r-4.jpg", "img/g/6155r-5.jpg", "img/g/6155r-6.jpg", "img/g/6155r-7.jpg", "img/g/6155r-8.jpg"], "6110RC": ["img/g/6110rc-1.jpg", "img/g/6110rc-2.jpg", "img/g/6110rc-3.jpg", "img/g/6110rc-4.jpg", "img/g/6110rc-5.jpg", "img/g/6110rc-6.jpg"], "6430 Premium": ["img/g/6430-1.jpg", "img/g/6430-2.jpg", "img/g/6430-3.jpg", "img/g/6430-4.jpg", "img/g/6430-5.jpg", "img/g/6430-6.jpg", "img/g/6430-7.jpg"], "7530 Premium": ["img/g/7530-1.jpg", "img/g/7530-2.jpg", "img/g/7530-3.jpg", "img/g/7530-4.jpg", "img/g/7530-5.jpg", "img/g/7530-6.jpg", "img/g/7530-7.jpg", "img/g/7530-8.jpg"], "6520": ["img/g/6520-1.jpg", "img/g/6520-2.jpg", "img/g/6520-3.jpg", "img/g/6520-4.jpg", "img/g/6520-5.jpg", "img/g/6520-6.jpg"], "JCB": ["img/g/jcb-1.jpg", "img/g/jcb-2.jpg", "img/g/jcb-3.jpg", "img/g/jcb-4.jpg", "img/g/jcb-5.jpg"], "Merlo": ["img/g/merlo-1.jpg", "img/g/merlo-2.jpg", "img/g/merlo-3.jpg"]};
STOCK.forEach(t=>{t.fotos=GAL[t.m]||(t.img?[t.img]:[]);if(GAL[t.m])t.img=GAL[t.m][0]});
var GAL2={"5100r": ["img/g/5100r-1.jpg", "img/g/5100r-2.jpg", "img/g/5100r-3.jpg", "img/g/5100r-4.jpg", "img/g/5100r-5.jpg", "img/g/5100r-6.jpg", "img/g/5100r-7.jpg"], "5125r": ["img/g/5125r-1.jpg", "img/g/5125r-2.jpg", "img/g/5125r-3.jpg", "img/g/5125r-4.jpg"], "5820": ["img/g/5820-1.jpg", "img/g/5820-2.jpg", "img/g/5820-3.jpg", "img/g/5820-4.jpg"], "6110r": ["img/g/6110r-1.jpg", "img/g/6110r-2.jpg", "img/g/6110r-3.jpg", "img/g/6110r-4.jpg", "img/g/6110r-5.jpg", "img/g/6110r-6.jpg", "img/g/6110r-7.jpg"], "6320": ["img/g/6320-1.jpg"], "2450m": ["img/g/2450m-1.jpg", "img/g/2450m-2.jpg", "img/g/2450m-3.jpg"], "td5050": ["img/g/td5050-1.jpg", "img/g/td5050-2.jpg", "img/g/td5050-3.jpg"], "mf4260": ["img/g/mf4260-1.jpg", "img/g/mf4260-2.jpg", "img/g/mf4260-3.jpg", "img/g/mf4260-4.jpg"], "griselda": ["img/g/griselda-1.jpg", "img/g/griselda-2.jpg", "img/g/griselda-3.jpg"]};

// Añadidos el 19-10-2026 (fotos del álbum y del Drive; Dani: «mejor meterlos»). Fichas orientativas.
STOCK.push(...[
 ['6110R','oc',1,110,0,'4 cil. 4,5 L','PowrQuad Plus / AutoQuad Plus','2015–2021','','',0,'6110r'],
 ['6320','oc',1,100,0,'4 cil. 4,5 L','PowrQuad Plus / AutoQuad','2002–2007','','',0,'6320'],
 ['5125R','oc',1,125,0,'4 cil. 4,5 L','Command8 / AutoPowr','2014–2020','','',0,'5125r'],
 ['5100R','oc',1,100,0,'4 cil. 4,5 L','PowrQuad Plus / AutoQuad','2008–2013','','',0,'5100r'],
 ['2450M','oc',1,65,0,'4 cil. 3,9 L','Synchron 16/8','1987–1994','Clásico','',0,'2450m'],
 ['New Holland TD5050','oc',1,100,0,'4 cil. 4,5 L','12×12 inversor','2006–2012','','',0,'td5050','New Holland'],
 ['Massey Ferguson 4260','oc',1,80,0,'4 cil. 4,0 L','Inversor mecánico','1997–2003','Pala Tenias','',0,'mf4260','Massey Ferguson'],
 ['Remolque Griselda','oc',1,0,0,'','','','Basculante de dos ejes','',0,'griselda','Griselda']
].map(a=>({m:a[0],s:a[1],uds:a[2],cv:a[3],cvmax:a[4],mot:a[5],tr:a[6],anos:a[7],extra:a[8],img:GAL2[a[11]][0],fotos:GAL2[a[11]],dest:false,st:'ok',used:true,marca:a[12]||''})));
STOCK.forEach(t=>{if(t.s==='tel'){t.desc='Manipuladora telescópica de ocasión · granja, paja y carga'}});
STOCK.forEach(t=>{if(t.m==='6220'){t.fotos=(t.fotos||[t.img]).concat(GAL2['5820']);t.extra='Una unidad con pala'}});
STOCK.forEach(t=>{if(t.m==='6620'){t.img='img/g/6620-1.jpg';t.fotos=['img/g/6620-1.jpg']}if(t.m==='6220'){t.fotos=t.fotos.concat(['img/g/6220x-1.jpg'])}});
STOCK.forEach(t=>{if(t.m==='5720'){t.img='img/g/5720-1.jpg';t.fotos=['img/g/5720-1.jpg'];t.extra='Pala MX U306'}});
var NAVE_FOTOS=["img/g/nave-1.jpg", "img/g/nave-2.jpg"];
// Horas y precio confirmados por Javier (24-10-2026)
STOCK.forEach(t=>{if(t.m==='5100R'){t.horas=3000;t.precio=38000}if(t.m==='6215R'){t.horas=5700;t.precio=75000}});

// ===== Stock definitivo de Manuel y Javito (27-10-2026): unidades, horas, precios, extras y vendidos =====
// Cada unidad: [horas, precio, 'extras', vendida]. Precio 0 = «Consultar». Las fotos no se tocan (llegan por unidad).
var UNI={
 '6250R':[[7200,117000,'Tripuntal, suspensión delantera, suspensión trasera, equipo de aire, 50 km/h, cambio CommandPRO, ISOBUS, monitor grande, 4 neumáticos nuevos']],
 '6215R':[[5700,75000,'Tripuntal, suspensión delantera, suspensión en cabina, equipo de aire, 50 km/h, cambio DirectDrive, monitor grande, ISOBUS'],[5800,75000,'Tripuntal delantero, suspensión delantera, suspensión en cabina, 2 neumáticos traseros nuevos, cambio AutoPowr, equipo de aire, 50 km/h, ISOBUS'],[5700,80000,'Tripuntal delantero con TDF, suspensión delantera, suspensión en cabina, equipo de aire, 50 km/h, cambio CommandPRO, monitor grande',1],[5400,75000,'Tripuntal delantero con TDF, equipo de aire, 50 km/h, cambio AutoPowr, monitor grande, ISOBUS, 4 neumáticos nuevos'],[6000,72000,'Tripuntal delantero con TDF, suspensión delantera, suspensión en cabina, equipo de aire, 50 km/h, cambio PowrQuad, 2 neumáticos delanteros nuevos']],
 '6210R':[[6000,65000,'Suspensión delantera, suspensión en cabina, equipo de aire, 50 km/h',1],[8500,61000,'Tripuntal delantero con TDF, suspensión delantera, suspensión trasera, equipo de aire, cambio AutoPowr']],
 '6195R':[[6400,74000,'Tripuntal delantero, suspensión delantera, suspensión en cabina, ISOBUS, equipo de aire, 50 km/h, cambio PowrQuad, 4 neumáticos nuevos'],[7600,73000,'Tripuntal delantero con TDF, suspensión delantera, suspensión en cabina, equipo de aire, 50 km/h, cambio PowrQuad']],
 '6190R':[[8000,65000,'Tripuntal, suspensión delantera, suspensión trasera, 50 km/h, equipo de aire, cambio AutoPowr, 2 neumáticos delanteros nuevos']],
 '6175R':[[7200,74000,'Tripuntal delantero, suspensión delantera, suspensión en cabina, 50 km/h, equipo de aire, cambio PowrQuad']],
 '6170R':[[6700,64000,'Suspensión delantera, suspensión en cabina, 50 km/h, equipo de aire, cambio PowrQuad']],
 '6155R':[[5200,75000,'Tripuntal delantero con TDF, suspensión delantera, suspensión trasera, 50 km/h, equipo de aire, cambio PowrQuad, monitor grande'],[5500,75000,'Tripuntal con TDF, suspensión delantera, suspensión trasera, equipo de aire, ISOBUS, 50 km/h, cambio CommandPRO, monitor grande',1],[6100,73000,'Tripuntal delantero con TDF, suspensión delantera, suspensión en cabina, equipo de aire, 50 km/h, cambio AutoPowr'],[7400,70000,'Tripuntal delantero, suspensión delantera, suspensión en cabina, equipo de aire, 50 km/h, ISOBUS, cambio PowrQuad']],
 '6135R':[[7000,56000,'Suspensión delantera, suspensión trasera, creeper, cambio PowrQuad'],[7000,56000,'Suspensión delantera, 2 neumáticos delanteros nuevos']],
 '6110R':[[0,0,'',1]],
 '6420 S':[[8000,36500,'Suspensión delantera, asiento del acompañante, asiento neumático'],[8000,36500,'Asiento del acompañante, asiento neumático'],[9000,37500,'Suspensión delantera, cambio PowrQuad']],
 '6110M':[[6000,54000,'Suspensión delantera']],
 '7920':[[11000,62000,'Tripuntal delantero con TDF, suspensión delantera, suspensión en cabina, cambio AutoPowr, preinstalación de GPS, 4 neumáticos nuevos Bridgestone'],[9900,60000,'Tripuntal delantero con TDF, suspensión delantera, suspensión en cabina, cambio AutoPowr']],
 '6105R':[[6000,56500,'Suspensión delantera, pala Quicke con tercera función y báscula, 2 neumáticos delanteros nuevos']],
 '7820':[[8900,60000,'Suspensión delantera, cambio PowrQuad, 4 neumáticos nuevos'],[8900,54000,'Suspensión delantera, cambio PowrQuad, 4 neumáticos nuevos'],[8900,54000,'Suspensión delantera, cambio PowrQuad, 4 neumáticos nuevos'],[8900,54000,'Suspensión delantera, cambio PowrQuad, 4 neumáticos nuevos']],
 '7530 Premium':[[7400,55000,'Suspensión delantera, suspensión trasera, 50 km/h, equipo de aire, cambio PowrQuad, 4 neumáticos nuevos'],[7700,55000,'Suspensión delantera, suspensión en cabina, cambio PowrQuad'],[7400,55000,'Suspensión delantera, suspensión en cabina, 4 neumáticos nuevos, 50 km/h, equipo de aire, cambio AutoPowr']],
 '6920 S':[[8700,41000,'Tripuntal delantero con TDF, suspensión delantera, suspensión en cabina, equipo de aire, 50 km/h']],
 '6930 Premium':[[8100,45000,'Suspensión delantera, suspensión en cabina, equipo de aire, 50 km/h'],[8000,45000,'Suspensión delantera, suspensión en cabina, equipo de aire, 50 km/h, cambio PowrQuad, 2 neumáticos delanteros nuevos'],[6800,47000,'Tripuntal delantero, suspensión delantera, suspensión en cabina, cambio AutoPowr, 4 neumáticos nuevos']],
 '6830 Premium':[[8100,45000,'Suspensión delantera, suspensión trasera, 50 km/h, equipo de aire, 4 neumáticos nuevos']],
 '6630 Premium':[[7700,43000,'Suspensión delantera, equipo de aire, 50 km/h, 2 neumáticos delanteros nuevos'],[8700,43000,'Tripuntal delantero, suspensión delantera, cambio AutoPowr']],
 '6910 Premium':[[9000,31000,'4 neumáticos nuevos']],
 '6430 Premium':[[7400,43000,'Tripuntal delantero con TDF, suspensión delantera, suspensión en cabina, cambio AutoPowr, 2 neumáticos delanteros nuevos'],[8200,45000,'Pala John Deere, suspensión delantera, monomando en cruz, 2 neumáticos traseros nuevos']],  // tractor 2: alta Manu 27-11-2026
 '6330 Premium':[[7500,43000,'Pala Quicke, 4 neumáticos nuevos']],
 '6820':[[8000,41500,'Tripuntal delantero con TDF, suspensión delantera, suspensión en cabina'],[8000,40500,'Tripuntal delantero, suspensión delantera, suspensión trasera'],[8000,37500,''],[9000,37500,'Suspensión delantera, 2 neumáticos delanteros nuevos, cambio de 6 grupos']],
 '6220 Premium':[[8000,36000,'',1],[8000,38000,'Pala MX'],[8000,36000,'']],
 '6220 SE':[[5700,29000,'']],
 '6230 Premium':[[7500,43000,'Suspensión delantera, suspensión en cabina, pala MX, cambio AutoPowr']],
 '6620':[[8000,41000,'Tripuntal delantero con TDF, suspensión delantera, suspensión en cabina, 4 neumáticos nuevos'],[8000,41000,'Tripuntal delantero con TDF, suspensión delantera'],[8000,37500,'Suspensión delantera']],
 '6520':[[0,0,'',1],[8000,34500,'']],
 '6320':[[0,0,'',1]],
 '6150M':[[6600,56000,'Tripuntal delantero, suspensión delantera, 2 neumáticos delanteros nuevos',1]],
 '6125M':[[6100,56000,'Suspensión delantera, 2 neumáticos delanteros nuevos, pala John Deere'],[5900,53000,'']],
 '6115M':[[6000,56000,'Suspensión delantera, 2 neumáticos delanteros nuevos, pala John Deere'],[7000,53000,'Sin pala']],
 '6110RC':[[6000,54000,'Suspensión delantera, suspensión en cabina',1]],
 '5720':[[7100,38000,'Pala MX'],[7600,39000,'Pala John Deere, 4 neumáticos nuevos']],
 '5125R':[[9000,41000,'Suspensión delantera, creeper, anclajes de pala John Deere']],
 '5100R':[[3000,38000,'',1],[3000,39000,'Pala John Deere']],
 '3350':[[11000,15000,'']],  // Manu 09-12: 11.000 h y 15.000 €
 '2450M':[[11000,12000,'Excéntricas (eje trasero elevado)']],  // unas 11.000 h (Manu, 27-11-2026)
 'New Holland TD5050':[[0,15000,'']],
 'Massey Ferguson 4260':[[0,17000,'Pala Tenias']],
 // altas 27-11-2026 (Manu): entran durante el Black Friday -> su precio es el de oferta y el de antes +2.500 €
 '6090MC':[[5700,51000,'Pala John Deere, 2 neumáticos traseros nuevos, cambio PowrQuad']],
 '5090GH':[[6000,26000,'']],  // Dani 05-12: 6.000 h, 26.000 € (dictado «2600»)
 // altas 05-12-2026 (Dani, dictado; «PowerQuest/Power Quad» = PowrQuad)
 '6140R':[[6000,53000,'Suspensión delantera, suspensión en cabina, cambio PowrQuad, asiento neumático, asiento del acompañante']],
 '6115R':[[6200,54000,'Suspensión delantera, cambio PowrQuad']],
 '7230R':[[8000,65000,'Tractor nacional, cambio AutoPowr']],
 '8430':[[8500,75000,'Tripuntal, suspensión delantera, cambio AutoPowr']],
 '6530':[[9000,38000,'2 neumáticos delanteros nuevos']],
 '6130':[[8000,37500,'']],
 '6120':[[8000,37000,'Pala MX']],  // Manu 09-12: 8.000 h; es 6120, no 6120M
 '6610':[[12000,24000,'']],  // Manu 09-12: 12.000 h
 '5075E':[[4000,30000,'Seminuevo']],
 'Fendt 410 Vario':[[9000,33000,'Pala Fendt']],  // horas: Manu 09-12
 'Fendt 714 Vario':[[9000,32000,'']],
 'Fendt Favorit 716 Vario':[[13000,32000,'']],
 'New Holland TM175':[[11000,27000,'']],
 'JCB Fastrac 2150':[[9000,36000,'']],
 'John Deere 3800':[[8000,30000,'']],  // telescópica · 8.000 h (Manu 17-12); 30.000 € hasta que Javi confirme
 'Renault Ares 640 RZ':[[12000,30000,'Pala Tenias Evolution TE30 nueva']],
 'Merlo':[[0,26000,'',1]],  // VENDIDA (Manu, 27-11-2026)
 'JCB':[[6000,36000,''],[8000,36000,''],[8000,36000,'']],  // Manu 09-12: una de 6.000 h y las otras de 8.000 h (Javier confirma si hay tercera)
 // altas 09-12-2026 (Manu): fotos del 05-12; año y extras pendientes
 '6800':[[10000,24000,'']],
 '4755':[[0,0,'']],  // horas y precio: pendientes de Javier
 '4255':[[0,0,'']]  // horas y precio: pendientes de Javier (¿uno o dos?)
};
// Nombres nuevos (se conserva la URL de siempre) y CV corregidos
var RENOMBRA={'6930':'6930 Premium','6630':'6630 Premium','6330':'6330 Premium','6220':'6220 Premium'};
var CVOK={'3350':110,'2450M':80,'Massey Ferguson 4260':110,'5720':80,'6920 S':160,'6930 Premium':160,'6630 Premium':140,'6430 Premium':130,'6330 Premium':120,'6820':140,'6220 Premium':100,'6620':130,'6520':120,'6320':110,'7530 Premium':180,'7820':200};
// ===== OFERTAS BLACK FRIDAY (lista de Manu, 19-11-2026) =====
// [modelo, unidad (0 = la primera), precio de antes, precio de oferta]
// OFERTAS_ON:false -> la web sigue con los precios de ahora. Ponerlo a true el día que Manu avise.
// El precio de oferta se queda para siempre; el de antes sale tachado solo hasta TACHADO_HASTA (incluido).
var OFERTAS_ON=true, TACHADO_HASTA='2026-12-05';  // Manu 30-11: ampliadas hasta el sábado 5 (puertas abiertas)
var OFERTAS=[['6215R',0,75000,73000],['6190R',0,65000,62000],['6175R',0,74000,70000],['6170R',0,64000,58000],
 ['6155R',0,75000,68000],['6155R',2,73000,72000],['6155R',3,70000,68000],['6135R',0,56000,53000],['6135R',1,56000,52000],
 ['7820',0,60000,54000],  // Manu 23-11: solo el tractor 1 del 7820
 ['7530 Premium',0,55000,53000],['7530 Premium',1,55000,53000],
 // tractores nuevos de estos días (Manu, 22-11): el precio de Javi es el de oferta; el de antes = +2.500 €
 ['6820',3,40000,37500],['6630 Premium',1,45500,43000],['6910 Premium',0,33500,31000],
 ['6090MC',0,53500,51000],['5090GH',0,27500,25000],['6430 Premium',1,47500,45000]];
var HOY_ISO=(d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'))(new Date());
if(OFERTAS_ON)OFERTAS.forEach(([m,i,a,n])=>{const u=UNI[m]&&UNI[m][i];if(u&&(u[1]===a||u[1]===n)){u[1]=n;if(HOY_ISO<=TACHADO_HASTA)u.antes=a}});
STOCK=STOCK.filter(t=>t.m!=='7720'&&t.m!=='Remolque Griselda');
STOCK.forEach(t=>{if(RENOMBRA[t.m]){t.slug=t.m;t.m=RENOMBRA[t.m]}});
STOCK.push(...[
 ['6210R',210],['6105R',105],['7920',240],['6110M',110],['6420 S',130],['6150M',150],['6220 SE',100],['6230 Premium',110],['Renault Ares 640 RZ',130,'Renault'],['6910 Premium',140],['6090MC',90],['5090GH',90],['6140R',140],['6115R',115],['7230R',230],['8430',295],['6530',135],['6130',95],['6120',80],['6610',115],['5075E',75],['Fendt 410 Vario',100,'Fendt'],['Fendt 714 Vario',140,'Fendt'],['Fendt Favorit 716 Vario',160,'Fendt'],['New Holland TM175',175,'New Holland'],['JCB Fastrac 2150',150,'JCB'],['4755',190],['4255',140],['6800',100]
].map(a=>({m:a[0],s:'oc',cv:a[1],cvmax:0,mot:'',tr:'',anos:'',extra:'',img:'',fotos:[],dest:false,st:'ok',used:true,marca:a[2]||'',nuevo:true})));
STOCK.push({m:'John Deere 3800',s:'tel',cv:0,cvmax:0,mot:'',tr:'',anos:'',extra:'',img:'',fotos:[],dest:false,st:'ok',used:true,marca:'',nuevo:true,desc:'Manipuladora telescópica de ocasión · granja, paja y carga'});  // 05-12-2026
STOCK.forEach(t=>{
  if(CVOK[t.m])t.cv=CVOK[t.m];
  t.u=(UNI[t.m]||[]).map(a=>({horas:a[0],precio:a[1],extras:a[2]?a[2].split(/,\s*/):[],vendido:!!a[3],antes:a.antes||0,fotos:[]}));
  const disp=t.u.filter(x=>!x.vendido);
  t.uds=disp.length; t.vendido=t.u.length>0&&!disp.length;
  const bar=disp.filter(x=>x.precio).sort((a,b)=>a.precio-b.precio)[0];
  t.precio=bar?bar.precio:0; t.antes=bar?bar.antes:0; t.horas=bar?bar.horas:0;
  t.extra=t.u.map(x=>x.extras.join(', ')).filter(Boolean).join(' · ');
  if(t.vendido)t.dest=false;
});
var UDS=STOCK.filter(t=>t.s==='oc').reduce((n,t)=>n+t.uds,0);
// Palas y aperos: [nombre, descripción, compatibilidad, precio, extras]
ACC={
 'Palas':[
  ['Pala León 410E','Cargador frontal con enganche rápido','Serie 6 · 6M · 6030',9500,'Botella reforzada'],
  ['Pala León 385E','Cargador frontal a estrenar','Según modelo',9500,'Botella reforzada'],
  ['Pala Metal-Technik','Cargador frontal con brazos y soportes','Según modelo',9000,'Tercera función, monomando en cruz']
 ],
 'Cazos':[['Cazos','Para tierra, grano y materiales ligeros. Anchos de 1,80, 2,00, 2,20 y 2,40 m','Para las palas · enganche europeo o Tenias',1200,'Ancho 1,80 m, Ancho 2,00 m, Ancho 2,20 m, Ancho 2,40 m, Enganche europeo o enganche Tenias']],  // medidas: Manu, 27-11-2026
 'Pantalla para alpacas':[['Pantalla para alpacas','Para mover alpacas con la pala','Para las palas',1200,'']],
 'Atomizador':[['Atomizador','Tratamientos en viña y frutal','Tractores con TDF',9000,'']],
 'Remolques':[['Remolque Griselda','Remolque basculante','Tractores con hidráulico',12000,'Eje tándem, ejes direccionables, compuerta hidráulica']]
};
STOCK.forEach(t=>{t.conPala=t.u.some(x=>!x.vendido&&x.extras.some(e=>/^pala /i.test(e)))});

// Fotos por unidad del paquete de Manuel (28-10-2026), en img/u/<carpeta>/NN.jpg (la 01 es la portada)
var FU={"6220-3":2,"7530-premium-3":2,"6430-premium-2":13,"6090mc":5,"6140r":4,"6115r":3,"7230r":4,"8430":13,"6930-3":11,"td5050":2,"6530":4,"6130":4,"6120":4,"6610":3,"5075e":3,"fendt-410-vario":3,"fendt-714-vario":2,"fendt-favorit-716-vario":2,"new-holland-tm175":4,"jcb-fastrac-2150":4,"telescopica-jd-3800":3,"5090gh":5,"6330-premium":8,"6920s":9,"6820-4":10,"6630-2":13,"6910-premium":15,"6420s-3":9,"6930-2":13,"5100r":3,"5125r":10,"5720":7,"6110rc":14,"6125m":3,"6125m-2":6,"6135r":13,"6155r":8,"6220":11,"6250r":9,"6430-premium":13,"6620":13,"7530-premium":15,"7820":11,"telescopica-merlo":6,"5100r-2":3,"5720-2":11,"6115m-2":8,"6135r-2":9,"6150m":8,"6155r-2":11,"6155r-3":11,"6110m":5,"7920":6,"7920-2":6,"6105r":8,"6170r":6,"6175r":6,"6195r":6,"6195r-2":11,"6210r":14,"6210r-2":3,"6215r":5,"6215r-2":10,"6220-2":6,"6220-se":13,"6230-premium":12,"6520-2":6,"6620-2":10,"6620-3":8,"7530-premium-2":9,"renault-ares-640-rz":6,"telescopica-jcb-2":10,"telescopica-jcb-3":5,"6215r-3":10,"6215r-4":9,"6215r-5":8,"4755":3,"4255":3,"6800":3};
var FU_MAPA={'6930-3':['6930 Premium',2],'td5050':['New Holland TD5050',0],'6330-premium':['6330 Premium',0],'6920s':['6920 S',0],'6820-4':['6820',3],'6630-2':['6630 Premium',1],'6910-premium':['6910 Premium',0],'6420s-3':['6420 S',2],'6930-2':['6930 Premium',1],'5100r':['5100R',0],'5100r-2':['5100R',1],'5125r':['5125R',0],'5720':['5720',0],'5720-2':['5720',1],'6110rc':['6110RC',0],'6125m':['6125M',0],'6125m-2':['6125M',1],'6115m-2':['6115M',1],
 '6135r':['6135R',0],'6135r-2':['6135R',1],'6150m':['6150M',0],'6155r':['6155R',0],'6155r-2':['6155R',1],'6155r-3':['6155R',2],'6110m':['6110M',0],'7920':['7920',0],'7920-2':['7920',1],'6105r':['6105R',0],'6170r':['6170R',0],'6175r':['6175R',0],'6195r':['6195R',0],'6195r-2':['6195R',1],'6210r':['6210R',0],'6210r-2':['6210R',1],'6215r':['6215R',0],'6215r-2':['6215R',1],'6215r-3':['6215R',2],'6215r-4':['6215R',3],'6215r-5':['6215R',4],
 '6220':['6220 Premium',0],'6220-2':['6220 Premium',1],'6220-se':['6220 SE',0],'6230-premium':['6230 Premium',0],'6250r':['6250R',0],'6430-premium':['6430 Premium',0],'6520-2':['6520',1],
 '6620':['6620',0],'6620-2':['6620',1],'6620-3':['6620',2],'7530-premium':['7530 Premium',0],'7530-premium-2':['7530 Premium',1],'7530-premium-3':['7530 Premium',2],'6220-3':['6220 Premium',2],'7820':['7820',0],
 'renault-ares-640-rz':['Renault Ares 640 RZ',0],'telescopica-merlo':['Merlo',0],'telescopica-jcb-2':['JCB',1],'telescopica-jcb-3':['JCB',2],'6090mc':['6090MC',0],'6430-premium-2':['6430 Premium',1],'5090gh':['5090GH',0],'6140r':['6140R',0],'6115r':['6115R',0],'7230r':['7230R',0],'8430':['8430',0],'6530':['6530',0],'6130':['6130',0],'6120':['6120',0],'6610':['6610',0],'5075e':['5075E',0],'fendt-410-vario':['Fendt 410 Vario',0],'fendt-714-vario':['Fendt 714 Vario',0],'fendt-favorit-716-vario':['Fendt Favorit 716 Vario',0],'new-holland-tm175':['New Holland TM175',0],'jcb-fastrac-2150':['JCB Fastrac 2150',0],'telescopica-jd-3800':['John Deere 3800',0],'4755':['4755',0],'4255':['4255',0],'6800':['6800',0]};
// portada del modelo cuando las fotos nuevas de la unidad 1 son solo de interior
var FU_PORTADA={'6125M':'img/stock/6125m-pala.jpg'};
// la unidad 1 sin fotos nuevas conserva las fotos que ya tenía la web (salvo ilustraciones)
STOCK.forEach(t=>{t.fotosWeb=(t.fotos||[]).filter(f=>!/ilus-/.test(f))});
Object.entries(FU_MAPA).forEach(([c,[m,i]])=>{const t=STOCK.find(x=>x.m===m);if(t&&t.u[i])t.u[i].fotos=Array.from({length:FU[c]},(_,k)=>'img/u/'+c+'/'+String(k+1).padStart(2,'0')+'.jpg')});
STOCK.forEach(t=>{if(t.m==='6110M')t.anos='2020'});
STOCK.forEach(t=>{if(t.m==='5075E'&&t.used)t.anos='2022'});
// fichas orientativas de las altas del 09-12-2026 (modelos clásicos)
STOCK.forEach(t=>{if(t.m==='4755'||t.m==='4255'){t.mot='6 cil. 7,6 L';t.anos='1989–1992'}if(t.m==='6800'){t.mot='6 cil. 6,8 L';t.anos='1994–1997'}});
// 6910 Premium (Manu, 20-11-2026): serie 6010; 140 CV según tractordata / OCDE (Manu había puesto 135)
STOCK.forEach(t=>{if(t.m==='6910 Premium'){t.mot='6 cil. 6,8 L';t.tr='PowrQuad / AutoQuad';t.anos='1997–2002'}});
STOCK.forEach(t=>{if(t.m==='6090MC'){t.mot='4 cil. 4,5 L';t.tr='PowrQuad'}});
// Transmisión real de NUESTROS tractores (Manu, 30-11-2026): sale del «cambio X» de cada unidad en UNI; si difieren o falta en alguna, «Según tractor (ver cada uno)»
var TR_FIJA={'6135R':'PowrQuad'};
STOCK.forEach(t=>{const us=(UNI[t.m]||[]).filter(u=>!u[3]);if(!us.length)return;
  if(TR_FIJA[t.m]){t.tr=TR_FIJA[t.m];return}
  const cs=us.map(u=>{const r=/cambio ([A-Z][A-Za-zÀ-ÿ]+(?: Plus)?)/i.exec(u[2]||'');return r?r[1]:''});
  if(cs.every(c=>!c))return; const dif=[...new Set(cs)];
  t.tr=dif.length===1?dif[0]:'Según tractor (ver cada uno)'});
STOCK.forEach(t=>{if(t.m==='7920'){t.mot='6 cil. 8,1 L';t.anos='2003–2006'}});
// 7820: cuatro tractores iguales con las mismas fotos (Dani, 14-11-2026)
STOCK.forEach(t=>{if(t.m==='7820')t.u.forEach(x=>{if(!x.fotos.length)x.fotos=t.u[0].fotos.slice()})});
STOCK.forEach(t=>{
  if(t.u.length>1&&t.u[0]&&!t.u[0].vendido&&!t.u[0].fotos.length&&t.fotosWeb.length)t.u[0].fotos=t.fotosWeb.slice();
  const nueva=x=>x.fotos.some(f=>f.startsWith('img/u/'));
  const u=t.u.find(x=>!x.vendido&&nueva(x))||t.u.find(x=>!x.vendido&&x.fotos.length)||t.u.find(x=>x.fotos.length);
  t.galU=t.u.indexOf(u);
  if(!u)return;
  // galería del modelo = fotos de la primera unidad disponible que tenga fotos nuevas
  t.fotos=u.fotos.slice(); const p=FU_PORTADA[t.m];
  if(p)t.fotos=[p].concat(t.fotos.filter(f=>f!==p));
  t.img=t.fotos[0];
});

// ===== DÍA DE NAVE: el día que Javi está en la nave de Pinarejo =====
// Para anunciar otro día, cambia la fecha (AAAA-MM-DD). Para quitar el aviso, pon activo:false.
// El aviso se oculta solo al día siguiente de la fecha.
var DIA_NAVE={activo:true,fecha:'2026-12-19'};  // puertas abiertas sábado 19-12 (Manu, 14-12-2026)
var BLACK_FRIDAY={activo:true,hasta:'2026-12-05'};  // banner Black Friday: «Próximamente» hasta que OFERTAS_ON=true; se quita solo el 2-12 (Manu, 22-11: ofertas hasta el martes 1-12 incluido)

// ===== «RECIÉN LLEGADOS» (portada): fecha de alta de cada tractor =====
// Al subir un tractor nuevo a la web, añade aquí ARRIBA una línea [fecha de alta, modelo, unidad (0 = la primera)].
// La portada enseña sola los 12 últimos (más reciente primero) que tengan fotos y no estén vendidos, y pasan solos como un carrusel.
// Dentro del mismo día manda el orden de esta lista (primero John Deere, luego otras marcas).
var ALTAS=[
 ['2026-12-17','6930 Premium',2],
 ['2026-12-09','4755',0],['2026-12-09','4255',0],['2026-12-09','6800',0],
 ['2026-12-05','8430',0],['2026-12-05','7230R',0],['2026-12-05','6140R',0],['2026-12-05','6115R',0],
 ['2026-12-05','6530',0],['2026-12-05','6130',0],['2026-12-05','6120',0],['2026-12-05','6610',0],['2026-12-05','5075E',0],
 ['2026-12-05','Fendt 410 Vario',0],['2026-12-05','Fendt 714 Vario',0],['2026-12-05','Fendt Favorit 716 Vario',0],
 ['2026-12-05','New Holland TM175',0],['2026-12-05','JCB Fastrac 2150',0],['2026-12-05','John Deere 3800',0],
 ['2026-11-27','6090MC',0],['2026-11-27','6430 Premium',1],['2026-11-27','5090GH',0],['2026-11-27','Renault Ares 640 RZ',0],
 ['2026-11-22','6820',3],
 ['2026-11-20','6630 Premium',1],['2026-11-20','6910 Premium',0],
 ['2026-11-19','6930 Premium',1],['2026-11-19','6420 S',2],
 ['2026-11-14','7920',0],['2026-11-14','6210R',1],['2026-11-14','7920',1],['2026-11-14','6105R',0],['2026-11-14','7820',0],
 ['2026-11-14','6110M',0],['2026-11-14','6125M',1],['2026-11-14','6420 S',0]
];

// ===== RETIRADOS DE LA WEB (no se publican de momento) =====
// 4755 y 4255: Javi dice que de momento no se publican (Manu, 17-12-2026). Sus páginas antiguas llevan al catálogo.
var RETIRADOS=['4755','4255'];
STOCK=STOCK.filter(t=>!RETIRADOS.includes(t.m));
ALTAS=ALTAS.filter(a=>!RETIRADOS.includes(a[1]));

// ===== APARTADOS DEL CATÁLOGO (orden de Manu, 17-12-2026) =====
// Cada modelo John Deere va en su apartado POR NOMBRE. Un tractor nuevo que no esté aquí NO cae en «Clásicos»:
// construir.py se para y avisa, y se pregunta a Dani en qué serie va.
// Dentro de cada apartado: de más CV a menos y los vendidos al final (a igualdad de CV, el orden de esta lista).
var GAMAS=[
 ['r','Serie R',['6250R','7230R','6215R','6210R','6195R','6190R','6175R','6170R','6155R','6140R','6135R','6115R','6105R','5125R','5100R','6110R']],
 ['m','Serie M',['6125M','6115M','6110M','6090MC','6150M','6110RC']],
 ['30','Serie 30',['8430','7530 Premium','6930 Premium','6830 Premium','6630 Premium','6530','6430 Premium','6330 Premium','6230 Premium','6130']],
 ['20','Serie 20',['7920','7820','6920 S','6820','6620','6420 S','6520','6220 Premium','6220 SE','6120','5720','6320']],
 ['10','Serie 10',['6910 Premium','6610']],
 ['gh','Serie GH',['5090GH']],
 ['e','Serie E',['5075E']],
 ['cla','Clásicos',['3350','6800','2450M']],
 ['otras','Otras marcas',[]],
 ['tel','Telescópicas',[]],
 ['rem','Remolques',[]]
];
var MARCAS_ORDEN=['New Holland','JCB','Fendt','Massey Ferguson','Renault'];
function gamaDe(t){
  if(t.s==='tel')return 'tel';
  if(/remolque/i.test(t.m))return 'rem';
  if(t.marca)return 'otras';
  const g=GAMAS.find(g=>g[2].includes(t.m));
  return g?g[0]:'sin';   // 'sin' = sin clasificar: construir.py no deja publicar
}
function ordenGama(a,b){
  const ga=gamaDe(a),gb=gamaDe(b),ia=GAMAS.findIndex(g=>g[0]===ga),ib=GAMAS.findIndex(g=>g[0]===gb);
  if(ia!==ib)return ia-ib;
  if(ga==='otras'){const d=MARCAS_ORDEN.indexOf(a.marca)-MARCAS_ORDEN.indexOf(b.marca);if(d)return d}
  if(!!a.vendido!==!!b.vendido)return a.vendido?1:-1;
  if((b.cv||0)!==(a.cv||0))return (b.cv||0)-(a.cv||0);
  const l=(GAMAS[ia]||[,,[]])[2];return l.indexOf(a.m)-l.indexOf(b.m);
}
