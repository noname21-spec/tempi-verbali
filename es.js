/* Tempi Verbali — dati dello spagnolo (variante di Spagna).
   Stessa struttura dei dati inglesi: situazioni → tempi → usi con esempio ([ ] = parte evidenziata).
   Gli id dei tempi iniziano con "es-" così i progressi dei due corsi non si mescolano. */
window.ES = {
GROUPS: [
 {k:"Abitudini e verità", n:"1", title:"Abitudini, routine e verità generali", desc:"Cose che si ripetono, sempre vere o stabili", c:"#0F766E", t:[
  {id:"es-pr", name:"Presente de indicativo", it:"presente indicativo",
   form:"<b>hablo · hablas · habla · hablamos · habláis · hablan</b> (-ar) · <b>como · comes…</b> (-er) · <b>vivo · vives…</b> (-ir) · negativa: <b>no</b> + verbo",
   uses:[
    ["Abitudini e routine (todos los días, normalmente)","Normalmente me [levanto] a las siete.","Di solito mi alzo alle sette."],
    ["Verità generali e fatti","El agua [hierve] a 100 °C.","L'acqua bolle a 100 °C."],
    ["Situazioni stabili: dove vivi, che lavoro fai","[Vive] en Bolonia y [trabaja] en una tienda.","Vive a Bologna e lavora in un negozio."],
    ["Futuro vicino con un orario, come in italiano","El tren [sale] mañana a las ocho.","Il treno parte domani alle otto."]],
   warn:"Il soggetto di solito si omette: <i>hablo</i> <span class='ok'>✓</span> <i>yo hablo</i> (solo per contrasto). Molti verbi cambiano la radice: <i>pienso, duermo, pido</i> (non con <i>nosotros/vosotros</i>). Irregolari da sapere: <i>soy, voy, tengo, hago, digo</i>."}
 ]},
 {k:"In corso adesso", n:"2", title:"Cose in corso adesso o temporanee", desc:"Azioni in svolgimento, situazioni provvisorie, cambiamenti", c:"#1D4ED8", t:[
  {id:"es-ger", name:"Estar + gerundio", it:"presente progressivo",
   form:"<b>estoy · estás · está · estamos · estáis · están</b> + gerundio (<b>-ando</b> / <b>-iendo</b>)",
   uses:[
    ["Azione in corso mentre parli (ahora, en este momento)","Estoy [estudiando], ¿te llamo luego?","Sto studiando, ti richiamo dopo?"],
    ["Cambiamento in atto","Los precios [están subiendo].","I prezzi stanno salendo."],
    ["Con siempre: un'abitudine che dà fastidio","Siempre me [estás interrumpiendo].","Mi interrompi sempre!"]],
   warn:"Si usa un po' meno dell'italiano «stare + gerundio»: il presente semplice copre spesso anche l'azione in corso. Gerundi irregolari: <i>durmiendo, leyendo, diciendo, pidiendo</i>. Con <i>ir</i> e <i>venir</i> si usa il presente: <i>Voy</i> <span class='ok'>✓</span>"}
 ], cmp:{title:"Presente o estar + gerundio?", rows:[["[Trabajo] en una tienda.","lavoro (in generale)"],["[Estoy trabajando] ahora.","lo sto facendo adesso"],["[Vivo] en Bolonia.","permanente"],["[Estoy viviendo] en Londres este semestre.","temporaneo"]]}},
 {k:"Raccontare il passato", n:"3", title:"Raccontare il passato", desc:"Fatti conclusi, scene, abitudini e cosa è successo prima", c:"#6D28D9", t:[
  {id:"es-ind", name:"Pretérito indefinido", it:"passato concluso",
   form:"<b>hablé · hablaste · habló · hablamos · hablasteis · hablaron</b> (-ar) · <b>comí · comiste · comió…</b> (-er/-ir) · irregolari: <i>fui, hice, tuve, dije</i>",
   uses:[
    ["Fatto concluso in un momento preciso (ayer, el lunes, en 2020)","Ayer [compré] un libro.","Ieri ho comprato un libro."],
    ["Azioni in sequenza in un racconto","[Llegué], [dejé] la maleta y [salí] a cenar.","Sono arrivato, ho lasciato la valigia e sono uscito a cena."],
    ["Durata delimitata, ormai finita","[Viví] tres años en Madrid.","Ho vissuto tre anni a Madrid (e ora non più)."],
    ["Inizio o fine di un'azione","De repente [empezó] a llover.","A un tratto ha iniziato a piovere."]],
   warn:"L'accento cambia il significato: <i>hablo</i> (presente) ≠ <i>habló</i> (passato). <i>Ser</i> e <i>ir</i> hanno lo stesso indefinido: <i>fui, fuiste, fue…</i> Cambi di radice: <i>pedí → pidió</i>, <i>dormí → durmió</i>."},
  {id:"es-imp", name:"Pretérito imperfecto", it:"imperfetto",
   form:"<b>hablaba · hablabas · hablaba · hablábamos · hablabais · hablaban</b> (-ar) · <b>comía · comías…</b> (-er/-ir) · irregolari solo: <i>ser → era</i>, <i>ir → iba</i>, <i>ver → veía</i>",
   uses:[
    ["Abitudini nel passato (de niño, siempre, todos los días)","De niño [jugaba] al fútbol todos los días.","Da bambino giocavo a calcio ogni giorno."],
    ["Descrizioni e stati nel passato (tempo, sensazioni)","[Hacía] frío y [estaba] cansado.","Faceva freddo ed ero stanco."],
    ["Azione in corso quando ne arriva un'altra","[Cocinaba] cuando llamaste.","Stavo cucinando quando hai chiamato."],
    ["Ora ed età nel passato","[Eran] las diez y [llovía].","Erano le dieci e pioveva."]],
   warn:"Il trucco: <b>indefinido</b> = «cosa è successo», <b>imperfecto</b> = «com'era la scena / cosa si faceva di solito». Non ha una fine precisa: se c'è un momento esatto, usa l'indefinido."},
  {id:"es-perf", name:"Pretérito perfecto", it:"passato prossimo",
   form:"<b>he · has · ha · hemos · habéis · han</b> + participio (<b>-ado</b> / <b>-ido</b>) · irregolari: <i>hecho, dicho, visto, puesto, escrito, vuelto</i>",
   uses:[
    ["Passato in un periodo non ancora finito (hoy, esta semana, este año)","Hoy [he comido] muy tarde.","Oggi ho mangiato molto tardi."],
    ["Esperienze di vita (nunca, alguna vez, ya)","Nunca [he estado] en Lituania.","Non sono mai stato in Lituania."],
    ["Azione appena avvenuta, con effetto adesso","Ya [he terminado] el examen.","Ho già finito l'esame."]],
   warn:"È la variante della <b>Spagna</b>: in America Latina molti usano l'indefinido anche con <i>hoy</i> (<i>hoy comí</i>). Il participio con <i>haber</i> non cambia mai: <i>ella ha comido</i>, e <i>he</i> e il participio non si separano."},
  {id:"es-plus", name:"Pretérito pluscuamperfecto", it:"trapassato prossimo",
   form:"<b>había · habías · había · habíamos · habíais · habían</b> + participio",
   uses:[
    ["Fatto avvenuto prima di un altro fatto passato","Cuando llegué, el tren ya [había salido].","Quando sono arrivato il treno era già partito."],
    ["Spiegare il motivo di una situazione passata","Estaba cansado porque [había trabajado] mucho.","Ero stanco perché avevo lavorato molto."],
    ["Esperienza fino a un momento del passato (nunca, ya)","Nunca [había visto] el mar.","Non avevo mai visto il mare."]],
   warn:"Si usa quasi come il <i>trapassato prossimo</i> italiano. Molto frequente con <i>ya</i> e <i>todavía no</i>."}
 ], cmp:{title:"Indefinido o imperfecto?", rows:[["Ayer [llovió] todo el día.","fatto concluso (anche se lungo)"],["[Llovía] cuando salí de casa.","scena di sfondo"],["Cuando era niño, [comía] pizza.","abitudine nel passato"],["Ayer [comí] pizza.","un fatto, una volta"]]}},
 {k:"Futuro e progetti", n:"4", title:"Parlare del futuro", desc:"Piani, previsioni, promesse", c:"#B45309", t:[
  {id:"es-ira", name:"Ir a + infinitivo", it:"futuro prossimo",
   form:"<b>voy · vas · va · vamos · vais · van</b> + <b>a</b> + infinito",
   uses:[
    ["Piani e intenzioni già decisi","Este verano [voy a viajar] a Lituania.","Quest'estate ho in programma di viaggiare in Lituania."],
    ["Futuro vicino, evidente adesso","¡Mira esas nubes! [Va a llover].","Guarda quelle nuvole! Sta per piovere."],
    ["Previsioni basate su ciò che vedi","Ese coche [va a chocar].","Quella macchina sta per sbattere."]],
   warn:"È il futuro più usato nel parlato. Non dimenticare la <b>a</b>: <i>voy a comer</i> <span class='ok'>✓</span> <i>voy comer</i> <span class='no'>✗</span>"},
  {id:"es-fut", name:"Futuro simple", it:"futuro semplice",
   form:"infinito + <b>-é · -ás · -á · -emos · -éis · -án</b> · irregolari: <i>tendré, haré, diré, podré, saldré, vendré</i>",
   uses:[
    ["Previsioni e fatti futuri (mañana, el año que viene)","Mañana [hará] sol.","Domani ci sarà il sole."],
    ["Promesse e decisioni al momento","No te preocupes, te [llamaré] luego.","Non preoccuparti, ti chiamerò dopo."],
    ["Congettura sul presente (probabilità)","—¿Dónde está María? —[Estará] en casa.","Dove sarà María? Sarà a casa."]],
   warn:"Nel parlato si dice spesso con <i>ir a</i>: il futuro semplice è più da scritto, promesse e ipotesi. Dopo <i>cuando</i> riferito al futuro ci vuole il <b>congiuntivo</b>: <i>Cuando llegue, te llamo</i>."}
 ]},
 {k:"Ipotesi e desideri", n:"5", title:"Ipotesi, cortesia e desideri", desc:"Cosa farei, cosa spero, cosa dubito", c:"#BE185D", t:[
  {id:"es-cond", name:"Condicional simple", it:"condizionale",
   form:"infinito + <b>-ía · -ías · -ía · -íamos · -íais · -ían</b> · stesse radici irregolari del futuro: <i>tendría, haría, diría</i>",
   uses:[
    ["Cortesia: chiedere con garbo","¿[Podrías] ayudarme, por favor?","Potresti aiutarmi, per favore?"],
    ["Ipotesi irreali (con si + imperfecto de subjuntivo)","Si tuviera más tiempo, [viajaría] más.","Se avessi più tempo, viaggerei di più."],
    ["Consigli","Yo [estudiaría] un poco más.","Io studierei un po' di più."],
    ["Futuro visto dal passato (dijo que…)","Dijo que [vendría] mañana.","Ha detto che sarebbe venuto domani."]],
   warn:"Dopo <i>si</i> in un'ipotesi irreale non va il condizionale: <i>Si tuviera…</i> <span class='ok'>✓</span> <i>Si tendría…</i> <span class='no'>✗</span>"},
  {id:"es-sub", name:"Presente de subjuntivo", it:"congiuntivo presente",
   form:"radice della 1ª persona + vocale «opposta»: <b>hable · hables · hable · hablemos · habléis · hablen</b> (-ar) · <b>coma · comas…</b> (-er/-ir)",
   uses:[
    ["Desideri e richieste (quiero que, espero que)","Espero que [vengas] a la fiesta.","Spero che tu venga alla festa."],
    ["Dubbio e negazione (no creo que, quizá)","No creo que [tenga] tiempo.","Non credo che abbia tempo."],
    ["Emozioni e giudizi (me alegra que)","Me alegra que [estés] aquí.","Mi fa piacere che tu sia qui."],
    ["Futuro dopo cuando, en cuanto, hasta que","Cuando [llegues], llámame.","Quando arrivi, chiamami."]],
   warn:"Si usa quando il soggetto principale è <b>diverso</b> da quello della subordinata: <i>Quiero que vengas</i>. Se il soggetto è lo stesso, infinito: <i>Quiero venir</i>. Irregolari: <i>sea, vaya, tenga, haga, esté, sepa</i>."}
 ]}
],

QUESTIONS: [
 ["È un'abitudine, una verità, una situazione stabile?","Presente de indicativo"],
 ["Sta succedendo adesso?","Estar + gerundio"],
 ["È un fatto concluso in un momento preciso?","Pretérito indefinido"],
 ["È un'abitudine o una scena nel passato?","Pretérito imperfecto"],
 ["È passato, ma il periodo non è finito o conta adesso?","Pretérito perfecto"],
 ["È successo prima di un altro fatto passato?","Pretérito pluscuamperfecto"],
 ["È un piano o lo vedo arrivare?","Ir a + infinitivo"],
 ["È una promessa o una previsione?","Futuro simple"],
 ["È una cortesia, un consiglio o un'ipotesi?","Condicional simple"],
 ["È un desiderio, un dubbio o un'emozione dopo «que»?","Presente de subjuntivo"]
],

FORMS: [
 ["Presente","trabaja","no trabaja","¿Trabaja?"],
 ["Estar + gerundio","está trabajando","no está trabajando","¿Está trabajando?"],
 ["Indefinido","trabajó","no trabajó","¿Trabajó?"],
 ["Imperfecto","trabajaba","no trabajaba","¿Trabajaba?"],
 ["Perfecto","ha trabajado","no ha trabajado","¿Ha trabajado?"],
 ["Pluscuamperfecto","había trabajado","no había trabajado","¿Había trabajado?"],
 ["Ir a + inf.","va a trabajar","no va a trabajar","¿Va a trabajar?"],
 ["Futuro simple","trabajará","no trabajará","¿Trabajará?"],
 ["Condicional","trabajaría","no trabajaría","¿Trabajaría?"],
 ["Subjuntivo","(que) trabaje","(que) no trabaje","—"]
],

GOLDEN: `<p style="margin:0 0 8px;font-size:14px"><b>La regola d'oro</b></p>
<div class="cmp" style="--c:var(--accent);margin:0 0 12px">
 <div class="row"><span><b>Presente</b> = abitudine, fatto, anche futuro vicino</span><span>hablo</span></div>
 <div class="row"><span><b>Indefinido</b> = fatto concluso, «è successo»</span><span>hablé</span></div>
 <div class="row"><span><b>Imperfecto</b> = scena o abitudine, «com'era»</span><span>hablaba</span></div>
 <div class="row"><span><b>Perfecto</b> (he + participio) = passato legato a oggi</span><span>he hablado</span></div>
</div>
<p style="margin:0 0 6px;font-size:14px"><b>Le domande da farti</b></p>`,

GAPS: [
 ["Normalmente ___ a las siete.","levantarse (yo)","me levanto",["me levanté","me levantaba","me he levantado"],"es-pr"],
 ["El agua ___ a 100 °C.","hervir","hierve",["herví","hervía","ha hervido"],"es-pr"],
 ["Ahora ella ___ en una tienda en Bolonia.","trabajar","trabaja",["trabajó","trabajaba","ha trabajado"],"es-pr"],
 ["Hoy en día, ¿tú ___ café por la mañana?","beber","bebes",["bebiste","bebías","has bebido"],"es-pr"],
 ["Ahora no ___ esta palabra. (yo)","entender","entiendo",["entendí","entendía","había entendido"],"es-pr"],
 ["El tren ___ mañana a las ocho.","salir","sale",["salió","salía","ha salido"],"es-pr"],

 ["En este momento ella ___ por teléfono.","hablar","está hablando",["habló","hablaba","ha hablado"],"es-ger"],
 ["¡Mira! ___ (nevar)","nevar","Está nevando",["Nevó","Nevaba","Nevará"],"es-ger"],
 ["Estos días los precios ___ mucho.","subir","están subiendo",["subieron","subían","subirían"],"es-ger"],
 ["Siempre me ___ cuando hablo. (tú, queja)","interrumpir","estás interrumpiendo",["interrumpiste","interrumpías","interrumpirás"],"es-ger"],

 ["Ayer ___ un libro. (yo)","comprar","compré",["compraba","he comprado","compraré"],"es-ind"],
 ["El año pasado ellos ___ en Madrid.","vivir","vivieron",["vivían","han vivido","viven"],"es-ind"],
 ["De repente ___ a llover.","empezar","empezó",["empezaba","ha empezado","empezará"],"es-ind"],
 ["Anoche ___ al cine con unos amigos. (yo)","ir","fui",["iba","he ido","voy"],"es-ind"],
 ["El lunes ella ___ una carta a su abuela.","escribir","escribió",["escribía","ha escrito","escribirá"],"es-ind"],
 ["Colón ___ a América en 1492.","llegar","llegó",["llegaba","ha llegado","llegará"],"es-ind"],

 ["De niño ___ al fútbol todos los días. (yo)","jugar","jugaba",["jugué","he jugado","jugaré"],"es-imp"],
 ["Mientras ___ , sonó el teléfono. (yo)","cocinar","cocinaba",["cociné","he cocinado","cocinaré"],"es-imp"],
 ["Eran las diez y ___ .","llover","llovía",["llovió","ha llovido","lloverá"],"es-imp"],
 ["De niña, mi madre siempre me ___ un cuento.","leer","leía",["leyó","ha leído","leerá"],"es-imp"],
 ["Hacía frío y ___ cansado. (yo)","estar","estaba",["estuve","he estado","estaré"],"es-imp"],

 ["Hoy ___ muy tarde. (yo)","comer","he comido",["comí","comía","comeré"],"es-perf"],
 ["Esta semana ellos ___ mucho.","trabajar","han trabajado",["trabajaron","trabajaban","trabajarán"],"es-perf"],
 ["Todavía no ___ el libro. (yo)","leer","he leído",["leí","leía","leeré"],"es-perf"],
 ["Este año ella ___ muchos países.","visitar","ha visitado",["visitó","visitaba","visitará"],"es-perf"],

 ["Cuando llegué, el tren ya ___ .","salir","había salido",["salió","salía","ha salido"],"es-plus"],
 ["Estaba cansado porque ___ mucho. (yo)","trabajar","había trabajado",["trabajé","trabajaba","he trabajado"],"es-plus"],
 ["Nunca ___ el mar antes de ese viaje. (yo)","ver","había visto",["vi","veía","he visto"],"es-plus"],

 ["Este verano ___ a Lituania. (yo)","viajar","voy a viajar",["viajé","viajaba","he viajado"],"es-ira"],
 ["¡Mira esas nubes! ___ llover.","—","Va a",["Iba a","Fue a","Ha ido a"],"es-ira"],
 ["Esta noche ___ ver una película. (nosotros)","—","vamos a",["fuimos a","íbamos a","hemos ido a"],"es-ira"],

 ["Mañana ___ sol.","hacer","hará",["hizo","hacía","ha hecho"],"es-fut"],
 ["No te preocupes, te ___ luego. (yo)","llamar","llamaré",["llamé","llamaba","he llamado"],"es-fut"],
 ["—¿Dónde está María? —___ en casa.","estar","Estará",["Estuvo","Estaba","Ha estado"],"es-fut"],
 ["El año que viene ___ a Londres. (nosotros)","ir","iremos",["fuimos","íbamos","hemos ido"],"es-fut"],

 ["¿___ ayudarme, por favor? (tú)","poder","Podrías",["Pudiste","Has podido","Pudieras"],"es-cond"],
 ["Si tuviera más tiempo, ___ más. (yo)","viajar","viajaría",["viajé","viajaba","viajaré"],"es-cond"],
 ["Yo ___ un poco más, si fuera tú.","estudiar","estudiaría",["estudié","estudiaba","estudiaré"],"es-cond"],
 ["Dijo que ___ mañana. (él)","venir","vendría",["vino","venía","ha venido"],"es-cond"],

 ["Espero que ___ a la fiesta. (tú)","venir","vengas",["vienes","vendrás","has venido"],"es-sub"],
 ["No creo que ___ tiempo. (él)","tener","tenga",["tiene","tendrá","tuvo"],"es-sub"],
 ["Me alegra que ___ aquí. (tú)","estar","estés",["estás","estarás","estuviste"],"es-sub"],
 ["Cuando ___ , llámame. (tú)","llegar","llegues",["llegas","llegarás","llegaste"],"es-sub"],
 ["Quiero que ellos ___ la verdad.","saber","sepan",["saben","sabrán","supieron"],"es-sub"]
],

TR: [
 ["Vivo a Bologna da tre anni.",["Vivo en Bolonia desde hace tres años","Llevo tres años viviendo en Bolonia","Llevo tres años en Bolonia"],"es-pr","vivir · desde hace"],
 ["Di solito mi alzo alle sette.",["{Normalmente|Por lo general|Generalmente|Habitualmente} me levanto a las siete","Me levanto a las siete {normalmente|por lo general|generalmente|habitualmente}","Suelo levantarme a las siete","Me suelo levantar a las siete"],"es-pr","levantarse · normalmente"],
 ["Sto studiando adesso.",["{Ahora|Ahora mismo|En este momento} estoy estudiando","Estoy estudiando {ahora|ahora mismo|en este momento}"],"es-ger","estudiar · ahora"],
 ["Ieri ho comprato un libro.",["Ayer compré un libro","Compré un libro ayer"],"es-ind","comprar · ayer"],
 ["Da bambino giocavo a calcio ogni giorno.",["{De niño|Cuando era niño|De pequeño|Cuando era pequeño} jugaba al fútbol {todos los días|cada día}","Jugaba al fútbol {todos los días|cada día} {de niño|cuando era niño|de pequeño|cuando era pequeño}"],"es-imp","jugar · de niño"],
 ["Stavo cucinando quando hai chiamato.",["{Estaba cocinando|Cocinaba} cuando {llamaste|me llamaste}","Cuando {llamaste|me llamaste}, {estaba cocinando|cocinaba}"],"es-imp","cocinar · llamar"],
 ["Oggi ho mangiato molto tardi.",["Hoy he comido muy tarde","He comido muy tarde hoy"],"es-perf","comer · hoy"],
 ["Non sono mai stato in Spagna.",["Nunca he estado en España","No he estado nunca en España","No he estado en España nunca"],"es-perf","estar · nunca"],
 ["Quando sono arrivato, il treno era già partito.",["Cuando {llegué|llegué a la estación}, el tren ya había {salido|partido}","El tren ya había {salido|partido} cuando {llegué|llegué a la estación}"],"es-plus","llegar · salir"],
 ["Quest'estate ho in programma di viaggiare in Spagna.",["Este verano voy a viajar a España","Voy a viajar a España este verano"],"es-ira","viajar · este verano"],
 ["Guarda le nuvole: sta per piovere.",["Mira {las|esas} nubes{:|,} va a llover"],"es-ira","llover"],
 ["Non preoccuparti, ti chiamerò dopo.",["No te preocupes, te llamaré {luego|después|más tarde}"],"es-fut","llamar"],
 ["Domani ci sarà il sole.",["Mañana hará sol"],"es-fut","hacer sol"],
 ["Potresti aiutarmi, per favore?",["¿{Podrías|Podría} ayudarme, por favor?","¿Me {podrías|podría} ayudar, por favor?","Por favor, ¿{podrías|podría} ayudarme?"],"es-cond","poder · ayudar"],
 ["Se avessi più tempo, viaggerei di più.",["Si {tuviera|tuviese} más tiempo, viajaría más","Viajaría más si {tuviera|tuviese} más tiempo"],"es-cond","tener · viajar"],
 ["Spero che tu venga alla festa.",["Espero que vengas a la fiesta"],"es-sub","venir"],
 ["Non credo che abbia tempo.",["No creo que tenga tiempo"],"es-sub","tener"],
 ["Quando arrivi, chiamami.",["Cuando {llegues|llegues a casa}, llámame","Llámame cuando {llegues|llegues a casa}"],"es-sub","llegar"],
 ["Faceva freddo ed ero stanco.",["Hacía frío y {estaba|me sentía} {cansado|cansada}"],"es-imp","hacer · estar"],
 ["Sono arrivato, ho lasciato la valigia e sono uscito a cena.",["Llegué, dejé la {maleta|valija} y salí {a|para} cenar"],"es-ind","llegar · dejar · salir"]
]
};
