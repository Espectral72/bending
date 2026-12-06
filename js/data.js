// Data from Overgrown's Elemental Bendings 1.6.0. Strings are "English|Español".
// Combo tokens: 1/2/3 = Bending Stance 1/2/3 (R/Z/X by default), H1..H3 = hold that stance key. Other tokens = literal text.
// m(name, combo, condition, description, skillPoints). Empty combo = passive.
const m=(n,k,c,d,p)=>({n,k,c,d,p});
const DATA=[
{id:'fire',icon:'🔥',n:'Firebending|Control del Fuego',
note:'Firebending is 25% stronger by day. Rain, water and bubble columns douse fire moves (not lightning).|El control del fuego es un 25% más fuerte de día. La lluvia, el agua y las columnas de burbujas apagan el fuego (no el rayo).',
base:[
m('Fire Punch|Puño de fuego','1 2 1','','Short burst of flame from the fist that sets targets alight.|Breve ráfaga de llamas desde el puño que prende a los objetivos.'),
m('Fire Wall|Muro de fuego','3 2 1','','Sweeps a line of fire along the ground for 15 blocks.|Barre una línea de fuego por el suelo durante 15 bloques.'),
m('Fire Circle|Círculo de fuego','2 1 1','','Spinning ring of flame that burns and pushes back everything within 6 blocks.|Anillo de llamas giratorio que quema y empuja todo en 6 bloques.'),
m('Fire Breath|Aliento de fuego','1 2 3 H1','','Stream of fire from your mouth for up to about 7 seconds.|Chorro de fuego por la boca durante unos 7 segundos.'),
m('Fire Jump|Salto de fuego','2 3','In mid-air|En el aire','Rockets you upward, once before you land, even out of a fall.|Te lanza hacia arriba una vez antes de aterrizar, incluso en plena caída.'),
m('Fire Jet|Chorro de fuego','2 H3','In mid-air|En el aire','Hover on a jet of fire. Jump rises, sneak sinks. With an elytra it drives you forward.|Flotas sobre un chorro de fuego. Saltar sube, agacharse baja. Con elytra te impulsa hacia delante.')],
subs:[{n:'Lightningbending|Control del Rayo',moves:[
m('Lightning Bolt|Rayo','1 2 1','','Gather lightning, then thrust it from your fingertips up to 40 blocks. Replaces Fire Punch.|Reúnes rayos y los lanzas desde los dedos hasta 40 bloques. Reemplaza Puño de fuego.',2),
m('Thunderclap|Estruendo','3 2 1','','A clap that sends a fan of lightning through everything in front and throws it back. Replaces Fire Wall.|Una palmada que lanza un abanico de rayos y empuja todo lo de enfrente. Reemplaza Muro de fuego.',2),
m('Chain Lightning|Rayo en cadena','2 1 1','','Hits a creature up to 32 blocks away and leaps to up to four more nearby. Replaces Fire Circle.|Golpea a una criatura a 32 bloques y salta hasta cuatro más cercanas. Reemplaza Círculo de fuego.',2),
m('Lightning Stream|Corriente de rayos','1 2 3 H1','','Crackling stream up to 14 blocks for about 7 seconds. Slows what it hits. Replaces Fire Breath.|Corriente de hasta 14 bloques durante unos 7 s. Ralentiza lo que golpea. Reemplaza Aliento de fuego.',2),
m('Flash Step|Paso relámpago','3 3','','Vanish and reappear where you look, up to 12 blocks away, and run faster for 3 seconds. Replaces Fire Jump and Jet.|Desapareces y reapareces donde miras, hasta 12 bloques, y corres más rápido 3 s. Reemplaza Salto y Chorro de fuego.',2),
m('Lightning Strike|Descarga de rayo','3 1 3','','Calls lightning down onto the spot you look at, up to 48 blocks away.|Hace caer un rayo donde miras, hasta 48 bloques.',2),
m('Lightning Storm|Tormenta eléctrica','3 1 3','','For 6.5 seconds lightning rains around you and seeks nearby creatures. Replaces Lightning Strike; 30 s recharge.|Durante 6,5 s caen rayos a tu alrededor que buscan criaturas cercanas. Reemplaza Descarga de rayo; 30 s de recarga.',3)]}]},
{id:'air',icon:'💨',n:'Airbending|Control del Aire',
note:'Air moves put out fires they pass through. The landing after an Air Jump is always cushioned.|Los movimientos de aire apagan el fuego que atraviesan. El aterrizaje tras un Salto de aire siempre es suave.',
base:[
m('Air Slice|Corte de aire','1 2 2','','Blade of wind that cuts through up to 15 targets and blows open wooden doors, trapdoors and fence gates.|Hoja de viento que atraviesa hasta 15 objetivos y abre puertas, trampillas y portones de madera.'),
m('Air Kick|Patada de aire','2 1 2','','Cone of wind that throws everything back and strips leaves from trees.|Cono de viento que empuja todo hacia atrás y arranca las hojas de los árboles.'),
m('Air Ball|Bola de aire','3 1 H2','','Spin up a ball of air you sit on and steer by looking. Climbs blocks and skims water. Release Z to break it.|Una bola de aire en la que te sientas y diriges con la mirada. Sube bloques y patina sobre el agua. Suelta Z para romperla.'),
m('Air Jump|Salto de aire','1 3','In mid-air|En el aire','Leap off the air itself, up to four times before landing.|Saltas del propio aire, hasta cuatro veces antes de aterrizar.')],
subs:[{n:'Vacuumbending|Control del Vacío',moves:[
m('Pressure Burst|Ráfaga de presión','3 2 1','','Squeeze the air into your hands and release it: hurts everything within 5 blocks and throws it away.|Comprimes el aire en las manos y lo sueltas: daña todo en 5 bloques y lo aleja.',2),
m('Vacuum Vortex|Vórtice de vacío','1 2 2','','Low-pressure pocket up to 14 blocks away drags creatures and items in for 3 s, then collapses. Replaces Air Slice.|Bolsa de baja presión a 14 bloques que arrastra criaturas y objetos 3 s y luego colapsa. Reemplaza Corte de aire.',2),
m('Pressure Wave|Onda de presión','2 1 2','','Ring of compressed air throws back everything within 5 blocks and snuffs fires. Replaces Air Kick.|Anillo de aire comprimido que empuja todo en 5 bloques y apaga fuegos. Reemplaza Patada de aire.',2),
m('Pressure Barrier|Barrera de presión','2 3 H2','','Holds a wall of pressurized air up to 10 s that slows projectiles. Release to fire it forward.|Mantiene un muro de aire a presión hasta 10 s que frena proyectiles. Suelta para lanzarlo.',2),
m('Vacuum Pull|Tirón de vacío','1 3','','Tears the air from a point up to 22 blocks ahead and drags you there like a grapple. Replaces Air Jump.|Arranca el aire de un punto a 22 bloques y te arrastra allí como un garfio. Reemplaza Salto de aire.',2),
m('Wall Run|Carrera por pared','Sprint|Correr','Into a wall|Contra una pared','Run straight up the wall for about 3 seconds. Jumping kicks you off.|Corres pared arriba unos 3 segundos. Saltar te despega.',2),
m('Suffocation|Asfixia','3 2 H3','','Pulls the air from the lungs of the creature you look at (16 blocks) while held, up to 5 s. Ignores armor.|Quita el aire de los pulmones de la criatura que miras (16 bloques) mientras mantienes, hasta 5 s. Ignora armadura.',3)]}]},
{id:'water',icon:'💧',n:'Waterbending|Control del Agua',
note:'You need water, ice, snow or rain within 5 blocks. Waterbending is 25% stronger at night and 2x under a full moon.|Necesitas agua, hielo, nieve o lluvia a menos de 5 bloques. El control del agua es un 25% más fuerte de noche y el doble con luna llena.',
base:[
m('Pick Up Water|Recoger agua','2 3 1','','Draws water up and holds it for 15 seconds.|Levanta agua y la mantiene durante 15 segundos.'),
m('Healing Water|Agua curativa','2 3 H1','Potion bottle in main hand|Botella de poción en la mano principal','Heals you and whoever you point it at.|Te cura a ti y a quien apuntes.'),
m('Water Blast|Chorro de agua','2','Holding water|Con agua en mano','Hurls the water in a jet that knocks back and puts out fire.|Lanza el agua en un chorro que empuja y apaga el fuego.'),
m('Freeze and Thaw|Congelar y descongelar','3','Holding water|Con agua en mano','Turns the held water to ice, and back.|Convierte el agua en hielo, y viceversa.'),
m('Water Whip|Látigo de agua','1 H2','Holding water|Con agua en mano','Coils the water around you. Tap R to lash out.|Enrolla el agua a tu alrededor. Pulsa R para azotar.'),
m('Water Shield|Escudo de agua','1 H3','Holding water|Con agua en mano','A bubble of water that stops arrows and fire. You can barely move inside.|Burbuja de agua que detiene flechas y fuego. Apenas puedes moverte dentro.'),
m('Ice Spear|Lanza de hielo','1','Holding ice|Con hielo en mano','A piercing spear that freezes and slows what it hits.|Lanza perforante que congela y ralentiza lo que golpea.'),
m('Ice Shards|Esquirlas de hielo','2','Holding ice|Con hielo en mano','A spray of freezing shards.|Una ráfaga de esquirlas heladas.'),
m('Water Glide|Deslizamiento acuático','1 2 H3','In water|En el agua','Rides a wave across the surface wherever you look.|Surfeas una ola por la superficie hacia donde miras.')],
subs:[{n:'Bloodbending|Control de la Sangre',moves:[
m('Draw Blood|Extraer sangre','2 3 1','Night|De noche','Tears blood from every living creature within 6 blocks, wounding each a little; you hold it as a ball.|Extrae sangre de toda criatura viva en 6 bloques, hiriéndolas un poco; la sostienes como una bola.',2),
m('Blood Blast|Impacto de sangre','2','Holding blood|Con sangre en mano','Hurls the blood as a heavy ball that bursts on impact.|Lanza la sangre como una bola pesada que estalla al impactar.',2),
m('Clot and Thin|Coagular y diluir','3','Holding blood|Con sangre en mano','Clots the blood into a dark hard mass, and thins it again.|Coagula la sangre en una masa dura y oscura, y la diluye de nuevo.',2),
m('Clot Spear|Lanza de coágulo','1','Holding clotted blood|Con sangre coagulada','A piercing spear that leaves victims withering.|Lanza perforante que deja a las víctimas marchitándose.',2),
m('Clot Shards|Esquirlas de coágulo','2','Holding clotted blood|Con sangre coagulada','A spray of hard shards.|Una ráfaga de esquirlas duras.',2),
m('Blood Whip|Látigo de sangre','1 H2','Holding blood|Con sangre en mano','Tap R to lash out; every creature it cuts heals you a little.|Pulsa R para azotar; cada criatura que corta te cura un poco.',2),
m('Transfusion|Transfusión','1 1','Holding blood|Con sangre en mano','Pours the blood into the creature you look at and heals it. Sneak to drink it yourself.|Vierte la sangre en la criatura que miras y la cura. Agáchate para bebértela.',2),
m('Levitation|Levitación','1 H3','Holding blood|Con sangre en mano','Lifts every creature in front of you off the ground until you let go or the blood runs out.|Eleva a toda criatura frente a ti hasta que sueltes o se acabe la sangre.',2),
m('Blood Levitation|Levitación de sangre','2 2 H3','Night|De noche','Bends your own blood to lift you while held. Jump rises, sneak sinks. Your grip slips over time.|Doblas tu propia sangre para elevarte mientras mantienes. Saltar sube, agacharse baja. Tu agarre se debilita.',2),
m('Blood Puppetry|Marionetas de sangre','2 1 H3','','Takes hold of the creature you look at. Tap R to make it lash out, Z to hurl it. Replaces Water Glide.|Controlas a la criatura que miras. R la hace atacar, Z la lanza. Reemplaza Deslizamiento acuático.',3),
m('Psychic Bloodbending|Sangre psíquica','','','Bloodbending works at any hour, but your waterbending is gone for good.|El control de la sangre funciona a cualquier hora, pero pierdes el control del agua para siempre.',4)]}]},
{id:'earth',icon:'🪨',n:'Earthbending|Control de la Tierra',
note:'Only natural earth and stone can be bent. Torn blocks settle back after 30 s (tunnels stay open). Kicks, waves and columns need solid footing.|Solo se puede doblar tierra y piedra natural. Los bloques arrancados vuelven tras 30 s (los túneles quedan abiertos). Patadas, olas y columnas necesitan suelo firme.',
base:[
m('Earth Kick|Patada de tierra','2 1 3','','Rips out the block you look at and kicks it level at whoever is in front.|Arranca el bloque que miras y lo patea contra quien tengas delante.'),
m('Earth Launch|Lanzamiento de tierra','2 1 3','Sneaking|Agachado','Launches you off the ground.|Te lanza desde el suelo.'),
m('Earth Lift|Levantar tierra','3 2 3','','Lifts the block you look at and holds it below your crosshair. R throws it, Z drops it.|Levanta el bloque que miras y lo mantiene bajo tu mira. R lo lanza, Z lo suelta.'),
m('Earth Pillar|Pilar de tierra','1 3 2','','Thrusts a pillar from the earth you look at, up to 12 blocks. Aim at your feet to ride it up.|Alza un pilar de la tierra que miras, hasta 12 bloques. Apunta a tus pies para subir con él.'),
m('Earth Shaping|Moldear tierra','1 2 3 H2','','Raises a 3-block-high wall where you look. Sweep across the ground to build a wall.|Levanta un muro de 3 bloques donde miras. Barre el suelo para construirlo.'),
m('Earth Tunnel|Túnel de tierra','1 2 3 H3','','Tunnels through natural earth while held. Ores stay put.|Excava tierra natural mientras mantienes. Los minerales no se tocan.'),
m('Earth Column|Columna de tierra','2 3 H3','Standing on earth|Sobre tierra','A column rises under your feet and carries you up.|Una columna se alza bajo tus pies y te sube.'),
m('Earth Wave|Ola de tierra','3 2 2 1','','Three rows of earth roll forward along the ground and crash through everything.|Tres filas de tierra ruedan por el suelo y arrasan con todo.')],
subs:[{n:'Lavabending|Control de la Lava',moves:[
m('Melt|Fundir','1 2 3 H3','','Melts earth you look at (8 blocks) into magma and lava while held; aim at magma to cool it. Replaces Earth Tunnel.|Funde la tierra que miras (8 bloques) en magma y lava mientras mantienes; apunta a magma para enfriarla. Reemplaza Túnel de tierra.',2),
m('Lava Ball|Bola de lava','3 2 3','Looking at lava or magma|Mirando lava o magma','Scoops a ball of lava below your crosshair. R throws, Z drops. Replaces Earth Lift.|Recoge una bola de lava bajo tu mira. R la lanza, Z la suelta. Reemplaza Levantar tierra.',2),
m('Lava Disc|Disco de lava','2 1 3','','Melts a block into a spinning disc that cuts through creatures, stone and metal. Replaces Earth Kick.|Funde un bloque en un disco giratorio que corta criaturas, piedra y metal. Reemplaza Patada de tierra.',2),
m('Lava Wave|Ola de lava','3 2 2 1','','Three rolling rows of lava that burn everything and leave a trail of magma. Replaces Earth Wave.|Tres filas de lava que queman todo y dejan un rastro de magma. Reemplaza Ola de tierra.',2),
m('Eruption|Erupción','1 3 2','','The ground where you look (16 blocks) erupts, hurling everyone into the air. Replaces Earth Pillar.|El suelo donde miras (16 bloques) entra en erupción y lanza a todos por los aires. Reemplaza Pilar de tierra.',2),
m('Molten Wall|Muro fundido','1 2 3 H2','','Wall of molten rock 5 wide and 3 high that stops projectiles and burns. Replaces Earth Shaping.|Muro de roca fundida de 5 de ancho y 3 de alto que detiene proyectiles y quema. Reemplaza Moldear tierra.',2),
m('Magma Slam|Golpe de magma','2 2 2','','Slams the ground; a ring of magma burns and throws back everything within 6 blocks.|Golpeas el suelo; un anillo de magma quema y empuja todo en 6 bloques.',3)]}]}
];

// ---- Accent colors for the sub-bendings already defined above ----
DATA[0].subs[0].c='#2f6fe0';DATA[1].subs[0].c='#6d4aff';DATA[2].subs[0].c='#c0152a';DATA[3].subs[0].c='#e0480f';

// ---- More sub-bendings ----
DATA[0].subs.push(
{n:'Combustionbending|Control de la Combustión',c:'#d4380d',moves:[
m('Combustion Blast|Explosión de combustión','1 2 1','','Beam from your forehead that explodes where it hits, up to 36 blocks. Replaces Fire Punch.|Rayo desde la frente que explota al impactar, hasta 36 bloques. Reemplaza Puño de fuego.',2),
m('Delayed Detonation|Detonación retardada','3 2 1','','Blast that sticks to ground or a creature, glows 1.5 s, then explodes much harder. Replaces Fire Wall.|Explosión que se pega al suelo o a una criatura y estalla con más fuerza tras 1,5 s. Reemplaza Muro de fuego.',2),
m('Explosive Repulsion|Repulsión explosiva','2 1 1','','Blast all around you that throws everything back and leaves you unhurt. Replaces Fire Circle.|Explosión a tu alrededor que lo empuja todo y no te daña. Reemplaza Círculo de fuego.',2),
m('Combustion Barrage|Andanada de combustión','1 2 3','','Four quick, smaller blasts aimed wherever you look. Replaces Fire Breath.|Cuatro explosiones rápidas y menores hacia donde miras. Reemplaza Aliento de fuego.',2),
m('Blast Jump|Salto explosivo','3 3','In mid-air|En el aire','A blast behind you throws you where you look. Twice before landing. Replaces Fire Jump and Jet.|Una explosión tras de ti te lanza hacia donde miras. Dos veces antes de aterrizar. Reemplaza Salto y Chorro de fuego.',2),
m('Cluster Detonation|Detonación en racimo','3 1 3','','Heavy blast that throws out five burning embers which go off one after another.|Gran explosión que lanza cinco brasas ardientes que estallan una tras otra.',2),
m('Smoke Screen|Cortina de humo','2 2 1','','Blasts the ground into smoke that blinds and slows everyone near while you leap back and run faster.|Vuela el suelo en una nube de humo que ciega y ralentiza a los cercanos mientras saltas atrás y corres más.',2),
m('Charged Blast|Explosión cargada','1 2 H1','Hold the last key|Mantén la última tecla','Up to 2 s of charge for a blast twice as strong. If you get hurt while charging, it misfires.|Hasta 2 s de carga para una explosión el doble de fuerte. Si te hieren al cargar, falla.',3)]},
{n:'Blue Fire|Fuego azul',c:'#0ea5c6',moves:[
m('Blue Fire|Fuego azul','1 2 1','','Fire Punch turns blue: 40% more damage and burns 3 s longer.|El Puño de fuego se vuelve azul: 40% más de daño y arde 3 s más.',2),
m('Blue Wall, Circle, Breath, Jump/Jet|Muro, Círculo, Aliento, Salto/Chorro azules','','','Each skill turns one fire move blue (same bonus). Wall leads to Circle; Breath to Jump and Jet.|Cada habilidad vuelve azul un movimiento de fuego (mismo bonus). Muro lleva a Círculo; Aliento a Salto y Chorro.',1),
m('Blue Fire Tornado|Tornado de fuego azul','3 1 3','','Tall narrow funnel of blue flame where you look (10 blocks) for 10 s. Drags in the nearest creature. 15 s recharge.|Embudo alto y estrecho de llamas azules donde miras (10 bloques) durante 10 s. Arrastra a la criatura más cercana. 15 s de recarga.',3)]},
{n:'Dragon Fire|Fuego de dragón',c:'#9333ea',moves:[
m('Dragon Fire|Fuego de dragón','1 2 1','','Fire Punch shimmers in every color: 40% more damage and burns 3 s longer.|El Puño de fuego brilla en todos los colores: 40% más de daño y arde 3 s más.',2),
m('Dragon Wall, Circle, Breath, Jump/Jet|Muro, Círculo, Aliento, Salto/Chorro de dragón','','','Each skill makes one fire move dragon fire (same bonus). Wall leads to Circle; Breath to Jump and Jet.|Cada habilidad convierte un movimiento en fuego de dragón (mismo bonus). Muro lleva a Círculo; Aliento a Salto y Chorro.',1),
m('Dragon Fire Tornado|Tornado de fuego de dragón','3 1 3','','Wide rainbow vortex with the dragons Ran and Shaw, 10 s, 10 blocks away. 15 s recharge.|Amplio vórtice arcoíris con los dragones Ran y Shaw, 10 s, a 10 bloques. 15 s de recarga.',3)]});
DATA[1].subs.push(
{n:'Soundbending|Control del Sonido',c:'#0d9488',moves:[
m('Sonic Scream|Grito sónico','1 2 2','','Scream focused into a beam, 10 blocks, pushes back. Replaces Air Slice.|Grito concentrado en un rayo de 10 bloques que empuja. Reemplaza Corte de aire.',2),
m('Sonic Clap|Palmada sónica','2 1 2','','Thunderclap that throws everything in front far back. Replaces Air Kick.|Trueno que lanza lejos todo lo de enfrente. Reemplaza Patada de aire.',2),
m('Sound Bubble|Burbuja de sonido','1 2 3','','Bubble with a growl inside; where it bursts, hostiles turn on the creature it hit.|Burbuja con un gruñido dentro; al estallar, los hostiles atacan a la criatura golpeada.',2),
m('Echolocation|Ecolocalización','3 3','','Creatures within 24 blocks glow through walls for 8 s.|Las criaturas a 24 bloques brillan a través de paredes 8 s.',2),
m('Dead Silence|Silencio total','2 2 3','','12 s without sound; creatures nearby lose track of you. Repeat to end early.|12 s sin hacer ruido; las criaturas cercanas te pierden. Repítelo para terminar antes.',2),
m('Calming Hum|Zumbido calmante','3 2 H2','','Hum up to 15 s: animals come and calm down; defenders attack nearby hostiles.|Tararea hasta 15 s: los animales vienen y se calman; los defensores atacan hostiles cercanos.',2),
m('Disorienting Tone|Tono desorientador','2 3 2','','Everything within 7 blocks is disoriented for 6 s.|Todo en 7 bloques queda desorientado 6 s.',2),
m('Shattering Scream|Grito demoledor','1 2 2','','Reaches 16 blocks, hits harder, slows, and shatters glass, ice and fragile blocks. Replaces Sonic Scream.|Alcanza 16 bloques, golpea más fuerte, ralentiza y rompe vidrio, hielo y bloques frágiles. Reemplaza Grito sónico.',3)]},
{n:'Spiritual Airbending|Aire espiritual',c:'#d9a400',moves:[
m('Spirit Slice|Corte espiritual','1 2 2','','Faster, farther, cuts up to 20 creatures, 40% harder. Replaces Air Slice.|Más rápido y lejos, corta hasta 20 criaturas, 40% más fuerte. Reemplaza Corte de aire.',2),
m('Spirit Gust|Ráfaga espiritual','2 1 2','','Reaches 16 blocks, throws harder and hurts. Replaces Air Kick.|Alcanza 16 bloques, empuja más y daña. Reemplaza Patada de aire.',1),
m('Spirit Sphere|Esfera espiritual','3 1 H2','','Rolls faster and holds together 50% longer. Replaces Air Ball.|Rueda más rápido y dura un 50% más. Reemplaza Bola de aire.',1),
m('Spirit Leap|Salto espiritual','1 3','In mid-air|En el aire','Six leaps before landing instead of four. Replaces Air Jump.|Seis saltos antes de aterrizar en vez de cuatro. Reemplaza Salto de aire.',1),
m('Flight|Vuelo','2 2 H3','','Fly while held, up to 12 s. Jump rises, sneak sinks, sprint rushes.|Vuelas mientras mantienes, hasta 12 s. Saltar sube, agacharse baja, correr acelera.',2),
m('Spirit Dash|Carrera espiritual','3 3','','Astral copy travels 7 blocks through walls; you step into it.|Una copia astral viaja 7 bloques a través de paredes y te teletransportas a ella.',2),
m('Meditation|Meditación','3 2 H2','','Float in lotus up to 20 s: heal, cleanse effects, sense creatures within 32 blocks.|Flotas en loto hasta 20 s: te curas, quitas efectos y sientes criaturas a 32 bloques.',2),
m('Astral Projection|Proyección astral','1 1','While meditating|Mientras meditas','Roam as an untouchable spirit for up to 40 s. Repeat to return.|Recorres el mundo como espíritu intocable hasta 40 s. Repite para volver.',3)]});
DATA[2].subs.push(
{n:'Plantbending|Control de las Plantas',c:'#3f9a3a',moves:[
m('Wither|Marchitar','2 3 1','Near plants|Cerca de plantas','Pulls water from plants within 4 blocks and holds it as sap.|Extrae el agua de las plantas a 4 bloques y la sostiene como savia.',2),
m('Leaf Storm|Tormenta de hojas','2','Holding sap|Con savia en mano','A storm of razor leaves.|Una tormenta de hojas cortantes.',2),
m('Condense|Condensar','3','Holding sap|Con savia en mano','Presses sap into thick mud, and thins it again.|Comprime la savia en barro espeso, y la diluye.',2),
m('Mud Shot|Disparo de barro','1','Holding mud|Con barro en mano','Heavy arc of mud that slows and blinds.|Arco pesado de barro que ralentiza y ciega.',2),
m('Mud Splatter|Salpicadura de barro','2','Holding mud|Con barro en mano','Wide spray of mud that slows and blinds.|Amplia rociada de barro que ralentiza y ciega.',2),
m('Vine Whip|Látigo de enredadera','1 H2','Holding sap|Con savia en mano','Tap R to lash; drags and slows what it hits.|Pulsa R para azotar; arrastra y ralentiza.',2),
m('Vine Snare|Trampa de lianas','1 H3','Holding sap|Con savia en mano','Vines burst from the ground and bind creatures while held.|Lianas brotan del suelo y atan a las criaturas mientras mantienes.',2),
m('Snare Trap|Trampa oculta','3 2 1','Looking at open ground|Mirando suelo abierto','Hidden vines bind the first creature to step on them. Up to 3 at once.|Lianas ocultas atan a la primera criatura que las pise. Hasta 3 a la vez.',2),
m('Spore Cloud|Nube de esporas','2 1 3','','Bursts pollen and spores within 10 blocks and dazes creatures near them.|Libera polen y esporas en 10 bloques y aturde a las criaturas cercanas.',2),
m('Root Glide|Deslizamiento de raíces','1 2 H3','On water or lava|Sobre agua o lava','A raft of roots carries you across water or lava where you look. Replaces Water Glide.|Una balsa de raíces te lleva sobre agua o lava hacia donde miras. Reemplaza Deslizamiento acuático.',2),
m('Plant Golem|Gólem de plantas','2 3 3 1','Near plants|Cerca de plantas','Plants form a huge armored golem for 30 s. R slams the ground.|Las plantas forman un gólem enorme y blindado 30 s. R golpea el suelo.',4),
m('Bramble Field|Campo de zarzas','3 3 2','Looking at plants|Mirando plantas','Thorned brambles spread from where you look (16 blocks) for 10 s, cutting and slowing foes.|Zarzas espinosas se extienden desde donde miras (16 bloques) 10 s, hiriendo y frenando.',3)]},
{n:'Icebending|Control del Hielo',c:'#3a9bc1',moves:[
m('Draw Ice|Extraer hielo','2 3 1','','Draws water and freezes it into crushed ice. Replaces Pick Up Water.|Extrae agua y la congela en hielo picado. Reemplaza Recoger agua.',2),
m('Ice Blast|Impacto de hielo','2','Holding crushed ice|Con hielo picado','Jagged ice block that shatters, freezing and slowing. Replaces Water Blast.|Bloque de hielo que se hace añicos, congelando y ralentizando. Reemplaza Chorro de agua.',2),
m('Deep Freeze|Congelación profunda','3','Holding ice|Con hielo en mano','Crushed ice to solid ice to packed ice, and back. Replaces Freeze and Thaw.|Hielo picado a hielo sólido a hielo compacto, y viceversa. Reemplaza Congelar y descongelar.',2),
m('Ice Whip|Látigo de hielo','1 H2','Holding crushed ice|Con hielo picado','Tap R to lash; each lash freezes and slows. Replaces Water Whip.|Pulsa R para azotar; cada golpe congela y ralentiza. Reemplaza Látigo de agua.',2),
m('Ice Shield|Escudo de hielo','1 H3','Holding crushed ice|Con hielo picado','Thick dome that stops arrows and fire and freezes attackers. Replaces Water Shield.|Cúpula gruesa que detiene flechas y fuego y congela a los atacantes. Reemplaza Escudo de agua.',2),
m('Ice Skating|Patinaje','Sprint|Correr','','Your shoes freeze while sprinting: skate faster than you run.|Tus zapatos se congelan al correr: patinas más rápido de lo que corres.',2),
m('Ice Prison|Prisión de hielo','2 2 3','Near water|Cerca de agua','Encases the creature you look at (16 blocks) in ice for 5 s.|Encierra en hielo a la criatura que miras (16 bloques) durante 5 s.',3)]});
DATA[3].subs.push(
{n:'Metalbending|Control del Metal',c:'#7b8794',moves:[
m('Sword Throw|Lanzar espada','3 1 H1','Metal sword in main hand|Espada de metal en mano','Throws your sword up to 12 blocks and steers it while held. Release to recall.|Lanzas tu espada hasta 12 bloques y la diriges mientras mantienes. Suelta para recuperarla.',2),
m('Metal Gauntlets|Guanteletes de metal','3 3 1','Metal helmet|Casco de metal','Helmet becomes gauntlets for 12 s: punches +5 damage and knockback.|El casco se vuelve guanteletes 12 s: golpes +5 de daño y empuje.',2),
m('Helmet Shards|Esquirlas de casco','2 2 1','Metal helmet|Casco de metal','Helmet scraps into six seeking shards, then returns.|El casco se divide en seis esquirlas buscadoras y vuelve.',2),
m('Shrapnel Shield|Escudo de metralla','2 2 H3','Metal chestplate|Peto de metal','Plates whirl around you up to 12 s, bounce projectiles and cut foes.|Placas giran a tu alrededor hasta 12 s, rebotan proyectiles y cortan.',2),
m('Metal Wall|Muro de metal','1 2 3 H2','Metal leggings and boots|Grebas y botas de metal','Raises metal walls on any solid ground. Replaces Earth Shaping.|Levanta muros de metal en cualquier suelo. Reemplaza Moldear tierra.',2),
m('Metal Pillar|Pilar de metal','1 3 2','Metal leggings and boots|Grebas y botas de metal','Drives a metal pillar from any solid surface. Replaces Earth Pillar.|Alza un pilar de metal desde cualquier superficie. Reemplaza Pilar de tierra.',2),
m('Magnetic Pull|Atracción magnética','1 1 2','','Pulls metal items within 12 blocks and drags metal-clad creatures to you.|Atrae objetos de metal a 12 bloques y arrastra a criaturas con armadura metálica.',2),
m('Chain Lash|Latigazo de cadena','3 1 3','Chain in either hand|Cadena en alguna mano','Chains the creature you look at to the nearest other one, or to you.|Encadena a la criatura que miras a la más cercana, o a ti.',3),
m('Chain Grapple|Garfio de cadena','3 1 2','Chain in either hand|Cadena en alguna mano','Cable up to 64 blocks hauls you in. Strafe to swing, jump to boost, sneak to release.|Cable de hasta 64 bloques que te iza. Muévete lateral para balancearte, salta para impulsarte, agáchate para soltar.',3)]},
{n:'Sandbending|Control de la Arena',c:'#b8893a',moves:[
m('Sand Surfing|Surf de arena','3 3 H2','On sand|Sobre arena','Ride a sand wave where you look for up to 20 s, no fall damage.|Surfeas una ola de arena hacia donde miras hasta 20 s, sin daño de caída.',2),
m('Sand Clones|Clones de arena','1 3 1','On earth|Sobre tierra','Up to three sand warriors fight for you for 30 s. Aimed at a clone, it bursts into blinding sand.|Hasta tres guerreros de arena luchan por ti 30 s. Apuntando a un clon, estalla en arena cegadora.',2),
m('Quicksand|Arenas movedizas','2 3 2','On earth|Sobre tierra','Ground around you turns to quicksand for 8 s; others sink and barely move.|El suelo a tu alrededor se vuelve arenas movedizas 8 s; los demás se hunden y apenas se mueven.',3)]});
