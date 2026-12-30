/*! ha-appliance-cards v1.36.1 - https://github.com/gabor-io/ha-appliance-custom-card - MIT licence */
var l1="aeg-dishwasher-card",p2="aeg-dishwasher-card-editor",Q0="1.36.1",v={OFF:"OFF",IDLE:"IDLE",READY_TO_START:"READY_TO_START",DELAYED_START:"DELAYED_START",RUNNING:"RUNNING",PAUSED:"PAUSED",END_OF_CYCLE:"END_OF_CYCLE",ALARM:"ALARM",UNKNOWN:"UNKNOWN"},Y0={[v.OFF]:"idle",[v.IDLE]:"idle",[v.READY_TO_START]:"ready",[v.DELAYED_START]:"delayed",[v.RUNNING]:"running",[v.PAUSED]:"paused",[v.END_OF_CYCLE]:"done",[v.ALARM]:"alarm",[v.UNKNOWN]:"idle"},$1={PREWASH:"PREWASH",MAINWASH:"MAINWASH",COLDRINSE:"COLDRINSE",HOTRINSE:"HOTRINSE",EXTRARINSE:"EXTRARINSE",DRYING:"DRYING",ADO_DRYING:"ADO_DRYING",UNAVAILABLE:"UNAVAILABLE"},t3=["PREWASH","MAINWASH","RINSE","DRYING"],q0={[$1.PREWASH]:"PREWASH",[$1.MAINWASH]:"MAINWASH",[$1.COLDRINSE]:"RINSE",[$1.HOTRINSE]:"RINSE",[$1.EXTRARINSE]:"RINSE",[$1.DRYING]:"DRYING",[$1.ADO_DRYING]:"DRYING"},I={ECO:{icon:"leaf",water:8.4,energy:.488,duration:310,steps:["PREWASH","MAINWASH","RINSE","DRYING"]},AUTO:{icon:"auto",water:12.5,energy:1,duration:180,steps:["PREWASH","MAINWASH","RINSE","DRYING"]},QUICK30:{icon:"quick",water:8.5,energy:.475,duration:30,steps:["MAINWASH","RINSE"]},QUICK60:{icon:"clock",water:10.5,energy:1,duration:60,steps:["MAINWASH","RINSE","DRYING"]},NORMAL90:{icon:"clock",water:10.5,energy:1,duration:90,steps:["MAINWASH","RINSE","DRYING"]},"120_MIN":{icon:"clock",water:10.5,energy:.9,duration:120,steps:["MAINWASH","RINSE","DRYING"]},RINSE:{icon:"rinse",water:4,energy:.15,duration:15,steps:["PREWASH"],scores:!1},MACHINE_CARE:{icon:"care",water:10,energy:.575,duration:60,steps:["MAINWASH","RINSE","DRYING"],scores:!1}},H3=["ECO","AUTO","QUICK30","QUICK60","NORMAL90","120_MIN","RINSE","MACHINE_CARE"],X0=[{key:"xtra_dry",entity:"xtra_dry_option",icon:"dry",programs:["ECO","QUICK60","NORMAL90","120_MIN"]},{key:"extra_power",entity:"extra_power_option",icon:"power",programs:["QUICK30","QUICK60","NORMAL90","120_MIN"]},{key:"extra_silent",entity:"extra_silent_option",icon:"silent",programs:["ECO","NORMAL90","120_MIN"]},{key:"glass_care",entity:"glass_care_option",icon:"glass",programs:["QUICK30","QUICK60","NORMAL90","120_MIN"]},{key:"sanitize",entity:"sanitize_option",icon:"sanitize",programs:["QUICK30","QUICK60","NORMAL90","120_MIN"]},{key:"spray_zone",entity:"spray_zone_option",icon:"spray",programs:["QUICK30","QUICK60","NORMAL90","120_MIN"]},{key:"zone_clean",entity:"zone_clean_option",icon:"zone",programs:["QUICK30","QUICK60","NORMAL90","120_MIN"]},{key:"one_rack",entity:"one_rack_option",icon:"rack",programs:["QUICK30","QUICK60"]},{key:"auto_door_opener",entity:"auto_door_opener",icon:"door",programs:null}],J0={[v.OFF]:[],[v.IDLE]:["start"],[v.READY_TO_START]:["start"],[v.DELAYED_START]:["stopreset"],[v.RUNNING]:["pause"],[v.PAUSED]:["resume","stopreset"],[v.END_OF_CYCLE]:["stopreset"],[v.ALARM]:["stopreset"],[v.UNKNOWN]:[]},e7={start:{icon:"play",style:"primary"},pause:{icon:"pause",style:"primary"},resume:{icon:"play",style:"primary"},stopreset:{icon:"stop",style:"ghost"}},U2={DISH_ALARM_SALT_MISSING:"warning",DISH_ALARM_RINSE_AID_LOW:"warning",DISH_ALARM_I10:"error",DISH_ALARM_I11:"error",DISH_ALARM_I20:"error",DISH_ALARM_I30:"error",DISH_ALARM_I41:"error",DISH_ALARM_I43:"error",DISH_ALARM_I44:"error",DISH_ALARM_IF1:"error"},C7=[60,120,180,240,360,480,720],T1=10,R1=1440;function P(H,e,C){let t=H?.language&&H.language!=="auto"?H.language:null,V=(e?.locale?.language||e?.language||"en").slice(0,2).toLowerCase(),r=t||V;return C.includes(r)?r:"en"}function B(H,e,C="en"){let t=H[e]||H[C],V=H[C],r=(L,i)=>i.split(".").reduce((o,n)=>o?o[n]:void 0,L);return(L,i="")=>{let o=r(t,L);if(o!==void 0)return o;let n=r(V,L);return n!==void 0?n:i}}var it={card_name:"Mosogat\xF3g\xE9p",state:{OFF:"Kikapcsolva",IDLE:"K\xE9szenl\xE9tben",READY_TO_START:"Ind\xEDt\xE1sra k\xE9sz",DELAYED_START:"K\xE9sleltetett ind\xEDt\xE1s",RUNNING:"Program fut",PAUSED:"Sz\xFCneteltetve",END_OF_CYCLE:"Elk\xE9sz\xFClt",ALARM:"Hiba",UNKNOWN:"Ismeretlen"},phase:{PREWASH:"El\u0151mos\xE1s",MAINWASH:"Mosogat\xE1s",RINSE:"\xD6bl\xEDt\xE9s",DRYING:"Sz\xE1r\xEDt\xE1s",UNAVAILABLE:"\u2013"},phase_long:{PREWASH:"El\u0151mos\xE1s",MAINWASH:"Mosogat\xE1s",COLDRINSE:"Hideg \xF6bl\xEDt\xE9s",HOTRINSE:"Meleg \xF6bl\xEDt\xE9s",EXTRARINSE:"Extra \xF6bl\xEDt\xE9s",DRYING:"Sz\xE1r\xEDt\xE1s",ADO_DRYING:"AirDry sz\xE1r\xEDt\xE1s",UNAVAILABLE:"Nincs fut\xF3 f\xE1zis"},program:{ECO:"Eco",AUTO:"Auto",QUICK30:"Quick 30",QUICK60:"1h00m",NORMAL90:"1h30m","120_MIN":"2h00m",RINSE:"\xD6bl\xEDt\xE9s \xE9s v\xE1rakoz\xE1s",MACHINE_CARE:"G\xE9p\xE1pol\xE1s"},program_hint:{ECO:"Norm\xE1l szennyezetts\xE9g, a leghat\xE9konyabb v\xEDz- \xE9s energiafogyaszt\xE1s.",AUTO:"B\xE1rmilyen szennyezetts\xE9g, a g\xE9p m\xE9ri a t\xF6ltetet \xE9s a koszt.",QUICK30:"Friss szennyez\u0151d\xE9s, sz\xE1r\xEDt\xE1si f\xE1zis n\xE9lk\xFCl.",QUICK60:"Friss, enyh\xE9n r\xE1sz\xE1radt szennyez\u0151d\xE9s.",NORMAL90:"Norm\xE1l, enyh\xE9n r\xE1sz\xE1radt szennyez\u0151d\xE9s, l\xE1basokhoz is.","120_MIN":"Norm\xE1l, r\xE1sz\xE1radt szennyez\u0151d\xE9s, l\xE1basokhoz \xE9s serpeny\u0151kh\xF6z.",RINSE:"Felfriss\xEDti a k\xE9s\u0151bb mosand\xF3 ed\xE9nyeket. Mos\xF3szer n\xE9lk\xFCl!",MACHINE_CARE:"A g\xE9p belsej\xE9nek tiszt\xEDt\xE1sa v\xEDzk\u0151 \xE9s zs\xEDr ellen."},option:{xtra_dry:"ExtraDry",extra_power:"ExtraPower",extra_silent:"ExtraSilent",glass_care:"GlassCare",sanitize:"Fert\u0151tlen\xEDt\xE9s",spray_zone:"SprayZone",zone_clean:"ZoneClean",one_rack:"Egy kos\xE1r",auto_door_opener:"AutoOpen ajt\xF3"},option_hint:{xtra_dry:"Intenz\xEDvebb sz\xE1r\xEDt\xE1s a program v\xE9g\xE9n.",extra_power:"Er\u0151sebb mosogat\xE1s makacs szennyez\u0151d\xE9shez.",extra_silent:"Halkabb m\u0171k\xF6d\xE9s, hosszabb program.",glass_care:"\xDCveg\xE1rut k\xEDm\xE9l\u0151, max. 45 \xB0C.",sanitize:"Extra fert\u0151tlen\xEDt\u0151 \xF6bl\xEDt\xE9s.",spray_zone:"F\xF3kusz\xE1lt v\xEDzsug\xE1r az als\xF3 kos\xE1rban.",zone_clean:"Als\xF3 kos\xE1r er\u0151s, fels\u0151 kos\xE1r k\xEDm\xE9l\u0151 mos\xE1s.",one_rack:"Csak az egyik kos\xE1r mos\xE1sa.",auto_door_opener:"A ciklus v\xE9g\xE9n automatikusan kinyitja az ajt\xF3t."},command:{on:"Bekapcsol\xE1s",off:"Kikapcsol\xE1s",start:"Ind\xEDt\xE1s",pause:"Sz\xFCnet",resume:"Folytat\xE1s",stopreset:"Le\xE1ll\xEDt\xE1s"},alert:{DISH_ALARM_SALT_MISSING:"A s\xF3tart\xE1lyt fel kell t\xF6lteni",DISH_ALARM_RINSE_AID_LOW:"Az \xF6bl\xEDt\u0151szer-adagol\xF3 ki\xFCr\xFClt",DISH_ALARM_I10:"i10 \u2013 a k\xE9sz\xFCl\xE9k nem t\xF6lt be vizet. Ellen\u0151rizze a v\xEDzcsapot \xE9s a sz\u0171r\u0151t.",DISH_ALARM_I11:"i11 \u2013 a k\xE9sz\xFCl\xE9k nem t\xF6lt be vizet. Ellen\u0151rizze a v\xEDzcsapot \xE9s a sz\u0171r\u0151t.",DISH_ALARM_I20:"i20 \u2013 a k\xE9sz\xFCl\xE9k nem ereszti le a vizet. Ellen\u0151rizze a szifont \xE9s a sz\u0171r\u0151ket.",DISH_ALARM_I30:"i30 \u2013 a t\xFAlcsordul\xE1sg\xE1tl\xF3 bekapcsolt. Z\xE1rja el a v\xEDzcsapot!",DISH_ALARM_IF1:"iF1 \u2013 t\xFAl magas a v\xEDzszint a k\xE9sz\xFCl\xE9kben."},alert_generic:"Riaszt\xE1s",ui:{remaining:"H\xE1tral\xE9v\u0151 id\u0151",ready_at:"Elk\xE9sz\xFCl",starts_at:"Indul",start_in:"Ind\xEDt\xE1s eddig",door:"Ajt\xF3",door_open:"Az ajt\xF3 nyitva",door_closed:"Ajt\xF3 z\xE1rva",program:"Program",options:"Kieg\xE9sz\xEDt\u0151 funkci\xF3k",no_options:"Ehhez a programhoz nincs v\xE1laszthat\xF3 funkci\xF3.",delay:"K\xE9sleltetett ind\xEDt\xE1s",delay_off:"Nincs",delay_cancel:"T\xF6rl\xE9s",delay_amount:"K\xE9sleltet\xE9s",ready_by:"Legyen k\xE9sz",ready_by_hint:"Add meg, mikorra legyen k\xE9sz, majd nyomd meg a pip\xE1t \u2013 a k\xE1rtya kisz\xE1molja a k\xE9sleltet\xE9st, 10 percre lefel\xE9 kerek\xEDtve.",ready_by_apply:"K\xE9sleltet\xE9s kisz\xE1m\xEDt\xE1sa",ready_by_too_soon:"Ennyi id\u0151 alatt nem f\xE9r bele, a legkor\xE1bbi befejez\xE9s",ready_by_max:"A g\xE9p legfeljebb 24 \xF3ra k\xE9sleltet\xE9st fogad el, ennyire \xE1ll\xEDtottam",ready_by_set:"K\xE9sleltet\xE9s be\xE1ll\xEDtva",scores:"Hat\xE9konys\xE1g",scores_updating:"friss\xFCl\u2026",eco_score:"Eco",energy_score:"Energia",water_score:"V\xEDz",consumption:"V\xE1rhat\xF3 fogyaszt\xE1s",water:"V\xEDz",energy:"Energia",duration:"Id\u0151tartam",details:"R\xE9szletek",appliance_settings:"K\xE9sz\xFCl\xE9k be\xE1ll\xEDt\xE1sok",brightness:"Kijelz\u0151 f\xE9nyereje",floor_light:"TimeOnFloor",floor_light_hint:"A h\xE1tral\xE9v\u0151 id\u0151t a padl\xF3ra vet\xEDti.",end_sound:"Befejez\xE9s hangja",end_sound_hint:"Hangjelz\xE9s a program v\xE9g\xE9n.",key_tone:"Gombhangok",key_tone_hint:"A kezel\u0151panel gombjainak hangja.",brightness_hint:"A k\xE9sz\xFCl\xE9k kijelz\u0151j\xE9nek f\xE9nyereje (0\u20139).",remote:"T\xE1vvez\xE9rl\xE9s",remote_on:"Enged\xE9lyezve",remote_off:"Tiltva",remote_locked:"Ideiglenesen z\xE1rolva",cycles:"Lefutott ciklusok",wifi:"Wi-Fi jel",eco_mode:"Eco m\xF3d",rinse_aid:"\xD6bl\xEDt\u0151szer szintje",water_hardness:"V\xEDzkem\xE9nys\xE9g",offline:"Nincs kapcsolat a k\xE9sz\xFCl\xE9kkel",unavailable:"A k\xE9sz\xFCl\xE9k entit\xE1sai nem \xE9rhet\u0151k el",not_configured:"Nem tal\xE1lhat\xF3 Electrolux mosogat\xF3g\xE9p. Add meg a device vagy a prefix be\xE1ll\xEDt\xE1st a k\xE1rtya konfigur\xE1ci\xF3j\xE1ban.",remote_disabled_hint:"A vez\xE9rl\xE9shez enged\xE9lyezd a t\xE1vind\xEDt\xE1st a k\xE9sz\xFCl\xE9ken.",minute_short:"p",hour_short:"\xF3",finished:"A mosogat\xE1s elk\xE9sz\xFClt",finished_hint:"Kipakolhat\xF3",more:"T\xF6bb",less:"Kevesebb",just_now:"kevesebb mint egy perc"},editor:{device:"K\xE9sz\xFCl\xE9k",device_auto:"Automatikus felismer\xE9s",name:"N\xE9v",language:"Nyelv",language_auto:"Automatikus (HA nyelve)",sections:"Megjelen\xEDtett r\xE9szek",show_programs:"Programv\xE1laszt\xF3",show_options:"Kieg\xE9sz\xEDt\u0151 funkci\xF3k",show_delay:"K\xE9sleltetett ind\xEDt\xE1s",show_scores:"Hat\xE9konys\xE1gi pontok",show_consumption:"Fogyaszt\xE1si adatok",show_appliance_settings:"K\xE9sz\xFCl\xE9k be\xE1ll\xEDt\xE1sok",show_details:"R\xE9szletek",show_controls:"Vez\xE9rl\u0151gombok",compact:"Kompakt n\xE9zet",animate:"Anim\xE1ci\xF3k"}},at={card_name:"Dishwasher",state:{OFF:"Off",IDLE:"Idle",READY_TO_START:"Ready to start",DELAYED_START:"Delayed start",RUNNING:"Running",PAUSED:"Paused",END_OF_CYCLE:"Finished",ALARM:"Fault",UNKNOWN:"Unknown"},phase:{PREWASH:"Prewash",MAINWASH:"Main wash",RINSE:"Rinse",DRYING:"Drying",UNAVAILABLE:"\u2013"},phase_long:{PREWASH:"Prewash",MAINWASH:"Main wash",COLDRINSE:"Cold rinse",HOTRINSE:"Hot rinse",EXTRARINSE:"Extra rinse",DRYING:"Drying",ADO_DRYING:"AirDry drying",UNAVAILABLE:"No active phase"},program:{ECO:"Eco",AUTO:"Auto",QUICK30:"Quick 30",QUICK60:"1h00m",NORMAL90:"1h30m","120_MIN":"2h00m",RINSE:"Rinse & Hold",MACHINE_CARE:"MachineCare"},program_hint:{ECO:"Normally soiled load, most efficient water and energy use.",AUTO:"Any soil level, the machine senses load and soiling.",QUICK30:"Freshly soiled load, no drying phase.",QUICK60:"Fresh, lightly dried-on soiling.",NORMAL90:"Normal, lightly dried-on soiling, pots included.","120_MIN":"Normal, dried-on soiling, pots and pans.",RINSE:"Refreshes dishes waiting for a full cycle. No detergent!",MACHINE_CARE:"Cleans the inside of the machine from limescale and grease."},option:{xtra_dry:"ExtraDry",extra_power:"ExtraPower",extra_silent:"ExtraSilent",glass_care:"GlassCare",sanitize:"Sanitize",spray_zone:"SprayZone",zone_clean:"ZoneClean",one_rack:"One rack",auto_door_opener:"AutoOpen door"},option_hint:{xtra_dry:"Stronger drying at the end of the program.",extra_power:"More powerful wash for stubborn soiling.",extra_silent:"Quieter operation, longer program.",glass_care:"Protects glassware, max. 45 \xB0C.",sanitize:"Extra sanitising rinse.",spray_zone:"Focused spray in the lower basket.",zone_clean:"Intensive lower basket, gentle upper basket.",one_rack:"Washes a single basket only.",auto_door_opener:"Opens the door automatically at the end of the cycle."},command:{on:"Turn on",off:"Turn off",start:"Start",pause:"Pause",resume:"Resume",stopreset:"Stop"},alert:{DISH_ALARM_SALT_MISSING:"Salt container needs refilling",DISH_ALARM_RINSE_AID_LOW:"Rinse aid dispenser is empty",DISH_ALARM_I10:"i10 \u2013 the appliance does not fill with water. Check the tap and the filter.",DISH_ALARM_I11:"i11 \u2013 the appliance does not fill with water. Check the tap and the filter.",DISH_ALARM_I20:"i20 \u2013 the appliance does not drain. Check the siphon and the filters.",DISH_ALARM_I30:"i30 \u2013 anti-flood device triggered. Close the water tap!",DISH_ALARM_IF1:"iF1 \u2013 water level inside the appliance is too high."},alert_generic:"Alert",ui:{remaining:"Remaining",ready_at:"Ready at",starts_at:"Starts at",start_in:"Start in",door:"Door",door_open:"Door is open",door_closed:"Door closed",program:"Program",options:"Options",no_options:"This program has no selectable options.",delay:"Delayed start",delay_off:"None",delay_cancel:"Cancel",delay_amount:"Delay",ready_by:"Ready by",ready_by_hint:"Pick when it should be done and press the tick - the card works out the delay, rounded down to 10 minutes.",ready_by_apply:"Work out the delay",ready_by_too_soon:"That is too soon, the earliest finish is",ready_by_max:"The appliance accepts at most 24 hours, so it was set to that",ready_by_set:"Delay set",scores:"Efficiency",scores_updating:"updating\u2026",eco_score:"Eco",energy_score:"Energy",water_score:"Water",consumption:"Estimated use",water:"Water",energy:"Energy",duration:"Duration",details:"Details",appliance_settings:"Appliance settings",brightness:"Display brightness",floor_light:"TimeOnFloor",floor_light_hint:"Projects the remaining time onto the floor.",end_sound:"End of cycle sound",end_sound_hint:"Beeps when the program finishes.",key_tone:"Key tone",key_tone_hint:"Sound of the control panel buttons.",brightness_hint:"Brightness of the appliance display (0-9).",remote:"Remote control",remote_on:"Enabled",remote_off:"Disabled",remote_locked:"Temporarily locked",cycles:"Total cycles",wifi:"Wi-Fi signal",eco_mode:"Eco mode",rinse_aid:"Rinse aid level",water_hardness:"Water hardness",offline:"The appliance is offline",unavailable:"The appliance entities are unavailable",not_configured:"No Electrolux dishwasher found. Set the device or prefix option in the card configuration.",remote_disabled_hint:"Enable remote start on the appliance to control it.",minute_short:"m",hour_short:"h",finished:"The cycle has finished",finished_hint:"Ready to unload",more:"More",less:"Less",just_now:"less than a minute"},editor:{device:"Device",device_auto:"Auto detect",name:"Name",language:"Language",language_auto:"Automatic (HA language)",sections:"Visible sections",show_programs:"Program picker",show_options:"Options",show_delay:"Delayed start",show_scores:"Efficiency scores",show_consumption:"Consumption figures",show_appliance_settings:"Appliance settings",show_details:"Details",show_controls:"Control buttons",compact:"Compact layout",animate:"Animations"}},t7={hu:it,en:at},V3=Object.keys(t7);function G2(H,e){return P(H,e,V3)}function j2(H){return B(t7,H)}function F(H){return H==null?"":String(H).toUpperCase().replace(/[\s\-.]+/g,"_").replace(/_+/g,"_")}function f(H){return!H||H.state==="unavailable"||H.state==="unknown"}function ot(H){if(!H.length)return null;let e=H[0];for(let C of H.slice(1)){let t=0;for(;t<e.length&&t<C.length&&e[t]===C[t];)t+=1;e=e.slice(0,t)}return e.replace(/_+$/,"")||null}function K2(H,e,C){if(e?.prefix)return e.prefix;let t=new RegExp(`^${C.domain}\\..+_${C.suffix}$`),V=i=>i.replace(new RegExp(`^${C.domain}\\.`),"").replace(new RegExp(`_${C.suffix}$`),"");if(e?.device&&H?.entities){let i=Object.values(H.entities).find(n=>n.device_id===e.device&&t.test(n.entity_id));if(i)return V(i.entity_id);let o=Object.values(H.entities).filter(n=>n.device_id===e.device).map(n=>n.entity_id.split(".")[1]);if(o.length)return ot(o)}let r=e?.entities?.[C.key];if(r)return V(r);let L=Object.keys(H?.states||{}).filter(i=>t.test(i));return L.length===1?V(L[0]):null}function H7(H,e,C,t){if(!t||!H?.entities)return e;for(let[V,r]of Object.entries(C)){if(e[V]||!r)continue;let[L,i]=r,o=Object.values(H.entities).find(n=>n.device_id===t&&n.entity_id.startsWith(`${L}.`)&&n.entity_id.endsWith(`_${i}`)&&H.states?.[n.entity_id]);o&&(e[V]=o.entity_id)}return e}function r3(H,e,C,t){if(!t||!H?.entities)return e;let V=new Map;for(let r of Object.values(H.entities))r.device_id!==t||!r.translation_key||V.set(`${r.entity_id.split(".")[0]}.${r.translation_key}`,r.entity_id);for(let[r,L]of Object.entries(C)){if(e[r]||!L)continue;let i=V.get(`${L[0]}.${L[1]}`);i&&H.states?.[i]&&(e[r]=i)}return e}function L3(H,e){if(!H?.entities||!H?.devices)return[];let C=new Map;for(let t of Object.values(H.entities)){if(!t.device_id||t.translation_key!==e.key||!t.entity_id.startsWith(`${e.domain}.`))continue;let V=H.devices[t.device_id];V&&C.set(t.device_id,V.name_by_user||V.name||t.device_id)}return[...C.entries()].map(([t,V])=>({id:t,name:V}))}function V7(H,e){for(let C of e){let t=H?.entities?.[C]?.device_id;if(t)return t}return null}function Q2(H,e,C,t){let V=e?.entities||{},r={};for(let L of new Set([...Object.keys(C),...Object.keys(V)])){let i=V[L];if(i){r[L]=i;continue}let o=C[L];if(!o||!t)continue;let n=`${o[0]}.${t}_${o[1]}`;H?.states?.[n]&&(r[L]=n)}return r}function Y2(H,e){if(!H?.entities||!H?.devices)return[];let C=new RegExp(`^${e.domain}\\..+_${e.suffix}$`),t=new Map;for(let V of Object.values(H.entities)){if(!V.device_id||!C.test(V.entity_id))continue;let r=H.devices[V.device_id];r&&t.set(V.device_id,r.name_by_user||r.name||V.device_id)}return[...t.entries()].map(([V,r])=>({id:V,name:r}))}var L7={domain:"sensor",suffix:"appliance_state",key:"appliance_state"},i7={domain:"sensor",key:"appliancestate"},r7={appliance_state:["sensor","appliance_state"],cycle_phase:["sensor","cycle_phase"],time_to_end:["sensor","time_to_end"],alerts:["sensor","alerts"],eco_score:["sensor","eco_score"],energy_score:["sensor","energy_score"],water_score:["sensor","water_score"],total_cycle_counter:["sensor","total_cycle_counter"],remote_control:["sensor","remote_control"],link_quality:["sensor","network_interface_link_quality_indicator"],door_state:["binary_sensor","door_state"],salt_missing:["binary_sensor","salt_missing"],rinse_aid_low:["binary_sensor","rinse_aid_low"],connectivity:["binary_sensor","connectivity_state"],eco_mode:["binary_sensor","miscellaneous_state_eco_mode"],program:["select","program_uid"],water_hardness:["select","water_hardness"],display_light:["select","display_light"],display_on_floor:["select","display_on_floor"],end_of_cycle_sound:["select","end_of_cycle_sound"],key_tone:["switch","key_tone"],start_time:["number","start_time"],rinse_aid_level:["number","rinse_aid_level"],cmd_on:["button","execute_command_on"],cmd_off:["button","execute_command_off"],cmd_start:["button","execute_command_start"],cmd_pause:["button","execute_command_pause"],cmd_resume:["button","execute_command_resume"],cmd_stopreset:["button","execute_command_stopreset"]},nt={appliance_state:["sensor","appliancestate"],cycle_phase:["sensor","cyclephase"],time_to_end:["sensor","timetoend"],alerts:["sensor","alerts"],eco_score:["sensor","ecoscore"],energy_score:["sensor","energyscore"],water_score:["sensor","waterscore"],total_cycle_counter:["sensor","totalcyclecounter"],remote_control:["sensor","remotecontrol"],link_quality:["sensor","linkqualityindicator"],door_state:["binary_sensor","doorstate"],salt_missing:["binary_sensor","dish_alarm_salt_missing"],rinse_aid_low:["binary_sensor","dish_alarm_rinse_aid_low"],connectivity:["binary_sensor","connectivitystate"],eco_mode:["binary_sensor","ecomode"],program:["select","programuid"],water_hardness:["select","waterhardness"],display_light:["select","displaylight"],display_on_floor:null,end_of_cycle_sound:["select","endofcyclesound"],key_tone:["switch","keytone"],start_time:["number","starttime"],rinse_aid_level:["number","rinseaidlevel"],cmd_on:["button","executecommand_on"],cmd_off:["button","executecommand_off"],cmd_start:["button","executecommand_start"],cmd_pause:["button","executecommand_pause"],cmd_resume:["button","executecommand_resume"],cmd_stopreset:["button","executecommand_stopreset"]},Mt={xtra_dry_option:"xtradryoption",extra_power_option:"extrapoweroption",extra_silent_option:"extrasilentoption",glass_care_option:"glasscareoption",sanitize_option:"sanitizeoption",spray_zone_option:"sprayzoneoption",zone_clean_option:"zonecleanoption",one_rack_option:"onerackoption",auto_door_opener:"autodooropener"},st=["xtra_dry_option","extra_power_option","extra_silent_option","glass_care_option","sanitize_option","spray_zone_option","zone_clean_option","one_rack_option","auto_door_opener"];function lt(H,e){return K2(H,e,L7)}function dt(H){let e=L3(H,i7);return e.length===1?e[0].id:null}function a7(H,e){let C=lt(H,e),t=Q2(H,e,r7,C),V=e?.device||V7(H,Object.values(t))||dt(H);if(H7(H,t,r7,V),r3(H,t,nt,V),t.device=V||null,t.options={},C)for(let r of st){let L=`switch.${C}_${r}`;H?.states?.[L]&&(t.options[r]=L)}if(V){let r={};for(let[L,i]of Object.entries(Mt))t.options[L]||(r[L]=["switch",i]);r3(H,t.options,r,V)}return t.prefix=C,t}function q2(H){let e=Y2(H,L7),C=new Set(e.map(t=>t.id));return[...e,...L3(H,i7).filter(t=>!C.has(t.id))]}var s7="aeg-dishwasher-card:progress";function N1(H){if(f(H))return null;let e=Number(H.state);return Number.isFinite(e)?e:null}function pt(H){let e=N1(H);if(e===null||e<0)return null;let C=(H.attributes?.unit_of_measurement||"").toLowerCase();return C==="s"||C==="sec"||C==="seconds"?Math.round(e/60):C==="h"?Math.round(e*60):C?Math.round(e):e>1e3?Math.round(e/60):Math.round(e)}var o7=["NONE","OFF","OK","0","UNKNOWN","UNAVAILABLE"];function ct(H){if(f(H))return[];let e=H.attributes||{},C=Object.entries(e).filter(([i,o])=>/^[A-Z][A-Z0-9_]*$/.test(i)&&typeof o=="string").filter(([,i])=>!o7.includes(F(i).split("-")[0])).map(([i,o])=>({code:F(i),severity:F(String(o).split("-")[0])}));if(C.length)return C;let t=e.alerts??e.alert_list??H.state,V=[];Array.isArray(t)?V=t.map(i=>typeof i=="string"?i:i?.code):typeof t=="string"&&!/^\d+$/.test(t.trim())&&(V=t.split(/[,;]/));let r=V.map(i=>F(i)).filter(i=>i&&!o7.includes(i)).map(i=>({code:i,severity:""}));if(r.length)return r;let L=Number(H.state);return Number.isFinite(L)&&L>0?[{code:"",severity:"",count:L}]:[]}function At(H){if(!H)return null;let e=H.attributes||{},C=String(e.unit_of_measurement||"").toLowerCase(),t=Number.isFinite(e.max)?e.max:1440,V=C==="s"||C==="sec"||C==="seconds"||!C&&t>5e3,r=N1(H);return{raw:r,seconds:V,step:Number.isFinite(e.step)?e.step:V?60:1,min:Number.isFinite(e.min)?e.min:-1,max:t,maxMinutes:V?Math.round(t/60):t,minutes:r===null||r<=0?0:V?Math.round(r/60):r}}function mt(){try{return JSON.parse(window.localStorage.getItem(s7)||"{}")}catch{return{}}}function n7(H){try{window.localStorage.setItem(s7,JSON.stringify(H))}catch{}}function ut(H,e,C,t){let V=C===v.RUNNING||C===v.PAUSED,r=mt(),L=r[H];if(!V)return L&&C!==v.DELAYED_START&&(delete r[H],n7(r)),{progress:C===v.END_OF_CYCLE?1:0,total:null};if(t===null)return{progress:0,total:null};let i=I[e]?.duration||0,o=L&&L.program===e,n=Math.max(t,i,o?L.total:0);return(!o||n!==L.total)&&(r[H]={program:e,total:n},n7(r)),{progress:n?Math.min(1,Math.max(0,1-t/n)):0,total:n}}function M7(H,e){if(f(H))return null;let C=H.attributes?.options||[],t=L=>e.includes(F(L)),V=C.find(t)||null,r=C.find(L=>!t(L))||null;return!V||!r?null:{on:!t(H.state),onOption:r,offOption:V}}function vt(H){if(f(H))return null;let e=V=>{let r=String(V).match(/(\d+)\s*$/);return r?Number(r[1]):null},C=(H.attributes?.options||[]).map(V=>({label:V,value:e(V)})).filter(V=>V.value!==null).sort((V,r)=>V.value-r.value);if(!C.length)return null;let t=C.find(V=>V.label===H.state);return{levels:C,value:t?t.value:e(H.state),min:C[0].value,max:C[C.length-1].value}}function l7(H,e){let C=a7(H,e),t=N=>C[N]?H.states[C[N]]:void 0,V=t("appliance_state");if(!C.prefix||!V)return{ok:!1,reason:C.prefix?"unavailable":"not_configured",entities:C};let r=F(V.state)in v?F(V.state):v.UNKNOWN,L=t("program"),i=F(L?.state),o=I[i]?i:null,n=F(t("cycle_phase")?.state)||"UNAVAILABLE",M=q0[n]||null,s=pt(t("time_to_end")),{progress:l}=ut(C.prefix,o,r,s),p=At(t("start_time")),A=p?p.minutes:0,u=t("door_state"),c=u?u.state==="on":null,g=t("connectivity"),m=g?g.state==="on":!0,Z=F(t("remote_control")?.state),y=Z===""||Z.includes("ENABLED"),w=I[o]?.duration||0,_=s!==null&&s>0?s:null,k=null;if(r===v.RUNNING||r===v.PAUSED)k=s;else if(r===v.DELAYED_START)k=_!==null&&_>A?_:w?A+w:null;else if(r===v.IDLE||r===v.READY_TO_START){let N=_!==null?_:w||null;k=N===null?null:N+A}let E=k!==null?new Date(Date.now()+k*6e4):null,q=A?new Date(Date.now()+A*6e4):null,J=X0.map(N=>{let s1=C.options?.[N.entity],K1=s1?H.states[s1]:void 0;return{...N,entityId:s1,on:K1?.state==="on",exists:!!K1,supported:!N.programs||!o||N.programs.includes(o)}}).filter(N=>N.exists),j=(L?.attributes?.options||[]).map(N=>({label:N,key:F(N)}));return{ok:!0,entities:C,state:r,accent:Y0[r]||"idle",phase:n,step:M,program:o,programRaw:L?.state||null,programOptions:j,remaining:s,minutesToFinish:k,progress:l,finishAt:E,startAt:q,delay:A,delayControl:p,delayEntity:C.start_time,doorOpen:c,online:m,remote:Z,remoteEnabled:y,alerts:ct(t("alerts")),consumables:{salt:t("salt_missing")?t("salt_missing").state==="on":null,rinseAid:t("rinse_aid_low")?t("rinse_aid_low").state==="on":null},scores:{eco:N1(t("eco_score")),energy:N1(t("energy_score")),water:N1(t("water_score"))},cycles:N1(t("total_cycle_counter")),linkQuality:F(t("link_quality")?.state),ecoMode:t("eco_mode")?.state==="on",rinseAid:N1(t("rinse_aid_level")),waterHardness:t("water_hardness")?.state||null,settings:{brightness:vt(t("display_light")),floorLight:M7(t("display_on_floor"),["OFF"]),endSound:M7(t("end_of_cycle_sound"),["NO_SOUND","OFF"]),keyTone:C.key_tone?{on:t("key_tone")?.state==="on"}:null},options:J,name:e.name||V.attributes?.friendly_name?.replace(/\s*Appliance state$/i,"")||null}}function d7(H,e,C,t,V){return[`M${H+V},${e}`,`H${H+C-V}`,`A${V},${V} 0 0 1 ${H+C},${e+V}`,`V${e+t-V}`,`A${V},${V} 0 0 1 ${H+C-V},${e+t}`,`H${H+V}`,`A${V},${V} 0 0 1 ${H},${e+t-V}`,`V${e+V}`,`A${V},${V} 0 0 1 ${H+V},${e}`,"Z"].join(" ")}var xt=`${d7(8,6,164,202,18)} ${d7(26,52,128,136,12)}`;function p7(){return`
  <svg class="machine" viewBox="0 0 180 214" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="dw-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--dw-body-1)"/>
        <stop offset="100%" stop-color="var(--dw-body-2)"/>
      </linearGradient>
      <linearGradient id="dw-tub" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--dw-tub-1)"/>
        <stop offset="100%" stop-color="var(--dw-tub-2)"/>
      </linearGradient>
      <linearGradient id="dw-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity=".22"/>
        <stop offset="45%" stop-color="#ffffff" stop-opacity=".04"/>
        <stop offset="100%" stop-color="#000000" stop-opacity=".12"/>
      </linearGradient>
      <clipPath id="dw-tub-clip">
        <rect x="26" y="52" width="128" height="136" rx="12"/>
      </clipPath>
    </defs>

    <rect class="cabinet" x="8" y="6" width="164" height="202" rx="18"/>
    <ellipse class="door-shadow" cx="90" cy="206" rx="78" ry="7"/>

    <!-- interior: stays put while the door swings open -->
    <g class="cavity">
      <rect class="tub-body" x="26" y="52" width="128" height="136" rx="12"/>
      <g clip-path="url(#dw-tub-clip)">
        <rect class="cavity-glow" x="26" y="52" width="128" height="136"/>
        <rect class="cavity-light" x="26" y="52" width="128" height="136"/>

        <g class="rack rack-top">
          <line x1="34" y1="94" x2="146" y2="94"/>
          <g class="plates">
            <rect x="44" y="70" width="7" height="24" rx="3.5"/>
            <rect x="56" y="66" width="7" height="28" rx="3.5"/>
            <rect x="68" y="68" width="7" height="26" rx="3.5"/>
            <rect x="80" y="64" width="7" height="30" rx="3.5"/>
            <rect x="92" y="68" width="7" height="26" rx="3.5"/>
            <rect x="104" y="66" width="7" height="28" rx="3.5"/>
            <rect x="116" y="70" width="7" height="24" rx="3.5"/>
          </g>
          <g class="glasses">
            <path d="M129 74h13v12a6.5 6.5 0 0 1-13 0z"/>
          </g>
        </g>

        <g class="rack rack-bottom">
          <line x1="34" y1="150" x2="146" y2="150"/>
          <g class="plates">
            <rect x="40" y="120" width="8" height="30" rx="4"/>
            <rect x="53" y="116" width="8" height="34" rx="4"/>
            <rect x="66" y="118" width="8" height="32" rx="4"/>
            <rect x="79" y="114" width="8" height="36" rx="4"/>
            <rect x="92" y="118" width="8" height="32" rx="4"/>
            <rect x="105" y="116" width="8" height="34" rx="4"/>
            <rect x="118" y="120" width="8" height="30" rx="4"/>
            <rect x="131" y="122" width="8" height="28" rx="4"/>
          </g>
        </g>

        <g class="spray">
          <g class="water">
            <path d="M70 166c6-16 12-26 20-34"/>
            <path d="M110 166c-6-16-12-26-20-34"/>
            <path d="M90 164V118"/>
          </g>
          <g class="droplets">
            <circle cx="62" cy="130" r="2.4"/>
            <circle cx="90" cy="108" r="2.8"/>
            <circle cx="120" cy="134" r="2.2"/>
            <circle cx="76" cy="146" r="2"/>
            <circle cx="106" cy="120" r="2.4"/>
          </g>
          <g class="spray-arm">
            <rect x="58" y="167" width="64" height="6" rx="3"/>
            <circle cx="90" cy="170" r="6"/>
            <circle class="jet" cx="66" cy="170" r="1.6"/>
            <circle class="jet" cx="78" cy="170" r="1.6"/>
            <circle class="jet" cx="102" cy="170" r="1.6"/>
            <circle class="jet" cx="114" cy="170" r="1.6"/>
          </g>
        </g>

        <g class="wash-water">
          <path class="pool" d="M20 178c10-4 18 4 28 0s18-6 28-2 18 6 28 2 18-6 28-2 18 4 28 0v18H20z"/>
          <path class="pool pool-back" d="M20 182c10-4 18 4 28 0s18-6 28-2 18 6 28 2 18-6 28-2 18 4 28 0v14H20z"/>
        </g>

        <g class="bubbles">
          <circle cx="54" cy="176" r="2.6"/>
          <circle cx="72" cy="176" r="1.8"/>
          <circle cx="96" cy="176" r="3"/>
          <circle cx="114" cy="176" r="2.2"/>
          <circle cx="132" cy="176" r="2.6"/>
          <circle cx="84" cy="176" r="2"/>
        </g>

        <g class="steam">
          <path d="M68 140c8-10-8-18 0-28"/>
          <path d="M90 134c8-10-8-18 0-28"/>
          <path d="M112 140c8-10-8-18 0-28"/>
        </g>

        <g class="sparkles">
          <path d="M62 96l2.4 5.6L70 104l-5.6 2.4L62 112l-2.4-5.6L54 104l5.6-2.4z"/>
          <path d="M118 126l2 4.8 4.8 2-4.8 2-2 4.8-2-4.8-4.8-2 4.8-2z"/>
          <path d="M92 84l1.6 3.8 3.8 1.6-3.8 1.6L92 95l-1.6-4-3.8-1.6 3.8-1.6z"/>
        </g>
      </g>
    </g>

    <!-- door: frame with a window cut-out, control strip and handle -->
    <g class="door">
      <rect class="glass" x="26" y="52" width="128" height="136" rx="12"/>
      <path class="door-panel" d="${xt}" fill-rule="evenodd"/>
      <rect class="panel-strip" x="18" y="14" width="144" height="28" rx="10"/>
      <circle class="led-ring" cx="32" cy="28" r="7"/>
      <circle class="led" cx="32" cy="28" r="4"/>
      <rect class="display" x="60" y="19" width="60" height="18" rx="6"/>
      <text class="display-text" x="90" y="32" text-anchor="middle">--:--</text>
      <rect class="handle" x="18" y="196" width="144" height="7" rx="3.5"/>
    </g>
  </svg>`}function c7(H,e){let C=H.querySelector(".display-text");C&&C.textContent!==e&&(C.textContent=e)}var A7="M6.59,0.66C8.93,-1.15 11.47,1.06 12.04,4.5C12.47,4.5 12.89,4.62 13.27,4.84C13.79,4.24 14.25,3.42 14.07,2.5C13.65,0.35 16.06,-1.39 18.35,1.58C20.16,3.92 17.95,6.46 14.5,7.03C14.5,7.46 14.39,7.89 14.16,8.27C14.76,8.78 15.58,9.24 16.5,9.06C18.63,8.64 20.38,11.04 17.41,13.34C15.07,15.15 12.53,12.94 11.96,9.5C11.53,9.5 11.11,9.37 10.74,9.15C10.22,9.75 9.75,10.58 9.93,11.5C10.35,13.64 7.94,15.39 5.65,12.42C3.83,10.07 6.05,7.53 9.5,6.97C9.5,6.54 9.63,6.12 9.85,5.74C9.25,5.23 8.43,4.76 7.5,4.94C5.37,5.36 3.62,2.96 6.59,0.66M5,16H7A2,2 0 0,1 9,18V24H7V22H5V24H3V18A2,2 0 0,1 5,16M5,18V20H7V18H5M12.93,16H15L12.07,24H10L12.93,16M18,16H21V18H18V22H21V24H18A2,2 0 0,1 16,22V18A2,2 0 0,1 18,16Z",i3="M19,18.31V20A2,2 0 0,1 17,22H7A2,2 0 0,1 5,20V16.3C4.54,16.12 3.95,16 3,16A1,1 0 0,1 2,15A1,1 0 0,1 3,14C3.82,14 4.47,14.08 5,14.21V12.3C4.54,12.12 3.95,12 3,12A1,1 0 0,1 2,11A1,1 0 0,1 3,10C3.82,10 4.47,10.08 5,10.21V8.3C4.54,8.12 3.95,8 3,8A1,1 0 0,1 2,7A1,1 0 0,1 3,6C3.82,6 4.47,6.08 5,6.21V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V6.16C20.78,6.47 21.54,7.13 21.71,7.29C22.1,7.68 22.1,8.32 21.71,8.71C21.32,9.1 20.8,9.09 20.29,8.71V8.71C20.29,8.71 19.25,8 17,8C15.74,8 14.91,8.41 13.95,8.9C12.91,9.41 11.74,10 10,10C9.64,10 9.31,10 9,9.96V7.95C9.3,8 9.63,8 10,8C11.26,8 12.09,7.59 13.05,7.11C14.09,6.59 15.27,6 17,6V4H7V20H17V18C18.5,18 18.97,18.29 19,18.31M17,10C15.27,10 14.09,10.59 13.05,11.11C12.09,11.59 11.26,12 10,12C9.63,12 9.3,12 9,11.95V13.96C9.31,14 9.64,14 10,14C11.74,14 12.91,13.41 13.95,12.9C14.91,12.42 15.74,12 17,12C19.25,12 20.29,12.71 20.29,12.71V12.71C20.8,13.1 21.32,13.1 21.71,12.71C22.1,12.32 22.1,11.69 21.71,11.29C21.5,11.08 20.25,10 17,10M17,14C15.27,14 14.09,14.59 13.05,15.11C12.09,15.59 11.26,16 10,16C9.63,16 9.3,16 9,15.95V17.96C9.31,18 9.64,18 10,18C11.74,18 12.91,17.41 13.95,16.9C14.91,16.42 15.74,16 17,16C19.25,16 20.29,16.71 20.29,16.71V16.71C20.8,17.1 21.32,17.1 21.71,16.71C22.1,16.32 22.1,15.69 21.71,15.29C21.5,15.08 20.25,14 17,14Z";var m7="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";var u7="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16";var v7="M16,20H20V16H16M16,14H20V10H16M10,8H14V4H10M16,8H20V4H16M10,14H14V10H10M4,14H8V10H4M4,20H8V16H4M10,20H14V16H10M4,8H8V4H4V8Z";var x7="M13,9V15H16L12,19L8,15H11V9H8L12,5L16,9H13M4,2H20V4H4V2M4,20H20V22H4V20Z";var h7="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var f7="M6 14H9L5 18L1 14H4C4 11.3 5.7 6.6 11 6.1V8.1C7.6 8.6 6 11.9 6 14M20 14C20 11.3 18.3 6.6 13 6.1V8.1C16.4 8.7 18 11.9 18 14H15L19 18L23 14H20Z";var g7="M12,6V9L16,5L12,1V4A8,8 0 0,0 4,12C4,13.57 4.46,15.03 5.24,16.26L6.7,14.8C6.25,13.97 6,13 6,12A6,6 0 0,1 12,6M18.76,7.74L17.3,9.2C17.74,10.04 18,11 18,12A6,6 0 0,1 12,18V15L8,19L12,23V20A8,8 0 0,0 20,12C20,10.43 19.54,8.97 18.76,7.74Z";var _7="M9.5 18V9H8V18M12.75 18V9H11.25V18M16 18V9H14.5V18M17.03 6C18.11 6 19 6.88 19 8V19C19 20.13 18.11 21 17.03 21C17.03 21.58 16.56 22 16 22C15.5 22 15 21.58 15 21H9C9 21.58 8.5 22 8 22C7.44 22 6.97 21.58 6.97 21C5.89 21 5 20.13 5 19V8C5 6.88 5.89 6 6.97 6H9V3C9 2.42 9.46 2 10 2H14C14.54 2 15 2.42 15 3V6M10.5 3.5V6H13.5V3.5M17.03 19V8H6.97V19";var Z7="M16,20H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var S7="M10,21H14A2,2 0 0,1 12,23A2,2 0 0,1 10,21M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M17,11A5,5 0 0,0 12,6A5,5 0 0,0 7,11V18H17V11M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z";var y7="M12,18V6A6,6 0 0,1 18,12A6,6 0 0,1 12,18M20,15.31L23.31,12L20,8.69V4H15.31L12,0.69L8.69,4H4V8.69L0.69,12L4,15.31V20H8.69L12,23.31L15.31,20H20V15.31Z";var b7="M19.36,2.72L20.78,4.14L15.06,9.85C16.13,11.39 16.28,13.24 15.38,14.44L9.06,8.12C10.26,7.22 12.11,7.37 13.65,8.44L19.36,2.72M5.93,17.57C3.92,15.56 2.69,13.16 2.35,10.92L7.23,8.83L14.67,16.27L12.58,21.15C10.34,20.81 7.94,19.58 5.93,17.57Z";var w7="M7 11H9V13H7V11M21 5V19C21 20.11 20.11 21 19 21H5C3.89 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H6V1H8V3H16V1H18V3H19C20.11 3 21 3.9 21 5M5 7H19V5H5V7M19 19V9H5V19H19M15 13V11H17V13H15M11 13V11H13V13H11M7 15H9V17H7V15M15 17V15H17V17H15M11 17V15H13V17H11Z";var k7="M6,11L7,7H17L18,11M18.92,6C18.71,5.4 18.14,5 17.5,5H6.5C5.86,5 5.29,5.4 5.08,6L3,12V20A1,1 0 0,0 4,21H5A1,1 0 0,0 6,20V18H18V20A1,1 0 0,0 19,21H20A1,1 0 0,0 21,20V12L18.92,6M7,16H5V14H7V16M19,16H17V14H19V16M14,16H10V14H14V16Z",O7="M4,3V6H1V20H23V6H20V3H14V6H10V3H4M3,8H21V18H3V8M15,10V12H13V14H15V16H17V14H19V12H17V10H15M5,12V14H11V12H5Z";var E7="M12,3C7,3 3,7 3,12C3,17 7,21 12,21C17,21 21,17 21,12C21,7 17,3 12,3M12,19C8.1,19 5,15.9 5,12C5,8.1 8.1,5 12,5C15.9,5 19,8.1 19,12C19,15.9 15.9,19 12,19M20.5,20.5C22.7,18.3 24,15.3 24,12C24,8.7 22.7,5.7 20.5,3.5L19.4,4.6C21.3,6.5 22.5,9.1 22.5,12C22.5,14.9 21.3,17.5 19.4,19.4L20.5,20.5M4.6,19.4C2.7,17.5 1.5,14.9 1.5,12C1.5,9.1 2.7,6.5 4.6,4.6L3.5,3.5C1.3,5.7 0,8.7 0,12C0,15.3 1.3,18.3 3.5,20.5L4.6,19.4M9.5,7V17H11.5V13H13.5A2,2 0 0,0 15.5,11V9A2,2 0 0,0 13.5,7H9.5M11.5,9H13.5V11H11.5V9Z";var $7="M23 8C23 4.13 19.87 1 16 1C12.47 1 9.57 3.61 9.08 7H4.5C3.84 7 3.28 7.42 3.08 8L1 14V22C1 22.55 1.45 23 2 23H3C3.55 23 4 22.55 4 22V21H16V22C16 22.55 16.45 23 17 23H18C18.55 23 19 22.55 19 22V14.32C21.36 13.19 23 10.79 23 8M4.5 8.5H9.03C9.15 10.26 9.92 11.84 11.11 13H3L4.5 8.5M4.5 18C3.67 18 3 17.33 3 16.5S3.67 15 4.5 15 6 15.67 6 16.5 5.33 18 4.5 18M15.5 18C14.67 18 14 17.33 14 16.5S14.67 15 15.5 15 17 15.67 17 16.5 16.33 18 15.5 18M16 13C14.61 13 13.44 12.5 12.47 11.53C11.5 10.56 11 9.39 11 8C11 6.64 11.5 5.46 12.47 4.5C13.44 3.5 14.61 3 16 3C17.36 3 18.54 3.5 19.5 4.5C20.5 5.46 21 6.64 21 8C21 9.39 20.5 10.56 19.5 11.53C18.54 12.5 17.36 13 16 13M16.5 8.25L19.36 9.94L18.61 11.16L15 9V4H16.5V8.25Z";var T7="M6.5 5C5.84 5 5.28 5.42 5.08 6L3 12V20A1 1 0 0 0 4 21H5A1 1 0 0 0 6 20V19H11.3A7 7 0 0 1 11 17A7 7 0 0 1 14.41 11H5L6.5 6.5H17.5L18.68 10.03A7 7 0 0 1 20.47 10.46L18.92 6C18.72 5.42 18.16 5 17.5 5H6.5M17 12C16.87 12 16.76 12.09 16.74 12.21L16.55 13.53C16.25 13.66 15.96 13.82 15.7 14L14.46 13.5C14.35 13.5 14.22 13.5 14.15 13.63L13.15 15.36C13.09 15.47 13.11 15.6 13.21 15.68L14.27 16.5C14.25 16.67 14.24 16.83 14.24 17C14.24 17.17 14.25 17.33 14.27 17.5L13.21 18.32C13.12 18.4 13.09 18.53 13.15 18.64L14.15 20.37C14.21 20.5 14.34 20.5 14.46 20.5L15.7 20C15.96 20.18 16.24 20.35 16.55 20.47L16.74 21.79C16.76 21.91 16.86 22 17 22H19C19.11 22 19.22 21.91 19.24 21.79L19.43 20.47C19.73 20.34 20 20.18 20.27 20L21.5 20.5C21.63 20.5 21.76 20.5 21.83 20.37L22.83 18.64C22.89 18.53 22.86 18.4 22.77 18.32L21.7 17.5C21.72 17.33 21.74 17.17 21.74 17C21.74 16.83 21.73 16.67 21.7 16.5L22.76 15.68C22.85 15.6 22.88 15.47 22.82 15.36L21.82 13.63C21.76 13.5 21.63 13.5 21.5 13.5L20.27 14C20 13.82 19.73 13.65 19.42 13.53L19.23 12.21C19.22 12.09 19.11 12 19 12H17M6.5 13A1.5 1.5 0 0 1 8 14.5A1.5 1.5 0 0 1 6.5 16A1.5 1.5 0 0 1 5 14.5A1.5 1.5 0 0 1 6.5 13M18 15.5C18.83 15.5 19.5 16.17 19.5 17C19.5 17.83 18.83 18.5 18 18.5C17.16 18.5 16.5 17.83 16.5 17C16.5 16.17 17.17 15.5 18 15.5Z",R7="M5,14H19L17.5,9.5H6.5L5,14M17.5,19A1.5,1.5 0 0,0 19,17.5A1.5,1.5 0 0,0 17.5,16A1.5,1.5 0 0,0 16,17.5A1.5,1.5 0 0,0 17.5,19M6.5,19A1.5,1.5 0 0,0 8,17.5A1.5,1.5 0 0,0 6.5,16A1.5,1.5 0 0,0 5,17.5A1.5,1.5 0 0,0 6.5,19M18.92,9L21,15V23A1,1 0 0,1 20,24H19A1,1 0 0,1 18,23V22H6V23A1,1 0 0,1 5,24H4A1,1 0 0,1 3,23V15L5.08,9C5.28,8.42 5.85,8 6.5,8H17.5C18.15,8 18.72,8.42 18.92,9M12,0C14.12,0 16.15,0.86 17.65,2.35L16.23,3.77C15.11,2.65 13.58,2 12,2C10.42,2 8.89,2.65 7.77,3.77L6.36,2.35C7.85,0.86 9.88,0 12,0M12,4C13.06,4 14.07,4.44 14.82,5.18L13.4,6.6C13.03,6.23 12.53,6 12,6C11.5,6 10.97,6.23 10.6,6.6L9.18,5.18C9.93,4.44 10.94,4 12,4Z",N7="M16,6L15,6.75L17.5,10H13.5V8.5H12V10H3C1.89,10 1,10.89 1,12V15H3A3,3 0 0,0 6,18A3,3 0 0,0 9,15H15A3,3 0 0,0 18,18A3,3 0 0,0 21,15H23V12C23,10.89 22.11,10 21,10H19L16,6M6,13.5A1.5,1.5 0 0,1 7.5,15A1.5,1.5 0 0,1 6,16.5A1.5,1.5 0 0,1 4.5,15A1.5,1.5 0 0,1 6,13.5M18,13.5A1.5,1.5 0 0,1 19.5,15A1.5,1.5 0 0,1 18,16.5A1.5,1.5 0 0,1 16.5,15A1.5,1.5 0 0,1 18,13.5Z";var P7="M19,14H16V16H19V14M22,21H3V11L11,3H21A1,1 0 0,1 22,4V21M11.83,5L5.83,11H20V5H11.83Z";var B7="M3,6H16L19,10H21C22.11,10 23,10.89 23,12V15H21A3,3 0 0,1 18,18A3,3 0 0,1 15,15H9A3,3 0 0,1 6,18A3,3 0 0,1 3,15H1V8C1,6.89 1.89,6 3,6M2.5,7.5V10H10.5V7.5H2.5M12,7.5V10H17.14L15.25,7.5H12M6,13.5A1.5,1.5 0 0,0 4.5,15A1.5,1.5 0 0,0 6,16.5A1.5,1.5 0 0,0 7.5,15A1.5,1.5 0 0,0 6,13.5M18,13.5A1.5,1.5 0 0,0 16.5,15A1.5,1.5 0 0,0 18,16.5A1.5,1.5 0 0,0 19.5,15A1.5,1.5 0 0,0 18,13.5Z";var z7="M13,4.8C9,4.8 9,19.2 13,19.2C17,19.2 22,16.5 22,12C22,7.5 17,4.8 13,4.8M13.1,17.2C12.7,16.8 12,15 12,12C12,9 12.7,7.2 13.1,6.8C16,6.9 20,8.7 20,12C20,15.3 16,17.1 13.1,17.2M2,5H9.5C9.3,5.4 9,5.8 8.9,6.4C8.8,6.6 8.8,6.8 8.7,7H2V5M8,11H2V9H8.2C8.1,9.6 8.1,10.3 8,11M8.7,17C8.9,17.8 9.2,18.4 9.6,19H2.1V17H8.7M8.2,15H2V13H8C8.1,13.7 8.1,14.4 8.2,15Z";var F7="M18 15C18 17.6 16.8 19.9 14.9 21.3L14.4 20.8L12.3 18.7L13.7 17.3L14.9 18.5C15.4 17.8 15.8 16.9 15.9 16H14V14H15.9C15.7 13.1 15.4 12.3 14.9 11.5L13.7 12.7L12.3 11.3L13.5 10.1C12.8 9.6 11.9 9.2 11 9.1V11H9V9.1C8.1 9.3 7.3 9.6 6.5 10.1L9.5 13.1C9.7 13.1 9.8 13 10 13C11.11 13 12 13.9 12 15S11.11 17 10 17 8 16.11 8 15C8 14.8 8 14.7 8.1 14.5L5.1 11.5C4.6 12.2 4.2 13.1 4.1 14H6V16H4.1C4.3 16.9 4.6 17.7 5.1 18.5L6.3 17.3L7.7 18.7L5.1 21.3C3.2 19.9 2 17.6 2 15C2 10.58 5.58 7 10 7S18 10.58 18 15M23 5C23 3.34 21.66 2 20 2S17 3.34 17 5C17 6.3 17.84 7.4 19 7.82V11H21V7.82C22.16 7.4 23 6.3 23 5M20 6C19.45 6 19 5.55 19 5S19.45 4 20 4 21 4.45 21 5 20.55 6 20 6Z";var D7="M16,10L15.8,11H13.5A0.5,0.5 0 0,0 13,11.5A0.5,0.5 0 0,0 13.5,12H15.6L14.6,17H12.5A0.5,0.5 0 0,0 12,17.5A0.5,0.5 0 0,0 12.5,18H14.4L14,20A2,2 0 0,1 12,22A2,2 0 0,1 10,20L9,15H10.5A0.5,0.5 0 0,0 11,14.5A0.5,0.5 0 0,0 10.5,14H8.8L8,10C8,8.8 8.93,7.77 10.29,7.29L8.9,5.28C8.59,4.82 8.7,4.2 9.16,3.89C9.61,3.57 10.23,3.69 10.55,4.14L11,4.8V3A1,1 0 0,1 12,2A1,1 0 0,1 13,3V5.28L14.5,3.54C14.83,3.12 15.47,3.07 15.89,3.43C16.31,3.78 16.36,4.41 16,4.84L13.87,7.35C15.14,7.85 16,8.85 16,10Z";var I7="M1,10V12A9,9 0 0,1 10,21H12C12,14.92 7.07,10 1,10M1,14V16A5,5 0 0,1 6,21H8A7,7 0 0,0 1,14M1,18V21H4A3,3 0 0,0 1,18M21,3H3C1.89,3 1,3.89 1,5V8H3V5H21V19H14V21H21A2,2 0 0,0 23,19V5C23,3.89 22.1,3 21,3Z";var W7="M21,3H3C1.89,3 1,3.89 1,5V8H3V5H21V19H14V21H21A2,2 0 0,0 23,19V5C23,3.89 22.1,3 21,3M1,10V12A9,9 0 0,1 10,21H12C12,14.92 7.07,10 1,10M19,7H5V8.63C8.96,9.91 12.09,13.04 13.37,17H19M1,14V16A5,5 0 0,1 6,21H8A7,7 0 0,0 1,14M1,18V21H4A3,3 0 0,0 1,18Z";var U7="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z";var G7="M12.5,1.5C10.73,1.5 9.17,2.67 8.67,4.37C8.14,4.13 7.58,4 7,4A4,4 0 0,0 3,8C3,9.82 4.24,11.41 6,11.87V19H19V11.87C20.76,11.41 22,9.82 22,8A4,4 0 0,0 18,4C17.42,4 16.86,4.13 16.33,4.37C15.83,2.67 14.27,1.5 12.5,1.5M12,10.5H13V17.5H12V10.5M9,12.5H10V17.5H9V12.5M15,12.5H16V17.5H15V12.5M6,20V21A1,1 0 0,0 7,22H18A1,1 0 0,0 19,21V20H6Z";var j7="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";var K7="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var Q7="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var Y7="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z";var q7="M12,8A4,4 0 0,0 8,12A4,4 0 0,0 12,16A4,4 0 0,0 16,12A4,4 0 0,0 12,8Z";var X7="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var J7="M6,7H18A5,5 0 0,1 23,12A5,5 0 0,1 18,17C16.36,17 14.91,16.21 14,15H10C9.09,16.21 7.64,17 6,17A5,5 0 0,1 1,12A5,5 0 0,1 6,7M19.75,9.5A1.25,1.25 0 0,0 18.5,10.75A1.25,1.25 0 0,0 19.75,12A1.25,1.25 0 0,0 21,10.75A1.25,1.25 0 0,0 19.75,9.5M17.25,12A1.25,1.25 0 0,0 16,13.25A1.25,1.25 0 0,0 17.25,14.5A1.25,1.25 0 0,0 18.5,13.25A1.25,1.25 0 0,0 17.25,12M5,9V11H3V13H5V15H7V13H9V11H7V9H5Z";var e4="M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z";var C4="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L6.04,7.5L12,10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z";var t4="M18.32,8H5.67L5.23,4H18.77M12,19A3,3 0 0,1 9,16C9,14 12,10.6 12,10.6C12,10.6 15,14 15,16A3,3 0 0,1 12,19M3,2L5,20.23C5.13,21.23 5.97,22 7,22H17C18,22 18.87,21.23 19,20.23L21,2H3Z";var H4="M12,1.5A2.5,2.5 0 0,1 14.5,4A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 9.5,4A2.5,2.5 0 0,1 12,1.5M15.87,5C18,5 20,7 20,9C22.7,9 22.7,13 20,13H4C1.3,13 1.3,9 4,9C4,7 6,5 8.13,5C8.57,6.73 10.14,8 12,8C13.86,8 15.43,6.73 15.87,5M5,15H8L9,22H7L5,15M10,15H14L13,22H11L10,15M16,15H19L17,22H15L16,15Z";var V4="M18,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V4A2,2 0 0,0 18,2M10,4A1,1 0 0,1 11,5A1,1 0 0,1 10,6A1,1 0 0,1 9,5A1,1 0 0,1 10,4M7,4A1,1 0 0,1 8,5A1,1 0 0,1 7,6A1,1 0 0,1 6,5A1,1 0 0,1 7,4M18,20H6V8H18V20M14.67,15.33C14.69,16.03 14.41,16.71 13.91,17.21C12.86,18.26 11.15,18.27 10.09,17.21C9.59,16.71 9.31,16.03 9.33,15.33C9.4,14.62 9.63,13.94 10,13.33C10.37,12.5 10.81,11.73 11.33,11L12,10C13.79,12.59 14.67,14.36 14.67,15.33";var r4="M16,11H18V13H16V11M12,3H19C20.11,3 21,3.89 21,5V19H22V21H2V19H10V5C10,3.89 10.89,3 12,3M12,5V19H19V5H12Z";var L4="M12,3C10.89,3 10,3.89 10,5H3V19H2V21H22V19H21V5C21,3.89 20.11,3 19,3H12M12,5H19V19H12V5M5,11H7V13H5V11Z";var i4="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var a4="M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7.03 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14A2,2 0 0,0 15,12H14V5A2,2 0 0,0 12,3H6A2,2 0 0,0 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M8,18V13.5H6L10,6V11H12L8,18Z";var o4="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var n4="M13,6V18L21.5,12M4,18L12.5,12L4,6V18Z";var M4="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var s4="M12,20L12.76,17C9.5,16.79 6.59,15.4 5.75,13.58C5.66,14.06 5.53,14.5 5.33,14.83C4.67,16 3.33,16 2,16C3.1,16 3.5,14.43 3.5,12.5C3.5,10.57 3.1,9 2,9C3.33,9 4.67,9 5.33,10.17C5.53,10.5 5.66,10.94 5.75,11.42C6.4,10 8.32,8.85 10.66,8.32L9,5C11,5 13,5 14.33,5.67C15.46,6.23 16.11,7.27 16.69,8.38C19.61,9.08 22,10.66 22,12.5C22,14.38 19.5,16 16.5,16.66C15.67,17.76 14.86,18.78 14.17,19.33C13.33,20 12.67,20 12,20M17,11A1,1 0 0,0 16,12A1,1 0 0,0 17,13A1,1 0 0,0 18,12A1,1 0 0,0 17,11Z";var l4="M7,2V13H10V22L17,10H13L17,2H7Z";var d4="M15 21H17V19H15M19 9H21V7H19M3 5V19C3 20.1 3.9 21 5 21H9V19H5V5H9V3H5C3.9 3 3 3.9 3 5M19 3V5H21C21 3.9 20.1 3 19 3M11 23H13V1H11M19 17H21V15H19M15 5H17V3H15M19 13H21V11H19M19 21C20.1 21 21 20.1 21 19H19Z";var p4="M20.16 12.73C22.93 9.96 22.57 5.26 19.09 3C17.08 1.67 14.39 1.66 12.36 2.97C10.6 4.1 9.63 5.86 9.46 7.68C9.33 9 8.83 10.23 7.91 11.15L7.88 11.18C6.72 12.34 6.72 14.11 7.81 15.19L8.8 16.18C9.89 17.27 11.66 17.27 12.75 16.18C13.72 15.21 15 14.68 16.39 14.53C17.76 14.38 19.1 13.78 20.16 12.73M6.26 19.86C6.53 20.42 6.44 21.1 5.97 21.56C5.39 22.15 4.44 22.15 3.85 21.56C3.58 21.29 3.44 20.94 3.42 20.58C3.06 20.56 2.71 20.42 2.44 20.15C1.85 19.56 1.85 18.61 2.44 18.03C2.9 17.57 3.59 17.47 4.14 17.74L6.62 15.31C6.76 15.5 6.92 15.72 7.1 15.9L8.09 16.89C8.3 17.09 8.5 17.26 8.76 17.41L6.26 19.86Z";var c4="M11.9 2C8 2 4.9 5.4 5 9.3C5.1 11.9 6.6 14.1 8.7 15.2C10.1 15.9 11 17.3 11 18.8V19C11 20.7 12.3 22 14 22C18 22 19 17 19 9C19 9 19 2 11.9 2M14 20C13.4 20 13 19.6 13 19V18.8C13 16.6 11.7 14.5 9.7 13.4C8.1 12.6 7.1 11 7 9.2C7 7.9 7.5 6.5 8.4 5.5C9.3 4.5 10.6 4 11.8 4C16.7 4 17 8.2 17 9C17 18.9 15.3 20 14 20M15.8 7.6L8.3 10.3C8.1 10 8 9.6 8 9.1C8 8.4 8.2 7.8 8.5 7.1L13.7 5.2C14.9 5.8 15.5 6.7 15.8 7.6M12.9 15.1L15.7 14.1C15.6 15.6 15.3 16.7 15.1 17.4L13.8 17.9C13.8 16.9 13.5 16 12.9 15.1M16 9.2C16 10.4 16 11.5 15.9 12.4L11.9 13.9C11.4 13.4 10.8 12.9 10.1 12.6C9.7 12.4 9.3 12.1 9 11.8L16 9.2Z";var A4="M22,18A4,4 0 0,1 18,22H15A4,4 0 0,1 11,18V16H17.79L20.55,11.23L22.11,12.13L19.87,16H22V18M9,22H2C2,19 2,16 2.33,12.83C2.6,10.3 3.08,7.66 3.6,5H3V3H4L7,3H8V5H7.4C7.92,7.66 8.4,10.3 8.67,12.83C9,16 9,19 9,22Z";var m4="M18 11V6H15V4H12V2H8V5H6V11H5L7 22H17L19 11H18M15.86 11C15.7 11.61 15.4 12.16 15 12.62V8.62L17 9.62V11H15.86M17 7V8.5L15 7.5V7H17M12 5H14V8.5L12 9.5V5M12 10.62L14 9.62V13.45C13.41 13.8 12.73 14 12 14V10.62M11 13.86C10.21 13.65 9.5 13.22 9 12.62V9.62L11 8.62V13.86M9 3H11V7.5L10 8V5H9V3M7 6H9V8.5L8 9V11H7V6Z";var u4="M9,21V22H7V21A2,2 0 0,1 5,19V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V19A2,2 0 0,1 17,21V22H15V21H9M7,4V9H17V4H7M7,19H17V11H7V19M8,12H10V15H8V12M8,6H10V8H8V6Z";var v4="M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M12,10H6V5H12M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14C17,12.89 16.1,12 15,12H14V5C14,3.89 13.1,3 12,3H6C4.89,3 4,3.89 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23Z";var x4="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12C20,14.4 19,16.5 17.3,18C15.9,16.7 14,16 12,16C10,16 8.2,16.7 6.7,18C5,16.5 4,14.4 4,12A8,8 0 0,1 12,4M14,5.89C13.62,5.9 13.26,6.15 13.1,6.54L11.81,9.77L11.71,10C11,10.13 10.41,10.6 10.14,11.26C9.73,12.29 10.23,13.45 11.26,13.86C12.29,14.27 13.45,13.77 13.86,12.74C14.12,12.08 14,11.32 13.57,10.76L13.67,10.5L14.96,7.29L14.97,7.26C15.17,6.75 14.92,6.17 14.41,5.96C14.28,5.91 14.15,5.89 14,5.89M10,6A1,1 0 0,0 9,7A1,1 0 0,0 10,8A1,1 0 0,0 11,7A1,1 0 0,0 10,6M7,9A1,1 0 0,0 6,10A1,1 0 0,0 7,11A1,1 0 0,0 8,10A1,1 0 0,0 7,9M17,9A1,1 0 0,0 16,10A1,1 0 0,0 17,11A1,1 0 0,0 18,10A1,1 0 0,0 17,9Z";var a3="M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M11,5A4,4 0 0,1 15,9C15,10.5 14.2,11.77 13,12.46V11.24C13.61,10.69 14,9.89 14,9A3,3 0 0,0 11,6A3,3 0 0,0 8,9C8,9.89 8.39,10.69 9,11.24V12.46C7.8,11.77 7,10.5 7,9A4,4 0 0,1 11,5Z";var h4="M15.5,21.27L14.66,21.18C13.9,21.11 13.25,20.6 13,19.87C12.47,17.91 12.47,15.83 13,13.87C15.32,13.4 17,11.37 17,9C17,7 15,2 15,2H9C9,2 7,7 7,9C7,11.38 8.67,13.42 11,13.9C11.53,15.86 11.53,17.94 11,19.9C10.76,20.62 10.12,21.13 9.37,21.21L8.5,21.3C8.5,21.3 8,21.28 8,22H16C16,21.28 15.5,21.27 15.5,21.27M9.44,7L10.44,4H13.56L14.56,7H9.44Z";var f4="M10,12A2,2 0 0,0 8,14A2,2 0 0,0 10,16A2,2 0 0,0 12,14A2,2 0 0,0 10,12M6,8A2,2 0 0,0 4,10A2,2 0 0,0 6,12A2,2 0 0,0 8,10A2,2 0 0,0 6,8M6,16A2,2 0 0,0 4,18A2,2 0 0,0 6,20A2,2 0 0,0 8,18A2,2 0 0,0 6,16M18,8A2,2 0 0,0 20,6A2,2 0 0,0 18,4A2,2 0 0,0 16,6A2,2 0 0,0 18,8M14,16A2,2 0 0,0 12,18A2,2 0 0,0 14,20A2,2 0 0,0 16,18A2,2 0 0,0 14,16M18,12A2,2 0 0,0 16,14A2,2 0 0,0 18,16A2,2 0 0,0 20,14A2,2 0 0,0 18,12M14,8A2,2 0 0,0 12,10A2,2 0 0,0 14,12A2,2 0 0,0 16,10A2,2 0 0,0 14,8M10,4A2,2 0 0,0 8,6A2,2 0 0,0 10,8A2,2 0 0,0 12,6A2,2 0 0,0 10,4Z";var g4="M8.06,2C7.88,3.17 8.17,4.16 8.95,4.97C9.45,5.47 9.61,6.14 9.42,7H10.41C10.53,6.45 10.55,6 10.45,5.55C10.36,5.13 10.05,4.63 9.5,4.03C9.05,3.47 8.89,2.8 9.05,2H8.06M10.55,2C10.36,3.17 10.66,4.16 11.44,4.97C11.94,5.47 12.09,6.14 11.91,7H12.89C13,6.45 13.03,6 12.94,5.55C12.84,5.13 12.53,4.63 12,4.03C11.53,3.47 11.38,2.8 11.53,2H10.55M13.08,2C12.89,3.17 13.19,4.16 13.97,4.97C14.47,5.47 14.61,6.14 14.39,7H15.42C15.55,6.45 15.56,6 15.47,5.55C15.38,5.13 15.06,4.63 14.53,4.03C14.06,3.47 13.91,2.8 14.06,2H13.08M5,8C5,9.42 5.39,10.7 6.14,11.84C6.87,12.96 7.91,13.85 9.14,14.39L5.16,20.44C5.06,20.56 5,20.75 5,21C5,21.41 5.16,21.69 5.44,21.84C5.56,21.94 5.75,22 6,22C6.41,22 6.69,21.84 6.84,21.56L7.83,19.97H14.2C14.41,20.55 14.79,21.05 15.28,21.42C15.78,21.8 16.36,22 17,22C17.83,22 18.53,21.69 19.13,21.09C19.72,20.5 20,19.8 20,19C20,18.17 19.72,17.47 19.13,16.88C18.53,16.28 17.83,16 17,16C16.36,16 15.78,16.17 15.28,16.55C14.78,16.92 14.42,17.41 14.2,18H9.14L11.11,14.95C11.27,15 11.56,15 12,15C12.44,15 12.73,15 12.89,14.95L13.88,16.5C14.29,15.96 14.84,15.54 15.47,15.28L14.91,14.39C16.03,13.89 17,13 17.79,11.77C18.59,10.5 19,9.27 19,8H5M17,18C17.3,18 17.53,18.09 17.72,18.28C17.91,18.47 18,18.72 18,19C18,19.27 17.91,19.5 17.72,19.71C17.54,19.91 17.28,20 17,20C16.74,20 16.5,19.91 16.29,19.71C16.09,19.5 16,19.26 16,19C16,18.7 16.09,18.47 16.29,18.28C16.5,18.09 16.73,18 17,18Z";var o3="M8.5 4.5L5.4 9.5L8.5 14.7L5.2 20.5L3.4 19.6L6.1 14.7L3 9.5L6.7 3.6L8.5 4.5M14.7 4.4L11.6 9.5L14.7 14.5L11.4 20.3L9.6 19.4L12.3 14.5L9.2 9.5L12.9 3.5L14.7 4.4M21 4.4L17.9 9.5L21 14.5L17.7 20.3L15.9 19.4L18.6 14.5L15.5 9.5L19.2 3.5L21 4.4";var _4="M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3";var Z4="M24 13L20 17V14H11V12H20V9L24 13M4 20V12H1L11 3L18 9.3V10H15.79L11 5.69L6 10.19V18H16V16H18V20H4Z";var S4="M15 13L11 17V14H2V12H11V9L15 13M5 20V16H7V18H17V10.19L12 5.69L7.21 10H4.22L12 3L22 12H19V20H5Z";var y4="M12 5.69L17 10.19V18H15V12H9V18H7V10.19L12 5.69M12 3L2 12H5V20H11V14H13V20H19V12H22";var b4="M19 8C20.11 8 21 8.9 21 10V16.76C21.61 17.31 22 18.11 22 19C22 20.66 20.66 22 19 22C17.34 22 16 20.66 16 19C16 18.11 16.39 17.31 17 16.76V10C17 8.9 17.9 8 19 8M19 9C18.45 9 18 9.45 18 10V11H20V10C20 9.45 19.55 9 19 9M12 5.69L7 10.19V18H14.1L14 19L14.1 20H5V12H2L12 3L16.4 6.96C15.89 7.4 15.5 7.97 15.25 8.61L12 5.69Z";var w4="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";var k4="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z";var O4="M20.84 22.73L15.14 17.03C13.26 18.79 10.92 20 8 20C7.64 20 7.14 19.87 6.66 19.7L5.71 22L3.82 21.34C5.15 18.03 6.5 14.32 9.66 11.55L8.77 10.66C6.76 12.03 4.86 14.1 3.75 17.25C3.75 17.25 2 15.5 2 13.5C2 12 3.12 9.32 5.72 7.61L1.11 3L2.39 1.73C2.39 1.73 16.39 15.74 16.39 15.74L22.11 21.46L20.84 22.73M17 8C15.35 8.37 13.93 8.88 12.7 9.5L17.5 14.29C20.87 9.35 22 3 22 3C21.03 4.95 14.35 5.24 9.38 6.18L12.15 8.95C14.81 8 17 8 17 8Z";var E4="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z";var n3="M11 15H6L13 1V9H18L11 23V15Z";var $4="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z";var T4="M18 1C15.24 1 13 3.24 13 6V8H4C2.9 8 2 8.89 2 10V20C2 21.11 2.9 22 4 22H16C17.11 22 18 21.11 18 20V10C18 8.9 17.11 8 16 8H15V6C15 4.34 16.34 3 18 3C19.66 3 21 4.34 21 6V8H23V6C23 3.24 20.76 1 18 1M10 13C11.1 13 12 13.89 12 15C12 16.11 11.11 17 10 17C8.9 17 8 16.11 8 15C8 13.9 8.9 13 10 13Z";var R4="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z";var N4="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var P4="M5,7A2,2 0 0,0 3,9V15A2,2 0 0,0 5,17H8V15H5V9H8V7H5M11,7A2,2 0 0,0 9,9V15A2,2 0 0,0 11,17H13A2,2 0 0,0 15,15V9A2,2 0 0,0 13,7H11M11,9H13V15H11V9M16,10.5V12H19V13.5H17.5A1.5,1.5 0 0,0 16,15V18H20.5V16.5H17.5V15H19A1.5,1.5 0 0,0 20.5,13.5V12A1.5,1.5 0 0,0 19,10.5H16Z";var B4="M20.84 2.18L16.91 2.96L19.65 6.5L21.62 6.1L20.84 2.18M13.97 3.54L12 3.93L14.75 7.46L16.71 7.07L13.97 3.54M9.07 4.5L7.1 4.91L9.85 8.44L11.81 8.05L9.07 4.5M4.16 5.5L3.18 5.69C2.1 5.9 1.39 6.96 1.61 8.04L2 10L6.9 9.03L4.16 5.5M20 12V20H4V12H20M22 10H2V20C2 21.11 2.9 22 4 22H20C21.11 22 22 21.11 22 20V10Z";var z4="M21,3V15.5A3.5,3.5 0 0,1 17.5,19A3.5,3.5 0 0,1 14,15.5A3.5,3.5 0 0,1 17.5,12C18.04,12 18.55,12.12 19,12.34V6.47L9,8.6V17.5A3.5,3.5 0 0,1 5.5,21A3.5,3.5 0 0,1 2,17.5A3.5,3.5 0 0,1 5.5,14C6.04,14 6.55,14.12 7,14.34V6L21,3Z";var F4="M8 18C6.67 18 5.79 18.79 5.29 19.29S4.67 20 4 20 3.21 19.79 2.71 19.29C2.35 18.93 1.79 18.42 1 18.16V20.41C1.09 20.5 1.18 20.59 1.29 20.71C1.79 21.21 2.67 22 4 22S6.21 21.21 6.71 20.71 7.33 20 8 20 8.79 20.21 9.29 20.71C9.73 21.14 10.44 21.8 11.5 21.96C11.66 22 11.83 22 12 22C13.33 22 14.21 21.21 14.71 20.71S15.33 20 16 20 16.79 20.21 17.29 20.71 18.67 22 20 22 22.21 21.21 22.71 20.71C22.82 20.59 22.91 20.5 23 20.41V18.16C22.21 18.42 21.65 18.93 21.29 19.29C20.79 19.79 20.67 20 20 20S19.21 19.79 18.71 19.29 17.33 18 16 18 13.79 18.79 13.29 19.29 12.67 20 12 20C11.78 20 11.63 19.97 11.5 19.92C11.22 19.82 11.05 19.63 10.71 19.29C10.21 18.79 9.33 18 8 18M22 10.5C22 10.5 24 12.67 24 14C24 15.1 23.1 16 22 16S20 15.1 20 14C20 12.67 22 10.5 22 10.5M22.5 7.13L19.24 5.24L12.73 9C12.39 8.4 11.74 8 11 8H9V6H10C10.55 6 11 5.55 11 5S10.55 4 10 4H6C5.45 4 5 4.45 5 5S5.45 6 6 6H7V8H5C3.9 8 3 8.9 3 10V13C3 14.1 3.9 15 5 15H14C14.75 15 15.41 14.58 15.75 13.97L19.4 7.65L21.5 8.86C22 9.14 22.59 8.97 22.87 8.5C23.14 8 23 7.4 22.5 7.13M14 13H5V10H11.69L12.6 11.43L16.06 9.43L14 13M3.5 6.92L1.79 8.62A1 1 0 0 1 .38 7.21L2.09 5.5A1 1 0 0 1 3.5 5.5C3.89 5.89 3.89 6.5 3.5 6.92Z";var D4="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z";var I4="M14.53 1.45L13.45 2.53L15.05 4.13C15.27 4.38 15.38 4.67 15.38 5S15.27 5.64 15.05 5.86L11.5 9.47L12.5 10.55L16.13 6.94C16.66 6.35 16.92 5.7 16.92 5C16.92 4.3 16.66 3.64 16.13 3.05L14.53 1.45M10.55 3.47L9.47 4.55L10.08 5.11C10.3 5.33 10.41 5.63 10.41 6S10.3 6.67 10.08 6.89L9.47 7.45L10.55 8.53L11.11 7.92C11.64 7.33 11.91 6.69 11.91 6C11.91 5.28 11.64 4.63 11.11 4.03L10.55 3.47M21 5.06C20.31 5.06 19.67 5.33 19.08 5.86L13.45 11.5L14.53 12.5L20.11 6.94C20.36 6.69 20.66 6.56 21 6.56S21.64 6.69 21.89 6.94L22.5 7.55L23.53 6.47L22.97 5.86C22.38 5.33 21.72 5.06 21 5.06M7 8L2 22L16 17L7 8M19 11.06C18.3 11.06 17.66 11.33 17.06 11.86L15.47 13.45L16.55 14.53L18.14 12.94C18.39 12.69 18.67 12.56 19 12.56C19.33 12.56 19.63 12.69 19.88 12.94L21.5 14.53L22.55 13.5L20.95 11.86C20.36 11.33 19.7 11.06 19 11.06Z";var W4="M14,19H18V5H14M6,19H10V5H6V19Z";var U4="M8,5.14V19.14L19,12.14L8,5.14Z";var G4="M17,18.25V21.5H7V18.25C7,16.87 9.24,15.75 12,15.75C14.76,15.75 17,16.87 17,18.25M12,5.5A6.5,6.5 0 0,1 18.5,12C18.5,13.25 18.15,14.42 17.54,15.41L16,14.04C16.32,13.43 16.5,12.73 16.5,12C16.5,9.5 14.5,7.5 12,7.5C9.5,7.5 7.5,9.5 7.5,12C7.5,12.73 7.68,13.43 8,14.04L6.46,15.41C5.85,14.42 5.5,13.25 5.5,12A6.5,6.5 0 0,1 12,5.5M12,1.5A10.5,10.5 0 0,1 22.5,12C22.5,14.28 21.77,16.39 20.54,18.11L19.04,16.76C19.96,15.4 20.5,13.76 20.5,12A8.5,8.5 0 0,0 12,3.5A8.5,8.5 0 0,0 3.5,12C3.5,13.76 4.04,15.4 4.96,16.76L3.46,18.11C2.23,16.39 1.5,14.28 1.5,12A10.5,10.5 0 0,1 12,1.5M12,9.5A2.5,2.5 0 0,1 14.5,12A2.5,2.5 0 0,1 12,14.5A2.5,2.5 0 0,1 9.5,12A2.5,2.5 0 0,1 12,9.5Z";var j4="M14.6 9L18 3.1L19.7 4.1L16.9 9H14.6M14 10H3V12H5V19C5 20.1 5.9 21 7 21H17C18.1 21 19 20.1 19 19V12H21V10H14Z";var K4="M19 19C19 20.11 18.11 21 17 21H7C5.9 21 5 20.11 5 19V12H3V10H21V12H19M8 1.5C6.15 1.5 4.65 3 4.65 4.85C4.65 6.7 6.15 8.2 8 8.2H9.53C9.92 8.2 10.29 8.3 10.61 8.5H12.63C12.05 7.45 10.86 6.75 9.53 6.75H8C7 6.75 6.15 5.77 6.15 4.75C6.15 3.73 7 3 8 3M12.85 2C12.85 3 12 3.85 11 3.85V5.35C12.92 5.35 14.5 6.7 14.89 8.5H16.42C16.12 6.67 14.96 5.15 13.35 4.38C13.97 3.77 14.35 2.93 14.35 2Z";var Q4="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var Y4="M18.73,18C15.4,21.69 9.71,22 6,18.64C2.33,15.31 2.04,9.62 5.37,5.93C6.9,4.25 9,3.2 11.27,3C7.96,6.7 8.27,12.39 12,15.71C13.63,17.19 15.78,18 18,18C18.25,18 18.5,18 18.73,18Z";var q4="M16,6C14.87,6 13.77,6.35 12.84,7H4C2.89,7 2,7.89 2,9V15C2,16.11 2.89,17 4,17H5V18A1,1 0 0,0 6,19H8A1,1 0 0,0 9,18V17H15V18A1,1 0 0,0 16,19H18A1,1 0 0,0 19,18V17H20C21.11,17 22,16.11 22,15V9C22,7.89 21.11,7 20,7H19.15C18.23,6.35 17.13,6 16,6M16,7.5A3.5,3.5 0 0,1 19.5,11A3.5,3.5 0 0,1 16,14.5A3.5,3.5 0 0,1 12.5,11A3.5,3.5 0 0,1 16,7.5M4,9H8V10H4V9M16,9A2,2 0 0,0 14,11A2,2 0 0,0 16,13A2,2 0 0,0 18,11A2,2 0 0,0 16,9M4,11H8V12H4V11M4,13H8V14H4V13Z";var X4="M7.95,3L6.53,5.19L7.95,7.4H7.94L5.95,10.5L4.22,9.6L5.64,7.39L4.22,5.19L6.22,2.09L7.95,3M13.95,2.89L12.53,5.1L13.95,7.3L13.94,7.31L11.95,10.4L10.22,9.5L11.64,7.3L10.22,5.1L12.22,2L13.95,2.89M20,2.89L18.56,5.1L20,7.3V7.31L18,10.4L16.25,9.5L17.67,7.3L16.25,5.1L18.25,2L20,2.89M2,22V14A2,2 0 0,1 4,12H20A2,2 0 0,1 22,14V22H20V20H4V22H2M6,14A1,1 0 0,0 5,15V17A1,1 0 0,0 6,18A1,1 0 0,0 7,17V15A1,1 0 0,0 6,14M10,14A1,1 0 0,0 9,15V17A1,1 0 0,0 10,18A1,1 0 0,0 11,17V15A1,1 0 0,0 10,14M14,14A1,1 0 0,0 13,15V17A1,1 0 0,0 14,18A1,1 0 0,0 15,17V15A1,1 0 0,0 14,14M18,14A1,1 0 0,0 17,15V17A1,1 0 0,0 18,18A1,1 0 0,0 19,17V15A1,1 0 0,0 18,14Z";var J4="M12,0C8.96,0 6.21,1.23 4.22,3.22L5.63,4.63C7.26,3 9.5,2 12,2C14.5,2 16.74,3 18.36,4.64L19.77,3.23C17.79,1.23 15.04,0 12,0M7.05,6.05L8.46,7.46C9.37,6.56 10.62,6 12,6C13.38,6 14.63,6.56 15.54,7.46L16.95,6.05C15.68,4.78 13.93,4 12,4C10.07,4 8.32,4.78 7.05,6.05M12,15A2,2 0 0,1 10,13A2,2 0 0,1 12,11A2,2 0 0,1 14,13A2,2 0 0,1 12,15M15,9H9A1,1 0 0,0 8,10V22A1,1 0 0,0 9,23H15A1,1 0 0,0 16,22V10A1,1 0 0,0 15,9Z";var e9="M12,4C14.1,4 16.1,4.8 17.6,6.3C20.7,9.4 20.7,14.5 17.6,17.6C15.8,19.5 13.3,20.2 10.9,19.9L11.4,17.9C13.1,18.1 14.9,17.5 16.2,16.2C18.5,13.9 18.5,10.1 16.2,7.7C15.1,6.6 13.5,6 12,6V10.6L7,5.6L12,0.6V4M6.3,17.6C3.7,15 3.3,11 5.1,7.9L6.6,9.4C5.5,11.6 5.9,14.4 7.8,16.2C8.3,16.7 8.9,17.1 9.6,17.4L9,19.4C8,19 7.1,18.4 6.3,17.6Z";var C9="M11.5,12L20,18V6M11,18V6L2.5,12L11,18Z";var t9="M18.1,4.8C18,4.3 17.6,4 17.1,4H13L13.2,7H10.8L11,4H6.8C6.3,4 5.9,4.4 5.8,4.8L3.1,18.8C3,19.4 3.5,20 4.1,20H10L10.3,15H13.7L14,20H19.8C20.4,20 20.9,19.4 20.8,18.8L18.1,4.8M10.4,13L10.6,9H13.2L13.4,13H10.4Z";var H9="M16.88 4L16.88 4L19.03 6.1L13.5 10.5L12.5 9.5L16.87 4L16.88 4M16.88 2C16.3 2 15.73 2.24 15.33 2.72L9.8 9.65L13.34 13.19L20.28 7.67C21.18 6.91 21.25 5.54 20.41 4.7L18.3 2.59C17.9 2.19 17.39 2 16.88 2M9.1 10.36L8.39 11.07C8 11.46 8 12.09 8.39 12.5L10.5 14.6C10.71 14.8 10.96 14.89 11.22 14.89S11.73 14.8 11.93 14.6L12.63 13.9L9.1 10.36M6 15C5.45 15 5 15.45 5 16C5 16.55 5.45 17 6 17C6.55 17 7 16.55 7 16C7 15.45 6.55 15 6 15M9 16C8.45 16 8 16.45 8 17S8.45 18 9 18C9.55 18 10 17.55 10 17S9.55 16 9 16M4 18C3.45 18 3 18.45 3 19S3.45 20 4 20C4.55 20 5 19.55 5 19S4.55 18 4 18M7 19C6.45 19 6 19.45 6 20S6.45 21 7 21C7.55 21 8 20.55 8 20S7.55 19 7 19Z";var M3="M10.6 9.6L9 15L7.4 9.6L2 8L7.4 6.4L9 1L10.6 6.4L16 8L10.6 9.6M17 14.2L21 12L18.8 16L21 20L17 17.8L13 20L15.2 16L13 12L17 14.2M10 16L8.3 19L10 22L7 20.3L4 22L5.7 19L4 16L7 17.7L10 16";var V9="M16,18H18V6H16M6,18L14.5,12L6,6V18Z";var r9="M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z";var L9="M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z",i9="M16.46,9.41L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L16.46,14.61M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44M19,13V7H21V13H19M19,17V15H21V17H19Z";var a9="M8 17.85C8 19.04 7.11 20 6 20S4 19.04 4 17.85C4 16.42 6 14 6 14S8 16.42 8 17.85M16.46 12V10.56L18.46 9.43L20.79 10.05L21.31 8.12L19.54 7.65L20 5.88L18.07 5.36L17.45 7.69L15.45 8.82L13 7.38V5.12L14.71 3.41L13.29 2L12 3.29L10.71 2L9.29 3.41L11 5.12V7.38L8.5 8.82L6.5 7.69L5.92 5.36L4 5.88L4.47 7.65L2.7 8.12L3.22 10.05L5.55 9.43L7.55 10.56V12H2V13H22V12H16.46M9.5 12V10.56L12 9.11L14.5 10.56V12H9.5M20 17.85C20 19.04 19.11 20 18 20S16 19.04 16 17.85C16 16.42 18 14 18 14S20 16.42 20 17.85M14 20.85C14 22.04 13.11 23 12 23S10 22.04 10 20.85C10 19.42 12 17 12 17S14 19.42 14 20.85Z";var o9="M14.25,12L16.27,11H23L22,9H18.03L20.42,5.83L19.43,3.83L15.37,9.2L13.35,10.21L13.75,8L17.83,2.62L15.64,2.22L12,7L8.4,2.2L6.2,2.6L10.26,8L10.66,10.21L8.82,9.29L8.66,9.21L4.6,3.8L3.6,5.8L6,9H2L1,11H7.77L9.75,12L7.73,13H1L2,15H5.97L3.58,18.17L4.57,20.17L8.63,14.8L10.65,13.79L10.25,16L6.17,21.38L8.36,21.79L12,17L15.6,21.8L17.8,21.4L13.74,16L13.34,13.79L15.34,14.79L19.4,20.2L20.4,18.2L18,15H22L23,13H16.23";var n9="M12,16A3,3 0 0,1 9,13C9,11.88 9.61,10.9 10.5,10.39L20.21,4.77L14.68,14.35C14.18,15.33 13.17,16 12,16M12,3C13.81,3 15.5,3.5 16.97,4.32L14.87,5.53C14,5.19 13,5 12,5A8,8 0 0,0 4,13C4,15.21 4.89,17.21 6.34,18.65H6.35C6.74,19.04 6.74,19.67 6.35,20.06C5.96,20.45 5.32,20.45 4.93,20.07V20.07C3.12,18.26 2,15.76 2,13A10,10 0 0,1 12,3M22,13C22,15.76 20.88,18.26 19.07,20.07V20.07C18.68,20.45 18.05,20.45 17.66,20.06C17.27,19.67 17.27,19.04 17.66,18.65V18.65C19.11,17.2 20,15.21 20,13C20,12 19.81,11 19.46,10.1L20.67,8C21.5,9.5 22,11.18 22,13Z";var M9="M16.72 10.43C14.68 8.39 14.5 4.66 14.5 4H13V6H9V4H7C7 2.9 7.9 2 9 2H16V3C16 3.08 16.04 7.63 17.78 9.37L16.72 10.43M17 2V4H18V2H17M15 12C13 10 13 7 13 7H9V9C9 10 9 10 8 11S7 13 7 13V20C7 21.1 7.9 22 9 22H13C14.1 22 15 21.1 15 20V12Z";var s9="M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z";var l9="M13,19.92C14.8,19.7 16.35,18.95 17.65,17.65C18.95,16.35 19.7,14.8 19.92,13H16.92C16.7,14 16.24,14.84 15.54,15.54C14.84,16.24 14,16.7 13,16.92V19.92M10,8H14L17,11H19.92C19.67,9.05 18.79,7.38 17.27,6C15.76,4.66 14,4 12,4C10,4 8.24,4.66 6.73,6C5.21,7.38 4.33,9.05 4.08,11H7L10,8M11,19.92V16.92C10,16.7 9.16,16.24 8.46,15.54C7.76,14.84 7.3,14 7.08,13H4.08C4.3,14.77 5.05,16.3 6.35,17.6C7.65,18.9 9.2,19.67 11,19.92M12,2C14.75,2 17.1,3 19.05,4.95C21,6.9 22,9.25 22,12C22,14.75 21,17.1 19.05,19.05C17.1,21 14.75,22 12,22C9.25,22 6.9,21 4.95,19.05C3,17.1 2,14.75 2,12C2,9.25 3,6.9 4.95,4.95C6.9,3 9.25,2 12,2Z";var d9="M18,18H6V6H18V18Z";var p9="M10 2L7.6 5.4C8.4 5.2 9.2 5 10 5S11.6 5.2 12.4 5.4L10 2M21 13.8V7C21 5.9 20.1 5 19 5S17 5.9 17 7V13.8C16.4 14.4 16 15.2 16 16C16 17.7 17.3 19 19 19S22 17.7 22 16C22 15.1 21.6 14.3 21 13.8M20 8H18V7C18 6.4 18.4 6 19 6S20 6.4 20 7V8M5.5 6.7L1.3 7L3.1 10.8C3.2 10 3.5 9.2 3.9 8.5C4.4 7.8 4.9 7.2 5.5 6.7M10 7C7.2 7 5 9.2 5 12S7.2 17 10 17 15 14.8 15 12 12.8 7 10 7M10 15C8.3 15 7 13.7 7 12S8.3 9 10 9 13 10.3 13 12 11.7 15 10 15M3.2 13.2L1.4 17L5.5 17.4C5 16.9 4.4 16.2 4 15.5C3.5 14.8 3.3 14 3.2 13.2M7.6 18.6L10 22L12.4 18.6C11.6 18.8 10.8 19 10 19C9.1 19 8.3 18.8 7.6 18.6Z";var c9="M22.08,11.04H20.08V4H13.05V2H11.04V4H4V11.04H2V13.05H4V20.08H11.04V22.08H13.05V20.08H20.08V13.05H22.08V11.04M18.07,18.07H13.05V16.06H11.04V18.07H6V13.05H8.03V11.04H6V6H11.04V8.03H13.05V6H18.07V11.04H16.06V13.05H18.07V18.07M13.05,12.05A1,1 0 0,1 12.05,13.05C11.5,13.05 11.04,12.6 11.04,12.05C11.04,11.5 11.5,11.04 12.05,11.04C12.6,11.04 13.05,11.5 13.05,12.05Z";var A9="M8.16,3L6.75,4.41L9.34,7H4C2.89,7 2,7.89 2,9V19C2,20.11 2.89,21 4,21H20C21.11,21 22,20.11 22,19V9C22,7.89 21.11,7 20,7H14.66L17.25,4.41L15.84,3L12,6.84L8.16,3M4,9H17V19H4V9M19.5,9A1,1 0 0,1 20.5,10A1,1 0 0,1 19.5,11A1,1 0 0,1 18.5,10A1,1 0 0,1 19.5,9M19.5,12A1,1 0 0,1 20.5,13A1,1 0 0,1 19.5,14A1,1 0 0,1 18.5,13A1,1 0 0,1 19.5,12Z";var m9="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";var u9="M19.47 3.47L13.47 9.47L10.53 10C10.22 10.03 9.94 10.18 9.72 10.4L2.81 17.31C1.74 18.38 1.74 20.12 2.81 21.2C3.88 22.27 5.62 22.27 6.7 21.2L13.61 14.29C13.83 14.07 14 13.79 14.03 13.5L14.54 10.54L20.54 4.54L22 2L19.47 3.47M11 14.38C10.24 14.38 9.62 13.76 9.62 13S10.24 11.62 11 11.62 12.38 12.24 12.38 13C12.37 13.76 11.76 14.38 11 14.38Z";var v9="M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M19.03,7.39L20.45,5.97C20,5.46 19.55,5 19.04,4.56L17.62,6C16.07,4.74 14.12,4 12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22C17,22 21,17.97 21,13C21,10.88 20.26,8.93 19.03,7.39M11,14H13V8H11M15,1H9V3H15V1Z";var x9="M6,2H18V8H18V8L14,12L18,16V16H18V22H6V16H6V16L10,12L6,8V8H6V2M16,16.5L12,12.5L8,16.5V20H16V16.5M12,11.5L16,7.5V4H8V7.5L12,11.5M10,6H14V6.75L12,8.75L10,6.75V6Z";var h9="M4,5A2,2 0 0,0 2,7V17A2,2 0 0,0 4,19H20A2,2 0 0,0 22,17V7A2,2 0 0,0 20,5H4M4,7H16V17H4V7M19,7A1,1 0 0,1 20,8A1,1 0 0,1 19,9A1,1 0 0,1 18,8A1,1 0 0,1 19,7M6,9V11H14V9H6M19,11A1,1 0 0,1 20,12A1,1 0 0,1 19,13A1,1 0 0,1 18,12A1,1 0 0,1 19,11Z";var f9="M2 12H4V17H20V12H22V17C22 18.11 21.11 19 20 19H4C2.9 19 2 18.11 2 17V12M12 15L17.55 9.54L16.13 8.13L13 11.25V2H11V11.25L7.88 8.13L6.46 9.55L12 15Z";var g9="M16,18L18.29,15.71L13.41,10.83L9.41,14.83L2,7.41L3.41,6L9.41,12L13.41,8L19.71,14.29L22,12V18H16Z",_9="M22,12L18,8V11H3V13H18V16L22,12Z",Z9="M16,6L18.29,8.29L13.41,13.17L9.41,9.17L2,16.59L3.41,18L9.41,12L13.41,16L19.71,9.71L22,12V6H16Z";var S9="M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z";var y9="M21,10.12H14.22L16.96,7.3C14.23,4.6 9.81,4.5 7.08,7.2C4.35,9.91 4.35,14.28 7.08,17C9.81,19.7 14.23,19.7 16.96,17C18.32,15.65 19,14.08 19,12.1H21C21,14.08 20.12,16.65 18.36,18.39C14.85,21.87 9.15,21.87 5.64,18.39C2.14,14.92 2.11,9.28 5.62,5.81C9.13,2.34 14.76,2.34 18.27,5.81L21,3V10.12M12.5,8V12.25L16,14.33L15.28,15.54L11,13V8H12.5Z";var s3="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var l3="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z";var b9="M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z";var d3="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var w9="M3,15H13A1,1 0 0,1 14,16A1,1 0 0,1 13,17H3A1,1 0 0,1 2,16A1,1 0 0,1 3,15M16,15H21A1,1 0 0,1 22,16A1,1 0 0,1 21,17H16A1,1 0 0,1 15,16A1,1 0 0,1 16,15M1,12A5,5 0 0,1 6,7C7,4.65 9.3,3 12,3C15.43,3 18.24,5.66 18.5,9.03L19,9C21.19,9 22.97,10.76 23,13H21A2,2 0 0,0 19,11H17V10A5,5 0 0,0 12,5C9.5,5 7.45,6.82 7.06,9.19C6.73,9.07 6.37,9 6,9A3,3 0 0,0 3,12C3,12.35 3.06,12.69 3.17,13H1.1L1,12M3,19H5A1,1 0 0,1 6,20A1,1 0 0,1 5,21H3A1,1 0 0,1 2,20A1,1 0 0,1 3,19M8,19H21A1,1 0 0,1 22,20A1,1 0 0,1 21,21H8A1,1 0 0,1 7,20A1,1 0 0,1 8,19Z";var k9="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z";var O9="M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z";var E9="M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z";var p3="M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z";var $9="M21 20V2H3V20H1V23H23V20M19 4V11H13V4M5 4H11V11H5M5 20V13H11V20M13 20V13H19V20Z";var T9="M21 20V2H3V20H1V23H23V20M19 4V11H17V4M5 4H7V11H5M5 20V13H7V20M9 20V4H15V20M17 20V13H19V20Z";var R9="M10 6.2C10 4.3 8.8 2.6 7 2V5.7H4V2C2.2 2.6 1 4.3 1 6.2C1 8.1 2.2 9.8 4 10.4V21.4C4 21.8 4.2 22 4.5 22H6.5C6.8 22 7 21.8 7 21.5V10.5C8.8 9.9 10 8.2 10 6.2M16 8C16 8 15.9 8 16 8C12.1 8.1 9 11.2 9 15C9 18.9 12.1 22 16 22S23 18.9 23 15 19.9 8 16 8M16 20C13.2 20 11 17.8 11 15S13.2 10 16 10 21 12.2 21 15 18.8 20 16 20M15 11V16L18.6 18.2L19.4 17L16.5 15.3V11H15Z";var N9="M22.61,19L13.53,9.91C14.46,7.57 14,4.81 12.09,2.91C9.79,0.61 6.21,0.4 3.66,2.26L7.5,6.11L6.08,7.5L2.25,3.69C0.39,6.23 0.6,9.82 2.9,12.11C4.76,13.97 7.47,14.46 9.79,13.59L18.9,22.7C19.29,23.09 19.92,23.09 20.31,22.7L22.61,20.4C23,20 23,19.39 22.61,19M19.61,20.59L10.15,11.13C9.54,11.58 8.86,11.85 8.15,11.95C6.79,12.15 5.36,11.74 4.32,10.7C3.37,9.76 2.93,8.5 3,7.26L6.09,10.35L10.33,6.11L7.24,3C8.5,2.95 9.73,3.39 10.68,4.33C11.76,5.41 12.17,6.9 11.92,8.29C11.8,9 11.5,9.66 11.04,10.25L20.5,19.7L19.61,20.59Z";var P9={alert:u7,check:U7,chevron:j7,chevron_up:Y7,clock:X7,counter:e4,dots:i4,error:m7,info:w4,pause:W4,play:U4,power:Q4,remote:J4,stop:d9,timer:x9,water:b9,wifi:E9,wifi_off:p3,auto:g7,care:N9,brightness:y7,dishwasher:V4,door:L4,door_closed:r4,dry:i3,end_sound:S7,energy:n3,floor_light:q4,glass:h4,leaf:k4,key_tone:a3,quick:l4,rack:x7,rinse:t4,sanitize:M3,silent:l3,spray:M9,water_percent:d3,zone:d3,bake:H4,chicken:p4,clean:b7,defrost:a9,drawer:f9,fan:o4,fish:s4,flip:d4,fries:m4,fryer:h9,heat:M4,manual:S9,meat:c4,probe:u9,recipe:G7,reheat:o3,roast:g4,shake:H9,slow:j4,snack:A4,star:s9,steam:K4,temperature:m9,vegetable:D7,warm:o3,ac:A7,adblue:F4,battery_car:O7,bonnet:T7,car:B7,car_door:P7,charger:a4,fuel:v4,gauge:x4,history:_4,lights:z7,lock:$4,lock_open:T4,marker:R4,motion:F7,odometer:n9,online:R7,parking:E7,range:t9,service:R9,snowflake:L9,software:y9,steering:l9,travel_time:v9,trip:$7,trunk:k7,sunroof:N7,window_closed:$9,window_open:T9,bulb:E4,fridge:u4,frost:o9,ice:C4,mist:w9,night:k9,party:I4,target:c9,co2:P4,exhaust:Z4,filter:i3,pm25:f4,reset:e9,sleep:Y4,supply:S4,wind:O9,away:_7,indoor:b4,outdoor:p9,swing:f7,battery:Z7,boost:n3,calendar:w7,frost_guard:i9,radiator:X4,palette:D4,touch:a3,sparkle:M3,noise:s3,offline:p3,trend_up:Z9,trend_down:g9,trend_stable:_9,apps:v7,cast:I7,cast_on:W7,game:J7,movie:B4,music:z4,podcast:G4,skip_next:V9,skip_prev:r9,tv:A9,volume:s3,volume_off:l3,back:h7,chevron_left:K7,chevron_right:Q7,dot:q7,forward:n4,home:y4,menu:N4,rewind:C9,leaf_off:O4};function d(H,e="icon"){let C=P9[H]||P9.info;return`<svg class="${e}" viewBox="0 0 24 24" aria-hidden="true"><path d="${C}"></path></svg>`}var z=`
:host {
  display: block;
  --ap-accent: var(--primary-color, #03a9f4);
  --ap-accent-soft: color-mix(in srgb, var(--ap-accent) 45%, transparent);
  --ap-line: var(--divider-color, rgba(127,127,127,.25));
  --ap-muted: var(--secondary-text-color, #70757a);
  --ap-text: var(--primary-text-color, #212121);
  --ap-hero: 148px;
}

ha-card { overflow: hidden; container-type: inline-size; }

/* Every icon is an inline mdi path with no fill of its own, so without this
   it renders in the SVG default black and ignores the colour the rules below
   set on it - invisible on a dark theme. */
.icon { fill: currentColor; }

.wrap { padding: 16px; display: grid; gap: 16px; }
.wrap.compact { gap: 12px; padding: 12px; --ap-hero: 104px; }

/* ---------- header ---------- */
.header { display: flex; align-items: center; gap: 10px; }
.header .title { font-size: 1.05rem; font-weight: 600; color: var(--ap-text); line-height: 1.2; cursor: pointer; }
.header .sub { font-size: .78rem; color: var(--ap-muted); }
.header .spacer { flex: 1; }
.badges { display: flex; align-items: center; gap: 6px; color: var(--ap-muted); }
.badges .icon { width: 18px; height: 18px; }
.badges .bad { color: var(--error-color, #db4437); }
.badges .warn { color: var(--warning-color, #fb8c00); }

.pill {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 4px 10px; border-radius: 999px;
  background: color-mix(in srgb, var(--ap-accent) 16%, transparent);
  color: var(--ap-accent); font-size: .76rem; font-weight: 600; white-space: nowrap;
}
.pill .icon { width: 14px; height: 14px; }

/* ---------- hero ---------- */
.hero { display: grid; grid-template-columns: var(--ap-hero) minmax(0, 1fr); gap: 18px; align-items: center; }
.compact .hero { gap: 14px; }
@container (max-width: 360px) { .wrap { --ap-hero: 96px; } .hero { gap: 12px; } }

.status { min-width: 0; display: grid; gap: 10px; }
.status-line { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
.state-text { font-size: 1.45rem; font-weight: 700; color: var(--ap-accent); line-height: 1.1; }
.compact .state-text { font-size: 1.2rem; }
.phase-text { font-size: .85rem; color: var(--ap-muted); }
.program-line { display: flex; align-items: center; gap: 6px; font-size: .9rem; color: var(--ap-text); }
.program-line .icon { width: 16px; height: 16px; color: var(--ap-muted); }

.countdown { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; }
.countdown .value { font-size: 2.1rem; font-weight: 700; letter-spacing: -.02em; color: var(--ap-text); line-height: 1; font-variant-numeric: tabular-nums; }
.compact .countdown .value { font-size: 1.6rem; }
.countdown .unit { font-size: .95rem; font-weight: 600; color: var(--ap-muted); }
.countdown .at { font-size: .82rem; color: var(--ap-muted); display: inline-flex; align-items: center; gap: 4px; }
.countdown .at .icon { width: 14px; height: 14px; }

.bar { height: 8px; border-radius: 999px; background: var(--ap-line); overflow: hidden; }
.bar > i {
  display: block; height: 100%; border-radius: 999px;
  background: linear-gradient(90deg, var(--ap-accent-soft), var(--ap-accent));
  width: 0%; transition: width .8s ease;
}
.busy .bar > i {
  background-image: linear-gradient(90deg, var(--ap-accent-soft), var(--ap-accent)),
    repeating-linear-gradient(115deg, rgba(255,255,255,.28) 0 10px, transparent 10px 20px);
  animation: stripes 1.1s linear infinite;
}
@keyframes stripes { to { background-position: 0 0, 40px 0; } }

/* ---------- alerts ---------- */
.alerts { display: grid; gap: 8px; }
.alert {
  display: flex; align-items: center; gap: 10px; padding: 10px 12px;
  border-radius: 12px; font-size: .84rem; line-height: 1.3;
  background: color-mix(in srgb, var(--warning-color, #ffa726) 16%, transparent);
  color: var(--ap-text);
}
.alert.error { background: color-mix(in srgb, var(--error-color, #db4437) 16%, transparent); }
.alert.info { background: color-mix(in srgb, var(--ap-accent) 14%, transparent); }
.alert .icon { width: 20px; height: 20px; flex: 0 0 auto; color: var(--warning-color, #ffa726); }
.alert.error .icon { color: var(--error-color, #db4437); }
.alert.info .icon { color: var(--ap-accent); }
.alert.pulse { animation: pulse 1.6s ease-in-out infinite; }
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .62; } }

/* ---------- sections ---------- */
.section { display: grid; gap: 8px; }
.section-title {
  font-size: .72rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
  color: var(--ap-muted);
}
.section-title .hint { float: right; font-weight: 500; letter-spacing: 0; text-transform: none; }

.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.chip {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 7px 12px; border-radius: 999px; cursor: pointer;
  border: 1px solid var(--ap-line); background: transparent;
  color: var(--ap-text); font: inherit; font-size: .82rem; font-weight: 500;
  transition: background .2s ease, border-color .2s ease, color .2s ease, transform .1s ease;
}
.chip .icon { width: 16px; height: 16px; color: var(--ap-muted); }
.chip:hover:not([disabled]) { border-color: var(--ap-accent); }
.chip:active:not([disabled]) { transform: scale(.97); }
.chip[aria-pressed="true"] {
  background: color-mix(in srgb, var(--ap-accent) 16%, transparent);
  border-color: color-mix(in srgb, var(--ap-accent) 45%, transparent);
  color: var(--ap-accent);
}
.chip[aria-pressed="true"] .icon { color: var(--ap-accent); }
.chip[disabled] { opacity: .38; cursor: not-allowed; }
.chip[disabled][aria-pressed="true"] { opacity: .8; }

.facts { display: flex; flex-wrap: wrap; gap: 8px; }
.fact {
  display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px;
  border-radius: 10px; background: color-mix(in srgb, var(--ap-text) 6%, transparent);
  font-size: .78rem; color: var(--ap-text);
}
.fact .icon { width: 15px; height: 15px; color: var(--ap-muted); }
.fact b { font-weight: 600; }

/* ---------- steppers ---------- */
.steppers { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; }
.steppers.narrow { grid-template-columns: repeat(auto-fit, minmax(150px, 210px)); justify-content: start; }
.stepper {
  display: grid; gap: 6px; padding: 10px 12px; border-radius: 14px;
  background: color-mix(in srgb, var(--ap-text) 5%, transparent);
}
.stepper .label { font-size: .7rem; text-transform: uppercase; letter-spacing: .05em; color: var(--ap-muted); }
.stepper .row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.stepper .value { font-size: 1.1rem; font-weight: 700; color: var(--ap-text); font-variant-numeric: tabular-nums; }
.step-btn {
  width: 32px; height: 32px; border-radius: 10px; cursor: pointer; flex: 0 0 auto;
  border: 1px solid var(--ap-line); background: transparent; color: var(--ap-text);
  font: inherit; font-size: 1.05rem; font-weight: 700; line-height: 1;
  display: inline-flex; align-items: center; justify-content: center;
  transition: border-color .2s ease, transform .1s ease;
}
.step-btn:hover:not([disabled]) { border-color: var(--ap-accent); }
.step-btn:active:not([disabled]) { transform: scale(.94); }
.step-btn[disabled] { opacity: .35; cursor: not-allowed; }

/* ---------- controls ---------- */
.controls { display: flex; gap: 10px; flex-wrap: wrap; }
.btn {
  flex: 1 1 auto; min-width: 116px;
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 12px 16px; border-radius: 14px; cursor: pointer;
  border: 1px solid var(--ap-line); background: transparent; color: var(--ap-text);
  font: inherit; font-size: .88rem; font-weight: 600;
  transition: transform .1s ease, box-shadow .2s ease, background .2s ease;
}
.btn .icon { width: 18px; height: 18px; }
.btn.primary {
  background: var(--ap-accent); border-color: transparent; color: var(--text-primary-color, #fff);
  box-shadow: 0 6px 18px -8px var(--ap-accent);
}
.btn.primary .icon { color: currentColor; }
.btn:hover:not([disabled]) { box-shadow: 0 6px 16px -10px rgba(0,0,0,.6); }
.btn:active:not([disabled]) { transform: scale(.98); }
.btn[disabled] { opacity: .4; cursor: not-allowed; }

.note { font-size: .76rem; color: var(--ap-muted); display: flex; align-items: center; gap: 6px; }
.note .icon { width: 15px; height: 15px; }

.details { display: grid; grid-template-columns: repeat(auto-fit, minmax(128px, 1fr)); gap: 10px; }
.detail { display: grid; gap: 2px; padding: 10px 12px; border-radius: 12px; background: color-mix(in srgb, var(--ap-text) 5%, transparent); }
.detail .k { font-size: .7rem; color: var(--ap-muted); text-transform: uppercase; letter-spacing: .05em; }
.detail .v { font-size: .86rem; font-weight: 600; color: var(--ap-text); display: flex; align-items: center; gap: 6px; }
.detail .v .icon { width: 15px; height: 15px; color: var(--ap-muted); }

.empty { padding: 24px 16px; text-align: center; color: var(--ap-muted); font-size: .9rem; display: grid; gap: 10px; justify-items: center; }
.empty .icon { width: 36px; height: 36px; }

/* ---------- accents ---------- */
.accent-idle { --ap-accent: var(--state-icon-color, #8a9199); }
.accent-ready { --ap-accent: var(--success-color, #43a047); }
.accent-running, .accent-cooking { --ap-accent: var(--info-color, #039be5); }
.accent-delayed { --ap-accent: #7e57c2; }
.accent-paused { --ap-accent: var(--warning-color, #fb8c00); }
.accent-done { --ap-accent: var(--success-color, #43a047); }
.accent-alarm { --ap-accent: var(--error-color, #db4437); }
.accent-preheat { --ap-accent: #f4511e; }
.accent-warm { --ap-accent: #fb8c00; }

.no-animation svg * { animation: none !important; }
.no-animation .bar > i, .no-animation .alert { animation: none !important; }

@media (prefers-reduced-motion: reduce) {
  svg * { animation: none !important; }
  .bar > i { animation: none !important; transition: none; }
  .alert { animation: none !important; }
}
`;var ht=`
:host {
  --dw-body-1: color-mix(in srgb, var(--card-background-color, #fff) 92%, var(--primary-text-color, #000) 8%);
  --dw-body-2: color-mix(in srgb, var(--card-background-color, #fff) 78%, var(--primary-text-color, #000) 22%);
  --dw-tub-1: color-mix(in srgb, var(--card-background-color, #fff) 60%, #0b2430 40%);
  --dw-tub-2: color-mix(in srgb, var(--card-background-color, #fff) 40%, #06131c 60%);
}

/* ---------- header power toggle ---------- */
/* Round so it reads as a power switch rather than one more status pill, and
   shrink-proof: the title beside it is what gives way on a narrow card. */
.power {
  flex: 0 0 auto; width: 36px; height: 36px; padding: 0;
  display: inline-flex; align-items: center; justify-content: center;
  border: 1px solid var(--ap-line); border-radius: 50%;
  background: transparent; color: var(--ap-muted); cursor: pointer;
  transition: background .2s ease, border-color .2s ease, color .2s ease, transform .1s ease;
}
.power .icon { width: 20px; height: 20px; }
.power[aria-pressed="true"] {
  background: color-mix(in srgb, var(--ap-accent) 16%, transparent);
  border-color: color-mix(in srgb, var(--ap-accent) 45%, transparent);
  color: var(--ap-accent);
}
.power:hover:not([disabled]) { border-color: var(--ap-accent); }
.power:active:not([disabled]) { transform: scale(.94); }
.power[disabled] { opacity: .4; cursor: not-allowed; }
/* The state pill, the badges and the toggle travel together and drop to a
   line of their own rather than forcing the card wider than its column: on a
   phone they no longer fit beside the appliance name, and a card that cannot
   shrink hangs off the edge of the screen. */
.header { flex-wrap: wrap; }
.header .meta { display: flex; align-items: center; gap: 8px; margin-left: auto; }
.header > div:first-child { min-width: 0; }

/* ---------- timeline ---------- */
.timeline { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 4px; }
.step { display: grid; justify-items: center; gap: 5px; opacity: .45; }
.step .dot { width: 100%; height: 4px; border-radius: 999px; background: var(--ap-line); }
.step .label { font-size: .7rem; color: var(--ap-muted); text-align: center; line-height: 1.15; }
.step.done { opacity: 1; }
.step.done .dot { background: color-mix(in srgb, var(--ap-accent) 55%, transparent); }
.step.active { opacity: 1; }
.step.active .dot { background: var(--ap-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ap-accent) 18%, transparent); }
.step.active .label { color: var(--ap-accent); font-weight: 600; }
.step.skip { opacity: .2; }

/* ---------- score meters ---------- */
.meters { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; transition: opacity .3s ease; }
.meters.stale { opacity: .4; }

/* ---------- delayed start ---------- */
.time-input {
  flex: 1; font: inherit; font-size: 1rem; font-weight: 600; text-align: center;
  padding: 4px 8px; border-radius: 10px; color: var(--ap-text);
  border: 1px solid var(--ap-line); background: transparent;
  font-variant-numeric: tabular-nums;
}
.time-input:focus { outline: none; border-color: var(--ap-accent); }
.time-input[disabled] { opacity: .4; }
.step-btn.wide { width: 38px; }
.step-btn.wide .icon { width: 18px; height: 18px; }
.meter { display: grid; gap: 6px; }
.meter .top { display: flex; align-items: center; gap: 6px; font-size: .76rem; color: var(--ap-muted); }
.meter .top .icon { width: 15px; height: 15px; }
.meter .top .val { margin-left: auto; font-weight: 600; color: var(--ap-text); font-variant-numeric: tabular-nums; }
.meter .track { display: grid; grid-auto-flow: column; gap: 3px; }
.meter .track i { height: 5px; border-radius: 2px; background: var(--ap-line); }
.meter.eco .track i.on { background: var(--success-color, #43a047); }
.meter.energy .track i.on { background: var(--warning-color, #fb8c00); }
.meter.water .track i.on { background: var(--info-color, #039be5); }

/* ---------- machine illustration ---------- */
.machine { width: 100%; height: auto; perspective: 620px; overflow: visible; }
.machine .cabinet { fill: color-mix(in srgb, var(--ap-text) 10%, transparent); }
.machine .cavity-glow { fill: color-mix(in srgb, var(--ap-accent) 12%, transparent); opacity: 0; transition: opacity .4s ease; }
.machine .cavity-light { fill: color-mix(in srgb, #ffffff 10%, transparent); opacity: 0; transition: opacity .5s ease; }
.machine .door-shadow { fill: rgba(0, 0, 0, .35); opacity: 0; transition: opacity .5s ease; }
.machine .led-ring { fill: none; stroke: color-mix(in srgb, var(--ap-muted) 55%, transparent); stroke-width: 1.4; }
.machine .wash-water .pool { fill: color-mix(in srgb, var(--ap-accent) 42%, transparent); opacity: 0; transition: opacity .5s ease; }
.machine .wash-water .pool-back { fill: color-mix(in srgb, var(--ap-accent) 22%, transparent); }
.machine .bubbles circle { fill: color-mix(in srgb, #ffffff 65%, transparent); opacity: 0; }
.machine .glass { fill: url(#dw-glass); }
.machine .door {
  transform-box: view-box; transform-origin: 90px 206px;
  transition: transform .7s cubic-bezier(.4, 0, .2, 1);
}
.machine .panel-strip { fill: color-mix(in srgb, var(--ap-text) 8%, transparent); }
.machine .handle { fill: color-mix(in srgb, var(--ap-text) 22%, transparent); }
.machine .door-panel { fill: url(#dw-body); stroke: var(--ap-line); stroke-width: 1.2; }
.machine .display { fill: color-mix(in srgb, #04121a 82%, var(--card-background-color, #fff)); }
.machine .display-text {
  fill: var(--ap-accent); font-size: 12px; font-weight: 700;
  font-family: var(--paper-font-body1_-_font-family, inherit); font-variant-numeric: tabular-nums;
  letter-spacing: .04em;
}
.machine .led { fill: var(--ap-accent); filter: drop-shadow(0 0 3px var(--ap-accent)); transition: fill .3s ease; }
.machine .tub-body { fill: url(#dw-tub); }
.machine .rack line { stroke: color-mix(in srgb, #ffffff 42%, transparent); stroke-width: 2; stroke-linecap: round; }
.machine .plates rect { fill: color-mix(in srgb, #ffffff 68%, transparent); }
.machine .glasses path { fill: color-mix(in srgb, #ffffff 34%, transparent); }
.machine .spray-arm rect, .machine .spray-arm circle { fill: color-mix(in srgb, #ffffff 55%, transparent); }
.machine .spray-arm .jet { fill: var(--ap-accent); }
.machine .spray-arm { transform-box: view-box; transform-origin: 90px 170px; }
.machine .water path { stroke: var(--ap-accent); stroke-width: 2; stroke-linecap: round; fill: none; opacity: 0; }
.machine .droplets circle { fill: var(--ap-accent); opacity: 0; }
.machine .steam path { stroke: color-mix(in srgb, #ffffff 55%, transparent); stroke-width: 2.4; stroke-linecap: round; fill: none; opacity: 0; }
.machine .sparkles path { fill: var(--success-color, #43a047); opacity: 0; }

/* state driven behaviour */
.running .machine .spray-arm { animation: spin 2.6s linear infinite; }
.running .machine .water path { animation: jet 1.4s ease-in-out infinite; }
.running .machine .water path:nth-child(2) { animation-delay: .25s; }
.running .machine .water path:nth-child(3) { animation-delay: .5s; }
.running .machine .droplets circle { animation: drop 2.4s ease-in infinite; }
.running .machine .droplets circle:nth-child(2) { animation-delay: .5s; }
.running .machine .droplets circle:nth-child(3) { animation-delay: .9s; }
.running .machine .droplets circle:nth-child(4) { animation-delay: 1.4s; }
.running .machine .droplets circle:nth-child(5) { animation-delay: 1.9s; }
.running .machine .led { animation: blink 2.2s ease-in-out infinite; }
.running .machine .wash-water .pool { opacity: 1; animation: swell 3.6s ease-in-out infinite; }
.running .machine .wash-water .pool-back { animation-delay: .9s; animation-duration: 4.4s; }
.running .machine .bubbles circle { animation: bubble 3.2s ease-in infinite; }
.running .machine .bubbles circle:nth-child(2) { animation-delay: .6s; }
.running .machine .bubbles circle:nth-child(3) { animation-delay: 1.1s; }
.running .machine .bubbles circle:nth-child(4) { animation-delay: 1.7s; }
.running .machine .bubbles circle:nth-child(5) { animation-delay: 2.2s; }
.running .machine .bubbles circle:nth-child(6) { animation-delay: 2.8s; }
.running .machine .plates rect { animation: shine 4s ease-in-out infinite; }

.phase-drying .machine .water path, .phase-drying .machine .droplets circle { animation: none; opacity: 0; }
.phase-drying .machine .wash-water .pool, .phase-drying .machine .bubbles circle { animation: none; opacity: 0; }
.phase-drying .machine .spray-arm { animation-duration: 8s; }
.phase-drying .machine .steam path { animation: steam 3.4s ease-in-out infinite; }
.phase-drying .machine .steam path:nth-child(2) { animation-delay: .6s; }
.phase-drying .machine .steam path:nth-child(3) { animation-delay: 1.2s; }

.paused .machine .led { animation: blink 1s steps(2, end) infinite; }
.paused .machine .plates rect { opacity: .8; }
.paused .machine .wash-water .pool { opacity: .85; }

.done .machine .sparkles path { animation: twinkle 2.6s ease-in-out infinite; }
.done .machine .sparkles path:nth-child(2) { animation-delay: .6s; }
.done .machine .sparkles path:nth-child(3) { animation-delay: 1.2s; }

/* powered on: the tub is lit from inside */
.machine .cavity-light { opacity: 1; }

/* powered off: dark display, dark led, no interior light */
.off .machine { filter: saturate(.2); }
.off .machine .display { fill: color-mix(in srgb, #04121a 90%, var(--card-background-color, #fff)); }
.off .machine .display-text { fill: transparent; }
.off .machine .cavity-light { opacity: 0; }
.off .machine .led { fill: color-mix(in srgb, var(--ap-muted) 35%, transparent); filter: none; }
.off .machine .plates rect { fill: color-mix(in srgb, #ffffff 34%, transparent); }

.alarm .machine .led { animation: blink .7s steps(2, end) infinite; }

/* the door drops nearly flat so the tub stays readable behind it */
.door-open .machine .door { transform: rotateX(78deg) translateY(4px); }
.door-open .machine .glass { opacity: .35; }
.door-open .machine .cavity-glow { opacity: 1; }
.door-open .machine .door-shadow { opacity: 1; }

@keyframes spin { to { transform: rotate(360deg); } }
@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: .25; } }
@keyframes jet {
  0% { opacity: 0; stroke-dasharray: 2 60; stroke-dashoffset: 0; }
  40% { opacity: .9; }
  100% { opacity: 0; stroke-dasharray: 22 40; stroke-dashoffset: -50; }
}
@keyframes drop {
  0% { opacity: 0; transform: translateY(0); }
  20% { opacity: .85; }
  100% { opacity: 0; transform: translateY(26px); }
}
@keyframes steam {
  0% { opacity: 0; transform: translateY(6px) scale(.9); }
  40% { opacity: .7; }
  100% { opacity: 0; transform: translateY(-16px) scale(1.06); }
}
@keyframes swell {
  0%, 100% { transform: translateX(-6px); }
  50% { transform: translateX(6px); }
}
@keyframes bubble {
  0% { opacity: 0; transform: translateY(0) scale(.6); }
  15% { opacity: .9; }
  100% { opacity: 0; transform: translateY(-46px) scale(1.15); }
}
@keyframes shine {
  0%, 100% { fill: color-mix(in srgb, #ffffff 68%, transparent); }
  50% { fill: color-mix(in srgb, #ffffff 92%, transparent); }
}
@keyframes twinkle {
  0%, 100% { opacity: 0; transform: scale(.7); }
  50% { opacity: 1; transform: scale(1); }
}
`,B9=z+ht;function R(H,e){if(!H)return"";let C=e?.locale?.language||e?.language||"hu",t=e?.locale?.time_format,V={hour:"2-digit",minute:"2-digit"};t==="12"&&(V.hour12=!0),t==="24"&&(V.hour12=!1);try{return new Intl.DateTimeFormat(C,V).format(H)}catch{return H.toTimeString().slice(0,5)}}function Q1(H,e){if(H==null)return null;let C=Math.max(0,Math.round(H));if(C<60)return{value:String(C),unit:e("ui.minute_short")};let t=Math.floor(C/60),V=C%60;return{value:`${t}:${String(V).padStart(2,"0")}`,unit:e("ui.hour_short")}}function P1(H,e){let C=Q1(H,e);return C?`${C.value} ${C.unit}`:""}function c3(H){if(H==null)return null;let e=Math.max(0,Math.round(H)),C=Math.floor(e/60),t=e%60;return C?`${C}:${String(t).padStart(2,"0")}`:`0:${String(t).padStart(2,"0")}`}function h(H,e,C=1){if(H==null||!Number.isFinite(Number(H)))return"\u2013";let t=e?.locale?.language||e?.language||"en";try{return new Intl.NumberFormat(t,{maximumFractionDigits:C,minimumFractionDigits:0}).format(Number(H))}catch{return $(Number(H),C)}}function $(H,e=1){return H==null||!Number.isFinite(H)?"\u2013":H.toFixed(e).replace(/\.0$/,"")}function a(H){return String(H??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}var m3={language:"auto",compact:!1,animate:!0,show_programs:!0,show_options:!0,show_delay:!0,show_scores:!0,show_consumption:!0,show_details:!0,show_controls:!0,show_appliance_settings:!0},ft=[v.IDLE,v.READY_TO_START],z9=[v.IDLE,v.READY_TO_START],A3=class extends HTMLElement{static getConfigElement(){return document.createElement(p2)}static getStubConfig(e){let C=q2(e);return{type:`custom:${l1}`,device:C[0]?.id}}constructor(){super(),this.attachShadow({mode:"open"}),this._sections={},this._signatures={},this._built=!1}setConfig(e){this._config={...m3,...e||{}},this._signatures={},this._hass&&this._render()}set hass(e){this._hass=e,this._render()}get hass(){return this._hass}connectedCallback(){this._timer=window.setInterval(()=>this._render(),3e4)}disconnectedCallback(){this._timer&&window.clearInterval(this._timer),this._timer=void 0}getCardSize(){return this._config?.compact?5:9}getGridOptions(){return{columns:12,min_columns:6,rows:this._config?.compact?6:"auto"}}_build(){let e=document.createElement("style");e.textContent=B9;let C=document.createElement("ha-card"),t=document.createElement("div");t.className="wrap",t.addEventListener("click",V=>this._onClick(V)),t.addEventListener("input",V=>this._onInput(V)),t.addEventListener("keydown",V=>this._onKeyDown(V));for(let V of["header","hero","alerts","programs","options","delay","meters","controls","appliance","details"]){let r=document.createElement("div");r.dataset.section=V,this._sections[V]=r,t.appendChild(r)}C.appendChild(t),this.shadowRoot.replaceChildren(e,C),this._card=C,this._wrap=t,this._built=!0}_render(){if(!this._hass||!this._config)return;this._built||this._build();let e=G2(this._config,this._hass),C=j2(e);this._t=C;let t=l7(this._hass,this._config);if(this._model=t,!t.ok){this._renderEmpty(t,C);return}this._emptyShown=!1,this._applyHostClasses(t),this._section("header",this._headerHtml(t,C)),this._heroSection(t,C),this._section("alerts",this._alertsHtml(t,C)),this._section("programs",this._config.show_programs?this._programsHtml(t,C):""),this._section("options",this._config.show_options?this._optionsHtml(t,C):""),this._section("delay",this._config.show_delay?this._delayHtml(t,C):""),this._section("meters",this._metersHtml(t,C)),this._section("controls",this._config.show_controls?this._controlsHtml(t,C):""),this._section("appliance",this._config.show_appliance_settings?this._applianceSettingsHtml(t,C):""),this._section("details",this._config.show_details?this._detailsHtml(t,C):"")}_renderEmpty(e,C){if(this._emptyShown!==e.reason){this._emptyShown=e.reason,this._signatures={};for(let t of Object.values(this._sections))t.innerHTML="";this._sections.header.innerHTML=`
      <div class="empty">
        ${d("dishwasher")}
        <div>${a(C(`ui.${e.reason}`))}</div>
      </div>`}}_section(e,C){this._signatures[e]!==C&&(this._signatures[e]=C,this._sections[e].innerHTML=C,this._sections[e].hidden=!C,e==="delay"&&this._restoreReadyBy())}_applyHostClasses(e){let C=["wrap"];this._config.compact&&C.push("compact"),this._config.animate||C.push("no-animation"),C.push(`accent-${e.accent}`),e.state===v.RUNNING&&C.push("running","busy"),e.state===v.PAUSED&&C.push("paused"),e.state===v.END_OF_CYCLE&&C.push("done"),e.state===v.OFF&&C.push("off"),(e.state===v.ALARM||e.alerts.some(V=>U2[V]==="error"))&&C.push("alarm"),e.step==="DRYING"&&C.push("phase-drying"),e.doorOpen&&C.push("door-open");let t=C.join(" ");this._wrap.className!==t&&(this._wrap.className=t)}_headerHtml(e,C){let t=a(e.name||C("card_name")),V=[v.IDLE,v.READY_TO_START].includes(e.state)?this._cycleMinutes(e):I[e.program]?.duration,r=e.state===v.OFF?"":e.program&&V?`${C(`program.${e.program}`)} \xB7 ${P1(V,C)}`:e.programRaw||"",L=[];return e.online?e.linkQuality&&L.push(`<span title="${C("ui.wifi")}: ${e.linkQuality}">${d("wifi")}</span>`):L.push(`<span class="bad" title="${C("ui.offline")}">${d("wifi_off")}</span>`),e.doorOpen&&L.push(`<span class="bad" title="${C("ui.door_open")}">${d("door")}</span>`),e.ecoMode&&L.push(`<span title="${C("ui.eco_mode")}">${d("leaf")}</span>`),`
      <div class="header">
        <div>
          <div class="title" data-action="more-info">${t}</div>
          ${r?`<div class="sub">${a(r)}</div>`:""}
        </div>
        <div class="spacer"></div>
        <div class="meta">
          <div class="badges">${L.join("")}</div>
          <div class="pill">${d(this._stateIcon(e))}${a(C(`state.${e.state}`))}</div>
          ${this._powerHtml(e,C)}
        </div>
      </div>`}_powerHtml(e,C){let t=e.state!==v.OFF,V=t?"off":"on";if(!e.entities[`cmd_${V}`])return"";let L=a(C(`command.${V}`));return`<button class="power" type="button" data-action="command" data-value="${V}"
        aria-pressed="${t}" aria-label="${L}" title="${L}">${d("power")}</button>`}_stateIcon(e){switch(e.state){case v.RUNNING:return"water";case v.PAUSED:return"pause";case v.END_OF_CYCLE:return"check";case v.DELAYED_START:return"timer";case v.ALARM:return"error";case v.READY_TO_START:return"play";default:return"power"}}_heroSection(e,C){this._sections.hero.querySelector(".machine")||(this._sections.hero.innerHTML=`
        <div class="hero">
          <div class="machine-wrap" data-action="more-info">${p7()}</div>
          <div class="status"></div>
        </div>`,this._statusNode=this._sections.hero.querySelector(".status"));let t=this._statusHtml(e,C);this._signatures.status!==t&&(this._signatures.status=t,this._statusNode.innerHTML=t),c7(this._sections.hero,this._displayText(e,C))}_displayText(e,C){return e.state===v.OFF?"":e.state===v.DELAYED_START&&e.delay?c3(e.delay):e.remaining!==null&&[v.RUNNING,v.PAUSED,v.DELAYED_START].includes(e.state)?c3(e.remaining):e.state===v.END_OF_CYCLE?"0:00":e.program?C(`program.${e.program}`).slice(0,8):"--:--"}_statusHtml(e,C){let t=[],V=e.state===v.RUNNING&&e.phase!=="UNAVAILABLE"?`<span class="phase-text">${a(C(`phase_long.${e.phase}`))}</span>`:"";t.push(`
      <div class="status-line">
        <span class="state-text">${a(C(`state.${e.state}`))}</span>
        ${V}
      </div>`),e.program&&e.state!==v.OFF&&t.push(`
        <div class="program-line">
          ${d(I[e.program]?.icon||"dishwasher")}
          <span>${a(C(`program.${e.program}`))}</span>
        </div>`);let r=this._countdownHtml(e,C);return r&&t.push(r),[v.RUNNING,v.PAUSED,v.END_OF_CYCLE].includes(e.state)&&(t.push(`<div class="bar"><i style="width:${Math.round(e.progress*100)}%"></i></div>`),t.push(this._timelineHtml(e,C))),t.join("")}_cycleMinutes(e){let C=I[e.program]?.duration??null,t=e.remaining!==null&&e.remaining>0?e.remaining:null;if(![v.IDLE,v.READY_TO_START].includes(e.state))return t??C;let V=this._durationTrack;return V?V.program!==e.program?this._durationTrack={program:e.program,reported:t,stale:!0}:V.stale&&t!==V.reported&&(V.stale=!1):this._durationTrack={program:e.program,reported:t,stale:!1},this._durationTrack.stale?C??t:t??C}_countdownHtml(e,C){if(e.state===v.END_OF_CYCLE)return`<div class="countdown"><span class="at">${d("check")}${a(C("ui.finished_hint"))}</span></div>`;if(e.state===v.DELAYED_START){let t=Q1(e.delay||e.remaining,C);if(!t)return"";let V=[e.startAt?`<span class="at">${d("timer")}${a(C("ui.starts_at"))} ${R(e.startAt,this._hass)}</span>`:"",e.finishAt?`<span class="at">${d("clock")}${a(C("ui.ready_at"))} ${R(e.finishAt,this._hass)}</span>`:""].join("");return`<div class="countdown"><span class="value">${t.value}</span><span class="unit">${t.unit}</span>${V}</div>`}if([v.RUNNING,v.PAUSED].includes(e.state)){let t=Q1(e.remaining,C);if(!t)return"";let V=e.finishAt?`<span class="at">${d("clock")}${a(C("ui.ready_at"))} ${R(e.finishAt,this._hass)}</span>`:"";return`<div class="countdown"><span class="value">${t.value}</span><span class="unit">${t.unit}</span>${V}</div>`}if([v.IDLE,v.READY_TO_START].includes(e.state)){let t=this._cycleMinutes(e),V=Q1(t,C);if(!V)return"";let r=e.delay?new Date(Date.now()+e.delay*6e4):null,L=new Date(Date.now()+(t+e.delay)*6e4),i=[r?`<span class="at">${d("timer")}${a(C("ui.starts_at"))} ${R(r,this._hass)}</span>`:"",`<span class="at">${d("clock")}${a(C("ui.ready_at"))} ${R(L,this._hass)}</span>`].join("");return`<div class="countdown"><span class="value">${V.value}</span><span class="unit">${V.unit}</span>${i}</div>`}if(e.state===v.OFF&&e.delay&&e.program&&I[e.program]){let t=I[e.program].duration,V=Q1(t,C),r=new Date(Date.now()+e.delay*6e4),L=new Date(Date.now()+(t+e.delay)*6e4);return`<div class="countdown"><span class="value">${V.value}</span><span class="unit">${V.unit}</span>
        <span class="at">${d("timer")}${a(C("ui.starts_at"))} ${R(r,this._hass)}</span>
        <span class="at">${d("clock")}${a(C("ui.ready_at"))} ${R(L,this._hass)}</span></div>`}return""}_timelineHtml(e,C){let t=I[e.program]?.steps||t3,V=e.step?t.indexOf(e.step):-1;return`<div class="timeline">${t3.map(L=>{let i=t.includes(L),o=t.indexOf(L),n="step";return i?V>=0&&o<V?n+=" done":V>=0&&o===V?n+=" active":e.state===v.END_OF_CYCLE&&(n+=" done"):n+=" skip",`<div class="${n}"><span class="dot"></span><span class="label">${a(C(`phase.${L}`))}</span></div>`}).join("")}</div>`}_alertsHtml(e,C){let t=[];e.doorOpen&&e.state!==v.OFF&&t.push({severity:"warning",text:C("ui.door_open"),iconName:"door"});let V=new Set(e.alerts.map(L=>L.code).filter(Boolean)),r=(L,i)=>{!L||V.has(i)||(V.add(i),t.push({severity:U2[i]||"warning",text:C(`alert.${i}`),iconName:"alert"}))};for(let L of e.alerts){let{code:i,count:o}=L,M=(L.severity==="ERROR"||L.severity==="CRITICAL"?"error":"")||U2[i]||"warning",s=i?C(`alert.${i}`,`${C("alert_generic")}: ${i.replace(/^DISH_ALARM_/,"")}`):`${C("alert_generic")}: ${o}`;t.push({severity:M,text:s,iconName:M==="error"?"error":"alert"})}return r(e.consumables.salt,"DISH_ALARM_SALT_MISSING"),r(e.consumables.rinseAid,"DISH_ALARM_RINSE_AID_LOW"),e.online||t.push({severity:"error",text:C("ui.offline"),iconName:"wifi_off"}),t.length?`<div class="alerts">${t.map(L=>`<div class="alert ${L.severity}">${d(L.iconName)}<span>${a(L.text)}</span></div>`).join("")}</div>`:""}_programsHtml(e,C){if(!e.entities.program||!e.programOptions.length)return"";let t=ft.includes(e.state)&&e.remoteEnabled,V=e.programOptions.filter(n=>I[n.key]),r=[...H3.map(n=>V.find(M=>M.key===n)).filter(Boolean),...V.filter(n=>!H3.includes(n.key))],L=e.state===v.OFF?null:e.program,i=r.map(n=>{let M=n.key===L,s=I[n.key],l=`${C(`program_hint.${n.key}`)} \xB7 ${$(s.water)} l \xB7 ${$(s.energy,3)} kWh \xB7 ${P1(s.duration,C)}`;return`<button class="chip" type="button" data-action="program" data-value="${a(n.label)}"
        aria-pressed="${M}" title="${a(l)}" ${t?"":"disabled"}>
        ${d(s.icon)}<span>${a(C(`program.${n.key}`))}</span></button>`}),o=L?a(C(`program_hint.${L}`)):"";return`
      <div class="section">
        <div class="section-title">${a(C("ui.program"))}</div>
        <div class="chips">${i.join("")}</div>
        ${o?`<div class="note">${o}</div>`:""}
      </div>`}_optionsHtml(e,C){if(!e.options.length||e.state===v.OFF)return"";let t=z9.includes(e.state)&&e.remoteEnabled,V=e.options.filter(L=>L.supported||L.on);if(!V.length)return`
        <div class="section">
          <div class="section-title">${a(C("ui.options"))}</div>
          <div class="note">${a(C("ui.no_options"))}</div>
        </div>`;let r=V.map(L=>`<button class="chip" type="button" data-action="option" data-value="${L.entityId}"
        aria-pressed="${L.on}" title="${a(C(`option_hint.${L.key}`))}"
        ${t&&L.supported?"":"disabled"}>
        ${d(L.icon)}<span>${a(C(`option.${L.key}`))}</span></button>`);return`
      <div class="section">
        <div class="section-title">${a(C("ui.options"))}</div>
        <div class="chips">${r.join("")}</div>
      </div>`}_delayHtml(e,C){if(!e.entities.start_time)return"";let t=e.state===v.DELAYED_START||e.delay>0,V=(z9.includes(e.state)||e.state===v.DELAYED_START)&&e.remoteEnabled;if(!V&&!t)return"";let r=C7.map(M=>{let s=e.delay===M;return`<button class="chip" type="button" data-action="delay" data-value="${M}"
        aria-pressed="${s}" ${V?"":"disabled"}>
        ${d("timer")}<span>${M/60} ${a(C("ui.hour_short"))}</span></button>`});t&&r.push(`<button class="chip" type="button" data-action="delay" data-value="-1" ${V?"":"disabled"}>
        ${d("stop")}<span>${a(C("ui.delay_cancel"))}</span></button>`);let L=t?`<span class="hint">${a(P1(e.delay,C))}</span>`:`<span class="hint">${a(C("ui.delay_off"))}</span>`,i=Math.min(e.delayControl?.maxMinutes??R1,R1),o=`
      <div class="steppers narrow">
        <div class="stepper">
          <span class="label">${a(C("ui.delay_amount"))}</span>
          <div class="row">
            <button class="step-btn" type="button" data-action="delay-step" data-dir="-1"
              ${V&&e.delay>0?"":"disabled"} aria-label="\u2212">\u2212</button>
            <span class="value">${a(e.delay?P1(e.delay,C):C("ui.delay_off"))}</span>
            <button class="step-btn" type="button" data-action="delay-step" data-dir="1"
              ${V&&e.delay<i?"":"disabled"} aria-label="+">+</button>
          </div>
        </div>
        <div class="stepper" title="${a(C("ui.ready_by_hint"))}">
          <span class="label">${a(C("ui.ready_by"))}</span>
          <div class="row">
            <input class="time-input" type="time" data-action="ready-by" ${V?"":"disabled"}>
            <button class="step-btn wide" type="button" data-action="ready-by-apply"
              ${V?"":"disabled"} title="${a(C("ui.ready_by_apply"))}">
              ${d("check")}</button>
          </div>
        </div>
      </div>`,n=this._delayNotice&&Date.now()-this._delayNotice.at<2e4?`<div class="note">${d("info")}${a(this._delayNotice.text)}</div>`:"";return`
      <div class="section">
        <div class="section-title">${a(C("ui.delay"))}${L}</div>
        <div class="chips">${r.join("")}</div>
        ${o}
        ${n}
      </div>`}_scoresStale(e){let C=[e.scores.eco,e.scores.energy,e.scores.water].join("/"),t=this._scoreTrack;return t?t.program!==e.program?this._scoreTrack={program:e.program,values:C,stale:!0,since:Date.now()}:t.stale&&(C!==t.values||Date.now()-t.since>3e4)&&(t.stale=!1):this._scoreTrack={program:e.program,values:C,stale:!1,since:0},this._scoreTrack.stale}_metersHtml(e,C){if(e.state===v.OFF)return"";let t=[],{eco:V,energy:r,water:L}=e.scores,i=I[e.program]?.scores!==!1,o=this._scoresStale(e);if(this._config.show_scores&&i&&(V!==null||r!==null||L!==null)){let M=(s,l,p,A)=>{let u=Math.max(0,Math.min(7,A??0)),c=Array.from({length:7},(g,m)=>`<i class="${m<u?"on":""}"></i>`).join("");return`
          <div class="meter ${l}">
            <div class="top">${d(p)}<span>${a(C(`ui.${s}`))}</span>
              <span class="val">${A===null?"\u2013":`${A}/7`}</span></div>
            <div class="track">${c}</div>
          </div>`};t.push(`
        <div class="meters${o?" stale":""}">
          ${M("eco_score","eco","leaf",V)}
          ${M("energy_score","energy","energy",r)}
          ${M("water_score","water","water",L)}
        </div>`)}if(this._config.show_consumption&&e.program&&I[e.program]){let M=I[e.program];t.push(`
        <div class="facts">
          <span class="fact">${d("water")}<b>${$(M.water)}</b> l</span>
          <span class="fact">${d("energy")}<b>${$(M.energy,3)}</b> kWh</span>
          <span class="fact">${d("timer")}<b>${a(P1(M.duration,C))}</b></span>
        </div>`)}if(!t.length)return"";let n=o&&i?`<span class="hint">${a(C("ui.scores_updating"))}</span>`:"";return`
      <div class="section">
        <div class="section-title">${a(C("ui.scores"))}${n}</div>
        ${t.join("")}
      </div>`}_controlsHtml(e,C){let V=(J0[e.state]||[]).filter(L=>e.entities[`cmd_${L}`]).map(L=>{let i=e7[L],o=e.remoteEnabled?"":"disabled";return`<button class="btn ${i.style}" type="button" data-action="command" data-value="${L}" ${o}>
          ${d(i.icon)}<span>${a(C(`command.${L}`))}</span></button>`});if(!V.length)return"";let r=e.remoteEnabled?"":`<div class="note">${d("remote")}${a(C("ui.remote_disabled_hint"))}</div>`;return`<div class="section"><div class="controls">${V.join("")}</div>${r}</div>`}_applianceSettingsHtml(e,C){let{brightness:t,floorLight:V,endSound:r,keyTone:L}=e.settings;if(!t&&!V&&!r&&!L)return"";let i=e.online&&e.remoteEnabled,o=(s,l,p,A)=>A?`<button class="chip" type="button" data-action="setting" data-value="${s}"
            aria-pressed="${A.on}" title="${a(C(`ui.${p}_hint`,""))}"
            ${i?"":"disabled"}>
            ${d(l)}<span>${a(C(`ui.${p}`))}</span>
          </button>`:"",n=[o("floor","floor_light","floor_light",V),o("sound","end_sound","end_sound",r),o("key","key_tone","key_tone",L)].filter(Boolean),M=t?`<div class="steppers narrow">
          <div class="stepper" title="${a(C("ui.brightness_hint",""))}">
            <span class="label">${a(C("ui.brightness"))}</span>
            <div class="row">
              <button class="step-btn" type="button" data-action="brightness" data-dir="-1"
                ${i&&t.value>t.min?"":"disabled"} aria-label="\u2212">\u2212</button>
              <span class="value">${t.value}</span>
              <button class="step-btn" type="button" data-action="brightness" data-dir="1"
                ${i&&t.value<t.max?"":"disabled"} aria-label="+">+</button>
            </div>
          </div>
        </div>`:"";return`
      <div class="section">
        <div class="section-title">${a(C("ui.appliance_settings"))}</div>
        ${n.length?`<div class="chips">${n.join("")}</div>`:""}
        ${M}
      </div>`}_detailsHtml(e,C){let t=[],V=(r,L,i)=>{L==null||L===""||t.push(`
        <div class="detail">
          <span class="k">${a(C(`ui.${r}`))}</span>
          <span class="v">${d(i)}${a(String(L))}</span>
        </div>`)};if(e.doorOpen!==null&&V("door",e.doorOpen?C("ui.door_open"):C("ui.door_closed"),e.doorOpen?"door":"door_closed"),e.remote){let r=e.remote.includes("TEMPORARY")?C("ui.remote_locked"):e.remoteEnabled?C("ui.remote_on"):C("ui.remote_off");V("remote",r,"remote")}if(e.linkQuality){let r=e.linkQuality.replace(/_/g," ").toLowerCase();V("wifi",r.charAt(0).toUpperCase()+r.slice(1),"wifi")}return e.cycles!==null&&V("cycles",e.cycles,"counter"),e.rinseAid!==null&&V("rinse_aid",`${e.rinseAid}/8`,"water_percent"),e.waterHardness&&V("water_hardness",e.waterHardness,"water"),t.length?`
      <div class="section">
        <div class="section-title">${a(C("ui.details"))}</div>
        <div class="details">${t.join("")}</div>
      </div>`:""}_onInput(e){let C=e.target.closest('[data-action="ready-by"]');C&&(this._readyByValue=C.value)}_onKeyDown(e){if(e.key!=="Enter")return;let C=e.target.closest('[data-action="ready-by"]');!C||C.hasAttribute("disabled")||(e.preventDefault(),this._applyReadyBy(C.value))}_applyReadyBy(e){!this._model?.ok||!/^\d{1,2}:\d{2}$/.test(e||"")||(this._readyByValue=e,this._readyBy(e,this._t),this._render())}_restoreReadyBy(){if(!this._readyByValue)return;let e=this._sections.delay?.querySelector('[data-action="ready-by"]');e&&e.value!==this._readyByValue&&(e.value=this._readyByValue)}_onClick(e){let C=e.target.closest("[data-action]");if(!C||C.hasAttribute("disabled"))return;let{action:t,value:V}=C.dataset,r=this._model;if(!(!r?.ok&&t!=="more-info"))switch(t){case"more-info":this._moreInfo(r?.entities?.appliance_state);break;case"program":this._selectProgram(V);break;case"option":this._haptic("light"),this._call("switch","toggle",{entity_id:V});break;case"command":this._haptic("medium"),this._call("button","press",{entity_id:r.entities[`cmd_${V}`]});break;case"setting":this._toggleSetting(V);break;case"brightness":this._stepBrightness(Number(C.dataset.dir));break;case"delay":this._setDelay(Number(V));break;case"delay-step":this._stepDelay(Number(C.dataset.dir));break;case"ready-by-apply":this._applyReadyBy(this._sections.delay?.querySelector('[data-action="ready-by"]')?.value);break;default:break}}_setDelay(e){let C=this._model,t=C.entities.start_time;if(!t)return;let V=C.delayControl,r;if(e<=0)r=V?V.min:-1;else{let L=V?V.seconds?V.step/60:V.step:1,i=Math.max(T1,L||1),o=Math.floor(e/i)*i;if(o<=0)return this._setDelay(0);r=V?.seconds?o*60:o}return this._haptic("light"),this._call("number","set_value",{entity_id:t,value:r})}_stepDelay(e){let C=this._model,t=Math.min(C.delayControl?.maxMinutes??R1,R1),V=Math.floor(C.delay/T1)*T1,r=Math.min(t,Math.max(0,V+e*T1));r!==C.delay&&this._setDelay(r)}_readyBy(e,C){let t=this._model,V=/^(\d{1,2}):(\d{2})$/.exec(e||"");if(!V)return;let r=new Date;r.setSeconds(0,0);let L=new Date(r);L.setHours(Number(V[1]),Number(V[2]),0,0),L<=r&&L.setDate(L.getDate()+1);let i=this._cycleMinutes(t)||0,o=Math.round((L.getTime()-r.getTime())/6e4),n=Math.min(t.delayControl?.maxMinutes??R1,R1),M=Math.floor((o-i)/T1)*T1;if(M<=0){let s=new Date(Date.now()+i*6e4);this._delayNotice={at:Date.now(),text:`${C("ui.ready_by_too_soon")} ${R(s,this._hass)}`},M=0}else if(M>n)M=n,this._delayNotice={at:Date.now(),text:C("ui.ready_by_max")};else{let s=new Date(Date.now()+(M+i)*6e4);this._delayNotice={at:Date.now(),text:`${C("ui.ready_by_set")}: ${P1(M,C)} \xB7 ${C("ui.ready_at")} ${R(s,this._hass)}`}}this._setDelay(M)}_toggleSetting(e){let C=this._model;if(this._haptic("light"),e==="key")return this._call("switch","toggle",{entity_id:C.entities.key_tone});let[t,V]=e==="floor"?["floorLight","display_on_floor"]:["endSound","end_of_cycle_sound"],r=C.settings[t];if(r)return this._call("select","select_option",{entity_id:C.entities[V],option:r.on?r.offOption:r.onOption})}_stepBrightness(e){let{brightness:C}=this._model.settings;if(!C)return;let t=C.levels.findIndex(r=>r.value===C.value),V=C.levels[(t===-1?0:t)+e];V&&(this._haptic("light"),this._call("select","select_option",{entity_id:this._model.entities.display_light,option:V.label}))}_selectProgram(e){return this._haptic("light"),this._call("select","select_option",{entity_id:this._model.entities.program,option:e})}_call(e,C,t){return t.entity_id?this._hass.callService(e,C,t):Promise.resolve()}_moreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_haptic(e){this.dispatchEvent(new CustomEvent("haptic",{detail:e,bubbles:!0,composed:!0}))}};function F9(){customElements.get(l1)||(customElements.define(l1,A3),window.customCards=window.customCards||[],window.customCards.push({type:l1,name:"AEG / Electrolux Dishwasher Card",description:"Rich status card for AEG and Electrolux dishwashers: phases, remaining time, programs, options and controls.",preview:!0,documentationURL:"https://github.com/gabor-io/ha-appliance-custom-card"}),console.info(`%c ${l1} %c ${Q0} `,"color:#fff;background:#039be5;font-weight:700;border-radius:3px 0 0 3px","color:#039be5;background:#e1f5fe;font-weight:700;border-radius:0 3px 3px 0"))}var gt=`
:host { display: block; }
.form { display: grid; gap: 14px; padding: 4px 0; }
label { display: grid; gap: 4px; font-size: .85rem; color: var(--secondary-text-color, #70757a); }
input[type="text"], select {
  font: inherit; padding: 9px 10px; border-radius: 10px;
  border: 1px solid var(--divider-color, rgba(127,127,127,.35));
  background: var(--card-background-color, #fff); color: var(--primary-text-color, #212121);
}
.title { font-size: .72rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
  color: var(--secondary-text-color, #70757a); margin-top: 4px; }
.toggles { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 8px; }
.toggle { display: flex; align-items: center; gap: 8px; font-size: .85rem;
  color: var(--primary-text-color, #212121); cursor: pointer; }
`;function D(H){return class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}setConfig(C){this._config={...C},this._render()}set hass(C){let t=!this._hass;if(this._hass=C,t){this._render();return}this.shadowRoot.activeElement||this._deviceSignature()!==this._devices&&this._render()}_deviceSignature(){return this._hass?H.listDevices(this._hass).map(C=>`${C.id}:${C.name}`).join("|"):""}_render(){if(!this._config||!this._hass)return;this._devices=this._deviceSignature();let C=H.translator(H.getLanguage(this._config,this._hass)),t=H.listDevices(this._hass),V=this._config.device||"",r=[`<option value="" ${V?"":"selected"}>${a(C("editor.device_auto"))}</option>`,...t.map(n=>`<option value="${a(n.id)}" ${n.id===V?"selected":""}>${a(n.name)}</option>`)].join(""),L=[`<option value="auto">${a(C("editor.language_auto"))}</option>`,...H.languages.map(n=>`<option value="${n}" ${this._config.language===n?"selected":""}>${n.toUpperCase()}</option>`)].join(""),i=(H.selects||[]).map(({key:n,options:M})=>{let s=this._config[n],l=M.some(u=>u.value===s),p=s!==void 0&&!l?`<option value="" selected disabled>${a(C("editor.custom"))}</option>`:"",A=M.map(u=>`<option value="${a(u.value)}" ${u.value===s?"selected":""}>${a(u.label)}</option>`).join("");return`<label>${a(C(`editor.${n}`))}
            <select data-key="${n}">${p}${A}</select>
          </label>`}).join(""),o=H.toggles.map(n=>{let M=this._config[n]??H.defaults[n]??!1;return`<label class="toggle"><input type="checkbox" data-key="${n}" ${M?"checked":""}>
            <span>${a(C(`editor.${n}`))}</span></label>`}).join("");this.shadowRoot.innerHTML=`
        <style>${gt}</style>
        <div class="form">
          <label>${a(C("editor.device"))}
            <select data-key="device">${r}</select>
          </label>
          <label>${a(C("editor.name"))}
            <input type="text" data-key="name" value="${a(this._config.name||"")}">
          </label>
          <label>${a(C("editor.language"))}
            <select data-key="language">${L}</select>
          </label>
          ${i}
          <div class="title">${a(C("editor.sections"))}</div>
          <div class="toggles">${o}</div>
        </div>`,this.shadowRoot.querySelectorAll("[data-key]").forEach(n=>n.addEventListener("change",M=>this._onChange(M)))}_onChange(C){let t=C.target,V=t.dataset.key,r={...this._config,type:this._config.type||`custom:${H.cardName}`};t.type==="checkbox"?r[V]=t.checked:t.value===""?delete r[V]:r[V]=t.value,V==="device"&&delete r.entity,this._config=r,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:r},bubbles:!0,composed:!0}))}}}var _t=D({cardName:l1,toggles:["show_programs","show_options","show_delay","show_scores","show_consumption","show_appliance_settings","show_details","show_controls","compact","animate"],defaults:m3,listDevices:q2,getLanguage:G2,translator:j2,languages:V3});function D9(){customElements.get(p2)||customElements.define(p2,_t)}D9();F9();var d1="philips-airfryer-card",c2="philips-airfryer-card-editor",I9="1.36.1",x={STANDBY:"STANDBY",POWERSAVE:"POWERSAVE",MAINMENU:"MAINMENU",IDLE:"IDLE",SETTING:"SETTING",PARASETTING:"PARASETTING",PRECOOK:"PRECOOK",COOKING:"COOKING",PAUSE:"PAUSE",USER_ACTION:"USER_ACTION",MAINTAIN:"MAINTAIN",FINISH:"FINISH",PAIRING:"PAIRING",UNKNOWN:"UNKNOWN"},W9={[x.STANDBY]:"idle",[x.POWERSAVE]:"idle",[x.MAINMENU]:"idle",[x.IDLE]:"ready",[x.SETTING]:"ready",[x.PARASETTING]:"ready",[x.PRECOOK]:"preheat",[x.COOKING]:"cooking",[x.PAUSE]:"paused",[x.USER_ACTION]:"paused",[x.MAINTAIN]:"warm",[x.FINISH]:"done",[x.PAIRING]:"idle",[x.UNKNOWN]:"idle"},B1=[x.PRECOOK,x.COOKING,x.MAINTAIN],Y1=[...B1,x.PAUSE,x.USER_ACTION],X2=[x.IDLE,x.SETTING,x.PARASETTING,x.MAINMENU,x.STANDBY],U9={[x.STANDBY]:["power_on"],[x.POWERSAVE]:["power_on"],[x.MAINMENU]:["start","power_off"],[x.IDLE]:["start","power_off"],[x.SETTING]:["start","power_off"],[x.PARASETTING]:["start","power_off"],[x.PRECOOK]:["pause","stop"],[x.COOKING]:["pause","stop"],[x.PAUSE]:["start","stop"],[x.USER_ACTION]:["start","stop"],[x.MAINTAIN]:["stop"],[x.FINISH]:["keep_warm","stop"],[x.PAIRING]:[],[x.UNKNOWN]:[]},J2={power_on:{icon:"power",style:"primary",entity:"power",service:["switch","turn_on"]},power_off:{icon:"power",style:"ghost",entity:"power",service:["switch","turn_off"]},start:{icon:"play",style:"primary",entity:"btn_start",service:["button","press"]},pause:{icon:"pause",style:"primary",entity:"btn_pause",service:["button","press"]},stop:{icon:"stop",style:"ghost",entity:"btn_stop",service:["button","press"]},keep_warm:{icon:"warm",style:"ghost",entity:"btn_keep_warm",service:["button","press"]}},A2={MANUAL:{icon:"manual"},AUTO_COOK:{icon:"auto"},KEEP_WARM:{icon:"warm"},RECIPE:{icon:"recipe"},NO_SELECTION:{icon:"dots"},AIR_STEAM:{icon:"steam"},AIR_STEAM_PRO:{icon:"steam"},STEAMING:{icon:"steam"},ROAST:{icon:"roast"},BAKE:{icon:"bake"},GRILL:{icon:"roast"},SLOW_COOK:{icon:"slow"},STEW:{icon:"slow"},DEFROST:{icon:"defrost"},REHEAT:{icon:"reheat"},SOUS_VIDE:{icon:"probe"},EASY_CLEAN:{icon:"clean"},USER_PRESET:{icon:"star"},FROZEN_SNACKS:{icon:"snack"},FRESH_FRIES:{icon:"fries"},CHICKEN:{icon:"chicken"},FISH:{icon:"fish"},MUFFINS_CAKE:{icon:"bake"},MEAT_CHOPS:{icon:"meat"},VEGETABLES:{icon:"vegetable"}},G9=["AIR_STEAM","AIR_STEAM_PRO","STEAMING","STEW","SLOW_COOK"],m2={temperature:{min:40,max:200,step:5},time:{min:1,max:60,step:1},probe:{min:40,max:100,step:1},airspeed:{min:1,max:2,step:1}},j9=[{food:"poultry",doneness:"done",range:"80\u201385 \xB0C"},{food:"poultry_breast",doneness:"juicy",range:"70\u201374 \xB0C"},{food:"beef",doneness:"rare",range:"45\u201350 \xB0C"},{food:"beef",doneness:"medium",range:"55\u201360 \xB0C"},{food:"beef",doneness:"well_done",range:"65\u201370 \xB0C"},{food:"pork",doneness:"done",range:"70\u201373 \xB0C"},{food:"pork_chop",doneness:"medium",range:"58\u201363 \xB0C"},{food:"fish",doneness:"translucent",range:"50\u201355 \xB0C"},{food:"potato",doneness:"well_done",range:"92\u201395 \xB0C"}],K9=[160,180,200],Q9=[5,10,15,20,30];var Zt={card_name:"Airfryer",status:{STANDBY:"K\xE9szenl\xE9t",POWERSAVE:"Energiatakar\xE9kos",MAINMENU:"F\u0151men\xFC",IDLE:"K\xE9sz az ind\xEDt\xE1sra",SETTING:"Be\xE1ll\xEDt\xE1s",PARASETTING:"Be\xE1ll\xEDt\xE1s",PRECOOK:"El\u0151meleg\xEDt\xE9s",COOKING:"S\xFCt\xE9s",PAUSE:"Sz\xFCneteltetve",USER_ACTION:"Beavatkoz\xE1s sz\xFCks\xE9ges",MAINTAIN:"Melegen tart\xE1s",FINISH:"Elk\xE9sz\xFClt",PAIRING:"P\xE1ros\xEDt\xE1s",UNKNOWN:"Ismeretlen"},method:{MANUAL:"Manu\xE1lis",AUTO_COOK:"Auto-Cook",KEEP_WARM:"Melegen tart\xE1s",RECIPE:"Recept",NO_SELECTION:"Nincs kiv\xE1lasztva",AIR_STEAM:"Air Steam",AIR_STEAM_PRO:"Air Steam Pro",STEAMING:"P\xE1rol\xE1s",ROAST:"S\xFCt\xE9s (roast)",BAKE:"S\xFCtem\xE9ny",GRILL:"Grill",SLOW_COOK:"Lass\xFA f\u0151z\xE9s",STEW:"P\xE1rolt \xE9tel",DEFROST:"Kiolvaszt\xE1s",REHEAT:"\xDAjrameleg\xEDt\xE9s",SOUS_VIDE:"Sous-vide",EASY_CLEAN:"Tiszt\xEDt\xE1s",USER_PRESET:"Saj\xE1t program",FROZEN_SNACKS:"Fagyasztott snack",FRESH_FRIES:"Friss has\xE1b",CHICKEN:"Csirke",FISH:"Hal",MUFFINS_CAKE:"Muffin / s\xFCtem\xE9ny",MEAT_CHOPS:"H\xFAsszeletek",VEGETABLES:"Z\xF6lds\xE9g"},method_hint:{MANUAL:"Id\u0151, h\u0151m\xE9rs\xE9klet \xE9s leveg\u0151sebess\xE9g k\xE9zzel: 40\u2013200 \xB0C, 1\u2013180 perc.",AUTO_COOK:"A g\xE9p a t\xF6lt\xE9si szint \xE9s a k\xEDv\xE1nt elk\xE9sz\xFClts\xE9g alapj\xE1n sz\xE1mol mindent.",KEEP_WARM:"A k\xE9sz \xE9tel melegen tart\xE1sa.",RECIPE:"A NutriU alkalmaz\xE1sb\xF3l k\xFCld\xF6tt recept l\xE9p\xE9sei."},command:{power_on:"Bekapcsol\xE1s",power_off:"Kikapcsol\xE1s",start:"Ind\xEDt\xE1s",pause:"Sz\xFCnet",stop:"Le\xE1ll\xEDt\xE1s",keep_warm:"Melegen tart\xE1s"},alert:{drawer_open:"A fi\xF3k nyitva \u2013 a s\xFCt\xE9s sz\xFCnetel",drawer_open_idle:"A fi\xF3k nyitva van",shake:"R\xE1zd meg az \xE9telt!",flip:"Ford\xEDtsd meg az \xE9telt!",probe_required:"Ehhez a programhoz be kell dugni az \xE9telh\u0151m\xE9r\u0151t",probe_unplugged:"Az \xE9telh\u0151m\xE9r\u0151 nincs csatlakoztatva",resting:"Pihentet\xE9s \u2013 hagyd m\xE9g a k\xE9sz\xFCl\xE9kben",error:"Hibak\xF3d",user_action:"A k\xE9sz\xFCl\xE9k beavatkoz\xE1sra v\xE1r"},ui:{remaining:"H\xE1tral\xE9v\u0151 id\u0151",ready_at:"K\xE9sz",temperature:"H\u0151m\xE9rs\xE9klet",current_temp:"Aktu\xE1lis",target_temp:"C\xE9l",probe:"\xC9telh\u0151m\xE9r\u0151",probe_core:"Magh\u0151m\xE9rs\xE9klet",method:"\xC9telk\xE9sz\xEDt\xE9si m\xF3d",presets:"Saj\xE1t programok",autocook:"Auto-Cook program",recipe:"Recept",settings:"Be\xE1ll\xEDt\xE1sok",cook_time:"S\xFCt\xE9si id\u0151",airspeed:"Leveg\u0151sebess\xE9g",airspeed_low:"Alacsony",airspeed_high:"Magas",preheat:"El\u0151meleg\xEDt\xE9s",keep_warm:"Melegen tart\xE1s",details:"R\xE9szletek",drawer:"Fi\xF3k",drawer_open:"Nyitva",drawer_closed:"Z\xE1rva",total_time:"Teljes id\u0151",stage:"F\xE1zis",voltage:"Fesz\xFClts\xE9g",error_code:"Hibak\xF3d",on:"Be",off:"Ki",none:"Nincs",minute_short:"p",hour_short:"\xF3",finished:"Az \xE9tel elk\xE9sz\xFClt",finished_hint:"Kivehet\u0151",unavailable:"A k\xE9sz\xFCl\xE9k entit\xE1sai nem \xE9rhet\u0151k el",not_configured:"Nem tal\xE1lhat\xF3 Philips airfryer. Add meg a device vagy a prefix be\xE1ll\xEDt\xE1st a k\xE1rtya konfigur\xE1ci\xF3j\xE1ban.",core_temp_help:"Aj\xE1nlott magh\u0151m\xE9rs\xE9kletek",food:{poultry:"Baromfi",poultry_breast:"Baromfimell",beef:"Marha, borj\xFA, b\xE1r\xE1ny",pork:"Sert\xE9s",pork_chop:"Sert\xE9skaraj",fish:"Hal",potato:"Eg\xE9sz burgonya"},doneness:{done:"k\xE9sz",juicy:"szaftos",rare:"v\xE9res",medium:"k\xF6zepes",well_done:"j\xF3l \xE1ts\xFCtve",translucent:"\xE1ttetsz\u0151"}},editor:{device:"K\xE9sz\xFCl\xE9k",device_auto:"Automatikus felismer\xE9s",name:"N\xE9v",language:"Nyelv",language_auto:"Automatikus (HA nyelve)",sections:"Megjelen\xEDtett r\xE9szek",show_methods:"\xC9telk\xE9sz\xEDt\xE9si m\xF3dok",show_presets:"Saj\xE1t programok",show_settings:"H\u0151m\xE9rs\xE9klet \xE9s id\u0151 \xE1ll\xEDt\xE1sa",show_probe:"\xC9telh\u0151m\xE9r\u0151",show_details:"R\xE9szletek",show_controls:"Vez\xE9rl\u0151gombok",compact:"Kompakt n\xE9zet",animate:"Anim\xE1ci\xF3k"}},St={card_name:"Airfryer",status:{STANDBY:"Standby",POWERSAVE:"Power save",MAINMENU:"Main menu",IDLE:"Ready to start",SETTING:"Setting up",PARASETTING:"Setting up",PRECOOK:"Preheating",COOKING:"Cooking",PAUSE:"Paused",USER_ACTION:"Action needed",MAINTAIN:"Keeping warm",FINISH:"Finished",PAIRING:"Pairing",UNKNOWN:"Unknown"},method:{MANUAL:"Manual",AUTO_COOK:"Auto-Cook",KEEP_WARM:"Keep warm",RECIPE:"Recipe",NO_SELECTION:"No selection",AIR_STEAM:"Air Steam",AIR_STEAM_PRO:"Air Steam Pro",STEAMING:"Steaming",ROAST:"Roast",BAKE:"Bake",GRILL:"Grill",SLOW_COOK:"Slow cook",STEW:"Stew",DEFROST:"Defrost",REHEAT:"Reheat",SOUS_VIDE:"Sous-vide",EASY_CLEAN:"Easy clean",USER_PRESET:"My preset",FROZEN_SNACKS:"Frozen snacks",FRESH_FRIES:"Fresh fries",CHICKEN:"Chicken",FISH:"Fish",MUFFINS_CAKE:"Muffins / cake",MEAT_CHOPS:"Meat chops",VEGETABLES:"Vegetables"},method_hint:{MANUAL:"Set time, temperature and air speed yourself: 40\u2013200 \xB0C, 1\u2013180 min.",AUTO_COOK:"The appliance works out every parameter from load and doneness.",KEEP_WARM:"Keeps finished food warm.",RECIPE:"Steps of a recipe sent from the NutriU app."},command:{power_on:"Turn on",power_off:"Turn off",start:"Start",pause:"Pause",stop:"Stop",keep_warm:"Keep warm"},alert:{drawer_open:"Drawer is open \u2013 cooking is paused",drawer_open_idle:"The drawer is open",shake:"Shake the food!",flip:"Flip the food!",probe_required:"This program needs the food probe plugged in",probe_unplugged:"The food probe is unplugged",resting:"Resting \u2013 leave the food inside",error:"Error code",user_action:"The appliance is waiting for you"},ui:{remaining:"Remaining",ready_at:"Ready at",temperature:"Temperature",current_temp:"Current",target_temp:"Target",probe:"Food probe",probe_core:"Core temperature",method:"Cooking method",presets:"My presets",autocook:"Auto-Cook program",recipe:"Recipe",settings:"Settings",cook_time:"Cook time",airspeed:"Air speed",airspeed_low:"Low",airspeed_high:"High",preheat:"Preheat",keep_warm:"Keep warm",details:"Details",drawer:"Drawer",drawer_open:"Open",drawer_closed:"Closed",total_time:"Total time",stage:"Stage",voltage:"Voltage",error_code:"Error code",on:"On",off:"Off",none:"None",minute_short:"m",hour_short:"h",finished:"The food is ready",finished_hint:"Ready to serve",unavailable:"The appliance entities are unavailable",not_configured:"No Philips airfryer found. Set the device or prefix option in the card configuration.",core_temp_help:"Recommended core temperatures",food:{poultry:"Poultry",poultry_breast:"Poultry breast",beef:"Beef, veal, lamb",pork:"Pork",pork_chop:"Pork chop",fish:"Fish",potato:"Whole potato"},doneness:{done:"done",juicy:"juicy",rare:"rare",medium:"medium",well_done:"well done",translucent:"translucent"}},editor:{device:"Device",device_auto:"Auto detect",name:"Name",language:"Language",language_auto:"Automatic (HA language)",sections:"Visible sections",show_methods:"Cooking methods",show_presets:"My presets",show_settings:"Temperature and time controls",show_probe:"Food probe",show_details:"Details",show_controls:"Control buttons",compact:"Compact layout",animate:"Animations"}},Y9={hu:Zt,en:St},u3=Object.keys(Y9);function e5(H,e){return P(H,e,u3)}function C5(H){return B(Y9,H)}var q9={domain:"sensor",suffix:"cooking_status",key:"status"},yt={status:["sensor","cooking_status"],target_temp:["sensor","target_temperature"],current_temp:["sensor","current_temperature"],total_time:["sensor","total_cook_time"],remaining:["sensor","time_remaining"],preset:["sensor","preset"],recipe:["sensor","recipe"],error:["sensor","error_code"],preheat_status:["sensor","preheat_status"],keep_warm_status:["sensor","keep_warm"],airspeed:["sensor","air_speed"],probe_target:["sensor","probe_temperature"],probe_current:["sensor","current_probe_temperature"],dialog:["sensor","dialog"],stage:["sensor","current_stage"],voltage:["sensor","voltage"],drawer:["binary_sensor","drawer"],shake:["binary_sensor","shake_reminder"],flip:["binary_sensor","flip_reminder"],preheat_active:["binary_sensor","preheat_active"],probe_unplugged:["binary_sensor","probe_unplugged"],probe_required:["binary_sensor","probe_required"],resting:["binary_sensor","resting"],btn_start:["button","start_cooking"],btn_pause:["button","pause"],btn_stop:["button","stop"],btn_keep_warm:["button","keep_warm"],num_temp:["number","set_temperature"],num_time:["number","set_cook_time"],num_airspeed:["number","set_air_speed"],num_probe:["number","set_probe_temperature"],num_keep_warm_time:["number","keep_warm_duration"],num_keep_warm_temp:["number","keep_warm_temperature"],sel_method:["select","cooking_method"],sel_preset:["select","my_presets"],sel_autocook:["select","autocook_program"],power:["switch","power"],sw_preheat:["switch","preheat"]};function bt(H,e){return K2(H,e,q9)}function X9(H,e){let C=bt(H,e),t=Q2(H,e,yt,C);return t.prefix=C,t}function t5(H){return Y2(H,q9)}function a1(H){if(f(H))return null;let e=Number(H.state);return Number.isFinite(e)?e:null}function J9(H){let e=a1(H);if(e===null||e<0)return null;let C=(H.attributes?.unit_of_measurement||"s").toLowerCase();return Math.round(C==="min"||C==="m"?e*60:C==="h"?e*3600:e)}function H5(H,e){if(!H)return null;let C=H.attributes||{};return{value:a1(H),min:Number.isFinite(C.min)?C.min:e.min,max:Number.isFinite(C.max)?C.max:e.max,step:Number.isFinite(C.step)?C.step:e.step,unit:C.unit_of_measurement||""}}function e6(H){let e=H?.attributes?.options;return Array.isArray(e)?e:[]}function i1(H){return H?.state==="on"}function wt(H){if(f(H))return null;let e=String(H.state).trim();return!e||e==="0"||/^(none|no|off|ok)$/i.test(e)?null:e}function C6(H,e){let C=X9(H,e),t=j=>C[j]?H.states[C[j]]:void 0,V=t("status");if(!C.prefix||!V)return{ok:!1,reason:C.prefix?"unavailable":"not_configured",entities:C};let r=F(V.state),L=r in x?r:x.UNKNOWN,i=t("sel_method"),o=F(i?.state),n=A2[o]?o:null,M=J9(t("remaining")),s=J9(t("total_time")),l=B1.includes(L),A=Y1.includes(L)&&M!==null&&s?Math.min(1,Math.max(0,1-M/s)):L===x.FINISH?1:0,u=a1(t("current_temp")),c=a1(t("target_temp")),g=t("current_temp")?.attributes?.unit_of_measurement||"\xB0C",m=t("probe_unplugged")?!i1(t("probe_unplugged")):!1,Z=a1(t("probe_current")),y=a1(t("probe_target")),w=t("drawer"),_=w?i1(w):null,k=l&&M!==null&&M>0?new Date(Date.now()+M*1e3):null,E=t("recipe")?.state,q=t("keep_warm_status")?.state,J=t("preheat_status")?.state;return{ok:!0,entities:C,status:L,accent:W9[L]||"idle",power:t("power")?i1(t("power")):L!==x.STANDBY,method:n,methodRaw:i?.state||null,methodOptions:e6(i).map(j=>({label:j,key:F(j)})),presetOptions:e6(t("sel_preset")),presetSelected:t("sel_preset")?.state||null,autocookSelected:t("sel_autocook")?.state||null,steam:G9.includes(n),remaining:M,total:s,progress:A,finishAt:k,currentTemp:u,targetTemp:c,tempUnit:g,heating:l&&u!==null&&c?u<c-2:!1,probe:{plugged:m,required:i1(t("probe_required")),current:Z,target:y,progress:m&&Z!==null&&y?Math.min(1,Math.max(0,Z/y)):0},drawerOpen:_,shake:i1(t("shake")),flip:i1(t("flip")),resting:i1(t("resting")),preheatActive:i1(t("preheat_active")),preheatStatus:J&&!f(t("preheat_status"))?J:null,preheatEnabled:t("sw_preheat")?i1(t("sw_preheat")):null,keepWarm:q&&!f(t("keep_warm_status"))?q:null,recipe:E&&!f(t("recipe"))&&E!=="unknown"?E:null,stage:a1(t("stage")),voltage:a1(t("voltage")),error:wt(t("error")),controls:{temperature:H5(t("num_temp"),m2.temperature),time:H5(t("num_time"),m2.time),airspeed:H5(t("num_airspeed"),m2.airspeed),probe:H5(t("num_probe"),m2.probe)},airspeed:a1(t("airspeed")),name:e.name||V.attributes?.friendly_name?.replace(/\s*Cooking Status$/i,"")||null}}function t6(){return`
  <svg class="fryer" viewBox="0 0 200 206" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="af-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--af-body-1)"/>
        <stop offset="100%" stop-color="var(--af-body-2)"/>
      </linearGradient>
      <linearGradient id="af-cavity" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--af-cavity-1)"/>
        <stop offset="100%" stop-color="var(--af-cavity-2)"/>
      </linearGradient>
      <linearGradient id="af-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity=".20"/>
        <stop offset="50%" stop-color="#ffffff" stop-opacity=".04"/>
        <stop offset="100%" stop-color="#000000" stop-opacity=".14"/>
      </linearGradient>
      <radialGradient id="af-heat" cx="50%" cy="0%" r="90%">
        <stop offset="0%" stop-color="var(--af-heat)" stop-opacity=".85"/>
        <stop offset="100%" stop-color="var(--af-heat)" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="af-cavity-clip">
        <rect x="26" y="58" width="148" height="112" rx="12"/>
      </clipPath>
    </defs>

    <!-- body -->
    <rect class="shell" x="8" y="10" width="184" height="188" rx="22"/>

    <!-- control panel -->
    <g class="panel">
      <rect class="display" x="28" y="22" width="88" height="26" rx="8"/>
      <text class="display-main" x="40" y="40">--:--</text>
      <text class="display-sub" x="108" y="40" text-anchor="end">--\xB0</text>
      <circle class="knob" cx="152" cy="35" r="15"/>
      <circle class="knob-dot" cx="152" cy="26" r="2.6"/>
      <circle class="wifi-led" cx="128" cy="35" r="3"/>
    </g>

    <!-- cooking chamber -->
    <g class="cavity">
      <rect class="cavity-body" x="26" y="58" width="148" height="112" rx="12"/>
      <g clip-path="url(#af-cavity-clip)">
        <rect class="heat-glow" x="26" y="58" width="148" height="112"/>

        <!-- heating element + fan -->
        <g class="heater">
          <path d="M40 74h120" />
          <path d="M46 82h108" />
        </g>
        <g class="fan">
          <circle class="fan-hub" cx="100" cy="78" r="4"/>
          <g class="fan-blades">
            <path d="M100 78c0-9 5-14 12-14 3 6 0 14-12 14z"/>
            <path d="M100 78c9 0 14 5 14 12-6 3-14 0-14-12z"/>
            <path d="M100 78c0 9-5 14-12 14-3-6 0-14 12-14z"/>
            <path d="M100 78c-9 0-14-5-14-12 6-3 14 0 14 12z"/>
          </g>
        </g>

        <!-- rising heat and steam -->
        <g class="heatwaves">
          <path d="M62 132c7-9-7-16 0-25"/>
          <path d="M100 128c7-9-7-16 0-25"/>
          <path d="M138 132c7-9-7-16 0-25"/>
        </g>
        <g class="steam">
          <path d="M76 126c8-11-8-20 0-31"/>
          <path d="M100 120c8-11-8-20 0-31"/>
          <path d="M124 126c8-11-8-20 0-31"/>
        </g>
        <g class="sparkles">
          <path d="M60 100l2.2 5.2L67 107l-5 2-2 5-2-5-5-2 5-2z"/>
          <path d="M142 112l1.8 4.4 4.4 1.8-4.4 1.8-1.8 4.4-1.8-4.4-4.4-1.8 4.4-1.8z"/>
        </g>
      </g>
    </g>

    <!-- drawer: slides out and down, revealing the basket from above -->
    <rect class="drawer-gap" x="26" y="126" width="148" height="52" rx="10"/>
    <g class="drawer">
      <g class="basket-top">
        <ellipse class="basket-rim" cx="100" cy="126" rx="66" ry="14"/>
        <ellipse class="basket-inner" cx="100" cy="127" rx="58" ry="10"/>
        <g class="food-top">
          <ellipse cx="74" cy="126" rx="9" ry="5"/>
          <ellipse cx="92" cy="129" rx="8" ry="4.5"/>
          <ellipse cx="110" cy="125" rx="9" ry="5"/>
          <ellipse cx="127" cy="128" rx="8" ry="4.5"/>
        </g>
      </g>
      <rect class="drawer-body" x="26" y="128" width="148" height="56" rx="12"/>
      <rect class="drawer-seam" x="26" y="128" width="148" height="2" rx="1"/>
      <rect class="drawer-window" x="38" y="136" width="124" height="30" rx="8"/>
      <g class="food">
        <rect x="52" y="146" width="18" height="11" rx="5"/>
        <rect x="74" y="143" width="14" height="14" rx="6"/>
        <rect x="92" y="147" width="20" height="10" rx="5"/>
        <rect x="116" y="144" width="15" height="13" rx="6"/>
        <rect x="135" y="147" width="17" height="10" rx="5"/>
      </g>
      <rect class="handle" x="60" y="172" width="80" height="7" rx="3.5"/>
    </g>

    <!-- probe socket -->
    <g class="probe">
      <circle class="probe-socket" cx="180" cy="96" r="6"/>
      <path class="probe-cable" d="M180 96c14 6 14 22 4 30"/>
    </g>
  </svg>`}function H6(H,e,C){let t=H.querySelector(".display-main"),V=H.querySelector(".display-sub");t&&t.textContent!==e&&(t.textContent=e),V&&V.textContent!==C&&(V.textContent=C)}var kt=`
:host {
  --af-body-1: color-mix(in srgb, var(--card-background-color, #fff) 90%, var(--primary-text-color, #000) 10%);
  --af-body-2: color-mix(in srgb, var(--card-background-color, #fff) 72%, var(--primary-text-color, #000) 28%);
  --af-cavity-1: color-mix(in srgb, var(--card-background-color, #fff) 48%, #241207 52%);
  --af-cavity-2: color-mix(in srgb, var(--card-background-color, #fff) 30%, #150a03 70%);
  --af-heat: #ff7043;
}

/* ---------- gauges ---------- */
.gauges { display: grid; gap: 10px; }
.gauge { display: grid; gap: 5px; }
.gauge .top { display: flex; align-items: center; gap: 6px; font-size: .78rem; color: var(--ap-muted); }
.gauge .top .icon { width: 15px; height: 15px; }
.gauge .top .val { margin-left: auto; color: var(--ap-text); font-weight: 600; font-variant-numeric: tabular-nums; }
.gauge .top .val b { font-size: .95rem; }
.gauge .track { height: 6px; border-radius: 999px; background: var(--ap-line); overflow: hidden; }
.gauge .track > i { display: block; height: 100%; border-radius: 999px; transition: width .8s ease; }
.gauge.heat .track > i { background: linear-gradient(90deg, #ffb74d, var(--af-heat)); }
.gauge.probe .track > i { background: linear-gradient(90deg, #81c784, #43a047); }

.core-temps { font-size: .74rem; color: var(--ap-muted); }
.core-temps > summary {
  cursor: pointer; font-size: .72rem; font-weight: 700; letter-spacing: .05em;
  text-transform: uppercase; color: var(--ap-muted); padding: 4px 0;
}
.core-temps[open] > summary { margin-bottom: 4px; }
.core-temps .row { display: flex; justify-content: space-between; gap: 10px; padding: 1px 0; }
.core-temps .row b { color: var(--ap-text); font-weight: 600; }

/* ---------- appliance illustration ---------- */
.fryer { width: 100%; height: auto; overflow: visible; }
.fryer .shell { fill: url(#af-body); stroke: var(--ap-line); stroke-width: 1.2; }
.fryer .display { fill: color-mix(in srgb, #07131c 84%, var(--card-background-color, #fff)); }
.fryer .display-main, .fryer .display-sub {
  fill: var(--ap-accent); font-weight: 700; font-variant-numeric: tabular-nums;
  font-family: var(--paper-font-body1_-_font-family, inherit);
}
.fryer .display-main { font-size: 13px; }
.fryer .display-sub { font-size: 10px; opacity: .85; }
.fryer .knob { fill: color-mix(in srgb, var(--ap-text) 16%, transparent); }
.fryer .knob-dot { fill: var(--ap-accent); }
.fryer .wifi-led { fill: var(--ap-accent); opacity: .7; }
.fryer .cavity-body { fill: url(#af-cavity); }
.fryer .heat-glow { fill: url(#af-heat); opacity: 0; transition: opacity .6s ease; }
.fryer .heater path {
  stroke: color-mix(in srgb, #ffffff 35%, transparent); stroke-width: 3.4; stroke-linecap: round; fill: none;
  transition: stroke .6s ease;
}
.fryer .fan-hub { fill: color-mix(in srgb, #ffffff 55%, transparent); }
.fryer .fan-blades path { fill: color-mix(in srgb, #ffffff 34%, transparent); }
.fryer .fan-blades { transform-box: view-box; transform-origin: 100px 78px; }
.fryer .heatwaves path, .fryer .steam path {
  stroke-width: 2.6; stroke-linecap: round; fill: none; opacity: 0;
}
.fryer .heatwaves path { stroke: var(--af-heat); }
.fryer .steam path { stroke: color-mix(in srgb, #ffffff 62%, transparent); }
.fryer .sparkles path { fill: var(--success-color, #43a047); opacity: 0; }
.fryer .drawer {
  transform-box: view-box; transform-origin: 100px 156px;
  transition: transform .6s cubic-bezier(.4, 0, .2, 1);
}
.fryer .drawer-gap { fill: #05080b; opacity: 0; transition: opacity .4s ease; }
.fryer .drawer-seam { fill: color-mix(in srgb, var(--ap-text) 16%, transparent); opacity: .7; }
.fryer .basket-top { opacity: 0; transition: opacity .35s ease; }
.fryer .basket-rim { fill: color-mix(in srgb, var(--ap-text) 26%, var(--card-background-color, #fff)); }
.fryer .basket-inner { fill: #241207; }
.fryer .food-top ellipse { fill: #d8a55f; transition: fill .8s ease; }
.fryer .drawer-body { fill: url(#af-body); stroke: var(--ap-line); stroke-width: 1.2; }
.fryer .drawer-window { fill: url(#af-glass); stroke: color-mix(in srgb, var(--ap-text) 12%, transparent); }
.fryer .food rect { fill: #d8a55f; transition: fill .8s ease; }
.fryer .handle { fill: color-mix(in srgb, var(--ap-text) 22%, transparent); }
.fryer .probe-socket { fill: color-mix(in srgb, var(--ap-text) 20%, transparent); }
.fryer .probe-cable { stroke: var(--ap-muted); stroke-width: 2; fill: none; opacity: 0; transition: opacity .3s ease; }

/* state driven behaviour */
.probe-plugged .fryer .probe-socket { fill: var(--success-color, #43a047); }
.probe-plugged .fryer .probe-cable { opacity: .8; }

.heating .fryer .heat-glow { opacity: 1; }
.heating .fryer .heater path { stroke: var(--af-heat); animation: glow 2.4s ease-in-out infinite; }

.cooking .fryer .fan-blades { animation: spin 1.1s linear infinite; }
.cooking .fryer .heatwaves path { animation: rise 2.6s ease-in-out infinite; }
.cooking .fryer .heatwaves path:nth-child(2) { animation-delay: .5s; }
.cooking .fryer .heatwaves path:nth-child(3) { animation-delay: 1s; }
.cooking .fryer .food rect, .cooking .fryer .food-top ellipse { fill: #c07f33; }
.cooking .fryer .wifi-led { animation: blink 2.4s ease-in-out infinite; }

.preheat .fryer .fan-blades { animation: spin 1.6s linear infinite; }

.steam-mode .fryer .steam path { animation: rise 3.2s ease-in-out infinite; }
.steam-mode .fryer .steam path:nth-child(2) { animation-delay: .7s; }
.steam-mode .fryer .steam path:nth-child(3) { animation-delay: 1.4s; }
.steam-mode .fryer .heatwaves path { animation: none; opacity: 0; }

.paused .fryer .fan-blades { animation: spin 5s linear infinite; }
.paused .fryer .heatwaves path { animation: none; opacity: .18; }

.done .fryer .food rect, .done .fryer .food-top ellipse { fill: #a75f22; }
.done .fryer .sparkles path { animation: twinkle 2.4s ease-in-out infinite; }
.done .fryer .sparkles path:nth-child(2) { animation-delay: .8s; }

.off .fryer { filter: saturate(.3); }
.off .fryer .display-main, .off .fryer .display-sub { fill: color-mix(in srgb, var(--ap-muted) 55%, transparent); }
.off .fryer .wifi-led { fill: color-mix(in srgb, var(--ap-muted) 50%, transparent); }

/* pulled out: the drawer comes down and toward the viewer, basket visible */
.drawer-open .fryer .drawer {
  transform: translateY(30px) scale(1.07);
  filter: drop-shadow(0 8px 12px rgba(0, 0, 0, .3));
}
.drawer-open .fryer .basket-top { opacity: 1; }
.drawer-open .fryer .drawer-seam { opacity: 0; }
.drawer-open .fryer .drawer-gap { opacity: 1; }
.drawer-open .fryer .heat-glow { opacity: .35; }

/* shake / flip reminder */
.shake-now:not(.drawer-open) .fryer .drawer { animation: shake .7s ease-in-out infinite; }
.shake-now .fryer .drawer-body { stroke: var(--ap-accent); stroke-width: 2; }
.shake-now .fryer .drawer-window { animation: glow 1.2s ease-in-out infinite; }
.shake-now .fryer .food rect { animation: hop .5s ease-in-out infinite; }
.shake-now .fryer .food rect:nth-child(2) { animation-delay: .08s; }
.shake-now .fryer .food rect:nth-child(3) { animation-delay: .16s; }
.shake-now .fryer .food rect:nth-child(4) { animation-delay: .24s; }
.shake-now .fryer .food rect:nth-child(5) { animation-delay: .32s; }
.shake-now .fryer .food-top ellipse { animation: hop .5s ease-in-out infinite; }
.shake-now .fryer .food-top ellipse:nth-child(2) { animation-delay: .1s; }
.shake-now .fryer .food-top ellipse:nth-child(3) { animation-delay: .2s; }
.shake-now .fryer .food-top ellipse:nth-child(4) { animation-delay: .3s; }

@keyframes spin { to { transform: rotate(360deg); } }
@keyframes blink { 0%, 100% { opacity: .8; } 50% { opacity: .2; } }
@keyframes glow { 0%, 100% { opacity: .75; } 50% { opacity: 1; } }
@keyframes rise {
  0% { opacity: 0; transform: translateY(8px) scale(.92); }
  40% { opacity: .8; }
  100% { opacity: 0; transform: translateY(-18px) scale(1.05); }
}
@keyframes twinkle {
  0%, 100% { opacity: 0; transform: scale(.7); }
  50% { opacity: 1; transform: scale(1); }
}
@keyframes shake {
  0%, 100% { transform: translateX(0) rotate(0deg); }
  20% { transform: translateX(-5px) rotate(-1.2deg); }
  60% { transform: translateX(5px) rotate(1.2deg); }
}
@keyframes hop {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}
`,V6=z+kt;var x3={language:"auto",compact:!1,animate:!0,show_methods:!0,show_presets:!0,show_settings:!0,show_probe:!0,show_details:!0,show_controls:!0};function r6(H,e){if(H==null)return null;let C=Math.max(0,Math.round(H));if(C>=3600){let r=Math.floor(C/3600),L=Math.round(C%3600/60);return{value:`${r}:${String(L).padStart(2,"0")}`,unit:e("ui.hour_short")}}let t=Math.floor(C/60),V=C%60;return{value:`${t}:${String(V).padStart(2,"0")}`,unit:e("ui.minute_short")}}var v3=class extends HTMLElement{static getConfigElement(){return document.createElement(c2)}static getStubConfig(e){let C=t5(e);return{type:`custom:${d1}`,device:C[0]?.id}}constructor(){super(),this.attachShadow({mode:"open"}),this._sections={},this._signatures={},this._built=!1}setConfig(e){this._config={...x3,...e||{}},this._signatures={},this._hass&&this._render()}set hass(e){this._hass=e,this._render()}get hass(){return this._hass}connectedCallback(){this._timer=window.setInterval(()=>this._render(),3e4)}disconnectedCallback(){this._timer&&window.clearInterval(this._timer),this._timer=void 0}getCardSize(){return this._config?.compact?5:8}getGridOptions(){return{columns:12,min_columns:6,rows:this._config?.compact?6:"auto"}}_build(){let e=document.createElement("style");e.textContent=V6;let C=document.createElement("ha-card"),t=document.createElement("div");t.className="wrap",t.addEventListener("click",V=>this._onClick(V));for(let V of["header","hero","alerts","gauges","methods","presets","settings","controls","details"]){let r=document.createElement("div");r.dataset.section=V,this._sections[V]=r,t.appendChild(r)}C.appendChild(t),this.shadowRoot.replaceChildren(e,C),this._wrap=t,this._built=!0}_render(){if(!this._hass||!this._config)return;this._built||this._build();let e=C5(e5(this._config,this._hass)),C=C6(this._hass,this._config);if(this._model=C,!C.ok){this._renderEmpty(C,e);return}this._emptyShown=!1,this._applyHostClasses(C),this._section("header",this._headerHtml(C,e)),this._heroSection(C,e),this._section("alerts",this._alertsHtml(C,e)),this._section("gauges",this._gaugesHtml(C,e)),this._section("methods",this._config.show_methods?this._methodsHtml(C,e):""),this._section("presets",this._config.show_presets?this._presetsHtml(C,e):""),this._section("settings",this._config.show_settings?this._settingsHtml(C,e):""),this._section("controls",this._config.show_controls?this._controlsHtml(C,e):""),this._section("details",this._config.show_details?this._detailsHtml(C,e):"")}_renderEmpty(e,C){if(this._emptyShown!==e.reason){this._emptyShown=e.reason,this._signatures={};for(let t of Object.values(this._sections))t.innerHTML="";this._sections.header.innerHTML=`
      <div class="empty">
        ${d("fryer")}
        <div>${a(C(`ui.${e.reason}`))}</div>
      </div>`}}_section(e,C){this._signatures[e]!==C&&(this._signatures[e]=C,this._sections[e].innerHTML=C,this._sections[e].hidden=!C)}_applyHostClasses(e){let C=["wrap"];this._config.compact&&C.push("compact"),this._config.animate||C.push("no-animation"),C.push(`accent-${e.accent}`),e.status===x.COOKING&&C.push("cooking","busy"),e.status===x.PRECOOK&&C.push("preheat","busy","heating"),e.status===x.MAINTAIN&&C.push("cooking"),(e.status===x.PAUSE||e.status===x.USER_ACTION)&&C.push("paused"),e.status===x.FINISH&&C.push("done"),[x.STANDBY,x.POWERSAVE].includes(e.status)&&C.push("off"),e.heating&&B1.includes(e.status)&&C.push("heating"),e.steam&&B1.includes(e.status)&&C.push("steam-mode"),e.drawerOpen&&C.push("drawer-open"),e.probe.plugged&&C.push("probe-plugged"),(e.shake||e.flip)&&C.push("shake-now");let t=C.join(" ");this._wrap.className!==t&&(this._wrap.className=t)}_headerHtml(e,C){let t=a(e.name||C("card_name")),V=e.recipe||(e.method?C(`method.${e.method}`):""),r=[];return e.drawerOpen&&r.push(`<span class="warn" title="${C("ui.drawer")}: ${C("ui.drawer_open")}">${d("drawer")}</span>`),e.probe.plugged&&r.push(`<span title="${C("ui.probe")}">${d("probe")}</span>`),e.error&&r.push(`<span class="bad" title="${C("alert.error")} ${e.error}">${d("error")}</span>`),`
      <div class="header">
        <div>
          <div class="title" data-action="more-info">${t}</div>
          ${V?`<div class="sub">${a(V)}</div>`:""}
        </div>
        <div class="spacer"></div>
        <div class="badges">${r.join("")}</div>
        <div class="pill">${d(this._statusIcon(e))}${a(C(`status.${e.status}`))}</div>
      </div>`}_statusIcon(e){switch(e.status){case x.COOKING:return"heat";case x.PRECOOK:return"temperature";case x.PAUSE:return"pause";case x.USER_ACTION:return"alert";case x.MAINTAIN:return"warm";case x.FINISH:return"check";case x.IDLE:case x.SETTING:case x.PARASETTING:return"play";default:return"power"}}_heroSection(e,C){this._sections.hero.querySelector(".fryer")||(this._sections.hero.innerHTML=`
        <div class="hero">
          <div class="fryer-wrap" data-action="more-info">${t6()}</div>
          <div class="status"></div>
        </div>`,this._statusNode=this._sections.hero.querySelector(".status"));let t=this._statusHtml(e,C);this._signatures.status!==t&&(this._signatures.status=t,this._statusNode.innerHTML=t);let V=r6(e.remaining,C),r=Y1.includes(e.status)&&V&&e.remaining>0;H6(this._sections.hero,e.status===x.STANDBY||e.status===x.POWERSAVE?"":r?V.value:"--:--",e.currentTemp!==null&&e.status!==x.STANDBY?`${Math.round(e.currentTemp)}\xB0`:"")}_statusHtml(e,C){let t=[],V=e.status===x.PRECOOK&&e.targetTemp?`<span class="phase-text">${Math.round(e.targetTemp)} ${a(e.tempUnit)}</span>`:e.resting?`<span class="phase-text">${a(C("alert.resting"))}</span>`:"";t.push(`
      <div class="status-line">
        <span class="state-text">${a(C(`status.${e.status}`))}</span>
        ${V}
      </div>`),(e.method||e.recipe)&&t.push(`
        <div class="program-line">
          ${d(A2[e.method]?.icon||"manual")}
          <span>${a(e.recipe||C(`method.${e.method}`))}</span>
        </div>`);let r=r6(e.remaining,C);if(Y1.includes(e.status)&&r&&e.remaining>0){let L=e.finishAt?`<span class="at">${d("clock")}${a(C("ui.ready_at"))} ${R(e.finishAt,this._hass)}</span>`:"";t.push(`
        <div class="countdown">
          <span class="value">${r.value}</span><span class="unit">${r.unit}</span>${L}
        </div>`)}else e.status===x.FINISH?t.push(`
        <div class="countdown">
          <span class="at">${d("check")}${a(C("ui.finished_hint"))}</span>
        </div>`):e.controls.temperature?.value&&e.controls.time?.value&&t.push(`
        <div class="countdown">
          <span class="value">${Math.round(e.controls.temperature.value)}\xB0</span>
          <span class="unit">${a(e.tempUnit.replace("\xB0",""))}</span>
          <span class="at">${d("timer")}${Math.round(e.controls.time.value)} ${a(C("ui.minute_short"))}</span>
        </div>`);return(Y1.includes(e.status)||e.status===x.FINISH)&&t.push(`<div class="bar"><i style="width:${Math.round(e.progress*100)}%"></i></div>`),t.join("")}_alertsHtml(e,C){let t=[];if(e.error&&t.push({severity:"error",text:`${C("alert.error")}: ${e.error}`,iconName:"error"}),e.drawerOpen){let V=B1.includes(e.status);t.push({severity:V?"warning":"info",text:C(V?"alert.drawer_open":"alert.drawer_open_idle"),iconName:"drawer",pulse:V})}return e.shake&&t.push({severity:"warning",text:C("alert.shake"),iconName:"shake",pulse:!0}),e.flip&&t.push({severity:"warning",text:C("alert.flip"),iconName:"flip",pulse:!0}),e.status===x.USER_ACTION&&!e.shake&&!e.flip&&t.push({severity:"warning",text:C("alert.user_action"),iconName:"alert",pulse:!0}),e.probe.required&&!e.probe.plugged&&t.push({severity:"warning",text:C("alert.probe_required"),iconName:"probe"}),e.resting&&t.push({severity:"info",text:C("alert.resting"),iconName:"timer"}),t.length?`<div class="alerts">${t.map(V=>`<div class="alert ${V.severity}${V.pulse?" pulse":""}">${d(V.iconName)}<span>${a(V.text)}</span></div>`).join("")}</div>`:""}_gaugesHtml(e,C){let t=[],V=a(e.tempUnit);if(e.currentTemp!==null||e.targetTemp!==null){let r=e.currentTemp!==null&&e.targetTemp?Math.min(1,Math.max(0,e.currentTemp/e.targetTemp)):0,L=e.targetTemp!==null&&e.targetTemp>0?`<b>${Math.round(e.currentTemp??0)}</b> / ${Math.round(e.targetTemp)} ${V}`:`<b>${Math.round(e.currentTemp??0)}</b> ${V}`;t.push(`
        <div class="gauge heat">
          <div class="top">${d("temperature")}<span>${a(C("ui.temperature"))}</span>
            <span class="val">${L}</span></div>
          <div class="track"><i style="width:${Math.round(r*100)}%"></i></div>
        </div>`)}if(this._config.show_probe&&e.probe.plugged){let r=e.probe.target?`<b>${Math.round(e.probe.current??0)}</b> / ${Math.round(e.probe.target)} ${V}`:`<b>${Math.round(e.probe.current??0)}</b> ${V}`;t.push(`
        <div class="gauge probe">
          <div class="top">${d("probe")}<span>${a(C("ui.probe_core"))}</span>
            <span class="val">${r}</span></div>
          <div class="track"><i style="width:${Math.round(e.probe.progress*100)}%"></i></div>
        </div>`)}return t.length?`<div class="gauges">${t.join("")}</div>`:""}_methodsHtml(e,C){if(!e.entities.sel_method||!e.methodOptions.length)return"";let t=X2.includes(e.status),V=e.methodOptions.map(L=>{let i=A2[L.key],o=i?C(`method.${L.key}`):L.label,n=C(`method_hint.${L.key}`,"");return`<button class="chip" type="button" data-action="method" data-value="${a(L.label)}"
        aria-pressed="${L.key===e.method}" ${n?`title="${a(n)}"`:""}
        ${t?"":"disabled"}>
        ${d(i?.icon||"manual")}<span>${a(o)}</span></button>`}),r=e.method?a(C(`method_hint.${e.method}`,"")):"";return`
      <div class="section">
        <div class="section-title">${a(C("ui.method"))}</div>
        <div class="chips">${V.join("")}</div>
        ${r?`<div class="note">${r}</div>`:""}
      </div>`}_presetsHtml(e,C){if(!e.entities.sel_preset||!e.presetOptions.length)return"";let t=X2.includes(e.status),V=e.presetOptions.map(r=>`<button class="chip" type="button" data-action="preset" data-value="${a(r)}"
        aria-pressed="${r===e.presetSelected}" ${t?"":"disabled"}>
        ${d("star")}<span>${a(r)}</span></button>`);return`
      <div class="section">
        <div class="section-title">${a(C("ui.presets"))}</div>
        <div class="chips">${V.join("")}</div>
      </div>`}_settingsHtml(e,C){let t=X2.includes(e.status)||e.status===x.PAUSE,V=[],r=(o,n,M,s,l)=>{if(!M||!e.entities[l])return"";let p=M.value??M.min,A=t&&p>M.min,u=t&&p<M.max;return`
        <div class="stepper">
          <span class="label">${a(n)}</span>
          <div class="row">
            <button class="step-btn" type="button" data-action="step" data-value="${o}" data-dir="-1"
              ${A?"":"disabled"} aria-label="\u2212">\u2212</button>
            <span class="value">${Math.round(p)}${a(s)}</span>
            <button class="step-btn" type="button" data-action="step" data-value="${o}" data-dir="1"
              ${u?"":"disabled"} aria-label="+">+</button>
          </div>
        </div>`},L=[r("temperature",C("ui.temperature"),e.controls.temperature,` ${e.tempUnit}`,"num_temp"),r("time",C("ui.cook_time"),e.controls.time,` ${C("ui.minute_short")}`,"num_time"),e.probe.plugged?r("probe",C("ui.probe_core"),e.controls.probe,` ${e.tempUnit}`,"num_probe"):""].filter(Boolean);L.length&&V.push(`<div class="steppers">${L.join("")}</div>`);let i=[];if(e.entities.num_temp&&i.push(...K9.map(o=>`<button class="chip" type="button" data-action="set" data-value="temperature:${o}"
            aria-pressed="${Math.round(e.controls.temperature?.value??-1)===o}" ${t?"":"disabled"}>
            ${d("temperature")}<span>${o}\xB0</span></button>`)),e.entities.num_time&&i.push(...Q9.filter(o=>o<=(e.controls.time?.max??60)).map(o=>`<button class="chip" type="button" data-action="set" data-value="time:${o}"
            aria-pressed="${Math.round(e.controls.time?.value??-1)===o}" ${t?"":"disabled"}>
            ${d("timer")}<span>${o} ${a(C("ui.minute_short"))}</span></button>`)),e.entities.num_airspeed){let o=e.controls.airspeed?.value;i.push(`<button class="chip" type="button" data-action="set" data-value="airspeed:1"
          aria-pressed="${o===1}" ${t?"":"disabled"}>
          ${d("fan")}<span>${a(C("ui.airspeed_low"))}</span></button>`,`<button class="chip" type="button" data-action="set" data-value="airspeed:2"
          aria-pressed="${o===2}" ${t?"":"disabled"}>
          ${d("fan")}<span>${a(C("ui.airspeed_high"))}</span></button>`)}if(i.length&&V.push(`<div class="chips">${i.join("")}</div>`),this._config.show_probe&&e.probe.plugged){let o=j9.map(n=>`<div class="row"><span>${a(C(`ui.food.${n.food}`))} \u2013 ${a(C(`ui.doneness.${n.doneness}`))}</span><b>${n.range}</b></div>`).join("");V.push(`
        <details class="core-temps">
          <summary>${a(C("ui.core_temp_help"))}</summary>
          ${o}
        </details>`)}return V.length?`
      <div class="section">
        <div class="section-title">${a(C("ui.settings"))}</div>
        ${V.join("")}
      </div>`:""}_controlsHtml(e,C){let V=(U9[e.status]||[]).filter(L=>e.entities[J2[L].entity]).map(L=>{let i=J2[L],o=e.drawerOpen&&["start"].includes(L);return`<button class="btn ${i.style}" type="button" data-action="command" data-value="${L}"
          ${o?"disabled":""}>
          ${d(i.icon)}<span>${a(C(`command.${L}`))}</span></button>`});if(!V.length)return"";let r=e.drawerOpen?`<div class="note">${d("drawer")}${a(C("alert.drawer_open_idle"))}</div>`:"";return`<div class="section"><div class="controls">${V.join("")}</div>${r}</div>`}_detailsHtml(e,C){let t=[],V=(r,L,i)=>{L==null||L===""||t.push(`
        <div class="detail">
          <span class="k">${a(C(`ui.${r}`))}</span>
          <span class="v">${d(i)}${a(String(L))}</span>
        </div>`)};return e.drawerOpen!==null&&V("drawer",e.drawerOpen?C("ui.drawer_open"):C("ui.drawer_closed"),"drawer"),e.airspeed!==null&&V("airspeed",e.airspeed>=2?C("ui.airspeed_high"):C("ui.airspeed_low"),"fan"),e.total&&V("total_time",`${Math.round(e.total/60)} ${C("ui.minute_short")}`,"timer"),e.preheatEnabled!==null?V("preheat",e.preheatEnabled?C("ui.on"):C("ui.off"),"temperature"):e.preheatStatus&&V("preheat",this._onOff(e.preheatStatus,C),"temperature"),e.keepWarm&&V("keep_warm",this._onOff(e.keepWarm,C),"warm"),e.stage&&V("stage",e.stage,"info"),e.voltage!==null&&V("voltage",`${e.voltage} V`,"info"),e.error&&V("error_code",e.error,"error"),t.length?`
      <div class="section">
        <div class="section-title">${a(C("ui.details"))}</div>
        <div class="details">${t.join("")}</div>
      </div>`:""}_onOff(e,C){let t=String(e).toLowerCase();return["on","true","yes","1"].includes(t)?C("ui.on"):["off","false","no","0"].includes(t)?C("ui.off"):e}_onClick(e){let C=e.target.closest("[data-action]");if(!C||C.hasAttribute("disabled"))return;let{action:t,value:V,dir:r}=C.dataset,L=this._model;if(!(!L?.ok&&t!=="more-info"))switch(t){case"more-info":this._moreInfo(L?.entities?.status);break;case"method":this._haptic("light"),this._call("select","select_option",{entity_id:L.entities.sel_method,option:V});break;case"preset":this._haptic("light"),this._call("select","select_option",{entity_id:L.entities.sel_preset,option:V});break;case"step":this._step(V,Number(r));break;case"set":{let[i,o]=V.split(":");this._setControl(i,Number(o));break}case"command":{let i=J2[V];this._haptic("medium"),this._call(i.service[0],i.service[1],{entity_id:L.entities[i.entity]});break}default:break}}_controlEntity(e){return{temperature:"num_temp",time:"num_time",probe:"num_probe",airspeed:"num_airspeed"}[e]}_step(e,C){let t=this._model.controls[e];if(!t)return;let V=t.value??t.min,r=Math.min(t.max,Math.max(t.min,V+C*t.step));r!==V&&this._setControl(e,r)}_setControl(e,C){let t=this._model.entities[this._controlEntity(e)];if(!t)return;let V=this._model.controls[e],r=V?Math.min(V.max,Math.max(V.min,C)):C;this._haptic("light"),this._call("number","set_value",{entity_id:t,value:r})}_call(e,C,t){return t.entity_id?this._hass.callService(e,C,t):Promise.resolve()}_moreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_haptic(e){this.dispatchEvent(new CustomEvent("haptic",{detail:e,bubbles:!0,composed:!0}))}};function L6(){customElements.get(d1)||(customElements.define(d1,v3),window.customCards=window.customCards||[],window.customCards.push({type:d1,name:"Philips Airfryer Card",description:"Rich status card for Philips airfryers: cooking status, drawer, temperature, probe, timers and controls.",preview:!0,documentationURL:"https://github.com/gabor-io/ha-appliance-custom-card"}),console.info(`%c ${d1} %c ${I9} `,"color:#fff;background:#f4511e;font-weight:700;border-radius:3px 0 0 3px","color:#f4511e;background:#fbe9e7;font-weight:700;border-radius:0 3px 3px 0"))}var Ot=D({cardName:d1,toggles:["show_methods","show_presets","show_settings","show_probe","show_details","show_controls","compact","animate"],defaults:x3,listDevices:t5,getLanguage:e5,translator:C5,languages:u3});function i6(){customElements.get(c2)||customElements.define(c2,Ot)}i6();L6();var p1="skoda-car-card",u2="skoda-car-card-editor",a6="1.36.1",o6=["front_left","front_right","rear_left","rear_right"],h3={front_left:"fl",front_right:"fr",rear_left:"rl",rear_right:"rr"};var n6=["fuel_level","gas_level","battery_percentage"],M6=["range","combustion_range","electric_range","gas_range"],s6=[["last_trip_mileage","range"],["last_trip_travel_time","travel_time"],["last_trip_average_speed","gauge"],["last_trip_average_fuel_consumption","fuel"],["last_trip_average_electric_consumption","charger"],["overall_mileage","odometer"],["overall_travel_time","travel_time"],["overall_average_speed","gauge"],["overall_average_fuel_consumption","fuel"],["overall_average_electric_consumption","charger"]],l6=[["inspection","service"],["inspection_in_km","service"],["oil_service_in_days","adblue"],["oil_service_in_km","adblue"]],d6=[["software_version","software"],["car_captured","history"],["operation","info"],["service_event","info"],["camping_mode_ends_at","ac"]],p6=[["charging_state","charger"],["charging_power","charger"],["charging_rate","charger"],["remaining_charging_time","travel_time"],["target_battery_percentage","battery_car"],["electric_range","range"]];var Et={card_name:"Aut\xF3",status:{parked:"Parkol",moving:"\xDAton",offline:"Nem el\xE9rhet\u0151",charging:"T\xF6lt\xE9s"},opening:{door_front_left:"Bal els\u0151 ajt\xF3",door_front_right:"Jobb els\u0151 ajt\xF3",door_rear_left:"Bal h\xE1ts\xF3 ajt\xF3",door_rear_right:"Jobb h\xE1ts\xF3 ajt\xF3",window_front_left:"Bal els\u0151 ablak",window_front_right:"Jobb els\u0151 ablak",window_rear_left:"Bal h\xE1ts\xF3 ablak",window_rear_right:"Jobb h\xE1ts\xF3 ablak",trunk:"Csomagtart\xF3",bonnet:"Motorh\xE1ztet\u0151",sunroof:"Tet\u0151ablak"},state:{open:"nyitva",closed:"z\xE1rva",lowered:"leh\xFAzva",up:"felh\xFAzva",on:"be",off:"ki",locked:"Z\xE1rva",unlocked:"Nyitva",unknown:"ismeretlen",none:"nincs"},alert:{door_open:"{name} nyitva",doors_open:"{count} ajt\xF3 nyitva",window_open:"{name} leh\xFAzva",windows_open:"{count} ablak leh\xFAzva",trunk_open:"Csomagtart\xF3 nyitva",bonnet_open:"Motorh\xE1ztet\u0151 nyitva",sunroof_open:"Tet\u0151ablak nyitva",lights_on:"Parkol\xF3f\xE9ny \xE9g",unlocked:"Az aut\xF3 nincs lez\xE1rva",all_closed:"Minden ny\xEDl\xE1sz\xE1r\xF3 z\xE1rva",offline:"Az aut\xF3 nem el\xE9rhet\u0151 (alszik vagy nincs t\xE9rer\u0151)"},section:{openings:"Ny\xEDl\xE1sz\xE1r\xF3k",drive:"Menetadatok",trip:"\xD6sszes\xEDtett utak",service:"Szerviz",last_trip:"Utols\xF3 \xFAt",score:"Pontsz\xE1m",charging:"T\xF6lt\xE9s",climate:"Kl\xEDma",system:"Poz\xEDci\xF3 \xE9s rendszer",extra:"Tov\xE1bbi entit\xE1sok"},ui:{range:"Hat\xF3t\xE1v",fuel:"\xDCzemanyag",level:"T\xF6lt\xF6tts\xE9g",odometer:"Km \xF3ra",outside:"K\xFCls\u0151 h\u0151m\xE9rs\xE9klet",adblue:"AdBlue hat\xF3t\xE1v",doors:"Ajt\xF3k",windows:"Ablakok",position:"Hely",last_update:"Utols\xF3 adat",updated:"Friss\xEDtve",not_configured:"Nem tal\xE1lhat\xF3 MySkoda aut\xF3. V\xE1laszd ki az eszk\xF6zt a k\xE1rtya be\xE1ll\xEDt\xE1saiban.",unavailable:"Az aut\xF3 entit\xE1sai nem \xE9rhet\u0151k el.",in_motion:"Mozg\xE1sban",reachable:"online",not_reachable:"offline",battery_protection:"akkumul\xE1tor-v\xE9delem",lights:"Parkol\xF3f\xE9ny",lights_on:"parkol\xF3f\xE9ny \xE9g",charging_plug:"csatlakoztatva",climate_state:"Kl\xEDma",target_temp:"C\xE9l h\u0151m\xE9rs\xE9klet",current_temp:"Bels\u0151 h\u0151m\xE9rs\xE9klet",read_only:"Csak \xE1llapotjelz\xE9s \u2013 a k\xE1rtya nem vez\xE9rli az aut\xF3t."},primary:{outside_temperature:"K\xFCls\u0151 h\u0151m.",adblue_range:"AdBlue",inspection:"Szerviz"},panel:{inspection:"Szerviz",inspection_in_km:"Km-ig",oil_service_in_days:"Olaj",oil_service_in_km:"Olaj km",last_trip_mileage:"T\xE1v",last_trip_travel_time:"Id\u0151",last_trip_average_fuel_consumption:"Fogy.",last_trip_average_electric_consumption:"Fogy.",score_daily:"Napi",score_weekly:"Heti",score_monthly:"Havi"},entity:{mileage:"Km \xF3ra",range:"Hat\xF3t\xE1v",combustion_range:"Hat\xF3t\xE1v (\xFCzemanyag)",electric_range:"Hat\xF3t\xE1v (elektromos)",gas_range:"Hat\xF3t\xE1v (g\xE1z)",fuel_level:"Tankszint",gas_level:"G\xE1zszint",battery_percentage:"Akkumul\xE1tor",adblue_range:"AdBlue hat\xF3t\xE1v",outside_temperature:"K\xFCls\u0151 h\u0151m\xE9rs\xE9klet",inspection:"K\xF6telez\u0151 szervizig",inspection_in_km:"K\xF6telez\u0151 szervizig h\xE1tral\xE9v\u0151 t\xE1v",oil_service_in_days:"Olajcser\xE9ig",oil_service_in_km:"Olajcser\xE9ig h\xE1tral\xE9v\u0151 t\xE1v",software_version:"Szoftver verzi\xF3",car_captured:"Utols\xF3 adat",operation:"Utols\xF3 m\u0171velet",service_event:"Utols\xF3 szervizesem\xE9ny",camping_mode_ends_at:"Camping m\xF3d v\xE9ge",last_trip_mileage:"Utols\xF3 \xFAt \u2013 t\xE1v",last_trip_travel_time:"Utols\xF3 \xFAt \u2013 id\u0151",last_trip_average_speed:"Utols\xF3 \xFAt \u2013 \xE1tlagsebess\xE9g",last_trip_average_fuel_consumption:"Utols\xF3 \xFAt \u2013 fogyaszt\xE1s",last_trip_average_electric_consumption:"Utols\xF3 \xFAt \u2013 fogyaszt\xE1s (el.)",overall_mileage:"\xD6sszesen \u2013 t\xE1v",overall_travel_time:"\xD6sszesen \u2013 id\u0151",overall_average_speed:"\xD6sszesen \u2013 \xE1tlagsebess\xE9g",overall_average_fuel_consumption:"\xD6sszesen \u2013 fogyaszt\xE1s",overall_average_electric_consumption:"\xD6sszesen \u2013 fogyaszt\xE1s (el.)",charging_state:"T\xF6lt\xE9s \xE1llapota",charging_power:"T\xF6lt\xE9si teljes\xEDtm\xE9ny",charging_rate:"T\xF6lt\xE9si sebess\xE9g",charge_type:"T\xF6lt\xE9s t\xEDpusa",remaining_charging_time:"H\xE1tral\xE9v\u0151 t\xF6lt\xE9si id\u0151",target_battery_percentage:"C\xE9l t\xF6lt\xF6tts\xE9g"},editor:{device:"Eszk\xF6z",device_auto:"Automatikus felismer\xE9s",name:"N\xE9v",language:"Nyelv",language_auto:"Automatikus (HA nyelve)",sections:"L\xE1that\xF3 szekci\xF3k",show_alerts:"Figyelmeztet\xE9sek",show_panels:"Szerviz / \xFAt / pontsz\xE1m panelek",show_drive:"Menetadatok",show_trip:"Utak",show_service:"Szerviz",show_charging:"T\xF6lt\xE9s",show_climate:"Kl\xEDma",show_system:"Poz\xEDci\xF3 \xE9s rendszer",show_extra:"Tov\xE1bbi entit\xE1sok",compact:"Kompakt elrendez\xE9s",animate:"Anim\xE1ci\xF3k"}},$t={card_name:"Car",status:{parked:"Parked",moving:"Driving",offline:"Not reachable",charging:"Charging"},opening:{door_front_left:"Front left door",door_front_right:"Front right door",door_rear_left:"Rear left door",door_rear_right:"Rear right door",window_front_left:"Front left window",window_front_right:"Front right window",window_rear_left:"Rear left window",window_rear_right:"Rear right window",trunk:"Trunk",bonnet:"Bonnet",sunroof:"Sunroof"},state:{open:"open",closed:"closed",lowered:"open",up:"closed",on:"on",off:"off",locked:"Locked",unlocked:"Unlocked",unknown:"unknown",none:"not fitted"},alert:{door_open:"{name} is open",doors_open:"{count} doors are open",window_open:"{name} is open",windows_open:"{count} windows are open",trunk_open:"Trunk is open",bonnet_open:"Bonnet is open",sunroof_open:"Sunroof is open",lights_on:"Parking lights are on",unlocked:"The car is not locked",all_closed:"Everything is closed",offline:"The car is not reachable (asleep or out of coverage)"},section:{openings:"Openings",drive:"Drive data",trip:"Overall trips",service:"Service",last_trip:"Last trip",score:"Score",charging:"Charging",climate:"Climate",system:"Position and system",extra:"Other entities"},ui:{range:"Range",fuel:"Fuel",level:"Level",odometer:"Odometer",outside:"Outside temperature",adblue:"AdBlue range",doors:"Doors",windows:"Windows",position:"Location",last_update:"Last update",updated:"Updated",not_configured:"No MySkoda vehicle found. Pick the device in the card settings.",unavailable:"The vehicle entities are unavailable.",in_motion:"In motion",reachable:"online",not_reachable:"offline",battery_protection:"battery protection",lights:"Parking lights",lights_on:"parking lights on",charging_plug:"plugged in",climate_state:"Air conditioning",target_temp:"Target temperature",current_temp:"Cabin temperature",read_only:"Status only - this card never controls the car."},primary:{outside_temperature:"Outside",adblue_range:"AdBlue",inspection:"Service"},panel:{inspection:"Service",inspection_in_km:"In",oil_service_in_days:"Oil",oil_service_in_km:"Oil in",last_trip_mileage:"Distance",last_trip_travel_time:"Time",last_trip_average_fuel_consumption:"Cons.",last_trip_average_electric_consumption:"Cons.",score_daily:"Daily",score_weekly:"Weekly",score_monthly:"Monthly"},entity:{mileage:"Odometer",range:"Range",combustion_range:"Range (fuel)",electric_range:"Range (electric)",gas_range:"Range (gas)",fuel_level:"Fuel level",gas_level:"Gas level",battery_percentage:"Battery",adblue_range:"AdBlue range",outside_temperature:"Outside temperature",inspection:"Next service in",inspection_in_km:"Next service in (distance)",oil_service_in_days:"Oil service in",oil_service_in_km:"Oil service in",software_version:"Software version",car_captured:"Last update",operation:"Last operation",service_event:"Last service event",camping_mode_ends_at:"Camping mode ends",last_trip_mileage:"Last trip - distance",last_trip_travel_time:"Last trip - time",last_trip_average_speed:"Last trip - average speed",last_trip_average_fuel_consumption:"Last trip - consumption",last_trip_average_electric_consumption:"Last trip - consumption (el.)",overall_mileage:"Overall - distance",overall_travel_time:"Overall - time",overall_average_speed:"Overall - average speed",overall_average_fuel_consumption:"Overall - consumption",overall_average_electric_consumption:"Overall - consumption (el.)",charging_state:"Charging state",charging_power:"Charging power",charging_rate:"Charging rate",charge_type:"Charge type",remaining_charging_time:"Remaining charging time",target_battery_percentage:"Target battery level"},editor:{device:"Device",device_auto:"Auto detect",name:"Name",language:"Language",language_auto:"Automatic (HA language)",sections:"Visible sections",show_alerts:"Alerts",show_panels:"Service / trip / score panels",show_drive:"Drive data",show_trip:"Trips",show_service:"Service",show_charging:"Charging",show_climate:"Climate",show_system:"Position and system",show_extra:"Other entities",compact:"Compact layout",animate:"Animations"}},c6={hu:Et,en:$t},f3=Object.keys(c6);function V5(H,e){return P(H,e,f3)}function r5(H){return B(c6,H)}var L5="myskoda",Tt={lock_vehicle:["binary_sensor","vehicle_lock","vehicle_locked"],lock_doors:["binary_sensor","doors_lock","doors_locked"],doors_open:["binary_sensor","doors_open","doors_open"],windows_open:["binary_sensor","windows_open","windows"],trunk:["binary_sensor","trunk_open","trunk"],bonnet:["binary_sensor","bonnet_open","bonnet"],sunroof:["binary_sensor","sunroof_open","sunroof"],door_front_left:["binary_sensor","door_open_front_left","door_front_left"],door_front_right:["binary_sensor","door_open_front_right","door_front_right"],door_rear_left:["binary_sensor","door_open_rear_left","door_rear_left"],door_rear_right:["binary_sensor","door_open_rear_right","door_rear_right"],window_front_left:["binary_sensor","window_open_front_left","window_front_left"],window_front_right:["binary_sensor","window_open_front_right","window_front_right"],window_rear_left:["binary_sensor","window_open_rear_left","window_rear_left"],window_rear_right:["binary_sensor","window_open_rear_right","window_rear_right"],lights:["binary_sensor","parkinglights_on","parking_lights"],in_motion:["binary_sensor","vehicle_in_motion","in_motion"],reachable:["binary_sensor","vehicle_reachable","reachable"],battery_protection:["binary_sensor","vehicle_battery_protection","battery_protection"],charger_connected:["binary_sensor","charger_connected","charger_connected"],charger_lock:["binary_sensor","charger_lock","charge_lock"],mileage:["sensor","mileage","mileage"],range:["sensor","range","range"],combustion_range:["sensor","combustion_range","combustion_range"],electric_range:["sensor","electric_range","electric_range"],gas_range:["sensor","gas_range","gas_range"],fuel_level:["sensor","fuel_level","fuel_level"],gas_level:["sensor","gas_level","gas_level"],battery_percentage:["sensor","battery_percentage","battery_percentage"],adblue_range:["sensor","adblue_range","adblue_range"],outside_temperature:["sensor","outside_temperature","outside_temperature"],inspection:["sensor","inspection","next_inspection"],inspection_in_km:["sensor","inspection_in_km","next_inspection_2"],oil_service_in_days:["sensor","oil_service_in_days","oil_service"],oil_service_in_km:["sensor","oil_service_in_km","oil_service_2"],software_version:["sensor","software_version","software_version"],car_captured:["sensor","car_captured","last_updated"],operation:["sensor","operation","last_operation"],service_event:["sensor","service_event","last_service_event"],camping_mode_ends_at:["sensor","camping_mode_ends_at","camping_mode_ends"],last_trip_mileage:["sensor","last_trip_mileage","last_trip_mileage"],last_trip_travel_time:["sensor","last_trip_travel_time","last_trip_travel_time"],last_trip_average_speed:["sensor","last_trip_average_speed","last_trip_average_speed"],last_trip_average_fuel_consumption:["sensor","last_trip_average_fuel_consumption","last_trip_average_fuel_consumption"],last_trip_average_electric_consumption:["sensor","last_trip_average_electric_consumption","last_trip_average_electric_consumption"],overall_mileage:["sensor","overall_mileage","overall_mileage"],overall_travel_time:["sensor","overall_travel_time","overall_travel_time"],overall_average_speed:["sensor","overall_average_speed","overall_average_speed"],overall_average_fuel_consumption:["sensor","overall_average_fuel_consumption","overall_average_fuel_consumption"],overall_average_electric_consumption:["sensor","overall_average_electric_consumption","overall_average_electric_consumption"],charging_state:["sensor","charging_state","charging_state"],charging_power:["sensor","charging_power","charging_power"],charging_rate:["sensor","charging_rate","charging_rate"],charge_type:["sensor","charge_type","charge_type"],remaining_charging_time:["sensor","remaining_charging_time","remaining_charging_time"],target_battery_percentage:["sensor","target_battery_percentage","target_battery_percentage"],score_daily:["sensor","driving_score_daily","driving_score_daily"],score_weekly:["sensor","driving_score_weekly","driving_score_weekly"],score_monthly:["sensor","driving_score_monthly","driving_score_monthly"],position:["device_tracker","device_tracker",null],climate:["climate","climate","air_conditioning"],render:["image","render_vehicle_main","main_render_of_vehicle"]},Rt=["sensor","binary_sensor","device_tracker"];function i5(H){return Object.values(H?.entities||{})}function Nt(H){return!H.platform||H.platform===L5}function v2(H){let e=new Map;for(let C of i5(H)){if(C.platform!==L5||!C.device_id)continue;let t=H.devices?.[C.device_id];t&&e.set(C.device_id,t.name_by_user||t.name||C.device_id)}return[...e.entries()].map(([C,t])=>({id:C,name:t}))}function Pt(H,e){if(e?.device)return e.device;let C=v2(H);return C.length===1?C[0].id:null}function Bt(H){let e=Object.keys(H?.states||{}).filter(C=>/^sensor\..+_mileage$/.test(C));return e.length!==1?null:e[0].replace(/^sensor\./,"").replace(/_mileage$/,"")}function zt(H,e){let C=i5(H).filter(V=>V.device_id===e&&Nt(V)).map(V=>V.entity_id.split(".")[1]);if(!C.length)return null;let t=C[0];for(let V of C.slice(1)){let r=0;for(;r<t.length&&r<V.length&&t[r]===V[r];)r+=1;t=t.slice(0,r)}return t.replace(/_+$/,"")||null}function A6(H,e){let C=Pt(H,e),t=e?.prefix||zt(H,C)||Bt(H),V=e?.entities||{},r={prefix:t,device:C},L=new Set,i=new Map;for(let o of i5(H))o.platform===L5&&(C&&o.device_id!==C||!o.translation_key||i.has(o.translation_key)||i.set(o.translation_key,o.entity_id));for(let[o,[n,M,s]]of Object.entries(Tt)){let l=V[o];if(l){r[o]=l,L.add(l);continue}let p=i.get(M);if(p&&p.startsWith(`${n}.`)&&H?.states?.[p]){r[o]=p,L.add(p);continue}if(!t||!s)continue;let A=`${n}.${t}_${s}`;H?.states?.[A]&&(r[o]=A,L.add(A))}if(!r.position&&t){for(let o of[`device_tracker.${t}`,`device_tracker.${t}_${t}`])if(H?.states?.[o]){r.position=o,L.add(o);break}}return r.extra=i5(H).filter(o=>o.platform===L5&&(!C||o.device_id===C)&&Rt.includes(o.entity_id.split(".")[0])&&!L.has(o.entity_id)&&H?.states?.[o.entity_id]).map(o=>o.entity_id).sort(),r}var Ft=[["outside_temperature","temperature"],["adblue_range","adblue"],["inspection","service"]],Dt=[["outside_temperature","temperature"],["adblue_range","adblue"],["combustion_range","range"],["electric_range","range"],["gas_range","range"],["gas_level","fuel"],["battery_percentage","battery_car"]];function x2(H){if(f(H))return null;let e=Number(H.state);return Number.isFinite(e)?e:null}function e1(H){return f(H)?null:H.state==="on"}function m6(H){let e=e1(H);return e===null?null:!e}function u6(H){if(!H)return null;let e=new Date(H);return Number.isNaN(e.getTime())?null:e}function v6(H,e){if(!H)return null;let C=e?.locale?.language||e?.language||"hu",t=(H.getTime()-Date.now())/1e3,V=Math.abs(t),r=[["second",1,60],["minute",60,3600],["hour",3600,86400],["day",86400,2592e3],["month",2592e3,31536e3],["year",31536e3,1/0]],[L,i]=r.find(([,,o])=>V<o)||r[r.length-1];try{return new Intl.RelativeTimeFormat(C,{numeric:"auto"}).format(Math.round(t/i),L)}catch{return H.toLocaleString()}}function c1(H,e){if(f(e))return null;let C=e.attributes||{};if(C.device_class==="timestamp"){let r=u6(e.state);if(r)return v6(r,H)}if(typeof H?.formatEntityState=="function")try{let r=H.formatEntityState(e);if(r)return r}catch{}let t=Number(e.state);if(Number.isFinite(t)){let r=H?.locale?.language||H?.language||"hu",L;try{L=new Intl.NumberFormat(r,{maximumFractionDigits:1}).format(t)}catch{L=String(t)}return C.unit_of_measurement?`${L} ${C.unit_of_measurement}`:L}let V=String(e.state);return V.charAt(0).toUpperCase()+V.slice(1).replace(/_/g," ")}function It(H){let e=x2(H),C=(H?.attributes?.unit_of_measurement||"").toLowerCase();return e===null||!["min","m"].includes(C)||e<120?null:`${Math.floor(e/60)} h ${Math.round(e%60)} min`}function o1(H,e,C,t=[]){let V=[];for(let[r,L]of C){let i=e[r];if(!i)continue;let o=H.states[i],n=r.endsWith("travel_time")&&It(o)||c1(H,o);n!==null&&(r.endsWith("_range")&&t.includes(n)||V.push({key:r,entityId:i,value:n,icon:L}))}return V}function Wt(H,e,C){if(e?.subtitle!==void 0)return e.subtitle||null;let t=C.device?H.devices?.[C.device]:null;if(!t)return null;let V=/(\d{4})$/.exec(t.hw_version||"")?.[1],r=[t.model,V].filter(Boolean);return r.length?r.join(" \xB7 "):null}function Ut(H,e,C){if(e?.name)return e.name;let t=C.device?H.devices?.[C.device]:null;return t?t.name_by_user||t.name:(C.mileage?H.states[C.mileage]:null)?.attributes?.friendly_name?.replace(/\s*Mileage$/i,"")||null}function x6(H,e){let C=A6(H,e),t=_=>C[_]?H.states[C[_]]:void 0;if(!Object.keys(C).filter(_=>!["prefix","device","extra"].includes(_)&&C[_]).length)return{ok:!1,reason:C.prefix||C.device?"unavailable":"not_configured",entities:C};let r={},L={},i=[];for(let _ of o6){let k=e1(t(`door_${_}`)),E=e1(t(`window_${_}`));r[h3[_]]=k===!0,L[h3[_]]=E===!0,k!==null&&i.push({key:`door_${_}`,kind:"door",open:k,entityId:C[`door_${_}`]}),E!==null&&i.push({key:`window_${_}`,kind:"window",open:E,entityId:C[`window_${_}`]})}let o=e1(t("trunk")),n=e1(t("bonnet")),M=e1(t("sunroof"));for(let[_,k]of[["trunk",o],["bonnet",n],["sunroof",M]])k!==null&&i.push({key:_,kind:"extra",open:k,entityId:C[_]});let s=n6.find(_=>C[_]&&x2(t(_))!==null),l=M6.find(_=>C[_]&&x2(t(_))!==null),p=s?t(s):null,A=l?t(l):null,u=t("position"),c=e1(t("reachable")),g=u6(t("car_captured")?.state),m=e?.show_panels!==!1,Z=new Set([s,l,"mileage","car_captured","outside_temperature","adblue_range","inspection",...m?["inspection_in_km","oil_service_in_days","last_trip_mileage","last_trip_travel_time","last_trip_average_fuel_consumption","last_trip_average_electric_consumption"]:[]].filter(Boolean)),y=_=>_.filter(([k])=>!Z.has(k)),w=[A?c1(H,A):null].filter(Boolean);return{ok:!0,entities:C,name:Ut(H,e,C),spec:Wt(H,e,C),locked:m6(t("lock_vehicle"))??m6(t("lock_doors")),lockEntity:C.lock_vehicle||C.lock_doors||null,moving:e1(t("in_motion"))===!0,offline:c===!1,reachable:c,lights:e1(t("lights"))===!0,batteryProtection:e1(t("battery_protection")),chargerConnected:e1(t("charger_connected")),doors:r,windows:L,trunk:o===!0,bonnet:n===!0,sunroof:M,openings:i,openCount:i.filter(_=>_.open).length,level:p?{key:s,entityId:C[s],value:x2(p),unit:p.attributes?.unit_of_measurement||"%"}:null,range:A?{key:l,entityId:C[l],value:x2(A),unit:A.attributes?.unit_of_measurement||"km",text:c1(H,A)}:null,odometer:C.mileage?{entityId:C.mileage,text:c1(H,t("mileage"))}:null,position:u?{entityId:C.position,address:u.attributes?.parking_address||null,zone:c1(H,u)}:null,lastUpdate:g?{entityId:C.car_captured,date:g,text:v6(g,H)}:null,climate:C.climate?(()=>{let _=t("climate");return f(_)||_.state==="invalid"?null:{entityId:C.climate,state:c1(H,_),current:_.attributes?.current_temperature??null,target:_.attributes?.temperature??null,unit:H.config?.unit_system?.temperature||"\xB0C"}})():null,primaryRows:o1(H,C,Ft),panels:{service:o1(H,C,[["inspection","service"],["oil_service_in_days","adblue"],["inspection_in_km","service"]]),trip:o1(H,C,[["last_trip_mileage","range"],["last_trip_travel_time","travel_time"],["last_trip_average_fuel_consumption","fuel"],["last_trip_average_electric_consumption","charger"]]).slice(0,3),score:o1(H,C,[["score_daily","trophy"],["score_weekly","trophy"],["score_monthly","trophy"]])},rows:{drive:o1(H,C,y(Dt),w),trip:o1(H,C,y(s6)),service:o1(H,C,y(l6)),charging:o1(H,C,y(p6),w),system:o1(H,C,y(d6))},extra:(C.extra||[]).map(_=>({entityId:_,name:H.states[_]?.attributes?.friendly_name||_,value:c1(H,H.states[_])}))}}var g3="M130 24 C104 24 86 28 72 36 C58 44 48 60 45 80 C42 100 41 120 41 150 C41 220 41 320 41 390 C41 430 43 455 46 468 C49 482 56 492 68 494 C86 497 174 497 192 494 C204 492 211 482 214 468 C217 455 219 430 219 390 C219 320 219 220 219 150 C219 120 218 100 215 80 C212 60 202 44 188 36 C174 28 156 24 130 24 Z",h6={fl:{x:41,y:230,w:26,h:76,hinge:[42,230]},rl:{x:41,y:308,w:26,h:68,hinge:[42,308]},fr:{x:193,y:230,w:26,h:76,hinge:[218,230]},rr:{x:193,y:308,w:26,h:68,hinge:[218,308]}},_3={fl:{arm:"M43 242 L34 238 Q28 239 28 245 Q28 251 34 251 L43 251 Z",glass:"M41 242 L35 240 Q31 241 31 245 Q31 249 35 249 L41 249 Z"},fr:{arm:"M217 242 L226 238 Q232 239 232 245 Q232 251 226 251 L217 251 Z",glass:"M219 242 L225 240 Q229 241 229 245 Q229 249 225 249 L219 249 Z"}};function Gt(H){let e=h6[H],C=H==="fl"||H==="rl",t=C?e.x+e.w-9:e.x+2,V=C?e.x+2:e.x+e.w-5,r=_3[H]?`<path class="mirror-arm" d="${_3[H].arm}"/><path class="mirror-glass" d="${_3[H].glass}"/>`:"";return`
    <g class="door" data-door="${H}" style="--hinge-x:${e.hinge[0]}px;--hinge-y:${e.hinge[1]}px;">
      <rect class="panel" x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" rx="2"/>
      <rect class="panel-shade" x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" rx="2"/>
      <rect class="window${H.startsWith("r")?" tinted":""}" data-window="${H}"
        x="${t}" y="${e.y+7}" width="7" height="${e.h-14}" rx="2.5"/>
      <rect class="handle" x="${V}" y="${e.y+e.h-30}" width="3" height="13" rx="1.5"/>
      ${r}
    </g>`}function f6(){return`
<svg class="car" viewBox="0 0 260 528" role="img" aria-hidden="true">
  <defs>
    <clipPath id="car-body"><path d="${g3}"/></clipPath>

    <!-- body paint: dark at the flanks, a bright shoulder highlight either side -->
    <linearGradient id="car-paint" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="var(--car-edge)"/>
      <stop offset=".06" stop-color="var(--car-dark)"/>
      <stop offset=".18" stop-color="var(--car-light)"/>
      <stop offset=".3" stop-color="var(--car-hi)"/>
      <stop offset=".42" stop-color="var(--car-light)"/>
      <stop offset=".6" stop-color="var(--car-paint)"/>
      <stop offset=".78" stop-color="var(--car-dark)"/>
      <stop offset=".9" stop-color="var(--car-light)"/>
      <stop offset="1" stop-color="var(--car-edge)"/>
    </linearGradient>

    <!-- the nose and the tail curve away from the viewer -->
    <linearGradient id="car-ends" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#05080b" stop-opacity=".38"/>
      <stop offset=".07" stop-color="#05080b" stop-opacity=".06"/>
      <stop offset=".16" stop-color="#05080b" stop-opacity="0"/>
      <stop offset=".84" stop-color="#05080b" stop-opacity="0"/>
      <stop offset=".94" stop-color="#05080b" stop-opacity=".08"/>
      <stop offset="1" stop-color="#05080b" stop-opacity=".34"/>
    </linearGradient>

    <!-- crown of a single panel: brighter along its centre line -->
    <linearGradient id="car-crown" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#05080b" stop-opacity=".2"/>
      <stop offset=".22" stop-color="#05080b" stop-opacity=".03"/>
      <stop offset=".45" stop-color="#ffffff" stop-opacity=".09"/>
      <stop offset=".62" stop-color="#ffffff" stop-opacity=".04"/>
      <stop offset=".82" stop-color="#05080b" stop-opacity=".05"/>
      <stop offset="1" stop-color="#05080b" stop-opacity=".22"/>
    </linearGradient>

    <linearGradient id="car-glass" x1="0" y1="0" x2=".8" y2="1">
      <stop offset="0" stop-color="var(--car-glass-light)"/>
      <stop offset=".55" stop-color="var(--car-glass)"/>
      <stop offset="1" stop-color="var(--car-glass-dark)"/>
    </linearGradient>

    <!-- a soft studio reflection running down the car -->
    <linearGradient id="car-sheen" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset=".26" stop-color="#ffffff" stop-opacity=".22"/>
      <stop offset=".34" stop-color="#ffffff" stop-opacity=".05"/>
      <stop offset=".86" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset=".95" stop-color="#ffffff" stop-opacity=".12"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>

    <linearGradient id="car-rail" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="var(--car-rail-dark)"/>
      <stop offset=".45" stop-color="var(--car-rail)"/>
      <stop offset="1" stop-color="var(--car-rail-dark)"/>
    </linearGradient>

    <linearGradient id="car-headlamp" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="var(--car-lamp-hi)"/>
      <stop offset=".55" stop-color="var(--car-lamp)"/>
      <stop offset="1" stop-color="var(--car-lamp-dark)"/>
    </linearGradient>

    <linearGradient id="car-taillamp" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e2574c"/>
      <stop offset=".5" stop-color="#c0322a"/>
      <stop offset="1" stop-color="#8e211c"/>
    </linearGradient>

    <filter id="car-shadow" x="-40%" y="-20%" width="180%" height="140%">
      <feGaussianBlur stdDeviation="9"/>
    </filter>
    <filter id="car-contact" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
  </defs>

  <!-- ground shadow -->
  <ellipse class="shadow" cx="132" cy="268" rx="88" ry="230" filter="url(#car-shadow)"/>
  <path class="contact" d="${g3}" filter="url(#car-contact)"/>

  <!-- tyres, barely visible under the arches -->
  <g class="tyres">
    <rect x="40" y="94" width="8" height="42" rx="3.5"/>
    <rect x="212" y="94" width="8" height="42" rx="3.5"/>
    <rect x="40" y="366" width="8" height="42" rx="3.5"/>
    <rect x="212" y="366" width="8" height="42" rx="3.5"/>
  </g>

  <g clip-path="url(#car-body)">
    <rect class="paint" x="30" y="10" width="200" height="510"/>

    <!-- bonnet: hinged at the cowl, tips up when open -->
    <rect class="bay" x="56" y="58" width="148" height="116" rx="26"/>
    <g class="lid bonnet">
      <rect class="paint" x="30" y="10" width="200" height="166"/>
      <rect class="crown" x="46" y="10" width="168" height="166"/>
      <path class="gap" d="M64 66 C64 104 62 140 60 172"/>
      <path class="gap" d="M196 66 C196 104 198 140 200 172"/>
      <path class="crease" d="M96 44 C94 82 93 124 93 172"/>
      <path class="crease" d="M164 44 C166 82 167 124 167 172"/>
      <path class="cowl" d="M58 172 L202 172"/>

      <!-- nose: grille between the wrap-around headlamps -->
      <path class="bumper" d="M48 74 C62 46 92 32 130 32 C168 32 198 46 212 74"/>
      <g class="grille">
        <path class="grille-body" d="M92 28 C110 25 150 25 168 28 L172 42 C150 38 110 38 88 42 Z"/>
        <path class="grille-frame" d="M92 28 C110 25 150 25 168 28 L172 42 C150 38 110 38 88 42 Z"/>
        <path class="grille-slats" d="M100 28 L98 41 M112 27 L111 40 M124 26.5 L124 39.5
          M136 26.5 L136 39.5 M148 27 L149 40 M160 28 L162 41"/>
      </g>
      <g class="lamp head left">
        <path class="lens" d="M52 60 C60 44 74 36 92 33 L98 47 C84 50 72 57 64 70 Z"/>
        <path class="led" d="M58 60 C66 47 76 42 92 39"/>
      </g>
      <g class="lamp head right">
        <path class="lens" d="M208 60 C200 44 186 36 168 33 L162 47 C176 50 188 57 196 70 Z"/>
        <path class="led" d="M202 60 C194 47 184 42 168 39"/>
      </g>
    </g>

    <!-- tailgate: glass and all, hinged at the roof -->
    <rect class="bay" x="58" y="366" width="144" height="118" rx="20"/>
    <g class="lid trunk">
      <rect class="paint" x="30" y="352" width="200" height="168"/>
      <rect class="crown" x="46" y="352" width="168" height="168"/>
      <path class="glass rear-window tinted" d="M74 356 L186 356 L196 436 L64 436 Z"/>
      <path class="glass-hi" d="M88 360 L118 360 L104 432 L78 432 Z"/>
      <path class="chrome" d="M74 356 L186 356 L196 436 L64 436 Z"/>
      <path class="gap" d="M58 444 C88 438 172 438 202 444"/>
      <path class="trim" d="M96 452 L164 452"/>
      <rect class="plate" x="106" y="458" width="48" height="13" rx="2"/>
      <path class="bumper" d="M56 478 C86 486 174 486 204 478"/>
      <g class="lamp tail left">
        <path class="lens" d="M42 434 C54 434 66 436 72 438 L72 450 C64 448 52 447 42 447 Z"/>
        <path class="lens-inner" d="M50 437 C58 437 64 438 69 440 L69 445 C63 443 56 442 50 442 Z"/>
      </g>
      <g class="lamp tail right">
        <path class="lens" d="M218 434 C206 434 194 436 188 438 L188 450 C196 448 208 447 218 447 Z"/>
        <path class="lens-inner" d="M210 437 C202 437 196 438 191 440 L191 445 C197 443 204 442 210 442 Z"/>
      </g>
    </g>

    <!-- door openings, revealed when a door swings out -->
    <rect class="aperture" x="41" y="230" width="26" height="76" rx="3"/>
    <rect class="aperture" x="41" y="308" width="26" height="68" rx="3"/>
    <rect class="aperture" x="193" y="230" width="26" height="76" rx="3"/>
    <rect class="aperture" x="193" y="308" width="26" height="68" rx="3"/>

    <!-- glasshouse -->
    <path class="glass windscreen" d="M62 176 L198 176 L192 232 L68 232 Z"/>
    <path class="glass-hi" d="M78 180 L112 180 L98 229 L72 229 Z"/>
    <path class="chrome" d="M62 176 L198 176 L192 232 L68 232 Z"/>
    <path class="wiper" d="M84 228 C96 216 106 208 116 202"/>
    <path class="wiper" d="M124 228 C136 216 146 208 156 202"/>

    <path class="roof" d="M68 232 L192 232 L188 352 L72 352 Z"/>
    <rect class="crown roof-crown" x="68" y="232" width="124" height="120"/>
    <path class="rail" d="M75 244 L73 342"/>
    <path class="rail" d="M185 244 L187 342"/>
    <path class="antenna" d="M130 326 C128.6 334 127.4 342 126.6 351 C129 350 131 350 133.4 351 C132.6 342 131.4 334 130 326 Z"/>
    <path class="gap" d="M72 352 L188 352"/>

    <!-- shoulder lines down the flanks -->
    <path class="shoulder" d="M46 180 C43 200 42 214 42 228"/>
    <path class="shoulder" d="M214 180 C217 200 218 214 218 228"/>
    <path class="shoulder" d="M42 378 C42 402 44 430 47 452"/>
    <path class="shoulder" d="M218 378 C218 402 216 430 213 452"/>
    <circle class="filler" cx="210" cy="356" r="6"/>

    <rect class="sheen" x="30" y="10" width="200" height="510"/>
    <rect class="curve" x="30" y="10" width="200" height="510"/>
  </g>

  <path class="outline" d="${g3}"/>

  ${Object.keys(h6).map(Gt).join("")}

  <!-- sunroof marker, only drawn when the car reports one -->
  <rect class="sunroof" x="92" y="244" width="76" height="86" rx="10"/>
</svg>`}function g6(H,e){let C=H.querySelector(".car");if(!C)return;let t=(r,L,i)=>{r&&r.classList.toggle(L,!!i)};for(let[r,L]of Object.entries(e.doors))t(C.querySelector(`[data-door="${r}"]`),"open",L);for(let[r,L]of Object.entries(e.windows))t(C.querySelector(`[data-window="${r}"]`),"open",L);t(C.querySelector(".bonnet"),"open",e.bonnet),t(C.querySelector(".trunk"),"open",e.trunk);let V=C.querySelector(".sunroof");t(V,"visible",e.sunroof!==null),t(V,"open",e.sunroof),C.classList.toggle("lights-on",!!e.lights),C.classList.toggle("offline",!!e.offline)}var jt=`
:host {
  --car-paint: #c3c9d1;
  --car-light: #dfe4ea;
  --car-hi: #f4f6f8;
  --car-dark: #97a0aa;
  --car-edge: #6f7a85;
  --car-roof: #b9c0c9;
  --car-cabin: #20262c;
  --car-bay: #3b444d;
  --car-glass: #5f7180;
  --car-glass-light: #8fa2b0;
  --car-glass-dark: #46545f;
  --car-chrome: #e6ebef;
  --car-gap: rgba(20, 26, 32, .55);
  --car-line: rgba(20, 26, 32, .35);
  --car-rail: #d6dbe1;
  --car-rail-dark: #96a0a9;
  --car-tyre: #2a2f35;
  --car-lamp-hi: #f2f5f8;
  --car-lamp: #cfd7de;
  --car-lamp-dark: #9aa4ad;
  --car-grille: #262d34;
  --car-grille-slat: #3c444c;
  --car-open: #f2a63c;
  --car-open-line: #b9711a;
  --car-alarm: var(--error-color, #e03b2c);
  --car-stage: 150px;
}

/* the drawn car keeps its own palette on a dark theme so it stays a silver car */
.wrap.dark {
  --car-paint: #9199a3;
  --car-light: #b4bcc5;
  --car-hi: #ccd3da;
  --car-dark: #6c757e;
  --car-edge: #464e57;
  --car-roof: #858d97;
  --car-cabin: #0d1115;
  --car-bay: #262c33;
  --car-glass: #41525f;
  --car-glass-light: #64798a;
  --car-glass-dark: #2f3b45;
  --car-chrome: #b9c2ca;
  --car-gap: rgba(5, 8, 11, .7);
  --car-line: rgba(5, 8, 11, .55);
  --car-rail: #a8b1ba;
  --car-rail-dark: #626a73;
  --car-tyre: #15191d;
  --car-lamp-hi: #c8d1d8;
  --car-lamp: #9ba5ae;
  --car-lamp-dark: #6c757e;
  --car-grille: #0d1115;
  --car-grille-slat: #2a3138;
}

/* ---------- hero ---------- */
.split { display: grid; grid-template-columns: var(--car-stage) minmax(0, 1fr); gap: 16px; align-items: stretch; }
.compact .split { --car-stage: 120px; gap: 12px; }
@container (max-width: 340px) { .split { grid-template-columns: 1fr; justify-items: center; } .split .primary { width: 100%; } }

.stage { width: 100%; max-width: var(--car-stage); margin: 0 auto; }
.primary { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.state-block { display: grid; gap: 2px; }
.state-text { font-size: 1.5rem; font-weight: 750; color: var(--ap-accent); line-height: 1.1; }
.compact .state-text { font-size: 1.2rem; }
.state-sub { font-size: .78rem; color: var(--ap-muted); }

/* ---------- summary panels ---------- */
.panels { display: grid; grid-template-columns: repeat(auto-fit, minmax(128px, 1fr)); gap: 8px; }
.compact .panels { grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); }
@container (max-width: 380px) { .panels { grid-template-columns: repeat(auto-fit, minmax(118px, 1fr)); } }
.panel { border: 1px solid var(--ap-line); border-radius: 13px; padding: 9px 10px; display: grid; gap: 5px; }
.panel h4 {
  margin: 0; font-size: .66rem; font-weight: 700; letter-spacing: .05em;
  text-transform: uppercase; color: var(--ap-muted);
}
.panel .line { display: flex; justify-content: space-between; gap: 8px; font-size: .78rem; cursor: pointer; }
.panel .line > span { color: var(--ap-muted); }
.panel .line > b { font-weight: 650; font-variant-numeric: tabular-nums; color: var(--ap-text); }

/* ---------- footer ---------- */
.footer {
  display: flex; align-items: center; gap: 8px; cursor: pointer;
  border-top: 1px solid var(--ap-line); padding-top: 10px; margin-bottom: 6px;
  font-size: .78rem; color: var(--ap-muted);
}
.footer .k { display: flex; align-items: center; gap: 6px; min-width: 0; }
.footer .k .icon { width: 15px; height: 15px; }
.footer .k span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.footer .v { margin-left: auto; white-space: nowrap; }

.metric { display: grid; gap: 5px; }
.metric .top { display: flex; align-items: center; gap: 6px; font-size: .8rem; color: var(--ap-muted); }
.metric .top .icon { width: 16px; height: 16px; }
.metric .top .val { margin-left: auto; color: var(--ap-text); font-weight: 600; font-variant-numeric: tabular-nums; }
.metric .top .val b { font-size: .95rem; }
.metric .bar > i { background: linear-gradient(90deg, #7ac47f, var(--success-color, #43a047)); }
.metric.low .bar > i { background: linear-gradient(90deg, #ffb74d, var(--warning-color, #fb8c00)); }
.metric.empty-tank .bar > i { background: linear-gradient(90deg, #ef9a9a, var(--error-color, #db4437)); }

.line { display: flex; align-items: center; gap: 8px; font-size: .84rem; cursor: pointer; }
.line .k { color: var(--ap-muted); display: flex; align-items: center; gap: 6px; min-width: 0; }
.line .k .icon { width: 16px; height: 16px; }
.line .k span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.line .v { margin-left: auto; font-weight: 600; font-variant-numeric: tabular-nums; text-align: right; }

/* ---------- collapsible sections ---------- */
.fold { border-top: 1px solid var(--ap-line); padding-top: 10px; }
.fold > summary {
  cursor: pointer; list-style: none; display: flex; align-items: center; gap: 8px;
  font-size: .78rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase;
  color: var(--ap-muted);
}
.fold > summary::-webkit-details-marker { display: none; }
.fold > summary .icon { width: 16px; height: 16px; }
.fold > summary .chev { margin-left: auto; transition: transform .2s ease; }
.fold[open] > summary .chev { transform: rotate(180deg); }
.fold .body { display: grid; gap: 8px; padding: 10px 0 4px; }
.fold .body .line { cursor: pointer; }

.readonly { font-size: .72rem; color: var(--ap-muted); display: flex; align-items: center; gap: 6px; }
.readonly .icon { width: 14px; height: 14px; }

/* ---------- vehicle illustration ---------- */
.car { display: block; width: 100%; height: auto; overflow: visible; }
.car .shadow { fill: rgba(10, 16, 22, .22); }
.car .contact { fill: rgba(10, 16, 22, .3); transform: translateY(4px); }
.car .tyres rect { fill: var(--car-tyre); opacity: .7; }

.car .paint { fill: url(#car-paint); }
.car .crown { fill: url(#car-crown); }
.car .curve { fill: url(#car-ends); }
.car .sheen { fill: url(#car-sheen); pointer-events: none; }
.car .bay { fill: var(--car-bay); }
.car .aperture { fill: var(--car-cabin); }
.car .outline { fill: none; stroke: var(--car-line); stroke-width: 1.6; }

/* panel gaps get a dark line with a light lip, the way a shut line catches light */
.car .gap { fill: none; stroke: var(--car-gap); stroke-width: 1.4; stroke-linecap: round; }
.car .crease { fill: none; stroke: var(--car-gap); stroke-width: .9; opacity: .28; }
.car .cowl { fill: none; stroke: var(--car-gap); stroke-width: 2.4; opacity: .55; }
.car .shoulder { fill: none; stroke: #ffffff; stroke-opacity: .16; stroke-width: 1.6; }
.car .bumper { fill: none; stroke: #05080b; stroke-opacity: .16; stroke-width: 3; stroke-linecap: round; }
.car .filler { fill: none; stroke: var(--car-gap); stroke-width: 1; opacity: .45; }

/* glasshouse */
.car .glass { fill: url(#car-glass); }
.car .glass.tinted { fill: color-mix(in srgb, var(--car-glass-dark) 82%, #05090d); }
.car .glass-hi { fill: #ffffff; opacity: .1; }
.car .chrome { fill: none; stroke: var(--car-chrome); stroke-width: 1.6; stroke-linejoin: round; }
.car .wiper { fill: none; stroke: #10161c; stroke-opacity: .5; stroke-width: 1.8; stroke-linecap: round; }
.car .roof { fill: var(--car-roof); }
.car .roof-crown { fill: url(#car-crown); opacity: .9; }
.car .rail { fill: none; stroke: url(#car-rail); stroke-width: 6; stroke-linecap: round; opacity: .85; }
.car .antenna { fill: var(--car-dark); stroke: var(--car-gap); stroke-width: .5; stroke-opacity: .7; }
.car .trim { stroke: #10161c; stroke-opacity: .55; stroke-width: 4; stroke-linecap: round; }
.car .plate { fill: #eef1f4; stroke: var(--car-gap); stroke-width: .6; }

/* lamps */
.car .lamp .lens { fill: url(#car-headlamp); stroke: var(--car-gap); stroke-width: 1.1; }
.car .lamp .led { fill: none; stroke: #ffeaa0; stroke-opacity: .9; stroke-width: 2; stroke-linecap: round; }
.car .lamp.tail .lens { fill: url(#car-taillamp); stroke: #5d1512; stroke-width: .8; stroke-opacity: .5; }
.car .lamp.tail .lens-inner { fill: #ff8a80; opacity: .5; }
.car.lights-on .lamp.head .lens { fill: #fff6d5; filter: drop-shadow(0 0 8px rgba(255, 214, 86, .95)); }
.car.lights-on .lamp.head .led { stroke: #fffdf2; stroke-opacity: 1; }
.car.lights-on .lamp.tail .lens { fill: #ff5044; filter: drop-shadow(0 0 8px rgba(255, 70, 60, .9)); }
.car.offline { opacity: .5; filter: grayscale(.55); }

.car .grille-body { fill: var(--car-grille); }
.car .grille-slats { fill: none; stroke: var(--car-grille-slat); stroke-width: 1.4; stroke-linecap: round; }
.car .grille-frame { fill: none; stroke: var(--car-chrome); stroke-width: 1.2; stroke-opacity: .6; }

/* doors */
.car .door { transform-box: view-box; transform-origin: var(--hinge-x) var(--hinge-y); }
.car .door .panel { fill: url(#car-paint); stroke: var(--car-gap); stroke-width: .9; stroke-opacity: .32; }
.car .door .panel-shade { fill: url(#car-crown); opacity: .55; }
.car .door .window { fill: var(--car-glass); stroke: var(--car-chrome); stroke-width: .7; stroke-opacity: .75; }
.car .door .window.tinted { fill: color-mix(in srgb, var(--car-glass-dark) 82%, #05090d); }
.car .door .handle { fill: var(--car-chrome); stroke: var(--car-gap); stroke-width: .5; stroke-opacity: .6; }
.car .mirror-arm { fill: url(#car-paint); stroke: var(--car-gap); stroke-width: .8; }
.car .mirror-glass { fill: var(--car-glass-dark); opacity: .85; }

.car .door.open .panel { fill: var(--car-open); stroke: var(--car-open-line); stroke-opacity: 1; stroke-width: 1.4; }
.car .door.open .panel-shade { opacity: .28; }
.car .door[data-door="fl"].open, .car .door[data-door="rl"].open {
  animation: car-door-left 900ms cubic-bezier(.22,.9,.28,1) forwards;
}
.car .door[data-door="fr"].open, .car .door[data-door="rr"].open {
  animation: car-door-right 900ms cubic-bezier(.22,.9,.28,1) forwards;
}
@keyframes car-door-left {
  0% { transform: rotate(0deg); } 72% { transform: rotate(42deg); } 100% { transform: rotate(38deg); }
}
@keyframes car-door-right {
  0% { transform: rotate(0deg); } 72% { transform: rotate(-42deg); } 100% { transform: rotate(-38deg); }
}

.car .window.open { fill: var(--car-alarm); stroke: var(--car-alarm); animation: car-window 1.7s ease-in-out infinite; }
@keyframes car-window { 0%, 100% { opacity: 1; } 50% { opacity: .42; } }

/* bonnet and tailgate */
.car .lid { transform-box: view-box; }
.car .bonnet { transform-origin: 130px 176px; }
.car .trunk { transform-origin: 130px 352px; }
.car .lid.open { animation: car-lid 820ms cubic-bezier(.22,.9,.28,1) forwards; }
.car .lid.open .paint { fill: color-mix(in srgb, var(--car-open) 82%, var(--car-paint)); }
.car .lid.open .lamp, .car .lid.open .plate, .car .lid.open .grille,
.car .lid.open .crown, .car .lid.open .glass-hi { opacity: 0; }
@keyframes car-lid { 0% { transform: scaleY(1); } 100% { transform: scaleY(.62); } }

.car .sunroof { fill: none; stroke: none; }
.car .sunroof.visible { stroke: var(--car-gap); stroke-width: 1; stroke-dasharray: 4 3; }
.car .sunroof.visible.open {
  fill: color-mix(in srgb, var(--car-alarm) 55%, transparent);
  stroke: var(--car-alarm); stroke-dasharray: none;
  animation: car-window 1.7s ease-in-out infinite;
}
`,_6=`${z}
${jt}`;var S3={language:"auto",compact:!1,animate:!0,show_alerts:!0,show_panels:!0,show_drive:!0,show_trip:!0,show_service:!0,show_charging:!0,show_climate:!0,show_system:!0,show_extra:!1},Kt=[{name:"drive",option:"show_drive",icon:"range"},{name:"trip",option:"show_trip",icon:"trip"},{name:"service",option:"show_service",icon:"service"},{name:"charging",option:"show_charging",icon:"charger"},{name:"system",option:"show_system",icon:"marker"}],Z3=class extends HTMLElement{static getConfigElement(){return document.createElement(u2)}static getStubConfig(e){let C=v2(e);return{type:`custom:${p1}`,device:C[0]?.id}}constructor(){super(),this.attachShadow({mode:"open"}),this._sections={},this._signatures={},this._open={},this._built=!1}setConfig(e){this._config={...S3,...e||{}},this._signatures={},this._hass&&this._render()}set hass(e){this._hass=e,this._render()}get hass(){return this._hass}connectedCallback(){this._timer=window.setInterval(()=>this._render(),6e4)}disconnectedCallback(){this._timer&&window.clearInterval(this._timer),this._timer=void 0}getCardSize(){return this._config?.compact?5:8}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_build(){let e=document.createElement("style");e.textContent=_6;let C=document.createElement("ha-card"),t=document.createElement("div");t.className="wrap",t.addEventListener("click",V=>this._onClick(V)),t.addEventListener("toggle",V=>this._onToggle(V),!0);for(let V of["header","hero","alerts","panels","folds","footer"]){let r=document.createElement("div");r.dataset.section=V,this._sections[V]=r,t.appendChild(r)}C.appendChild(t),this.shadowRoot.replaceChildren(e,C),this._wrap=t,this._built=!0}_render(){if(!this._hass||!this._config)return;this._built||this._build();let e=r5(V5(this._config,this._hass)),C=x6(this._hass,this._config);if(this._model=C,!C.ok){this._renderEmpty(C,e);return}this._emptyShown=!1,this._applyHostClasses(C),this._section("header",this._headerHtml(C,e)),this._heroSection(C,e),this._section("alerts",this._config.show_alerts?this._alertsHtml(C,e):""),this._section("panels",this._config.show_panels?this._panelsHtml(C,e):""),this._section("folds",this._foldsHtml(C,e)),this._section("footer",this._footerHtml(C,e))}_renderEmpty(e,C){if(this._emptyShown!==e.reason){this._emptyShown=e.reason,this._signatures={};for(let t of Object.values(this._sections))t.innerHTML="",t.hidden=!1;this._sections.header.innerHTML=`
      <div class="empty">
        ${d("car")}
        <div>${a(C(`ui.${e.reason}`))}</div>
      </div>`}}_section(e,C){this._signatures[e]!==C&&(this._signatures[e]=C,this._sections[e].innerHTML=C,this._sections[e].hidden=!C)}_applyHostClasses(e){let C=["wrap"];this._config.compact&&C.push("compact"),this._config.animate||C.push("no-animation"),this._hass.themes?.darkMode&&C.push("dark"),C.push(`accent-${this._accent(e)}`);let t=C.join(" ");this._wrap.className!==t&&(this._wrap.className=t)}_accent(e){return e.offline?"idle":e.openCount?"paused":e.moving?"running":e.locked===!1?"paused":"ready"}_headerHtml(e,C){let t=a(e.name||C("card_name")),V=e.spec||"",r=[];e.lights&&r.push(`<span class="warn" title="${a(C("ui.lights"))}">${d("lights")}</span>`),e.offline&&r.push(`<span title="${a(C("ui.not_reachable"))}">${d("wifi_off")}</span>`);let L=e.locked===null?"":`<div class="pill" data-action="more-info" data-entity="${a(e.lockEntity||"")}">
            ${d(e.locked?"lock":"lock_open")}
            ${a(C(e.locked?"state.locked":"state.unlocked"))}
          </div>`;return`
      <div class="header">
        <div>
          <div class="title" data-action="more-info">${t}</div>
          ${V?`<div class="sub">${a(V)}</div>`:""}
        </div>
        <div class="spacer"></div>
        <div class="badges">${r.join("")}</div>
        ${L}
      </div>`}_heroSection(e,C){this._sections.hero.querySelector(".car")||(this._sections.hero.innerHTML=`
        <div class="split">
          <div class="stage" data-action="more-info">${f6()}</div>
          <div class="primary"></div>
        </div>`,this._primaryNode=this._sections.hero.querySelector(".primary"));let t=this._primaryHtml(e,C);this._signatures.primary!==t&&(this._signatures.primary=t,this._primaryNode.innerHTML=t),g6(this._sections.hero,e)}_primaryHtml(e,C){let t=[],V=e.offline?"offline":e.moving?"moving":"parked",r=[];if(e.reachable!==null&&r.push(C(e.reachable?"ui.reachable":"ui.not_reachable")),e.lights&&r.push(C("ui.lights_on")),e.chargerConnected&&r.push(C("ui.charging_plug")),e.batteryProtection&&r.push(C("ui.battery_protection")),t.push(`
      <div class="state-block">
        <div class="state-text">${a(C(`status.${V}`))}</div>
        ${r.length?`<div class="state-sub">${a(r.join(" \xB7 "))}</div>`:""}
      </div>`),e.level){let L=Math.max(0,Math.min(100,Math.round(e.level.value))),i=L<=10?" empty-tank":L<=25?" low":"",o=e.level.key==="battery_percentage"?"level":"fuel",n=e.range?.text?`<b>${L} ${a(e.level.unit)}</b> \xB7 ${a(e.range.text)}`:`<b>${L} ${a(e.level.unit)}</b>`;t.push(`
        <div class="metric${i}" data-action="more-info" data-entity="${a(e.level.entityId)}">
          <div class="top">${d(o==="level"?"battery_car":"fuel")}
            <span>${a(C(`ui.${o}`))}</span><span class="val">${n}</span></div>
          <div class="bar"><i style="width:${L}%"></i></div>
        </div>`)}else e.range?.text&&t.push(this._lineHtml("range",C("ui.range"),e.range.text,e.range.entityId));e.odometer?.text&&t.push(this._lineHtml("odometer",C("ui.odometer"),e.odometer.text,e.odometer.entityId));for(let L of e.primaryRows)t.push(this._lineHtml(L.icon,C(`primary.${L.key}`,C(`entity.${L.key}`,L.key)),L.value,L.entityId));return t.join("")}_panelsHtml(e,C){let t=(r,L)=>{if(!L.length)return"";let i=L.map(o=>`
          <div class="line" data-action="more-info" data-entity="${a(o.entityId)}">
            <span>${a(C(`panel.${o.key}`,C(`entity.${o.key}`,o.key)))}</span>
            <b>${a(o.value)}</b>
          </div>`).join("");return`
        <div class="panel">
          <h4>${a(C(`section.${r}`))}</h4>
          ${i}
        </div>`},V=[t("service",e.panels.service),t("last_trip",e.panels.trip),t("score",e.panels.score)].filter(Boolean);return V.length?`<div class="panels">${V.join("")}</div>`:""}_footerHtml(e,C){let t=e.position?.address||e.position?.zone,V=e.position?.entityId||e.entities.car_captured||"";return`${t||e.lastUpdate?`
        <div class="footer" data-action="more-info" data-entity="${a(V)}">
          <span class="k">${d("marker")}<span>${a(t||C("ui.position"))}</span></span>
          ${e.lastUpdate?`<span class="v">${a(e.lastUpdate.text)}</span>`:""}
        </div>`:""}
      <div class="readonly">${d("info")}<span>${a(C("ui.read_only"))}</span></div>`}_lineHtml(e,C,t,V){return`
      <div class="line" data-action="more-info" data-entity="${a(V||"")}">
        <span class="k">${d(e)}<span>${a(C)}</span></span>
        <span class="v">${a(t)}</span>
      </div>`}_alertsHtml(e,C){let t=[];e.offline&&t.push({severity:"info",text:C("alert.offline"),iconName:"wifi_off"});let V=i=>e.openings.filter(o=>o.open&&o.kind===i),r=V("door"),L=V("window");if(r.length>2)t.push({severity:"warning",text:C("alert.doors_open").replace("{count}",r.length),iconName:"car_door",entityId:e.entities.doors_open});else for(let i of r)t.push({severity:"warning",text:C("alert.door_open").replace("{name}",C(`opening.${i.key}`)),iconName:"car_door",entityId:i.entityId});if(L.length>2)t.push({severity:"error",text:C("alert.windows_open").replace("{count}",L.length),iconName:"window_open",entityId:e.entities.windows_open});else for(let i of L)t.push({severity:"error",text:C("alert.window_open").replace("{name}",C(`opening.${i.key}`)),iconName:"window_open",entityId:i.entityId});for(let i of V("extra"))t.push({severity:"warning",text:C(`alert.${i.key}_open`),iconName:i.key==="trunk"?"trunk":i.key==="bonnet"?"bonnet":"sunroof",entityId:i.entityId});return e.locked===!1&&t.push({severity:"warning",text:C("alert.unlocked"),iconName:"lock_open",entityId:e.lockEntity}),e.lights&&t.push({severity:"warning",text:C("alert.lights_on"),iconName:"lights",entityId:e.entities.lights}),!t.length&&e.openings.length&&t.push({severity:"ok",text:C("alert.all_closed"),iconName:"check"}),t.length?`<div class="alerts">${t.map(i=>`
        <div class="alert ${i.severity==="ok"?"info ok":i.severity}"
          data-action="more-info" data-entity="${a(i.entityId||"")}">
          ${d(i.iconName)}<span>${a(i.text)}</span>
        </div>`).join("")}</div>`:""}_foldsHtml(e,C){let t=[];for(let V of Kt){if(!this._config[V.option])continue;let r=e.rows[V.name]||[],L=V.name==="system"?this._systemExtras(e,C):[];if(!r.length&&!L.length)continue;let i=[...L,...r.map(o=>this._lineHtml(o.icon,C(`entity.${o.key}`,o.key),o.value,o.entityId))].join("");t.push(this._foldHtml(V.name,V.icon,C(`section.${V.name}`),i))}if(this._config.show_climate&&e.climate){let V=[this._lineHtml("ac",C("ui.climate_state"),e.climate.state,e.climate.entityId)];e.climate.current!==null&&V.push(this._lineHtml("snowflake",C("ui.current_temp"),`${e.climate.current} ${e.climate.unit}`,e.climate.entityId)),e.climate.target!==null&&V.push(this._lineHtml("ac",C("ui.target_temp"),`${e.climate.target} ${e.climate.unit}`,e.climate.entityId)),t.push(this._foldHtml("climate","ac",C("section.climate"),V.join("")))}if(this._config.show_extra&&e.extra.length){let V=e.extra.map(r=>this._lineHtml("info",r.name,r.value??"\u2013",r.entityId)).join("");t.push(this._foldHtml("extra","info",C("section.extra"),V))}return t.join("")}_systemExtras(e,C){let t=[];return e.position&&t.push(this._lineHtml("marker",C("ui.position"),e.position.address||e.position.zone||"\u2013",e.position.entityId)),e.batteryProtection!==null&&t.push(this._lineHtml("battery_car",C("ui.battery_protection"),C(e.batteryProtection?"state.on":"state.off"),e.entities.battery_protection)),t}_foldHtml(e,C,t,V){let r=this._open[e]?" open":"";return`
      <details class="fold" data-fold="${e}"${r}>
        <summary>${d(C)}<span>${a(t)}</span>${d("chevron","icon chev")}</summary>
        <div class="body">${V}</div>
      </details>`}_onToggle(e){let C=e.target;C?.dataset?.fold&&(this._open[C.dataset.fold]=C.open)}_onClick(e){let C=e.target.closest("[data-action]");if(!C||C.dataset.action!=="more-info")return;let t=C.dataset.entity||this._model?.entities?.lock_vehicle||this._model?.entities?.mileage||this._model?.entities?.position;t&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}};function Z6(){customElements.get(p1)||(customElements.define(p1,Z3),window.customCards=window.customCards||[],window.customCards.push({type:p1,name:"\u0160koda Car Card",description:"Top-view status card for \u0160koda vehicles (MySkoda): doors, windows, range, service and trips. Status only.",preview:!0,documentationURL:"https://github.com/gabor-io/ha-appliance-custom-card"}),console.info(`%c ${p1} %c ${a6} `,"color:#fff;background:#0e3a2f;font-weight:700;border-radius:3px 0 0 3px","color:#0e3a2f;background:#d6f2e6;font-weight:700;border-radius:0 3px 3px 0"))}var Qt=D({cardName:p1,toggles:["show_alerts","show_panels","show_drive","show_trip","show_service","show_charging","show_climate","show_system","show_extra","compact","animate"],defaults:S3,listDevices:v2,getLanguage:V5,translator:r5,languages:f3});function S6(){customElements.get(u2)||customElements.define(u2,Qt)}S6();Z6();var A1="liebherr-fridge-card",h2="liebherr-fridge-card-editor",y6="1.36.1",b6=["top","middle","bottom"],f2={top:"top_zone",middle:"middle_zone",bottom:"bottom_zone"},q1={supercool:["super_cool","supercool","snowflake"],superfrost:["super_frost","superfrost","frost"]},g2={nightmode:["night_mode","nightmode","night"],partymode:["party_mode","partymode","party"]},X1={icemaker:["ice_maker","icemaker","ice"],hydrobreeze:["hydro_breeze","hydrobreeze","mist"],biofresh:["bio_fresh_plus","biofresh_plus","leaf"]},w6=[2,4,5,7],y3=.6;var Yt={card_name:"H\u0171t\u0151",zone:{single:"H\u0171t\u0151t\xE9r",top:"Fels\u0151 z\xF3na",middle:"K\xF6z\xE9ps\u0151 z\xF3na",bottom:"Als\xF3 z\xF3na"},mode:{supercool:"SuperCool",superfrost:"SuperFrost",nightmode:"\xC9jszakai m\xF3d",partymode:"PartyMode",light:"Bels\u0151 vil\xE1g\xEDt\xE1s"},mode_hint:{supercool:"Gyors leh\u0171t\xE9s friss bev\xE1s\xE1rl\xE1s ut\xE1n; a g\xE9p egy id\u0151 ut\xE1n mag\xE1t\xF3l kikapcsolja.",superfrost:"Gyorsfagyaszt\xE1s: a fagyaszt\xF3t\xE9r a betett \xE9tel meg\xF3v\xE1s\xE1\xE9rt m\xE9lyh\u0171t.",nightmode:"A kijelz\u0151 \xE9s a hangjelz\xE9sek elhalv\xE1nyulnak \xE9jszak\xE1ra.",partymode:"Italh\u0171t\xE9s vend\xE9gs\xE9gre: a g\xE9p er\u0151sebben h\u0171t."},select:{icemaker:"J\xE9gk\xE9sz\xEDt\u0151",hydrobreeze:"HydroBreeze",biofresh:"BioFresh-Plus"},option:{off:"Ki",on:"Be",low:"Alacsony",medium:"K\xF6zepes",high:"Magas",max_ice:"MaxIce",minus_two_minus_two:"-2 \xB0C | -2 \xB0C",minus_two_zero:"-2 \xB0C | 0 \xB0C",zero_minus_two:"0 \xB0C | -2 \xB0C",zero_zero:"0 \xB0C | 0 \xB0C"},alert:{door_open:"Az ajt\xF3 nyitva \u2013 csukd be, hogy tartsa a h\u0151m\xE9rs\xE9kletet"},status:{normal:"Norm\xE1l \xFCzem",cooling:"H\u0171t",supercool:"SuperCool",superfrost:"SuperFrost",party:"PartyMode",night:"\xC9jszakai m\xF3d"},ui:{current:"Aktu\xE1lis",target:"C\xE9l",setpoint:"Be\xE1ll\xEDtott h\u0151m\xE9rs\xE9klet",at_target:"H\u0151m\xE9rs\xE9kleten",cooling_down:"H\u0171t a be\xE1ll\xEDtott \xE9rt\xE9kre",above_target:"{diff} \xB0C-kal melegebb a be\xE1ll\xEDtottn\xE1l",below_target:"{diff} \xB0C-kal hidegebb a be\xE1ll\xEDtottn\xE1l",boosting_cool:"SuperCool: gyors leh\u0171t\xE9s fut",boosting_frost:"SuperFrost: gyorsfagyaszt\xE1s fut",modes:"\xDCzemm\xF3dok",zones:"Z\xF3n\xE1k",details:"R\xE9szletek",model:"T\xEDpus",zone_count:"Z\xF3n\xE1k sz\xE1ma",door:"AutoDoor",door_open:"Az ajt\xF3 nyitva",door_state:"Ajt\xF3",light_level:"F\xE9nyer\u0151",other:"Tov\xE1bbi entit\xE1sok",not_configured:"Nem tal\xE1lhat\xF3 Liebherr k\xE9sz\xFCl\xE9k. V\xE1laszd ki az eszk\xF6zt a k\xE1rtya be\xE1ll\xEDt\xE1saiban.",unavailable:"A k\xE9sz\xFCl\xE9k entit\xE1sai nem \xE9rhet\u0151k el.",open:"nyitva",closed:"z\xE1rva"},editor:{device:"Eszk\xF6z",device_auto:"Automatikus felismer\xE9s",name:"N\xE9v",language:"Nyelv",language_auto:"Automatikus (HA nyelve)",sections:"L\xE1that\xF3 szekci\xF3k",show_zones:"Z\xF3n\xE1k \xE9s h\u0151m\xE9rs\xE9klet-\xE1ll\xEDt\xE1s",show_modes:"\xDCzemm\xF3dok",show_selects:"BioFresh / HydroBreeze / j\xE9gk\xE9sz\xEDt\u0151",show_details:"R\xE9szletek",show_extra:"Tov\xE1bbi entit\xE1sok",compact:"Kompakt elrendez\xE9s",animate:"Anim\xE1ci\xF3k"}},qt={card_name:"Fridge",zone:{single:"Fridge",top:"Top zone",middle:"Middle zone",bottom:"Bottom zone"},mode:{supercool:"SuperCool",superfrost:"SuperFrost",nightmode:"Night mode",partymode:"PartyMode",light:"Interior light"},mode_hint:{supercool:"Rapid cooling after a big shop; the appliance turns it off again by itself.",superfrost:"Rapid freezing so fresh food keeps what is already frozen.",nightmode:"Dims the display and the alarms for the night.",partymode:"Chills drinks faster for guests."},select:{icemaker:"Ice maker",hydrobreeze:"HydroBreeze",biofresh:"BioFresh-Plus"},option:{off:"Off",on:"On",low:"Low",medium:"Medium",high:"High",max_ice:"MaxIce",minus_two_minus_two:"-2 \xB0C | -2 \xB0C",minus_two_zero:"-2 \xB0C | 0 \xB0C",zero_minus_two:"0 \xB0C | -2 \xB0C",zero_zero:"0 \xB0C | 0 \xB0C"},alert:{door_open:"The door is open - close it to keep the temperature"},status:{normal:"Running",cooling:"Cooling",supercool:"SuperCool",superfrost:"SuperFrost",party:"PartyMode",night:"Night mode"},ui:{current:"Current",target:"Target",setpoint:"Setpoint",at_target:"At temperature",cooling_down:"Cooling to the setpoint",above_target:"{diff} \xB0C above the setpoint",below_target:"{diff} \xB0C below the setpoint",boosting_cool:"SuperCool is running",boosting_frost:"SuperFrost is running",modes:"Modes",zones:"Zones",details:"Details",model:"Model",zone_count:"Zones",door:"AutoDoor",door_open:"The door is open",door_state:"Door",light_level:"Brightness",other:"Other entities",not_configured:"No Liebherr appliance found. Pick the device in the card settings.",unavailable:"The appliance entities are unavailable.",open:"open",closed:"closed"},editor:{device:"Device",device_auto:"Auto detect",name:"Name",language:"Language",language_auto:"Automatic (HA language)",sections:"Visible sections",show_zones:"Zones and temperature control",show_modes:"Modes",show_selects:"BioFresh / HydroBreeze / ice maker",show_details:"Details",show_extra:"Other entities",compact:"Compact layout",animate:"Animations"}},k6={hu:Yt,en:qt},b3=Object.keys(k6);function a5(H,e){return P(H,e,b3)}function o5(H){return B(k6,H)}var w3="liebherr";function k3(H){return Object.values(H?.entities||{})}function _2(H){let e=new Map;for(let C of k3(H)){if(C.platform!==w3||!C.device_id)continue;let t=H.devices?.[C.device_id];t&&e.set(C.device_id,t.name_by_user||t.name||C.device_id)}return[...e.entries()].map(([C,t])=>({id:C,name:t}))}function Xt(H,e){if(e?.device)return e.device;let C=_2(H);return C.length===1?C[0].id:null}function Jt(H){let e=Object.keys(H?.states||{}).filter(C=>/^number\..+_setpoint(_temperature)?$/.test(C));return e.length!==1?null:e[0].replace(/^number\./,"").replace(/_setpoint(_temperature)?$/,"")}function eH(H,e){let C=k3(H).filter(V=>V.device_id===e&&V.platform===w3).map(V=>V.entity_id.split(".")[1]);if(!C.length)return null;let t=C[0];for(let V of C.slice(1)){let r=0;for(;r<t.length&&r<V.length&&t[r]===V[r];)r+=1;t=t.slice(0,r)}return t.replace(/_+$/,"")||null}function O6(H,e){let C=Xt(H,e),t=e?.prefix||eH(H,C)||Jt(H),V=e?.entities||{},r=new Set,L=k3(H).filter(c=>c.platform===w3&&(!C||c.device_id===C)),i=new Map;for(let c of L)c.translation_key&&!i.has(c.translation_key)&&i.set(c.translation_key,c.entity_id);let o=c=>c&&H?.states?.[c]?c:null,n=(c,g,m,Z)=>{let y=Z?`${g}_${f2[Z]}`:g,w=i.get(y);if(w&&w.startsWith(`${c}.`)&&o(w))return w;if(!t||!m)return null;let _=Z?`${t}_${f2[Z]}_${m}`:`${t}_${m}`;return o(`${c}.${_}`)},M=c=>{if(c){let m=i.get(f2[c]);return m&&m.startsWith("sensor.")&&o(m)?m:t?o(`sensor.${t}_${f2[c]}`):null}let g=L.find(m=>m.entity_id.startsWith("sensor.")&&!m.translation_key&&H?.states?.[m.entity_id]?.attributes?.device_class==="temperature");return g?g.entity_id:t?o(`sensor.${t}`):null},s=c=>{let g={position:c};g.temp=M(c),g.setpoint=n("number","setpoint_temperature","setpoint",c);for(let[m,[Z,y]]of Object.entries(q1))g[m]=n("switch",Z,y,c);for(let[m,[Z,y]]of Object.entries(X1))g[m]=n("select",Z,y,c);return g.autodoor=n("cover","auto_door","autodoor",c),g},l=b6.map(s).filter(c=>c.setpoint||c.temp),p={...s(null),temp:M(null)},A=l.length?l:p.setpoint||p.temp?[p]:[],u={device:C,prefix:t,zones:A,light:n("light","presentation_light","presentation_light",null)};for(let[c,[g,m]]of Object.entries(g2))u[c]=n("switch",g,m,null);for(let[c,g]of Object.entries(V)){let m=/^zone(\d)_(.+)$/.exec(c);if(m){let Z=u.zones[Number(m[1])-1];Z&&(Z[m[2]]=g);continue}u[c]=g}for(let c of u.zones)for(let g of Object.values(c))typeof g=="string"&&r.add(g);for(let c of["light",...Object.keys(g2)])u[c]&&r.add(u[c]);return u.extra=L.map(c=>c.entity_id).filter(c=>!r.has(c)&&H?.states?.[c]).sort(),u}function $6(H){if(f(H))return null;let e=Number(H.state);return Number.isFinite(e)?e:null}function O3(H){return f(H)?null:H.state==="on"}function CH(H){if(!H||f(H))return null;let e=H.attributes||{};return{value:$6(H),min:Number.isFinite(e.min)?e.min:2,max:Number.isFinite(e.max)?e.max:9,step:Number.isFinite(e.step)&&e.step>0?e.step:1,unit:e.unit_of_measurement||"\xB0C"}}function E6(H){if(!H||f(H))return null;let e=String(H.state).toLowerCase();return["on","open","opening"].includes(e)?!0:["off","closed","closing"].includes(e)?!1:null}function tH(H){if(!H||f(H))return null;let e=H.attributes?.options;return{state:H.state,options:Array.isArray(e)?e:[]}}function HH(H,e,C){if(e?.name)return e.name;let t=C.device?H.devices?.[C.device]:null;return t?t.name_by_user||t.name:(C.zones[0]?.temp?H.states[C.zones[0].temp]:null)?.attributes?.friendly_name||null}function VH(H,e,C){if(e?.subtitle!==void 0)return e.subtitle||null;let t=C.device?H.devices?.[C.device]:null;return t&&(t.model_id||t.model)||null}function T6(H,e){let C=O6(H,e),t=M=>M?H.states[M]:void 0;if(!C.zones.length)return{ok:!1,reason:C.device||C.prefix?"unavailable":"not_configured",entities:C};let V=C.zones.map((M,s)=>{let l=CH(t(M.setpoint)),p=$6(t(M.temp)),A=t(M.temp)?.attributes?.unit_of_measurement||l?.unit||"\xB0C",u=l?.value??null,c={};for(let m of Object.keys(q1))c[m]=M[m]?{entityId:M[m],on:O3(t(M[m]))}:null;let g={};for(let m of Object.keys(X1))g[m]=M[m]?{entityId:M[m],...tH(t(M[m]))}:null;return{index:s,position:M.position,entityIds:M,current:p,target:u,unit:A,setpoint:l,switches:c,selects:g,autodoor:M.autodoor?{entityId:M.autodoor,state:t(M.autodoor)?.state}:null,door:(()=>{let m=M.door||M.autodoor;return m?{entityId:m,open:E6(t(m))}:null})(),warming:p!==null&&u!==null?p-u>y3:!1,atTarget:p!==null&&u!==null?Math.abs(p-u)<=y3:null}}),r={};for(let M of Object.keys(g2))r[M]=C[M]?{entityId:C[M],on:O3(t(C[M]))}:null;let L=C.door?{entityId:C.door,open:E6(t(C.door))}:null,i=V.map((M,s)=>({index:s,zone:M})).filter(({zone:M})=>M.door?.open===!0);L?.open===!0&&!i.length&&i.push({index:0,zone:V[0]});let o=t(C.light),n=V.some(M=>M.switches.supercool?.on||M.switches.superfrost?.on);return{ok:!0,entities:C,name:HH(H,e,C),model:VH(H,e,C),zones:V,modes:r,light:o?{entityId:C.light,on:O3(o),brightness:o.attributes?.brightness??null}:null,boosting:n,door:L,openDoors:i.map(({index:M})=>M),doorOpen:i.length>0,nightMode:r.nightmode?.on===!0,partyMode:r.partymode?.on===!0,cooling:n||V.some(M=>M.warming),extra:(C.extra||[]).map(M=>({entityId:M,name:H.states[M]?.attributes?.friendly_name||M,state:H.states[M]?.state}))}}function rH(H){let e=Math.min(Math.max(H,1),3),C=e===1?[1]:e===2?[1.55,1]:[1.4,1,1],t=C.reduce((i,o)=>i+o,0),V=248-6*(e-1),r=[],L=8;for(let i of C){let o=V*i/t;r.push({y:L,height:o}),L+=o+6}return r}function LH(H,e){let{y:C,height:t}=H,V={x:34,y:C+22,w:108,h:t-36};return`
  <g class="compartment" data-zone="${e}">
    <g class="interior" clip-path="url(#fridge-inner-${e})">
      <rect class="cavity" x="${V.x}" y="${V.y}" width="${V.w}" height="${V.h}" rx="5"/>
      <rect class="glow" x="${V.x}" y="${V.y}" width="${V.w}" height="${V.h}" rx="5"/>
      <g class="shelves">
        ${[.3,.56].map(r=>`<rect x="${V.x+6}" y="${(V.y+V.h*r).toFixed(1)}" width="${V.w-12}" height="3" rx="1.5"/>`).join("")}
        <rect class="drawer" x="${V.x+6}" y="${(V.y+V.h*.76).toFixed(1)}"
          width="${V.w-12}" height="${(V.h*.2).toFixed(1)}" rx="3"/>
      </g>
      <g class="airflow">
        ${[.2,.45,.7].map((r,L)=>`<path style="--delay:${L*.5}s" d="M${V.x+14} ${(V.y+V.h*r).toFixed(1)} h${V.w-28}"/>`).join("")}
      </g>
      <g class="flakes">
        ${[[.28,.18],[.62,.12],[.45,.42],[.78,.3]].map(([r,L],i)=>`<g transform="translate(${(V.x+V.w*r).toFixed(1)} ${(V.y+V.h*L).toFixed(1)})">
                 <g class="flake" style="--delay:${i*.7}s">
                   <path d="M0 -4 V4 M-3.5 -2 L3.5 2 M-3.5 2 L3.5 -2"/>
                 </g>
               </g>`).join("")}
      </g>
    </g>
    <rect class="inner-frame" x="${V.x}" y="${V.y}" width="${V.w}" height="${V.h}" rx="5"/>
  </g>`}function iH(H,e,C){let{y:t,height:V}=H,r={x:34,y:t+22,w:108,h:V-36},L=e===0;return`
  <g class="door" data-zone="${e}" style="--hinge-y:${(t+V/2).toFixed(1)}px">
    <rect class="door-panel" x="22" y="${t}" width="156" height="${V}" rx="8"/>
    <rect class="door-shade" x="22" y="${t}" width="156" height="${V}" rx="8"/>
    <rect class="door-inset" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="5"/>

    ${L?`<g class="display">
             <rect class="display-body" x="${r.x}" y="${t+7}" width="${r.w}" height="12" rx="3"/>
             <text class="display-text" x="${r.x+r.w/2}" y="${t+16.4}" text-anchor="middle">--</text>
             <circle class="display-led" cx="${r.x+7}" cy="${t+13}" r="2"/>
           </g>`:""}

    <rect class="handle" x="150" y="${t+12}" width="7" height="${Math.max(24,V-30)}" rx="3.5"/>
    ${C>1&&e<C-1?`<path class="seam" d="M22 ${(t+V+6/2).toFixed(1)} H178"/>`:""}
  </g>`}function R6(H=1){let e=rH(H),C=e.map((t,V)=>`<clipPath id="fridge-inner-${V}"><rect x="34" y="${t.y+22}" width="108" height="${t.height-36}" rx="5"/></clipPath>`).join("");return`
<svg class="fridge" viewBox="0 0 200 264" role="img" aria-hidden="true" data-zones="${e.length}">
  <defs>
    ${C}
    <linearGradient id="fridge-body" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="var(--fr-body-dark)"/>
      <stop offset=".22" stop-color="var(--fr-body)"/>
      <stop offset=".45" stop-color="var(--fr-body-light)"/>
      <stop offset=".78" stop-color="var(--fr-body)"/>
      <stop offset="1" stop-color="var(--fr-body-dark)"/>
    </linearGradient>
    <linearGradient id="fridge-door-shade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#05080b" stop-opacity=".18"/>
      <stop offset=".3" stop-color="#ffffff" stop-opacity=".1"/>
      <stop offset=".65" stop-color="#ffffff" stop-opacity=".02"/>
      <stop offset="1" stop-color="#05080b" stop-opacity=".2"/>
    </linearGradient>
    <linearGradient id="fridge-cavity" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="var(--fr-cavity-light)"/>
      <stop offset="1" stop-color="var(--fr-cavity)"/>
    </linearGradient>
    <radialGradient id="fridge-glow" cx="50%" cy="10%" r="90%">
      <stop offset="0" stop-color="#ffe9b0" stop-opacity=".85"/>
      <stop offset="100%" stop-color="#ffd27a" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <ellipse class="shadow" cx="100" cy="258" rx="78" ry="8"/>
  <rect class="cabinet" x="16" y="4" width="168" height="256" rx="11"/>
  ${e.map((t,V)=>LH(t,V)).join("")}
  ${e.map((t,V)=>iH(t,V,e.length)).join("")}
  <g class="feet"><rect x="26" y="258" width="14" height="5" rx="2"/><rect x="160" y="258" width="14" height="5" rx="2"/></g>
</svg>`}function N6(H,e){let C=H.querySelector(".display-text");C&&C.textContent!==e&&(C.textContent=e)}var aH=`
:host {
  --fr-body: #d7dce2;
  --fr-body-light: #f1f4f7;
  --fr-body-dark: #a8b1ba;
  --fr-line: rgba(20, 26, 32, .28);
  --fr-cavity: #c9d6de;
  --fr-cavity-light: #e8eef2;
  --fr-shelf: rgba(255, 255, 255, .75);
  --fr-cold: #4fc3f7;
  --fr-display: #0d1b24;
  --ap-hero: 132px;
}
.wrap.dark {
  --fr-body: #8d959e;
  --fr-body-light: #b3bbc3;
  --fr-body-dark: #666e76;
  --fr-line: rgba(5, 8, 11, .5);
  --fr-cavity: #5d6f7a;
  --fr-cavity-light: #7f939f;
  --fr-shelf: rgba(255, 255, 255, .55);
}

/* the select sections put their icon in the title */
.section-title { display: flex; align-items: center; gap: 6px; }
.section-title .icon { width: 15px; height: 15px; flex: 0 0 auto; }

/* ---------- zones ---------- */
.zones { display: grid; gap: 10px; }
.zone {
  display: grid; gap: 8px; padding: 10px 12px; border-radius: 14px;
  background: color-mix(in srgb, var(--ap-text) 5%, transparent);
}
.zone .zone-head { display: flex; align-items: center; gap: 8px; font-size: .78rem; color: var(--ap-muted); }
.zone .zone-head .icon { width: 16px; height: 16px; }
.zone .zone-head .now { margin-left: auto; color: var(--ap-text); font-weight: 650; font-variant-numeric: tabular-nums; }
.zone .zone-head .now b { font-size: 1.05rem; }
.zone .row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.zone .target { font-size: 1.15rem; font-weight: 700; color: var(--ap-text); font-variant-numeric: tabular-nums; }
.zone .target small { font-size: .72rem; font-weight: 600; color: var(--ap-muted); margin-left: 3px; }
.zone .hint { font-size: .72rem; color: var(--ap-muted); }
.zone.at-target .hint { color: var(--success-color, #43a047); }

/* ---------- hero status ---------- */
.reading { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; }
.reading .value { font-size: 2.2rem; font-weight: 750; letter-spacing: -.02em; line-height: 1; color: var(--ap-accent); font-variant-numeric: tabular-nums; }
.compact .reading .value { font-size: 1.7rem; }
.reading .unit { font-size: 1rem; font-weight: 650; color: var(--ap-muted); }
.reading .aim { font-size: .82rem; color: var(--ap-muted); display: inline-flex; align-items: center; gap: 4px; }
.reading .aim .icon { width: 14px; height: 14px; }

/* ---------- appliance illustration ---------- */
.fridge { width: 100%; height: auto; overflow: visible; }
.fridge .shadow { fill: rgba(10, 16, 22, .18); }
.fridge .cabinet { fill: var(--fr-body-dark); stroke: var(--fr-line); stroke-width: 1.2; }
.fridge .door-panel { fill: url(#fridge-body); stroke: var(--fr-line); stroke-width: 1; }
.fridge .door-shade { fill: url(#fridge-door-shade); }
.fridge .handle { fill: var(--fr-body-dark); stroke: var(--fr-line); stroke-width: .8; }
.fridge .seam { stroke: var(--fr-line); stroke-width: 1.4; opacity: .6; }
.fridge .feet rect { fill: var(--fr-body-dark); }
.fridge .cavity { fill: url(#fridge-cavity); }
.fridge .door-inset { fill: color-mix(in srgb, var(--fr-body) 88%, #ffffff); opacity: .9; }
.fridge .inner-frame { fill: none; stroke: var(--fr-line); stroke-width: 1; opacity: .7; }
.fridge .shelves rect { fill: var(--fr-shelf); }
.fridge .shelves .drawer { fill: color-mix(in srgb, var(--fr-cavity) 55%, #ffffff); opacity: .85; }
.fridge .glow { fill: url(#fridge-glow); opacity: 0; transition: opacity .4s ease; }
.fridge.light-on .glow { opacity: 1; }

.fridge .display-body { fill: var(--fr-display); }
.fridge .display-text {
  fill: var(--fr-cold); font-size: 9px; font-weight: 700; font-variant-numeric: tabular-nums;
  font-family: var(--paper-font-body1_-_font-family, inherit);
}
.fridge .display-led { fill: var(--fr-cold); opacity: .9; }
.fridge.night .display-text, .fridge.night .display-led { opacity: .35; }

.fridge .airflow path {
  stroke: var(--fr-cold); stroke-width: 2; stroke-linecap: round; fill: none;
  opacity: 0; stroke-dasharray: 10 14;
}
.fridge.cooling .airflow path {
  animation: fridge-air 2.6s linear infinite; animation-delay: var(--delay, 0s);
}
@keyframes fridge-air {
  0% { opacity: 0; stroke-dashoffset: 0; }
  30% { opacity: .5; }
  100% { opacity: 0; stroke-dashoffset: -48; }
}

.fridge .flake path { stroke: #ffffff; stroke-width: 1.4; stroke-linecap: round; }
.fridge .flake { opacity: 0; }
.fridge.boost .flake {
  animation: fridge-flake 3.2s ease-in-out infinite; animation-delay: var(--delay, 0s);
}
@keyframes fridge-flake {
  0% { opacity: 0; transform: translateY(-6px) rotate(0deg); }
  25% { opacity: .9; }
  100% { opacity: 0; transform: translateY(18px) rotate(160deg); }
}
.fridge.boost .cavity { fill: color-mix(in srgb, var(--fr-cold) 22%, var(--fr-cavity)); }
.fridge.night .door-panel { filter: brightness(.9); }

/* an open door swings towards the viewer around its left hinge */
.fridge .door { transform-box: view-box; transform-origin: 22px var(--hinge-y); }
.fridge .door.open {
  animation: fridge-door 900ms cubic-bezier(.22, .9, .28, 1) forwards;
  filter: drop-shadow(6px 0 8px rgba(10, 16, 22, .35));
}
@keyframes fridge-door {
  0% { transform: scaleX(1) skewY(0deg); }
  70% { transform: scaleX(.34) skewY(1.6deg); }
  100% { transform: scaleX(.4) skewY(1.2deg); }
}
.fridge.door-open .cavity { fill: color-mix(in srgb, var(--fr-cavity) 78%, #ffffff); }
`,P6=`${z}
${aH}`;var T3={language:"auto",compact:!1,animate:!0,show_zones:!0,show_modes:!0,show_selects:!0,show_details:!0,show_extra:!1},E3={supercool:"snowflake",superfrost:"frost",nightmode:"night",partymode:"party"},oH={icemaker:"ice",hydrobreeze:"mist",biofresh:"leaf"},$3=class extends HTMLElement{static getConfigElement(){return document.createElement(h2)}static getStubConfig(e){let C=_2(e);return{type:`custom:${A1}`,device:C[0]?.id}}constructor(){super(),this.attachShadow({mode:"open"}),this._sections={},this._signatures={},this._built=!1}setConfig(e){this._config={...T3,...e||{}},this._signatures={},this._hass&&this._render()}set hass(e){this._hass=e,this._render()}get hass(){return this._hass}getCardSize(){return this._config?.compact?4:7}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_build(){let e=document.createElement("style");e.textContent=P6;let C=document.createElement("ha-card"),t=document.createElement("div");t.className="wrap",t.addEventListener("click",V=>this._onClick(V));for(let V of["header","hero","alerts","zones","modes","selects","details"]){let r=document.createElement("div");r.dataset.section=V,this._sections[V]=r,t.appendChild(r)}C.appendChild(t),this.shadowRoot.replaceChildren(e,C),this._wrap=t,this._built=!0}_render(){if(!this._hass||!this._config)return;this._built||this._build();let e=o5(a5(this._config,this._hass)),C=T6(this._hass,this._config);if(this._model=C,!C.ok){this._renderEmpty(C,e);return}this._emptyShown=!1,this._applyHostClasses(C),this._section("header",this._headerHtml(C,e)),this._heroSection(C,e),this._section("alerts",this._alertsHtml(C,e)),this._section("zones",this._config.show_zones?this._zonesHtml(C,e):""),this._section("modes",this._config.show_modes?this._modesHtml(C,e):""),this._section("selects",this._config.show_selects?this._selectsHtml(C,e):""),this._section("details",this._detailsHtml(C,e))}_renderEmpty(e,C){if(this._emptyShown!==e.reason){this._emptyShown=e.reason,this._signatures={};for(let t of Object.values(this._sections))t.innerHTML="",t.hidden=!1;this._sections.header.innerHTML=`
      <div class="empty">
        ${d("fridge")}
        <div>${a(C(`ui.${e.reason}`))}</div>
      </div>`}}_section(e,C){this._signatures[e]!==C&&(this._signatures[e]=C,this._sections[e].innerHTML=C,this._sections[e].hidden=!C)}_applyHostClasses(e){let C=["wrap"];this._config.compact&&C.push("compact"),this._config.animate||C.push("no-animation"),this._hass.themes?.darkMode&&C.push("dark"),C.push(`accent-${this._accent(e)}`);let t=C.join(" ");this._wrap.className!==t&&(this._wrap.className=t)}_accent(e){return e.boosting?"running":e.nightMode?"idle":e.cooling?"running":"ready"}_status(e){return e.zones.some(C=>C.switches.superfrost?.on)?"superfrost":e.zones.some(C=>C.switches.supercool?.on)?"supercool":e.partyMode?"party":e.nightMode?"night":e.cooling?"cooling":"normal"}_headerHtml(e,C){let t=[];e.doorOpen&&t.push(`<span class="warn" title="${a(C("ui.door_open"))}">${d("door")}</span>`),e.nightMode&&t.push(`<span title="${a(C("mode.nightmode"))}">${d("night")}</span>`),e.partyMode&&t.push(`<span title="${a(C("mode.partymode"))}">${d("party")}</span>`),e.light?.on&&t.push(`<span title="${a(C("mode.light"))}">${d("bulb")}</span>`);let V=this._status(e);return`
      <div class="header">
        <div>
          <div class="title" data-action="more-info">${a(e.name||C("card_name"))}</div>
          ${e.model?`<div class="sub">${a(e.model)}</div>`:""}
        </div>
        <div class="spacer"></div>
        <div class="badges">${t.join("")}</div>
        <div class="pill">${d(V==="night"?"night":V==="party"?"party":"snowflake")}
          ${a(C(`status.${V}`))}</div>
      </div>`}_alertsHtml(e,C){if(!e.doorOpen)return"";let t=e.door?.entityId||e.zones[e.openDoors[0]]?.door?.entityId||"",V=e.zones.length>1&&e.openDoors.length?` \xB7 ${C(`zone.${e.zones[e.openDoors[0]].position||"single"}`)}`:"";return`
      <div class="alerts">
        <div class="alert pulse" data-action="more-info" data-entity="${a(t)}">
          ${d("door")}<span>${a(C("alert.door_open")+V)}</span>
        </div>
      </div>`}_heroSection(e,C){let t=e.zones.length;(!this._sections.hero.querySelector(".fridge")||this._zoneCount!==t)&&(this._zoneCount=t,this._sections.hero.innerHTML=`
        <div class="hero">
          <div class="fridge-wrap" data-action="more-info">${R6(t)}</div>
          <div class="status"></div>
        </div>`,this._statusNode=this._sections.hero.querySelector(".status"),this._signatures.status=void 0);let V=this._statusHtml(e,C);this._signatures.status!==V&&(this._signatures.status=V,this._statusNode.innerHTML=V);let r=this._sections.hero.querySelector(".fridge");r&&(r.classList.toggle("cooling",e.cooling),r.classList.toggle("boost",e.boosting),r.classList.toggle("night",e.nightMode),r.classList.toggle("light-on",!!e.light?.on),r.classList.toggle("door-open",e.doorOpen),r.querySelectorAll(".door").forEach(i=>{i.classList.toggle("open",e.openDoors.includes(Number(i.dataset.zone)))}));let L=e.zones[0];N6(this._sections.hero,L?.current!==null&&L?.current!==void 0?`${$(L.current,0)}\xB0`:"--")}_statusHtml(e,C){let t=e.zones[0],V=[];if(t?.current!==null&&t?.current!==void 0){let i=t.target!==null?`<span class="aim">${d("target")}${a(C("ui.target"))} ${$(t.target,0)} ${a(t.unit)}</span>`:"";V.push(`
        <div class="reading">
          <span class="value">${$(t.current,1)}</span>
          <span class="unit">${a(t.unit)}</span>
          ${i}
        </div>`)}let r=this._zoneHint(t,C);r&&V.push(`<div class="phase-text">${a(r)}</div>`);let L=[];for(let i of e.zones)for(let[o,n]of Object.entries(i.switches))n?.on&&L.push(`<span class="fact">${d(E3[o])}${a(C(`mode.${o}`))}${e.zones.length>1?` \xB7 ${a(C(`zone.${i.position||"single"}`))}`:""}</span>`);return e.nightMode&&L.push(`<span class="fact">${d("night")}${a(C("mode.nightmode"))}</span>`),L.length&&V.push(`<div class="facts">${L.join("")}</div>`),V.join("")}_zoneHint(e,C){if(!e||e.current===null||e.target===null)return"";if(e.switches.supercool?.on)return C("ui.boosting_cool");if(e.switches.superfrost?.on)return C("ui.boosting_frost");if(e.atTarget)return C("ui.at_target");let t=e.current-e.target;return t>0?C("ui.above_target").replace("{diff}",$(t,1)):C("ui.below_target").replace("{diff}",$(-t,1))}_zonesHtml(e,C){let t=e.zones.map((V,r)=>{let L=C(`zone.${V.position||"single"}`),i=e.zones.length>1,o=i&&V.current!==null?`<span class="now"><b>${$(V.current,1)}</b> ${a(V.unit)}</span>`:"",n=V.setpoint,M=n?`
          <div class="row">
            <button class="step-btn" type="button" data-action="step" data-zone="${r}" data-dir="-1"
              ${n.value!==null&&n.value<=n.min?"disabled":""}>\u2212</button>
            <div class="target">${n.value!==null?$(n.value,0):"\u2013"}<small>${a(n.unit)}</small></div>
            <button class="step-btn" type="button" data-action="step" data-zone="${r}" data-dir="1"
              ${n.value!==null&&n.value>=n.max?"disabled":""}>+</button>
            <div class="spacer"></div>
            <div class="chips">${this._presetsHtml(V,r)}</div>
          </div>`:"",s=i?this._zoneHint(V,C):"";return`
        <div class="zone ${V.atTarget?"at-target":""}">
          <div class="zone-head">${d("temperature")}<span>${a(i?L:C("ui.setpoint"))}</span>${o}</div>
          ${M}
          ${s?`<div class="hint">${a(s)}</div>`:""}
        </div>`});return t.length?`
      <div class="section">
        ${e.zones.length>1?`<div class="section-title">${a(C("ui.zones"))}</div>`:""}
        <div class="zones">${t.join("")}</div>
      </div>`:""}_presetsHtml(e,C){let t=e.setpoint;return t?w6.filter(V=>V>=t.min&&V<=t.max).map(V=>`
        <button class="chip" type="button" data-action="set" data-zone="${C}" data-value="${V}"
          aria-pressed="${t.value===V}">${V}\xB0</button>`).join(""):""}_modesHtml(e,C){let t=[];e.zones.forEach((V,r)=>{for(let L of Object.keys(q1)){let i=V.switches[L];if(!i)continue;let o=e.zones.length>1?`${C(`mode.${L}`)} \xB7 ${C(`zone.${V.position||"single"}`)}`:C(`mode.${L}`);t.push(`
          <button class="chip" type="button" data-action="toggle" data-entity="${a(i.entityId)}"
            aria-pressed="${i.on===!0}" title="${a(C(`mode_hint.${L}`,""))}">
            ${d(E3[L])}<span>${a(o)}</span></button>`)}});for(let V of["nightmode","partymode"]){let r=e.modes[V];r&&t.push(`
        <button class="chip" type="button" data-action="toggle" data-entity="${a(r.entityId)}"
          aria-pressed="${r.on===!0}" title="${a(C(`mode_hint.${V}`,""))}">
          ${d(E3[V])}<span>${a(C(`mode.${V}`))}</span></button>`)}return e.light&&t.push(`
        <button class="chip" type="button" data-action="toggle" data-entity="${a(e.light.entityId)}"
          aria-pressed="${e.light.on===!0}">
          ${d("bulb")}<span>${a(C("mode.light"))}</span></button>`),t.length?`
      <div class="section">
        <div class="section-title">${a(C("ui.modes"))}</div>
        <div class="chips">${t.join("")}</div>
      </div>`:""}_selectsHtml(e,C){let t=[];for(let V of e.zones)for(let r of Object.keys(X1)){let L=V.selects[r];if(!L||!L.options.length)continue;let i=e.zones.length>1?`${C(`select.${r}`)} \xB7 ${C(`zone.${V.position||"single"}`)}`:C(`select.${r}`),o=L.options.map(n=>`
            <button class="chip" type="button" data-action="select" data-entity="${a(L.entityId)}"
              data-value="${a(n)}" aria-pressed="${L.state===n}">
              ${a(C(`option.${n}`,n))}</button>`).join("");t.push(`
          <div class="section">
            <div class="section-title">${d(oH[r])} ${a(i)}</div>
            <div class="chips">${o}</div>
          </div>`)}return t.join("")}_detailsHtml(e,C){let t=[],V=(r,L,i)=>{L==null||L===""||t.push(`
        <div class="detail">
          <span class="k">${a(C(`ui.${r}`,r))}</span>
          <span class="v">${d(i)}${a(String(L))}</span>
        </div>`)};if(this._config.show_details){e.zones.length>1&&V("zone_count",e.zones.length,"fridge");for(let r of e.zones)r.autodoor?.state&&V("door",C(r.autodoor.state==="open"?"ui.open":"ui.closed"),"door");e.light?.brightness!==null&&e.light?.brightness!==void 0&&V("light_level",`${Math.round(e.light.brightness/255*100)} %`,"bulb")}if(this._config.show_extra)for(let r of e.extra)t.push(`
          <div class="detail" data-action="more-info" data-entity="${a(r.entityId)}">
            <span class="k">${a(r.name)}</span>
            <span class="v">${d("info")}${a(String(r.state??"\u2013"))}</span>
          </div>`);return t.length?`
      <div class="section">
        <div class="section-title">${a(C("ui.details"))}</div>
        <div class="details">${t.join("")}</div>
      </div>`:""}_onClick(e){let C=e.target.closest("[data-action]");if(!C||C.hasAttribute("disabled"))return;let{action:t,entity:V,value:r,zone:L,dir:i}=C.dataset,o=this._model;if(!(!o?.ok&&t!=="more-info"))switch(t){case"more-info":this._moreInfo(V||o?.zones?.[0]?.entityIds?.temp);break;case"toggle":this._haptic("light"),this._call(V.split(".")[0],"toggle",{entity_id:V});break;case"select":this._haptic("light"),this._call("select","select_option",{entity_id:V,option:r});break;case"step":this._step(Number(L),Number(i));break;case"set":this._setTemperature(Number(L),Number(r));break;default:break}}_step(e,C){let t=this._model?.zones?.[e]?.setpoint;if(!t)return;let V=t.value??t.min,r=Math.min(t.max,Math.max(t.min,V+C*t.step));r!==V&&this._setTemperature(e,r)}_setTemperature(e,C){let t=this._model?.zones?.[e];if(!t?.setpoint||!t.entityIds.setpoint)return;let V=Math.min(t.setpoint.max,Math.max(t.setpoint.min,C));this._haptic("light"),this._call("number","set_value",{entity_id:t.entityIds.setpoint,value:V})}_call(e,C,t){return t.entity_id?this._hass.callService(e,C,t):Promise.resolve()}_moreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_haptic(e){this.dispatchEvent(new CustomEvent("haptic",{detail:e,bubbles:!0,composed:!0}))}};function B6(){customElements.get(A1)||(customElements.define(A1,$3),window.customCards=window.customCards||[],window.customCards.push({type:A1,name:"Liebherr Fridge Card",description:"Card for Liebherr fridges and freezers: temperature per zone, SuperCool / SuperFrost, night mode and BioFresh.",preview:!0,documentationURL:"https://github.com/gabor-io/ha-appliance-custom-card"}),console.info(`%c ${A1} %c ${y6} `,"color:#fff;background:#0b6ea8;font-weight:700;border-radius:3px 0 0 3px","color:#0b6ea8;background:#e1f3fb;font-weight:700;border-radius:0 3px 3px 0"))}var nH=D({cardName:A1,toggles:["show_zones","show_modes","show_selects","show_details","show_extra","compact","animate"],defaults:T3,listDevices:_2,getLanguage:a5,translator:o5,languages:b3});function z6(){customElements.get(h2)||customElements.define(h2,nH)}z6();B6();var m1="fisher-erv-card",Z2="fisher-erv-card-editor",F6="1.36.1",n5=[{key:"manual",option:"Manual",icon:"manual"},{key:"auto",option:"auto",icon:"auto"},{key:"sleep",option:"sleep",icon:"sleep"},{key:"pure_l",option:"Pure L",icon:"leaf"},{key:"pure_m",option:"Pure M",icon:"leaf"},{key:"pure_h",option:"Pure H",icon:"leaf"}],M5=[{key:"supply",icon:"supply"},{key:"exhaust",icon:"exhaust"}],D6=[{max:600,level:"excellent"},{max:800,level:"good"},{max:1e3,level:"fair"},{max:1400,level:"poor"},{max:1/0,level:"bad"}],I6=[{max:10,level:"excellent"},{max:15,level:"good"},{max:25,level:"fair"},{max:50,level:"poor"},{max:1/0,level:"bad"}],W6=1,U6=14;var MH={card_name:"Szell\u0151ztet\u0151",preset:{manual:"K\xE9zi",auto:"Automata",sleep:"Alv\xF3",pure_l:"Pure L",pure_m:"Pure M",pure_h:"Pure H"},preset_hint:{manual:"A k\xE9t ventil\xE1tor fordulatsz\xE1m\xE1t te \xE1ll\xEDtod.",auto:"A g\xE9p a m\xE9rt CO\u2082 alapj\xE1n szab\xE1lyoz.",sleep:"Halk \xE9jszakai \xFCzem, minim\xE1lis fordulatsz\xE1mon.",pure_l:"Tiszt\xEDt\xE1s alacsony fokozaton.",pure_m:"Tiszt\xEDt\xE1s k\xF6zepes fokozaton.",pure_h:"Tiszt\xEDt\xE1s magas fokozaton."},level:{excellent:"Kiv\xE1l\xF3",good:"J\xF3",fair:"Megfelel\u0151",poor:"M\xE9rs\xE9kelt",bad:"Rossz"},alert:{problem:"A k\xE9sz\xFCl\xE9k hib\xE1t jelez",problem_code:"A k\xE9sz\xFCl\xE9k hib\xE1t jelez (k\xF3d: {code})",filter_due:"A sz\u0171r\u0151 \xE9lettartama lej\xE1r: {days} nap van h\xE1tra",filter_over:"A sz\u0171r\u0151 \xE9lettartama lej\xE1rt \u2013 cser\xE9ld ki, majd null\xE1zd",co2_high:"Magas CO\u2082-szint: {value} ppm \u2013 \xE9rdemes szell\u0151ztetni",offline:"A k\xE9sz\xFCl\xE9k nem v\xE1laszol \u2013 ezek nem friss adatok"},ui:{co2:"Sz\xE9n-dioxid",not_sampling:"\xC1ll\xF3 g\xE9pn\xE9l nem m\xE9r",pm25:"Sz\xE1ll\xF3 por (PM2,5)",temperature:"H\u0151m\xE9rs\xE9klet",humidity:"P\xE1ratartalom",modes:"\xDCzemm\xF3dok",speeds:"Fordulatsz\xE1m",supply:"Bef\xFAv\xE1s",exhaust:"Elsz\xEDv\xE1s",filter:"Sz\u0171r\u0151",filter_left:"H\xE1tral\xE9v\u0151 \xE9lettartam",filter_lifespan:"Sz\u0171r\u0151 \xE9lettartama",filter_reset:"Sz\u0171r\u0151 null\xE1z\xE1sa",details:"R\xE9szletek",other:"Tov\xE1bbi entit\xE1sok",off:"Kikapcsolva",on:"M\u0171k\xF6dik",offline:"Nem el\xE9rhet\u0151",power_on:"Bekapcsol\xE1s",power_off:"Kikapcsol\xE1s",not_configured:"Nem tal\xE1lhat\xF3 Tuya szell\u0151ztet\u0151. V\xE1laszd ki az eszk\xF6zt a k\xE1rtya be\xE1ll\xEDt\xE1saiban.",unavailable:"A k\xE9sz\xFCl\xE9k entit\xE1sai nem \xE9rhet\u0151k el.",days:"nap",no_pm25:"A k\xE9sz\xFCl\xE9k nem k\xFCld PM2,5 \xE9rt\xE9ket"},editor:{device:"Eszk\xF6z",device_auto:"Automatikus felismer\xE9s",name:"N\xE9v",language:"Nyelv",language_auto:"Automatikus (HA nyelve)",sections:"L\xE1that\xF3 szekci\xF3k",show_air:"Leveg\u0151min\u0151s\xE9g",show_pm25:"PM2,5 csempe",show_modes:"\xDCzemm\xF3dok",show_speeds:"Fordulatsz\xE1mok",show_filter:"Sz\u0171r\u0151",show_extra:"Tov\xE1bbi entit\xE1sok",compact:"Kompakt elrendez\xE9s",animate:"Anim\xE1ci\xF3k"}},sH={card_name:"Ventilator",preset:{manual:"Manual",auto:"Auto",sleep:"Sleep",pure_l:"Pure L",pure_m:"Pure M",pure_h:"Pure H"},preset_hint:{manual:"You set both fan speeds yourself.",auto:"The appliance follows the measured CO\u2082.",sleep:"Quiet night mode at the lowest speed.",pure_l:"Cleaning at low speed.",pure_m:"Cleaning at medium speed.",pure_h:"Cleaning at high speed."},level:{excellent:"Excellent",good:"Good",fair:"Fair",poor:"Poor",bad:"Bad"},alert:{problem:"The appliance reports a fault",problem_code:"The appliance reports a fault (code {code})",filter_due:"Filter life is running out: {days} days left",filter_over:"Filter life is over - replace it and reset the counter",co2_high:"High CO\u2082: {value} ppm - time to ventilate",offline:"The appliance is not responding - these readings are not current"},ui:{co2:"Carbon dioxide",not_sampling:"Not sampling while stopped",pm25:"Particulates (PM2.5)",temperature:"Temperature",humidity:"Humidity",modes:"Modes",speeds:"Fan speed",supply:"Supply",exhaust:"Exhaust",filter:"Filter",filter_left:"Life left",filter_lifespan:"Filter lifespan",filter_reset:"Reset filter",details:"Details",other:"Other entities",off:"Off",on:"Running",offline:"Unavailable",power_on:"Turn on",power_off:"Turn off",not_configured:"No Tuya ventilator found. Pick the device in the card settings.",unavailable:"The appliance entities are unavailable.",days:"days",no_pm25:"The appliance reports no PM2.5 value"},editor:{device:"Device",device_auto:"Auto detect",name:"Name",language:"Language",language_auto:"Automatic (HA language)",sections:"Visible sections",show_air:"Air quality",show_pm25:"PM2.5 tile",show_modes:"Modes",show_speeds:"Fan speeds",show_filter:"Filter",show_extra:"Other entities",compact:"Compact layout",animate:"Animations"}},G6={hu:MH,en:sH},R3=Object.keys(G6);function s5(H,e){return P(H,e,R3)}function l5(H){return B(G6,H)}var j6="tuya_local";function K6(H){return Object.values(H?.entities||{})}function S2(H){let e=new Map;for(let C of K6(H)){if(C.platform!==j6||!C.device_id||!C.entity_id.startsWith("fan."))continue;let t=H.devices?.[C.device_id];t&&e.set(C.device_id,t.name_by_user||t.name||C.device_id)}return[...e.entries()].map(([C,t])=>({id:C,name:t}))}function lH(H,e){if(e?.device)return e.device;let C=S2(H);return C.length===1?C[0].id:null}function dH(H){let e=Object.keys(H?.states||{}).filter(C=>C.startsWith("fan."));return e.length===1?e[0].slice(4):null}function Q6(H,e){let C=lH(H,e),t=e?.prefix||dH(H),V=e?.entities||{},r=K6(H).filter(p=>p.platform===j6&&(C?p.device_id===C:!0)&&H?.states?.[p.entity_id]),L=r.length?r.map(p=>p.entity_id):Object.keys(H?.states||{}).filter(p=>t&&p.includes(t)),i=p=>H?.states?.[p],o=p=>p.split(".")[0],n=p=>i(p)?.attributes?.device_class||null,M=(p,{deviceClass:A=null,hint:u=null}={})=>L.find(c=>!(o(c)!==p||A&&n(c)!==A||u&&!c.includes(u)))||null,s={device:C,prefix:t,fan:M("fan"),co2:M("sensor",{deviceClass:"carbon_dioxide"}),pm25:M("sensor",{deviceClass:"pm25"}),humidity:M("sensor",{deviceClass:"humidity"}),temperature:M("sensor",{deviceClass:"temperature"}),filter_life:M("sensor",{deviceClass:"duration"}),filter_lifespan:M("select"),filter_reset:M("button"),problem:M("binary_sensor",{deviceClass:"problem"}),supply:M("number",{hint:"supply"})||M("number"),exhaust:M("number",{hint:"exhaust"})};s.exhaust&&s.exhaust===s.supply&&(s.exhaust=null),s.exhaust||(s.exhaust=L.find(p=>o(p)==="number"&&p!==s.supply)||null);for(let[p,A]of Object.entries(V))s[p]=A;let l=new Set(Object.values(s).filter(p=>typeof p=="string"&&p.includes(".")));return s.extra=L.filter(p=>!l.has(p)).sort(),s}function z1(H){if(f(H))return null;let e=Number(H.state);return Number.isFinite(e)?e:null}function Y6(H,e,C=!0){if(!H||f(H))return null;let t=z1(H);if(t===null)return null;let V=H.attributes?.unit_of_measurement||"";if(!C)return{value:t,unit:V,level:null,ratio:0,measuring:!1};let r=e.find(i=>t<=i.max)||e[e.length-1],L=e[e.length-2]?.max||1;return{value:t,unit:V,level:r.level,ratio:Math.max(0,Math.min(1,t/L)),measuring:!0}}function pH(H){if(!H||f(H))return null;let e=H.attributes||{};return{value:z1(H),min:Number.isFinite(e.min)?e.min:1,max:Number.isFinite(e.max)?e.max:8,step:Number.isFinite(e.step)&&e.step>0?e.step:1}}function q6(H,e,C){if(e?.name)return e.name;let t=C.device?H.devices?.[C.device]:null;return t?t.name_by_user||t.name:H.states[C.fan]?.attributes?.friendly_name||null}function cH(H,e,C,t){if(e?.subtitle!==void 0)return e.subtitle||null;let V=C.device?H.devices?.[C.device]:null;if(!V)return null;let r=(t||"").toLowerCase();return[V.model_id,V.model].filter(Boolean).find(i=>!r.includes(String(i).toLowerCase()))||null}function X6(H,e){let C=Q6(H,e),t=m=>m?H.states[m]:void 0,V=t(C.fan);if(!V)return{ok:!1,reason:C.device||C.prefix?"unavailable":"not_configured",entities:C};let r=!f(V),L=r&&V.state==="on",i=V.attributes?.preset_mode||null,o=Array.isArray(V.attributes?.preset_modes)?V.attributes.preset_modes:[],n=n5.find(m=>m.option===i)||null,M={};for(let{key:m}of M5){let Z=C[m];M[m]=Z?{entityId:Z,...pH(t(Z))||{}}:null}let s=z1(t(C.filter_life)),l=t(C.filter_lifespan),p=t(C.problem),A=z1(t(C.co2)),u=z1(t(C.pm25)),c=Y6(t(C.co2),D6,A===null||A>=W6),g=Y6(t(C.pm25),I6,L||u===null||u>0);return{ok:!0,entities:C,available:r,name:q6(H,e,C),model:cH(H,e,C,q6(H,e,C)),on:L,preset:n,presetOption:i,presetOptions:o,co2:c,pm25:g,temperature:z1(t(C.temperature)),temperatureUnit:t(C.temperature)?.attributes?.unit_of_measurement||"\xB0C",humidity:z1(t(C.humidity)),speeds:M,speedDigit:M.supply?.value??M.exhaust?.value??null,filter:{days:s,entityId:C.filter_life,due:s!==null&&s<=U6,lifespan:l?{entityId:C.filter_lifespan,state:l.state,options:Array.isArray(l.attributes?.options)?l.attributes.options:[]}:null,reset:C.filter_reset||null},problem:p?{entityId:C.problem,on:p.state==="on",code:p.attributes?.fault_code??null}:null,extra:(C.extra||[]).map(m=>({entityId:m,name:H.states[m]?.attributes?.friendly_name||m,state:H.states[m]?.state}))}}function J6(){return`
<svg class="erv" viewBox="0 0 190 250" role="img" aria-hidden="true">
  <defs>
    <linearGradient id="erv-body" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="var(--erv-body-dark)"/>
      <stop offset=".28" stop-color="var(--erv-body-light)"/>
      <stop offset=".75" stop-color="var(--erv-body)"/>
      <stop offset="1" stop-color="var(--erv-body-dark)"/>
    </linearGradient>
    <linearGradient id="erv-panel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b3137"/>
      <stop offset="1" stop-color="#15191d"/>
    </linearGradient>
    <clipPath id="erv-flow-clip"><rect x="14" y="30" width="100" height="200" rx="10"/></clipPath>
  </defs>

  <ellipse class="shadow" cx="95" cy="244" rx="74" ry="7"/>

  <!-- cabinet -->
  <rect class="body" x="10" y="6" width="170" height="236" rx="14"/>
  <rect class="base" x="10" y="208" width="170" height="34" rx="14"/>
  <rect class="column" x="116" y="6" width="64" height="236" rx="14"/>
  <rect class="front" x="14" y="10" width="104" height="198" rx="12"/>

  <!-- airflow between the two streams -->
  <g class="flow" clip-path="url(#erv-flow-clip)">
    <g class="stream in">
      ${[36,58,80].map((H,e)=>`<path style="--delay:${e*.4}s" d="M${H} 36 V196"/>`).join("")}
    </g>
    <g class="stream out">
      ${[47,69,91].map((H,e)=>`<path style="--delay:${e*.4+.2}s" d="M${H} 196 V36"/>`).join("")}
    </g>
  </g>

  <!-- brand plate -->
  <rect class="plate" x="40" y="96" width="52" height="12" rx="6"/>

  <!-- display -->
  <g class="panel">
    <rect class="panel-body" x="122" y="18" width="52" height="92" rx="7"/>
    <circle class="led wifi" cx="130" cy="26" r="2"/>
    <text class="clock" x="168" y="29" text-anchor="end">--:--</text>

    <rect class="panel-cell" x="126" y="32" width="44" height="30" rx="4"/>
    <text class="co2-value" x="148" y="54" text-anchor="middle">---</text>
    <text class="co2-label" x="128" y="60">CO2</text>

    <rect class="panel-cell" x="126" y="66" width="28" height="24" rx="4"/>
    <text class="small" x="130" y="76">--\xB0C</text>
    <text class="small" x="130" y="86">--%</text>

    <rect class="panel-cell" x="158" y="66" width="12" height="24" rx="4"/>
    <text class="speed" x="164" y="80" text-anchor="middle">-</text>

    <g class="keys">
      <circle cx="134" cy="102" r="4"/>
      <circle cx="148" cy="102" r="4"/>
      <circle cx="162" cy="102" r="4"/>
    </g>
  </g>

  <!-- filter strip -->
  <rect class="filter-strip" x="24" y="214" width="84" height="6" rx="3"/>
</svg>`}function e8(H,{co2:e,temp:C,humidity:t,speed:V,clock:r}){let L=(o,n)=>{let M=H.querySelector(o);M&&n!==void 0&&M.textContent!==n&&(M.textContent=n)};L(".erv .co2-value",e),L(".erv .speed",V),L(".erv .clock",r);let i=H.querySelectorAll(".erv text.small");i[0]&&i[0].textContent!==C&&(i[0].textContent=C),i[1]&&i[1].textContent!==t&&(i[1].textContent=t)}var AH=`
:host {
  --erv-body: #e9edf1;
  --erv-body-light: #ffffff;
  --erv-body-dark: #c3cad1;
  --erv-line: rgba(20, 26, 32, .25);
  --erv-panel-text: #cfe8ff;
  --erv-flow-in: #4fc3f7;
  --erv-flow-out: #b0bec5;
  --ap-hero: 128px;

  --air-excellent: #2e9e5b;
  --air-good: #7cb342;
  --air-fair: #e8b02a;
  --air-poor: #ef7b23;
  --air-bad: #d93a2b;
}
.wrap.dark {
  --erv-body: #9aa2aa;
  --erv-body-light: #c3cad1;
  --erv-body-dark: #6d757d;
  --erv-line: rgba(5, 8, 11, .5);
}

/* ---------- air readings ---------- */
.air { display: grid; gap: 12px; }
.air .reading { display: grid; gap: 5px; cursor: pointer; }
.air .top { display: flex; align-items: center; gap: 6px; font-size: .8rem; color: var(--ap-muted); }
.air .top .icon { width: 16px; height: 16px; }
.air .top .val { margin-left: auto; color: var(--ap-text); font-weight: 650; font-variant-numeric: tabular-nums; }
.air .top .val b { font-size: 1.5rem; letter-spacing: -.01em; }
.air .top .val small { font-size: .72rem; color: var(--ap-muted); margin-left: 3px; }
.air .meter { height: 7px; border-radius: 999px; background: var(--ap-line); overflow: hidden; }
.air .meter > i { display: block; height: 100%; border-radius: 999px; transition: width .6s ease; }
.air .band { font-size: .74rem; font-weight: 600; }
/* a sensor that is saying nothing is stated, not graded */
.air .reading.idle .val { color: var(--ap-muted); font-size: 1.05rem; font-weight: 600; }
.air .reading.idle .band { color: var(--ap-muted); font-weight: 500; }

.level-excellent { color: var(--air-excellent); }
.level-good { color: var(--air-good); }
.level-fair { color: var(--air-fair); }
.level-poor { color: var(--air-poor); }
.level-bad { color: var(--air-bad); }
.fill-excellent { background: var(--air-excellent); }
.fill-good { background: var(--air-good); }
.fill-fair { background: var(--air-fair); }
.fill-poor { background: var(--air-poor); }
.fill-bad { background: var(--air-bad); }

.climate { display: flex; flex-wrap: wrap; gap: 8px; }

/* ---------- fan speeds ---------- */
.speeds { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 10px; }
.speed-box { display: grid; gap: 8px; padding: 10px 12px; border-radius: 14px;
  background: color-mix(in srgb, var(--ap-text) 5%, transparent); }
.speed-box .label { display: flex; align-items: center; gap: 6px; font-size: .74rem;
  text-transform: uppercase; letter-spacing: .05em; color: var(--ap-muted); }
.speed-box .label .icon { width: 15px; height: 15px; }
.speed-box .row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.speed-box .value { font-size: 1.2rem; font-weight: 700; font-variant-numeric: tabular-nums; }
.speed-box .ticks { display: flex; gap: 3px; flex: 1; }
.speed-box .ticks i { flex: 1; height: 10px; border-radius: 2px; background: var(--ap-line); }
.speed-box .ticks i.on { background: var(--ap-accent); }

/* ---------- appliance illustration ---------- */
.erv { width: 100%; height: auto; overflow: visible; }
.erv .shadow { fill: rgba(10, 16, 22, .18); }
.erv .body { fill: url(#erv-body); stroke: var(--erv-line); stroke-width: 1.1; }
.erv .base { fill: #2c3238; }
.erv .column { fill: #22272c; }
.erv .front { fill: var(--erv-body-light); opacity: .96; }
.erv .plate { fill: color-mix(in srgb, var(--erv-body-dark) 60%, transparent); }
.erv .filter-strip { fill: color-mix(in srgb, var(--erv-body-dark) 70%, transparent); }
.erv.filter-due .filter-strip { fill: var(--warning-color, #e8912a); }

.erv .panel-body { fill: url(#erv-panel); stroke: #0b0e11; stroke-width: .8; }
.erv .panel-cell { fill: #10151a; }
.erv .keys circle { fill: #2f363d; stroke: #434b53; stroke-width: .6; }
.erv .led { fill: var(--erv-panel-text); }
.erv text { fill: var(--erv-panel-text); font-family: var(--paper-font-body1_-_font-family, inherit); font-variant-numeric: tabular-nums; }
.erv .co2-value { font-size: 17px; font-weight: 700; }
.erv .co2-label { font-size: 5px; letter-spacing: .08em; opacity: .8; }
.erv .clock { font-size: 5.5px; opacity: .8; }
.erv .small { font-size: 6px; }
.erv .speed { font-size: 11px; font-weight: 700; }
.erv.off .panel text, .erv.off .led, .erv.off .panel-cell { opacity: .22; }

.erv .stream path { fill: none; stroke-width: 3; stroke-linecap: round; stroke-dasharray: 10 18; opacity: 0; }
.erv .stream.in path { stroke: var(--erv-flow-in); }
.erv .stream.out path { stroke: var(--erv-flow-out); }
.erv.running .stream path {
  animation: erv-flow var(--flow-duration, 2.4s) linear infinite;
  animation-delay: var(--delay, 0s);
}
.erv.running .stream.out path { animation-name: erv-flow-up; }
@keyframes erv-flow {
  0% { opacity: 0; stroke-dashoffset: 56; }
  25% { opacity: .75; }
  100% { opacity: 0; stroke-dashoffset: -56; }
}
@keyframes erv-flow-up {
  0% { opacity: 0; stroke-dashoffset: -56; }
  25% { opacity: .55; }
  100% { opacity: 0; stroke-dashoffset: 56; }
}
`,C8=`${z}
${AH}`;var P3={language:"auto",compact:!1,animate:!0,show_air:!0,show_pm25:!0,show_modes:!0,show_speeds:!0,show_filter:!0,show_extra:!1},N3=class extends HTMLElement{static getConfigElement(){return document.createElement(Z2)}static getStubConfig(e){let C=S2(e);return{type:`custom:${m1}`,device:C[0]?.id}}constructor(){super(),this.attachShadow({mode:"open"}),this._sections={},this._signatures={},this._built=!1}setConfig(e){this._config={...P3,...e||{}},this._signatures={},this._hass&&this._render()}set hass(e){this._hass=e,this._render()}get hass(){return this._hass}connectedCallback(){this._timer=window.setInterval(()=>this._render(),3e4)}disconnectedCallback(){this._timer&&window.clearInterval(this._timer),this._timer=void 0}getCardSize(){return this._config?.compact?5:8}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_build(){let e=document.createElement("style");e.textContent=C8;let C=document.createElement("ha-card"),t=document.createElement("div");t.className="wrap",t.addEventListener("click",V=>this._onClick(V));for(let V of["header","hero","alerts","modes","speeds","filter","details"]){let r=document.createElement("div");r.dataset.section=V,this._sections[V]=r,t.appendChild(r)}C.appendChild(t),this.shadowRoot.replaceChildren(e,C),this._wrap=t,this._built=!0}_render(){if(!this._hass||!this._config)return;this._built||this._build();let e=l5(s5(this._config,this._hass)),C=X6(this._hass,this._config);if(this._model=C,!C.ok){this._renderEmpty(C,e);return}this._emptyShown=!1,this._applyHostClasses(C),this._section("header",this._headerHtml(C,e)),this._heroSection(C,e),this._section("alerts",this._alertsHtml(C,e)),this._section("modes",this._config.show_modes?this._modesHtml(C,e):""),this._section("speeds",this._config.show_speeds?this._speedsHtml(C,e):""),this._section("filter",this._config.show_filter?this._filterHtml(C,e):""),this._section("details",this._detailsHtml(C,e))}_renderEmpty(e,C){if(this._emptyShown!==e.reason){this._emptyShown=e.reason,this._signatures={};for(let t of Object.values(this._sections))t.innerHTML="",t.hidden=!1;this._sections.header.innerHTML=`
      <div class="empty">
        ${d("wind")}
        <div>${a(C(`ui.${e.reason}`))}</div>
      </div>`}}_section(e,C){this._signatures[e]!==C&&(this._signatures[e]=C,this._sections[e].innerHTML=C,this._sections[e].hidden=!C)}_applyHostClasses(e){let C=["wrap"];this._config.compact&&C.push("compact"),this._config.animate||C.push("no-animation"),this._hass.themes?.darkMode&&C.push("dark"),C.push(`accent-${this._accent(e)}`);let t=C.join(" ");this._wrap.className!==t&&(this._wrap.className=t)}_accent(e){if(!e.available||!e.on)return"idle";if(e.problem?.on)return"alarm";let C=e.co2?.level;return C==="bad"||C==="poor"?"paused":"running"}_headerHtml(e,C){let t=[];e.problem?.on&&t.push(`<span class="bad" title="${a(C("alert.problem"))}">${d("error")}</span>`),e.filter.due&&t.push(`<span class="warn" title="${a(C("ui.filter"))}">${d("filter")}</span>`);let V=e.available?e.on?e.preset?C(`preset.${e.preset.key}`):e.presetOption||C("ui.on"):C("ui.off"):C("ui.offline");return`
      <div class="header">
        <div>
          <div class="title" data-action="more-info">${a(e.name||C("card_name"))}</div>
          ${e.model?`<div class="sub">${a(e.model)}</div>`:""}
        </div>
        <div class="spacer"></div>
        <div class="badges">${t.join("")}</div>
        <div class="pill">${d(e.available?e.on?"fan":"power":"offline")}${a(V)}</div>
      </div>`}_heroSection(e,C){this._sections.hero.querySelector(".erv")||(this._sections.hero.innerHTML=`
        <div class="hero">
          <div class="erv-wrap" data-action="more-info">${J6()}</div>
          <div class="status"></div>
        </div>`,this._statusNode=this._sections.hero.querySelector(".status"));let t=this._config.show_air?this._airHtml(e,C):"";this._signatures.air!==t&&(this._signatures.air=t,this._statusNode.innerHTML=t);let V=this._sections.hero.querySelector(".erv");if(V){V.classList.toggle("running",e.on),V.classList.toggle("off",!e.on),V.classList.toggle("filter-due",e.filter.due);let r=e.speedDigit??1;V.style.setProperty("--flow-duration",`${(3.4-r*.3).toFixed(2)}s`)}e8(this._sections.hero,{co2:e.co2?.measuring?String(Math.round(e.co2.value)):"---",temp:e.temperature!==null?`${Math.round(e.temperature)}\xB0C`:"--\xB0C",humidity:e.humidity!==null?`${Math.round(e.humidity)}%`:"--%",speed:e.on&&e.speedDigit!==null?String(e.speedDigit):"-",clock:R(new Date,this._hass)})}_airHtml(e,C){let t=[],V=(L,i,o,n)=>i?i.measuring?`
        <div class="reading" data-action="more-info" data-entity="${a(n||"")}">
          <div class="top">${d(o)}<span>${a(C(`ui.${L}`))}</span>
            <span class="val level-${i.level}"><b>${$(i.value,0)}</b><small>${a(i.unit)}</small></span>
          </div>
          <div class="meter"><i class="fill-${i.level}" style="width:${Math.round(i.ratio*100)}%"></i></div>
          <div class="band level-${i.level}">${a(C(`level.${i.level}`))}</div>
        </div>`:`
        <div class="reading idle" data-action="more-info" data-entity="${a(n||"")}">
          <div class="top">${d(o)}<span>${a(C(`ui.${L}`))}</span>
            <span class="val">\u2013</span>
          </div>
          <div class="band">${a(C("ui.not_sampling"))}</div>
        </div>`:"";t.push(V("co2",e.co2,"co2",e.entities.co2)),this._config.show_pm25&&t.push(V("pm25",e.pm25,"pm25",e.entities.pm25));let r=[];return e.temperature!==null&&r.push(`<span class="fact" data-action="more-info" data-entity="${a(e.entities.temperature||"")}">
        ${d("temperature")}<b>${$(e.temperature,0)} ${a(e.temperatureUnit)}</b></span>`),e.humidity!==null&&r.push(`<span class="fact" data-action="more-info" data-entity="${a(e.entities.humidity||"")}">
        ${d("water_percent")}<b>${$(e.humidity,0)} %</b></span>`),r.length&&t.push(`<div class="climate">${r.join("")}</div>`),`<div class="air">${t.filter(Boolean).join("")}</div>`}_alertsHtml(e,C){let t=[];return e.available||t.push({severity:"error",text:C("alert.offline"),iconName:"offline",entityId:e.entities.fan}),e.problem?.on&&t.push({severity:"error",text:e.problem.code?C("alert.problem_code").replace("{code}",e.problem.code):C("alert.problem"),iconName:"error",entityId:e.problem.entityId}),e.filter.days!==null&&e.filter.days<=0?t.push({severity:"warning",text:C("alert.filter_over"),iconName:"filter",entityId:e.filter.entityId}):e.filter.due&&t.push({severity:"warning",text:C("alert.filter_due").replace("{days}",e.filter.days),iconName:"filter",entityId:e.filter.entityId}),e.on&&(e.co2?.level==="bad"||e.co2?.level==="poor")&&t.push({severity:"warning",text:C("alert.co2_high").replace("{value}",$(e.co2.value,0)),iconName:"co2",entityId:e.entities.co2}),t.length?`<div class="alerts">${t.map(V=>`
        <div class="alert ${V.severity}" data-action="more-info" data-entity="${a(V.entityId||"")}">
          ${d(V.iconName)}<span>${a(V.text)}</span>
        </div>`).join("")}</div>`:""}_modesHtml(e,C){let t=[];for(let V of e.presetOptions){let r=n5.find(o=>o.option===V),L=r?C(`preset.${r.key}`):V,i=r?C(`preset_hint.${r.key}`,""):"";t.push(`
        <button class="chip" type="button" data-action="preset" data-value="${a(V)}"
          aria-pressed="${e.presetOption===V}" ${i?`title="${a(i)}"`:""}
          ${e.on?"":"disabled"}>
          ${d(r?.icon||"fan")}<span>${a(L)}</span></button>`)}return`
      <div class="section">
        <div class="section-title">${a(C("ui.modes"))}</div>
        <div class="chips">${t.join("")}</div>
        <div class="controls">
          <button class="btn ${e.on||!e.available?"":"primary"}" type="button"
            data-action="power" ${e.available?"":"disabled"}>
            ${d("power")}<span>${a(C(e.on?"ui.power_off":"ui.power_on"))}</span>
          </button>
        </div>
      </div>`}_speedsHtml(e,C){let t=M5.map(({key:r,icon:L})=>{let i=e.speeds[r];if(!i||i.value===null||i.value===void 0)return"";let o=[];for(let n=i.min;n<=i.max;n+=i.step)o.push(`<i class="${n<=i.value?"on":""}"></i>`);return`
        <div class="speed-box">
          <div class="label">${d(L)}<span>${a(C(`ui.${r}`))}</span></div>
          <div class="row">
            <button class="step-btn" type="button" data-action="step" data-speed="${r}" data-dir="-1"
              ${i.value<=i.min?"disabled":""}>\u2212</button>
            <div class="value">${$(i.value,0)}</div>
            <button class="step-btn" type="button" data-action="step" data-speed="${r}" data-dir="1"
              ${i.value>=i.max?"disabled":""}>+</button>
            <div class="ticks">${o.join("")}</div>
          </div>
        </div>`}).filter(Boolean);if(!t.length)return"";let V=e.presetOption&&e.presetOption!=="Manual"?`<div class="note">${d("info")}<span>${a(C("preset_hint.auto"))}</span></div>`:"";return`
      <div class="section">
        <div class="section-title">${a(C("ui.speeds"))}</div>
        <div class="speeds">${t.join("")}</div>
        ${V}
      </div>`}_filterHtml(e,C){let t=[];e.filter.days!==null&&t.push(`
        <div class="fact" data-action="more-info" data-entity="${a(e.filter.entityId||"")}">
          ${d("filter")}<span>${a(C("ui.filter_left"))}</span>
          <b>${$(e.filter.days,0)} ${a(C("ui.days"))}</b></div>`),e.filter.reset&&t.push(`
        <button class="chip" type="button" data-action="filter-reset">
          ${d("reset")}<span>${a(C("ui.filter_reset"))}</span></button>`);let V=e.filter.lifespan,r=V?V.options.map(L=>`
          <button class="chip" type="button" data-action="lifespan" data-value="${a(L)}"
            aria-pressed="${V.state===L}">${a(this._lifespanLabel(L,C))}</button>`).join(""):"";return!t.length&&!r?"":`
      <div class="section">
        <div class="section-title">${a(C("ui.filter"))}</div>
        ${t.length?`<div class="facts">${t.join("")}</div>`:""}
        ${r?`<div class="chips">${r}</div>`:""}
      </div>`}_lifespanLabel(e,C){let t=/^(\d+)\s*days?$/i.exec(String(e).trim());return t?`${t[1]} ${C("ui.days")}`:e}_detailsHtml(e,C){if(!this._config.show_extra||!e.extra.length)return"";let t=e.extra.map(V=>`
        <div class="detail" data-action="more-info" data-entity="${a(V.entityId)}">
          <span class="k">${a(V.name)}</span>
          <span class="v">${d("info")}${a(String(V.state??"\u2013"))}</span>
        </div>`).join("");return`
      <div class="section">
        <div class="section-title">${a(C("ui.other"))}</div>
        <div class="details">${t}</div>
      </div>`}_onClick(e){let C=e.target.closest("[data-action]");if(!C||C.hasAttribute("disabled"))return;let{action:t,entity:V,value:r,speed:L,dir:i}=C.dataset,o=this._model;if(!(!o?.ok&&t!=="more-info"))switch(t){case"more-info":this._moreInfo(V||o?.entities?.fan);break;case"power":this._haptic("medium"),this._call("fan",o.on?"turn_off":"turn_on",{entity_id:o.entities.fan});break;case"preset":this._haptic("light"),this._call("fan","set_preset_mode",{entity_id:o.entities.fan,preset_mode:r});break;case"step":this._step(L,Number(i));break;case"lifespan":this._haptic("light"),this._call("select","select_option",{entity_id:o.filter.lifespan?.entityId,option:r});break;case"filter-reset":this._haptic("medium"),this._call("button","press",{entity_id:o.filter.reset});break;default:break}}_step(e,C){let t=this._model?.speeds?.[e];if(!t||t.value===null)return;let V=Math.min(t.max,Math.max(t.min,t.value+C*t.step));V!==t.value&&(this._haptic("light"),this._call("number","set_value",{entity_id:t.entityId,value:V}))}_call(e,C,t){return t.entity_id?this._hass.callService(e,C,t):Promise.resolve()}_moreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_haptic(e){this.dispatchEvent(new CustomEvent("haptic",{detail:e,bubbles:!0,composed:!0}))}};function t8(){customElements.get(m1)||(customElements.define(m1,N3),window.customCards=window.customCards||[],window.customCards.push({type:m1,name:"Fisher ERV Card",description:"Card for Tuya heat-recovery ventilators: CO2 and PM2.5, temperature, humidity, fan speeds and the filter.",preview:!0,documentationURL:"https://github.com/gabor-io/ha-appliance-custom-card"}),console.info(`%c ${m1} %c ${F6} `,"color:#fff;background:#00796b;font-weight:700;border-radius:3px 0 0 3px","color:#00796b;background:#e0f2f1;font-weight:700;border-radius:0 3px 3px 0"))}var mH=D({cardName:m1,toggles:["show_air","show_pm25","show_modes","show_speeds","show_filter","show_extra","compact","animate"],defaults:P3,listDevices:S2,getLanguage:s5,translator:l5,languages:R3});function H8(){customElements.get(Z2)||customElements.define(Z2,mH)}H8();t8();var u1="daikin-ac-card",y2="daikin-ac-card-editor",V8="1.36.1",d5="daikin",J1=[{key:"off",icon:"power",colour:"var(--ap-off)"},{key:"heat_cool",icon:"auto",colour:"var(--ap-auto)"},{key:"heat",icon:"heat",colour:"var(--ap-heat)"},{key:"cool",icon:"snowflake",colour:"var(--ap-cool)"},{key:"dry",icon:"water",colour:"var(--ap-dry)"},{key:"fan_only",icon:"fan",colour:"var(--ap-fan)"}],B3=J1.map(H=>H.key),p5=["off","vertical"],r8=[{key:"boost",icon:"quick"},{key:"eco",icon:"leaf"},{key:"away",icon:"away"}],e2=["auto","silence","1","2","3","4","5"],L8=.5,i8=100,a8=["heat","cool","heat_cool","dry"],C2={min:1.5,max:4.6};var uH={card_name:"Kl\xEDma",group_name:"Kl\xEDm\xE1k",mode:{off:"Ki",heat_cool:"Auto",heat:"F\u0171t\xE9s",cool:"H\u0171t\xE9s",dry:"P\xE1ra",fan_only:"Vent"},mode_long:{off:"Kikapcsolva",heat_cool:"Automata",heat:"F\u0171t\xE9s",cool:"H\u0171t\xE9s",dry:"P\xE1r\xE1tlan\xEDt\xE1s",fan_only:"Ventil\xE1tor"},fan:{auto:"Auto",silence:"Csendes",1:"1. fok",2:"2. fok",3:"3. fok",4:"4. fok",5:"5. fok"},swing:{off:"Ki",vertical:"F\xFCgg\u0151leges",horizontal:"V\xEDzszintes","3d":"3D"},preset:{boost:"Turb\xF3",eco:"Eco",away:"T\xE1voll\xE9t"},state:{standby:"K\xE9szenl\xE9tben",unavailable:"Nem el\xE9rhet\u0151",drying:"P\xE1r\xE1tlan\xEDt",fan_only:"Csak keringet",holding:"Tartja a {target} \xB0C-ot",heating_to:"F\u0171t {target} \xB0C-ra",cooling_to:"H\u0171t {target} \xB0C-ra",above_target:"A c\xE9lh\u0151fok felett",below_target:"A c\xE9lh\u0151fok alatt"},sub:{unavailable:"A g\xE9p nem v\xE1laszol",last_target:"Legut\xF3bbi c\xE9l {target} \xB0C",reached:"El\xE9rte a c\xE9lh\u0151m\xE9rs\xE9kletet",above_by:"{diff} \xB0C-kal a c\xE9l felett",below_by:"{diff} \xB0C-kal a c\xE9l alatt",compressor_idle:"A kompresszor \xE1ll",compressor_idle_power:"A kompresszor \xE1ll \xB7 {power} W"},group:{running:"{running} / {total} g\xE9p megy",all_off:"Mind \xE1ll",mixed:"Vegyes \xFCzem",mixed_note:"A sz\xE1mok \xE1tlagok \u2013 a g\xE9pek elt\xE9r\u0151en \xE1llnak",in_step:"Minden g\xE9p egyform\xE1n \xE1ll",units:"G\xE9pek",unit_count:"{total} g\xE9p",average:"\xE1tlag",tap_hint:"koppints a r\xE9szletek\xE9rt"},alert:{away:"T\xE1voll\xE9t m\xF3d \u2013 a g\xE9p csak fagyv\xE9delemre f\u0171t",window_open:"{name} \xB7 nyitva, mik\xF6zben a g\xE9p dolgozik ({duration})",window_tilted:"{name} \xB7 buk\xF3ra van, mik\xF6zben a g\xE9p dolgozik ({duration})",window_open_unit:"{unit} \xB7 nyitva az ablak, mik\xF6zben a g\xE9p dolgozik ({duration})",window_tilted_unit:"{unit} \xB7 buk\xF3ra van az ablak, mik\xF6zben a g\xE9p dolgozik ({duration})"},ui:{inside:"Bent",outside:"Kint",humidity:"P\xE1ratartalom",power:"Fogyaszt\xE1s",energy:"Havi fogyaszt\xE1s",device_reads:"g\xE9p",fan:"Vent",swing:"Lamella",warmer:"Melegebb",cooler:"Hidegebb",standby_short:"\xC1ll",window:"ablak",window_open:"nyitva",window_tilted:"buk\xF3ra",windows_open:"{count} nyitva",minute_short:"perce",hour_short:"\xF3r\xE1ja",no_entity:"Nem tal\xE1ltam Daikin kl\xEDm\xE1t. Add meg az `entity` be\xE1ll\xEDt\xE1st.",missing_entity:"A megadott entit\xE1s nem l\xE9tezik.",empty_group:"A csoportnak nincs egyetlen kl\xEDma tagja sem."},editor:{device:"K\xE9sz\xFCl\xE9k",device_auto:"Automatikus",language:"Nyelv",language_auto:"Automatikus",show_art:"K\xE9sz\xFCl\xE9krajz",show_readings:"M\xE9rt \xE9rt\xE9kek",show_modes:"\xDCzemm\xF3dok",show_fan:"Ventil\xE1tor",show_presets:"Turb\xF3 / Eco / T\xE1voll\xE9t",show_all_swing:"Minden lamella-opci\xF3",show_openings:"Nyit\xE1s\xE9rz\xE9kel\u0151k",compact:"Kompakt",animate:"Anim\xE1ci\xF3k"}},vH={card_name:"Air conditioner",group_name:"Air conditioners",mode:{off:"Off",heat_cool:"Auto",heat:"Heat",cool:"Cool",dry:"Dry",fan_only:"Fan"},mode_long:{off:"Off",heat_cool:"Automatic",heat:"Heating",cool:"Cooling",dry:"Drying",fan_only:"Fan only"},fan:{auto:"Auto",silence:"Silence",1:"Step 1",2:"Step 2",3:"Step 3",4:"Step 4",5:"Step 5"},swing:{off:"Off",vertical:"Vertical",horizontal:"Horizontal","3d":"3D"},preset:{boost:"Powerful",eco:"Econo",away:"Away"},state:{standby:"Standing by",unavailable:"Unavailable",drying:"Drying",fan_only:"Moving air only",holding:"Holding {target} \xB0C",heating_to:"Heating to {target} \xB0C",cooling_to:"Cooling to {target} \xB0C",above_target:"Above the target",below_target:"Below the target"},sub:{unavailable:"The unit is not answering",last_target:"Last target {target} \xB0C",reached:"Target reached",above_by:"{diff} \xB0C above target",below_by:"{diff} \xB0C below target",compressor_idle:"Compressor idle",compressor_idle_power:"Compressor idle \xB7 {power} W"},group:{running:"{running} of {total} running",all_off:"All off",mixed:"Mixed",mixed_note:"These are averages \u2013 the units differ",in_step:"All units in step",units:"Units",unit_count:"{total} units",average:"avg",tap_hint:"tap for controls"},alert:{away:"Away mode \u2013 frost protection only",window_open:"{name} has been open for {duration} while the unit runs",window_tilted:"{name} has been on the latch for {duration} while the unit runs",window_open_unit:"{unit} \xB7 window open for {duration} while the unit runs",window_tilted_unit:"{unit} \xB7 window on the latch for {duration} while the unit runs"},ui:{inside:"Inside",outside:"Outside",humidity:"Humidity",power:"Power",energy:"Energy this month",device_reads:"unit",fan:"Fan",swing:"Swing",warmer:"Warmer",cooler:"Cooler",standby_short:"Off",window:"a window",window_open:"open",window_tilted:"on the latch",windows_open:"{count} open",minute_short:"min",hour_short:"h",no_entity:"No Daikin climate entity found. Set the `entity` option.",missing_entity:"That entity does not exist.",empty_group:"The group has no climate members."},editor:{device:"Device",device_auto:"Automatic",language:"Language",language_auto:"Automatic",show_art:"Unit drawing",show_readings:"Readings",show_modes:"Modes",show_fan:"Fan",show_presets:"Powerful / Econo / Away",show_all_swing:"All swing options",show_openings:"Opening sensors",compact:"Compact",animate:"Animations"}},o8={hu:uH,en:vH},z3=Object.keys(o8);function c5(H,e){return P(H,e,z3)}function A5(H){return B(o8,H)}function v1(H,e={}){return Object.entries(e).reduce((C,[t,V])=>C.replace(`{${t}}`,String(V)),H)}var F1=["window"],D1=30;function K(H,e){let C=H?.entities?.[e];return C?C.area_id?C.area_id:(C.device_id?H.devices?.[C.device_id]:null)?.area_id||null:null}function xH(H){let e=H?.last_changed;if(!e)return null;let C=(Date.now()-new Date(e).getTime())/1e3;return Number.isFinite(C)?Math.max(0,C):null}function n8(H,e){let C=H?.states?.[e],t=H?.entities?.[e],V=C?.attributes?.device_class||t?.original_device_class||null,r=C?.attributes?.friendly_name||e;if(f(C))return{entityId:e,name:r,deviceClass:V,available:!1,open:!1,openFor:null};let L=C.state==="on";return{entityId:e,name:r,deviceClass:V,available:!0,open:L,openFor:L?xH(C):null}}function t2(H,{areas:e=[],classes:C=F1,include:t=[],exclude:V=[]}={}){let r=new Set(e.filter(Boolean)),L=new Set(V),i=new Map;if(r.size)for(let o of Object.keys(H?.states||{})){if(!o.startsWith("binary_sensor.")||L.has(o))continue;let n=H.states[o],M=H.entities?.[o],s=n.attributes?.device_class||M?.original_device_class;if(!C.includes(s))continue;let l=K(H,o);!l||!r.has(l)||i.set(o,n8(H,o))}for(let o of t)L.has(o)||i.has(o)||H?.states?.[o]&&i.set(o,n8(H,o));return[...i.values()]}var hH=[["top","bottom"],["felso","also"],["upper","lower"]],fH=/_(contact|sensor|nyitas|allapot|state)$/;function gH(H){return H.includes(".")?H.slice(H.indexOf(".")+1):H}function _H(H,e){let C=gH(H).replace(fH,"");for(let[t,V]of e)for(let[r,L]of[[t,"top"],[V,"bottom"]]){let i=new RegExp(`_${r}(?=_|$)`,"g"),o=null;for(let M=i.exec(C);M;M=i.exec(C))o=M;if(!o)continue;let n=C.slice(0,o.index)+C.slice(o.index+o[0].length);if(n)return{base:n,role:L,word:r}}return null}function M8(H){return H.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}function ZH(H){let e=H[0],C=e.position?.word;return C&&e.name.split(/([\s_-]+)/).filter((L,i)=>!(i%2===0&&M8(L)===M8(C))).join("").replace(/[\s_-]{2,}/g," ").trim().replace(/[\s_-]+$/,"")||e.name}function SH(H,{pairs:e=hH,windows:C={}}={}){let t=new Map(H.map(i=>[i.entityId,i])),V=[],r=new Set;for(let[i,o]of Object.entries(C)){let n=(Array.isArray(o)?o:[o]).map((M,s)=>{let l=t.get(M);return l?{...l,position:{role:s===0?"top":"bottom"}}:null}).filter(Boolean);if(n.length){for(let M of n)r.add(M.entityId);V.push({key:i,name:i,parts:n})}}let L=new Map;for(let i of H){if(r.has(i.entityId))continue;let o=_H(i.entityId,e);if(!o){V.push({key:i.entityId,name:i.name,parts:[{...i,position:null}]});continue}L.has(o.base)||L.set(o.base,[]),L.get(o.base).push({...i,position:o})}for(let[i,o]of L){let n=M=>M.position.role==="top"?0:1;o.sort((M,s)=>n(M)-n(s)),V.push({key:i,name:ZH(o),parts:o})}return V.map(yH).sort((i,o)=>i.name.localeCompare(o.name))}function yH(H){let e=H.parts,C=e.filter(n=>n.available),t=e.find(n=>n.position?.role==="top"),V=e.find(n=>n.position?.role==="bottom"),r=!!(t&&V&&t.available&&V.available),L=C.filter(n=>n.open),i=L.reduce((n,M)=>(M.openFor??0)>n?M.openFor:n,0),o="closed";return C.length?r&&t.open&&!V.open?o="tilted":L.length&&(o="open"):o="unavailable",{...H,state:o,available:C.length>0,open:o==="tilted"||o==="open",tilted:o==="tilted",paired:r,openFor:L.length?i:null,entityId:(t||e[0]).entityId}}function x1(H,e=D1,C={}){let t=SH(H,C),V=t.filter(i=>i.open),r=V.filter(i=>(i.openFor??0)>=e),L=r.reduce((i,o)=>(o.openFor??0)>(i?.openFor??-1)?o:i,null);return{windows:t,total:t.length,none:t.length===0,unavailable:t.filter(i=>!i.available).length,open:V.length,tilted:V.filter(i=>i.tilted).length,warn:r.length>0,longest:L,openFor:L?.openFor??null}}function t1(H,e,C){if(H==null)return"";let t=Math.round(H/60);return t<60?`${Math.max(1,t)} ${e}`:`${Math.round(t/60)} ${C}`}var bH={inside:"inside_temperature",outside:"outside_temperature"};function m5(H){return Object.values(H?.entities||{})}function wH(H){return m5(H).filter(e=>e.platform===d5&&e.entity_id.startsWith("climate.")).map(e=>e.entity_id)}function u5(H){let e=new Map;for(let C of m5(H)){if(C.platform!==d5||!C.device_id||!C.entity_id.startsWith("climate."))continue;let t=H.devices?.[C.device_id];t&&e.set(C.device_id,t.name_by_user||t.name||C.device_id)}return[...e.entries()].map(([C,t])=>({id:C,name:t}))}function s8(H,e){let C=H?.states?.[e]?.attributes?.entity_id;return Array.isArray(C)?C.filter(t=>typeof t=="string"&&t.startsWith("climate.")):[]}function l8(H,e){if(e?.entity)return e.entity;if(e?.device){let t=m5(H).find(V=>V.device_id===e.device&&V.entity_id.startsWith("climate."));if(t)return t.entity_id}let C=wH(H);return C.length===1?C[0]:null}function kH(H,e){let t=H?.entities?.[e]?.device_id;if(!t)return{};let V={};for(let r of m5(H))if(!(r.device_id!==t||r.platform!==d5))for(let[L,i]of Object.entries(bH))r.translation_key===i&&(V[L]=r.entity_id);return V}function d8(H,e,C={}){let t=kH(H,e);return{climate:e,inside:t.inside,outside:C.outside||t.outside,room:C.temperature||null,humidity:C.humidity||null,power:C.power||null,energy:C.energy||null}}function p8(H,e,C={}){let t=C.openings||{},V=t.entities||[];if(t.auto===!1&&!V.length)return[];let r=t.area||K(H,e);return t2(H,{areas:t.auto===!1?[]:[r].filter(Boolean),classes:t.classes||F1,include:V,exclude:t.ignore||[]})}function H2(H,e){if(!e)return null;let C=H?.states?.[e];if(f(C))return null;let t=Number(C.state);return Number.isFinite(t)?t:null}function c8(H,e,C=""){return H?.states?.[e]?.attributes?.unit_of_measurement||C}function m8(H,e){return H?.states?.[e]?.attributes?.friendly_name||""}function OH(H){let e=C=>{let t=e2.indexOf(String(C).toLowerCase());return t===-1?e2.length:t};return[...H].sort((C,t)=>e(C)-e(t))}function u8(H,e,C={},t={}){let V=H?.states?.[e];if(!V)return null;let r=d8(H,e,C),L=V.attributes||{},i=V.state,o=i!=="off"&&!f(V),n=H2(H,r.inside)??L.current_temperature??null,M=H2(H,r.room),s=M??n,l=L.temperature??null,p=(L.swing_modes||[]).filter(m=>t.show_all_swing?!0:p5.includes(String(m).toLowerCase())),A=L.preset_modes||[],u=r8.filter(m=>A.includes(m.key)).map(m=>({...m,on:L.preset_mode===m.key})),c=H2(H,r.power),g=t.show_openings===!1?x1([]):x1(p8(H,e,{openings:{...t.openings||{},...C.openings||{}}}),t.open_delay??D1,{pairs:t.openings?.pairs??C.openings?.pairs,windows:t.openings?.windows??C.openings?.windows});return{entityId:e,entities:r,name:C.name||m8(H,e)||e,available:!f(V),on:o,mode:i,action:L.hvac_action||null,modes:(L.hvac_modes||[]).filter(m=>B3.includes(m)),target:l,targetStep:L.target_temp_step||1,minTemp:L.min_temp??16,maxTemp:L.max_temp??32,unit:H?.config?.unit_system?.temperature||"\xB0C",inside:n,room:M,measured:s,external:M!==null,outside:H2(H,r.outside),humidity:H2(H,r.humidity),power:c,powerUnit:c8(H,r.power,"W"),energy:H2(H,r.energy),energyUnit:c8(H,r.energy,"kWh"),fanModes:OH(L.fan_modes||[]),fanMode:L.fan_mode||null,swingModes:p,swingMode:L.swing_mode||null,swinging:!!L.swing_mode&&String(L.swing_mode).toLowerCase()!=="off",presets:u,presetMode:L.preset_mode||null,away:L.preset_mode==="away",idle:o&&c!==null?c<i8:o&&L.hvac_action==="idle",openings:g,draughty:o&&a8.includes(i)&&g.warn}}function v8(H){if(H.measured===null||H.target===null)return null;let e=H.measured-H.target;return Math.abs(e)<L8?"at":e>0?"above":"below"}function x8(H){if(!H.available)return{key:"state.unavailable"};if(!H.on)return{key:"state.standby"};if(H.mode==="dry")return{key:"state.drying"};if(H.mode==="fan_only")return{key:"state.fan_only"};let e=v8(H);return e==="at"||e===null?{key:"state.holding",target:H.target}:H.mode==="heat"?e==="below"?{key:"state.heating_to",target:H.target}:{key:"state.above_target"}:H.mode==="cool"?e==="above"?{key:"state.cooling_to",target:H.target}:{key:"state.below_target"}:{key:"state.holding",target:H.target}}function h8(H){if(!H.available)return{key:"sub.unavailable"};if(!H.on)return{key:"sub.last_target",target:H.target};if(H.idle&&H.power!==null)return{key:"sub.compressor_idle_power",power:H.power};if(H.idle)return{key:"sub.compressor_idle"};let e=v8(H);if(e===null)return{key:""};if(e==="at")return{key:"sub.reached"};let C=Math.round(Math.abs(H.measured-H.target)*10)/10;return{key:e==="above"?"sub.above_by":"sub.below_by",diff:C}}function A8(H){let e=H.filter(C=>C!==null&&Number.isFinite(C));return e.length?e.reduce((C,t)=>C+t,0)/e.length:null}function EH(H,e,C,t){let V=t?.units||{},r=C.map(l=>u8(H,l,V[l]||{},t)).filter(Boolean),L=H?.states?.[e],i=L?.attributes||{},o=r.filter(l=>l.on),n=o.map(l=>l.mode),M=n.length?[...new Set(n)].sort((l,p)=>n.filter(A=>A===p).length-n.filter(A=>A===l).length)[0]:"off",s=r.map(l=>l.power).filter(l=>l!==null);return{isGroup:!0,entityId:e,name:t?.name||m8(H,e)||e,available:!f(L),units:r,running:o.length,total:r.length,on:o.length>0,mode:i.hvac_mode||(L?.state!=="off"?L?.state:null)||M,mixed:new Set(r.map(l=>l.on?l.mode:"off")).size>1||new Set(r.map(l=>l.target)).size>1,modes:(i.hvac_modes||[]).filter(l=>B3.includes(l)),target:i.temperature??A8(r.map(l=>l.target)),targetStep:i.target_temp_step||1,minTemp:i.min_temp??16,maxTemp:i.max_temp??32,unit:H?.config?.unit_system?.temperature||"\xB0C",measured:A8(r.map(l=>l.measured)),draughty:r.filter(l=>l.draughty),outside:r.map(l=>l.outside).find(l=>l!==null)??null,power:s.length?s.reduce((l,p)=>l+p,0):null,powerUnit:"W"}}function f8(H,e){let C=l8(H,e);if(!C)return{ok:!1,reason:"no_entity"};if(!H?.states?.[C])return{ok:!1,reason:"missing_entity"};let t=s8(H,C);if(t.length){let r=EH(H,C,t,e);return r.units.length?{ok:!0,...r}:{ok:!1,reason:"empty_group"}}let V=u8(H,C,e?.sources||{},e);return V?{ok:!0,isGroup:!1,...V,name:e?.name||V.name}:{ok:!1,reason:"missing_entity"}}function $H(H){let e=e2.indexOf(String(H??"").toLowerCase()),C=e2.length-1;if(e<=0)return(C2.min+C2.max)/2;let t=(e-1)/Math.max(1,C-1);return C2.max-t*(C2.max-C2.min)}function g8(H){return`
  <svg class="defs" width="0" height="0" aria-hidden="true">
    <defs>
      <linearGradient id="${H}-case" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset=".5" stop-color="#f5f7f9"/>
        <stop offset="1" stop-color="#dde3e8"/>
      </linearGradient>
      <linearGradient id="${H}-flap" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f3f5f7"/>
        <stop offset="1" stop-color="#c4ccd3"/>
      </linearGradient>
      <linearGradient id="${H}-cavity" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1b2630"/>
        <stop offset="1" stop-color="#39474f"/>
      </linearGradient>
      <linearGradient id="${H}-wash" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="currentColor"/>
        <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
      </linearGradient>
      <filter id="${H}-soft" x="-40%" y="-40%" width="180%" height="200%">
        <feGaussianBlur stdDeviation="5"/>
      </filter>
    </defs>
  </svg>`}function _8(H){return`
  <svg class="ac" viewBox="0 0 200 176" role="img" aria-hidden="true">
    <path class="wash" d="M26 92h148l26 84H0Z" fill="url(#${H}-wash)"/>
    <ellipse class="shadow" cx="100" cy="90" rx="84" ry="8" filter="url(#${H}-soft)"/>
    <g class="body">
      <rect x="10" y="22" width="180" height="62" rx="15" fill="url(#${H}-case)"/>
      <rect class="outline" x="10" y="22" width="180" height="62" rx="15"/>
      <g class="grille">
        <line x1="34" y1="33" x2="166" y2="33"/>
        <line x1="34" y1="38.5" x2="166" y2="38.5"/>
        <line x1="34" y1="44" x2="166" y2="44"/>
      </g>
      <path class="sheen" d="M18 54h164"/>
      <circle class="led" cx="170" cy="76" r="2.5"/>
      <rect x="22" y="68" width="140" height="18" rx="6" fill="url(#${H}-cavity)"/>
      <g class="louver">
        <rect x="22" y="68" width="140" height="18" rx="6" fill="url(#${H}-flap)"/>
        <rect class="outline" x="22" y="68" width="140" height="18" rx="6"/>
        <path class="flap-sheen" d="M30 72h124"/>
      </g>
    </g>
    <g class="stream">
      <path d="M44 96c-4 24 -8 42 -14 76"/>
      <path d="M76 98c-2 26 -4 44 -6 74"/>
      <path d="M110 98c2 26 4 44 6 74"/>
      <path d="M142 96c4 24 8 42 14 76"/>
    </g>
  </svg>`}function Z8(H){return`
  <svg class="mini" viewBox="0 0 60 58" role="img" aria-hidden="true">
    <rect class="mbody" x="4" y="10" width="52" height="22" rx="6"/>
    <g class="grille">
      <line x1="14" y1="16" x2="46" y2="16"/>
      <line x1="14" y1="19.5" x2="46" y2="19.5"/>
    </g>
    <rect class="mcavity" x="8" y="25" width="44" height="7" rx="2.5"/>
    <rect class="mflap" x="8" y="25" width="44" height="7" rx="2.5" fill="url(#${H}-flap)"/>
    <g class="stream">
      <path d="M20 36c-1 8 -2 12 -4 20"/>
      <path d="M40 36c1 8 2 12 4 20"/>
    </g>
  </svg>`}function F3(H,e){H&&(H.classList.toggle("on",!!e.on),H.classList.toggle("off",!e.on),H.classList.toggle("swing",!!(e.on&&e.swinging)),H.classList.toggle("fixed",!!(e.on&&!e.swinging)),H.style.setProperty("--flow-duration",`${$H(e.fanMode).toFixed(2)}s`))}var S8=`
${z}

:host {
  --ap-heat: #f57c00;
  --ap-cool: #0288d1;
  --ap-dry: #00909e;
  --ap-fan: #6d7f8b;
  --ap-auto: #6c4ec4;
  --ap-off: var(--state-icon-color, #8a9199);
}

.wrap { padding: 14px 16px 16px; gap: 12px; position: relative; }
/* a wash of the mode colour, so the card reads as warm or cool at a glance */
.wrap::before {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(120% 80% at 0% 0%,
    color-mix(in srgb, var(--ap-accent) 11%, transparent), transparent 62%);
}
.wrap > * { position: relative; }

/* ---------- header with the readings ---------- */
.top { display: flex; align-items: flex-start; gap: 10px; }
.top .name { font-size: 1rem; font-weight: 650; letter-spacing: -.01em; line-height: 1.15; cursor: pointer; }
.top .sub { font-size: .72rem; color: var(--ap-muted); margin-top: 1px; }
.top .spacer { flex: 1; }

.ind { display: flex; gap: 6px 10px; flex-wrap: wrap; justify-content: flex-end; }
.ind > span {
  display: inline-flex; align-items: center; gap: 4px; cursor: pointer;
  font-size: .74rem; color: var(--ap-muted); font-variant-numeric: tabular-nums; white-space: nowrap;
}
.ind b { color: var(--ap-text); font-weight: 600; }
.ind .icon { width: 13px; height: 13px; opacity: .75; }
.ind .raw { font-size: .68rem; }

/* ---------- hero ---------- */
.hero { display: grid; grid-template-columns: 112px minmax(0,1fr) auto; gap: 12px; align-items: center; }
.hero.no-art { grid-template-columns: minmax(0,1fr) auto; }
.compact .hero { grid-template-columns: 86px minmax(0,1fr) auto; gap: 10px; }
@container (max-width: 340px) {
  .hero { grid-template-columns: minmax(0,1fr) auto; }
  .hero .art { display: none; }
}

.mode-name { font-size: .68rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--ap-accent); }
.state { font-size: 1.02rem; font-weight: 600; line-height: 1.25; margin-top: 2px; letter-spacing: -.01em; }
.state-sub { font-size: .76rem; color: var(--ap-muted); margin-top: 2px; }

.dial { display: grid; grid-template-columns: auto auto; align-items: center; gap: 8px; }
.big { white-space: nowrap; font-size: 2.9rem; font-weight: 600; letter-spacing: -.04em; line-height: .9;
  font-variant-numeric: tabular-nums; color: var(--ap-text); }
.compact .big { font-size: 2.2rem; }
.big small { font-size: 1rem; font-weight: 600; color: var(--ap-muted); letter-spacing: 0; }
.updown { display: grid; gap: 4px; }
.updown button {
  width: 34px; height: 30px; border-radius: 9px; cursor: pointer; padding: 0;
  border: 1px solid var(--ap-line); background: transparent; color: var(--ap-text);
  display: grid; place-items: center; transition: border-color .15s, color .15s, transform .08s;
}
.updown .icon { width: 16px; height: 16px; }
.updown button:hover:not([disabled]) { border-color: var(--ap-accent); color: var(--ap-accent); }
.updown button:active:not([disabled]) { transform: scale(.93); }
.updown button[disabled] { opacity: .3; cursor: not-allowed; }

/* ---------- segmented mode bar ---------- */
.seg {
  display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 2px;
  background: color-mix(in srgb, var(--ap-text) 6%, transparent);
  border-radius: 13px; padding: 3px;
}
.seg button {
  border: 0; background: transparent; cursor: pointer; color: var(--ap-muted);
  font: inherit; font-size: .67rem; font-weight: 600;
  display: grid; justify-items: center; gap: 2px; padding: 7px 2px 6px;
  border-radius: 10px; transition: background .18s, color .18s, box-shadow .18s;
}
.seg .icon { width: 19px; height: 19px; }
.seg button:hover:not([disabled]) { color: var(--ap-text); }
.seg button[aria-pressed="true"] {
  background: var(--card-background-color, #fff); color: var(--ap-accent);
  box-shadow: 0 1px 3px rgba(0,0,0,.14), 0 0 0 1px color-mix(in srgb, var(--ap-accent) 22%, transparent);
}
.seg button.power[aria-pressed="true"] { color: var(--ap-muted); }
.seg button[disabled] { opacity: .4; cursor: not-allowed; }

/* ---------- fan ---------- */
.fan {
  display: flex; align-items: center; gap: 9px; min-width: 0;
  padding: 7px 11px; border-radius: 12px;
  background: color-mix(in srgb, var(--ap-text) 5%, transparent);
}
.fan .cap { font-size: .68rem; text-transform: uppercase; letter-spacing: .06em; color: var(--ap-muted); }
.fan .val { margin-left: auto; font-size: .8rem; font-weight: 600; }
.ticks { display: flex; gap: 3px; align-items: flex-end; }
.ticks button {
  width: 13px; border: 0; padding: 0; cursor: pointer; border-radius: 3px;
  background: color-mix(in srgb, var(--ap-text) 14%, transparent);
  transition: background .18s, transform .1s;
}
.ticks button:hover:not([disabled]) { transform: scaleY(1.15); }
.ticks button.on { background: var(--ap-accent); }
.ticks button.auto {
  width: 20px; height: 17px; font: inherit; font-size: .6rem; font-weight: 700;
  color: var(--ap-muted); background: none;
}
.ticks button.auto.on { color: var(--ap-accent); }
.ticks button[disabled] { opacity: .45; cursor: not-allowed; }

/* ---------- ghost buttons ---------- */
/* One row of equal buttons while they fit, and a second row when they do not.
   As a grid of columns this could never be narrower than all of them side by
   side - on a phone that pushed the whole card off the right of the screen. */
.btnrow { display: flex; flex-wrap: wrap; gap: 7px; }
.btnrow > * { flex: 1 1 92px; }
.ghost {
  display: inline-flex; align-items: center; justify-content: center; gap: 5px;
  padding: 7px 10px; border-radius: 10px; cursor: pointer;
  border: 1px solid var(--ap-line); background: transparent; color: var(--ap-text);
  font: inherit; font-size: .74rem; font-weight: 600; white-space: nowrap;
  transition: border-color .15s, color .15s, background .15s;
}
.ghost .icon { width: 15px; height: 15px; color: var(--ap-muted); }
.ghost:hover:not([disabled]) { border-color: var(--ap-accent); }
.ghost[aria-pressed="true"] {
  color: var(--ap-accent); border-color: color-mix(in srgb, var(--ap-accent) 40%, transparent);
  background: color-mix(in srgb, var(--ap-accent) 10%, transparent);
}
.ghost[aria-pressed="true"] .icon { color: var(--ap-accent); }
.ghost[disabled] { opacity: .4; cursor: not-allowed; }

/* ---------- group rows ---------- */
.rows { display: grid; gap: 6px; }
.sec-cap { font-size: .66rem; font-weight: 700; letter-spacing: .09em; text-transform: uppercase; color: var(--ap-muted); }
.divider { height: 1px; background: var(--ap-line); }

.row { border-radius: 13px; transition: background .18s; --ap-accent: var(--row-accent); }
.row.open { background: color-mix(in srgb, var(--row-accent) 7%, transparent); }
.row-head {
  display: grid; grid-template-columns: 46px minmax(0,1fr) auto 16px; gap: 10px;
  align-items: center; width: 100%; padding: 7px 10px 7px 6px;
  border: 0; background: transparent; cursor: pointer; border-radius: 13px;
  font: inherit; color: var(--ap-text); text-align: left;
}
.row-head:hover { background: color-mix(in srgb, var(--ap-text) 4%, transparent); }
.row.open .row-head:hover { background: transparent; }
.row .rname { display: block; font-size: .89rem; font-weight: 600; letter-spacing: -.01em; }
.row .rstate { display: block; font-size: .71rem; font-weight: 600; color: var(--row-accent); margin-top: 1px; }
.row .rstate em { font-style: normal; color: var(--ap-muted); font-weight: 500; }
.row .rtemp {
  text-align: right; font-size: .78rem; color: var(--ap-muted);
  font-variant-numeric: tabular-nums; white-space: nowrap;
}
.row .rtemp b { font-size: 1.04rem; color: var(--ap-text); font-weight: 650; letter-spacing: -.02em; }
.row .caret { width: 16px; height: 16px; color: var(--ap-muted); transition: transform .25s; }
.row.open .caret { transform: rotate(180deg); }
.row-body { display: none; padding: 2px 10px 11px; gap: 9px; }
.row.open .row-body { display: grid; }
.rowbottom { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
.rowbottom .big { font-size: 1.45rem; }
.rowbottom .big small { font-size: .72rem; }
/* only as wide as its buttons, so the setpoint keeps its place beside them
   on a wide card and drops below only when the line truly runs out */
.rowbottom .btnrow { flex: 0 1 auto; }
.rowbottom .btnrow > * { flex: 0 1 auto; }
/* the setpoint keeps its place beside the buttons, and drops under them
   rather than squeezing them when the row runs out of width */
.rowbottom .dial { flex: 0 0 auto; margin-left: auto; }
.rowbottom .updown { grid-auto-flow: column; }
.rowbottom .updown button { width: 31px; height: 29px; }

/* ---------- the drawing ---------- */
.defs { position: absolute; width: 0; height: 0; }
.ac, .mini { width: 100%; height: auto; display: block; }
.art { cursor: pointer; }

.outline { fill: none; stroke: #000; stroke-opacity: .11; }
.grille { stroke: #9aa5ad; stroke-opacity: .45; stroke-width: 1.7; stroke-linecap: round; }
.mini .grille { stroke-width: 1.2; }
.sheen { stroke: #fff; stroke-opacity: .8; stroke-width: 2; }
.flap-sheen { stroke: #fff; stroke-opacity: .75; stroke-width: 1.6; }
.shadow { fill: #000; opacity: .2; }
.mbody { fill: #f2f5f7; stroke: #000; stroke-opacity: .11; }
.mcavity { fill: #2b3740; }

/* seen from the front the flap slides down and foreshortens as it opens */
.louver, .mflap { transform-box: view-box; transition: transform .6s ease; }
.louver { transform-origin: 100px 70px; }
.mflap { transform-origin: 30px 30px; }
.ac.off .louver, .mini.off .mflap { transform: none; }
.ac.fixed .louver { transform: translateY(7px) scaleY(.46); }
.mini.fixed .mflap { transform: translateY(2.5px) scaleY(.45); }
.ac.swing .louver { animation: daikin-louver 5.5s ease-in-out infinite; }
.mini.swing .mflap { animation: daikin-mini-louver 4s ease-in-out infinite; }
@keyframes daikin-louver {
  0%, 100% { transform: translateY(5px) scaleY(.56); }
  50%      { transform: translateY(12px) scaleY(.24); }
}
@keyframes daikin-mini-louver {
  0%, 100% { transform: translateY(2px) scaleY(.55); }
  50%      { transform: translateY(5px) scaleY(.22); }
}

.stream path {
  fill: none; stroke: var(--ap-accent); stroke-linecap: round;
  stroke-width: 3.6; stroke-dasharray: 11 16; opacity: 0; transition: opacity .4s;
}
.mini .stream path { stroke-width: 3; stroke-dasharray: 6 9; }
.ac.on .stream path, .mini.on .stream path { opacity: .78; animation: daikin-flow var(--flow-duration, 2.6s) linear infinite; }
.ac.on .stream path:nth-child(2) { animation-delay: -.4s; }
.ac.on .stream path:nth-child(3) { animation-delay: -.8s; }
.ac.on .stream path:nth-child(4) { animation-delay: -1.2s; }
.mini.on .stream path:nth-child(2) { animation-delay: -.6s; }
@keyframes daikin-flow { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -54; } }
.mini .stream path { animation-name: daikin-mini-flow; }
@keyframes daikin-mini-flow { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -30; } }

/* ---------- the open-window badge on a group row ---------- */
.open-badge {
  display: inline-flex; align-items: center; gap: 4px; margin-left: 7px; padding: 1px 7px;
  border-radius: 999px; font-size: .64rem; font-weight: 700; vertical-align: 1px;
  background: color-mix(in srgb, var(--warning-color, #ffa726) 20%, transparent);
  color: var(--warning-color, #ffa726);
}
.open-badge .icon { width: 11px; height: 11px; }
/* open, but the unit is not conditioning the room - worth noting, not warning */
.open-badge.calm {
  background: color-mix(in srgb, var(--ap-text) 8%, transparent); color: var(--ap-muted); font-weight: 600;
}

.wash { opacity: 0; transition: opacity .6s; color: var(--ap-accent); }
.ac.on .wash { opacity: .15; }
.led { fill: #c9d2d8; }
.ac.on .led { fill: var(--ap-accent); }
.ac.off .body { opacity: .72; }
.mini.off { opacity: .45; }
`;var I3={language:"auto",compact:!1,animate:!0,show_art:!0,show_readings:!0,show_modes:!0,show_fan:!0,show_presets:!0,show_all_swing:!1,show_openings:!0},y8=0,D3=class extends HTMLElement{static getConfigElement(){return document.createElement(y2)}static getStubConfig(e){let C=u5(e);return{type:`custom:${u1}`,device:C[0]?.id}}constructor(){super(),this.attachShadow({mode:"open"}),this._sections={},this._signatures={},this._rows=new Map,this._open=new Set,this._built=!1,y8+=1,this._uid=`daikin${y8}`}setConfig(e){this._config={...I3,...e||{}},this._signatures={},this._rows.clear(),this._hass&&this._render()}set hass(e){this._hass=e,this._render()}get hass(){return this._hass}getCardSize(){return this._model?.isGroup?4+(this._model.units?.length||0):this._config?.compact?4:6}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_build(){let e=document.createElement("style");e.textContent=S8;let C=document.createElement("ha-card"),t=document.createElement("div");t.className="wrap",t.addEventListener("click",V=>this._onClick(V)),t.insertAdjacentHTML("beforeend",g8(this._uid));for(let V of["top","hero","alerts","modes","fan","buttons","units"]){let r=document.createElement("div");r.dataset.section=V,this._sections[V]=r,t.appendChild(r)}C.appendChild(t),this.shadowRoot.replaceChildren(e,C),this._wrap=t,this._built=!0}_render(){if(!this._hass||!this._config)return;this._built||this._build();let e=A5(c5(this._config,this._hass)),C=f8(this._hass,this._config);if(this._model=C,!C.ok){this._renderEmpty(C,e);return}this._emptyShown=!1,this._applyWrapClasses(C),C.isGroup?this._renderGroup(C,e):this._renderSingle(C,e)}_renderEmpty(e,C){if(this._emptyShown!==e.reason){this._emptyShown=e.reason,this._signatures={},this._rows.clear();for(let[t,V]of Object.entries(this._sections))V.innerHTML="",V.hidden=t!=="top";this._sections.top.innerHTML=`
      <div class="empty">
        ${d("ac")}
        <div>${a(C(`ui.${e.reason}`))}</div>
      </div>`}}_section(e,C){this._signatures[e]!==C&&(this._signatures[e]=C,this._sections[e].innerHTML=C,this._sections[e].hidden=!C)}_applyWrapClasses(e){let C=["wrap"];this._config.compact&&C.push("compact"),this._config.animate||C.push("no-animation"),this._hass.themes?.darkMode&&C.push("dark");let t=C.join(" ");this._wrap.className!==t&&(this._wrap.className=t);let V=this._accent(e.isGroup?e.running?e.mode:"off":e.on?e.mode:"off");this._wrap.style.getPropertyValue("--ap-accent")!==V&&this._wrap.style.setProperty("--ap-accent",V)}_accent(e){return(J1.find(C=>C.key===e)||J1[0]).colour}_renderSingle(e,C){this._section("top",this._topHtml(e,C)),this._heroSection(e,C),this._section("alerts",this._alertsHtml(e,C)),this._section("modes",this._config.show_modes?this._segHtml(e,C):""),this._section("fan",this._config.show_fan?this._fanHtml(e,C):""),this._section("buttons",this._buttonsHtml(e,C)),this._section("units","")}_topHtml(e,C){let t=e.isGroup?`${a(v1(C("group.unit_count"),e))} \xB7 ${a(e.entityId)}`:`Daikin${e.draughty?"":this._openBadge(e,C)}`;return`
      <div class="top">
        <div>
          <div class="name" data-action="more-info">${a(e.name)}</div>
          <div class="sub">${t}</div>
        </div>
        <div class="spacer"></div>
        <div class="ind">${this._readingsHtml(e,C)}</div>
      </div>`}_readingsHtml(e,C){if(!this._config.show_readings)return"";let t=[],V=(L,i,o,n,M,s="")=>{i!=null&&t.push(`
        <span data-action="more-info" data-entity="${a(M||"")}">
          ${d(L)}<b>${$(i,o)} ${a(n)}</b>${s}
        </span>`)};if(e.isGroup)return V("indoor",e.measured,1,e.unit,"",`<span class="raw">${a(C("group.average"))}</span>`),V("outdoor",e.outside,0,e.unit,""),V("energy",e.power,0,e.powerUnit,""),t.join("");let r=e.external&&e.inside!==null?`<span class="raw">${a(C("ui.device_reads"))} ${$(e.inside,0)}</span>`:"";return V("indoor",e.measured,1,e.unit,e.entities.room||e.entities.inside,r),V("water_percent",e.humidity,0,"%",e.entities.humidity),V("outdoor",e.outside,0,e.unit,e.entities.outside),V("energy",e.power,0,e.powerUnit,e.entities.power),V("counter",e.energy,1,e.energyUnit,e.entities.energy),t.join("")}_heroSection(e,C){let t=this._config.show_art;this._sections.hero.querySelector(".hero")||(this._sections.hero.innerHTML=`
        <div class="hero">
          <div class="art" data-action="more-info">${_8(this._uid)}</div>
          <div class="status"></div>
          <div class="dial"></div>
        </div>`,this._heroNode=this._sections.hero.querySelector(".hero"),this._statusNode=this._sections.hero.querySelector(".status"),this._dialNode=this._sections.hero.querySelector(".dial")),this._heroNode.classList.toggle("no-art",!t);let V=this._sections.hero.querySelector(".art");V.hidden=!t,t&&F3(V.querySelector(".ac"),e);let r=x8(e),L=h8(e),i=`
      <div class="mode-name">${a(C(`mode_long.${e.on?e.mode:"off"}`,e.mode))}</div>
      <div class="state">${a(v1(C(r.key),r))}</div>
      <div class="state-sub">${a(L.key?v1(C(L.key),L):"")}</div>`;this._signatures.status!==i&&(this._signatures.status=i,this._statusNode.innerHTML=i);let o=this._dialHtml(e);this._signatures.dial!==o&&(this._signatures.dial=o,this._dialNode.innerHTML=o)}_dialHtml(e,C=!1){let t=e.target,V=!e.on||t===null,r=`<button type="button" data-action="temp" data-dir="1" data-target="${a(e.entityId)}"
      ${V||t>=e.maxTemp?"disabled":""} aria-label="+">${d("chevron_up")}</button>`,L=`<button type="button" data-action="temp" data-dir="-1" data-target="${a(e.entityId)}"
      ${V||t<=e.minTemp?"disabled":""} aria-label="\u2212">${d("chevron")}</button>`,i=`<div class="big">${t===null?"\u2013\u2013":$(t,1)}<small> ${a(e.unit)}</small></div>`;return C?`<div class="updown">${L}${r}</div>${i}`:`${i}<div class="updown">${r}${L}</div>`}_alertsHtml(e,C){let t=[];if(!e.isGroup&&e.away&&t.push(["info","away",C("alert.away")]),this._config.show_openings){let r=e.isGroup?e.draughty:e.draughty?[e]:[];for(let L of r){let i=this._ago(L.openings.openFor,C),o=L.openings.longest?.tilted;t.push(["","window_open",e.isGroup?v1(C(o?"alert.window_tilted_unit":"alert.window_open_unit"),{unit:L.name,duration:i}):v1(C(o?"alert.window_tilted":"alert.window_open"),{name:L.openings.longest?.name||C("ui.window"),duration:i})])}}return t.length?`<div class="alerts">${t.map(([r,L,i])=>`<div class="alert${r?` ${r}`:""}">${d(L)}<span>${a(i)}</span></div>`).join("")}</div>`:""}_ago(e,C){return t1(e,C("ui.minute_short"),C("ui.hour_short"))}_openBadge(e,C){if(!this._config.show_openings)return"";let t=e.openings;if(t.none||!t.open)return"";let V=t.open>1?v1(C("ui.windows_open"),{count:t.open}):C(t.tilted?"ui.window_tilted":"ui.window_open");return`<span class="open-badge${e.draughty?"":" calm"}">${d("window_open")}${a(V)}</span>`}_segHtml(e,C){let t=e.modes?.length?e.modes:J1.map(i=>i.key),V=e.isGroup?e.mixed||!e.running?null:e.mode:e.on?e.mode:"off",r=e.isGroup?e.running===0:!e.on;return`<div class="seg">${J1.filter(i=>i.key==="off"||t.includes(i.key)).map(i=>{let o=i.key==="off"?r:V===i.key;return`
        <button type="button" class="${i.key==="off"?"power":""}"
          data-action="mode" data-value="${i.key}" data-target="${a(e.entityId)}"
          aria-pressed="${o}">
          ${d(i.icon)}<span>${a(C(`mode.${i.key}`))}</span>
        </button>`}).join("")}</div>`}_fanHtml(e,C){if(!e.fanModes.length)return"";let t=e.fanModes.filter(r=>String(r).toLowerCase()!=="auto"),V=e.fanModes.map((r,L)=>{let i=String(r).toLowerCase(),o=e.fanMode===r;if(i==="auto")return`<button type="button" class="auto ${o?"on":""}" data-action="fan"
            data-value="${a(r)}" data-target="${a(e.entityId)}"
            ${e.on?"":"disabled"} aria-label="Auto">A</button>`;let n=t.indexOf(r),M=8+n*1.8;return`<button type="button" class="${e.fanMode!==null&&String(e.fanMode).toLowerCase()!=="auto"&&n<=t.indexOf(e.fanMode)?"on":""}" style="height:${M.toFixed(1)}px"
          data-action="fan" data-value="${a(r)}" data-target="${a(e.entityId)}"
          ${e.on?"":"disabled"} aria-label="${a(this._fanLabel(r,C))}"></button>`}).join("");return`
      <div class="fan">
        <span class="cap">${a(C("ui.fan"))}</span>
        <div class="ticks">${V}</div>
        <span class="val">${a(e.fanMode?this._fanLabel(e.fanMode,C):"\u2013")}</span>
      </div>`}_fanLabel(e,C){return C(`fan.${String(e).toLowerCase()}`,String(e))}_swingLabel(e,C){return C(`swing.${String(e).toLowerCase()}`,String(e))}_buttonsHtml(e,C){let t=[];if(e.swingModes.length>1)if(this._config.show_all_swing)for(let V of e.swingModes)t.push(`
            <button type="button" class="ghost" data-action="swing" data-value="${a(V)}"
              data-target="${a(e.entityId)}" aria-pressed="${e.swingMode===V}"
              ${e.on?"":"disabled"}>${d("swing")}${a(this._swingLabel(V,C))}</button>`);else{let V=e.swingModes.find(L=>String(L).toLowerCase()!=="off"),r=e.swingModes.find(L=>String(L).toLowerCase()==="off");t.push(`
          <button type="button" class="ghost" data-action="swing"
            data-value="${a(e.swinging?r??"off":V??"vertical")}"
            data-target="${a(e.entityId)}" aria-pressed="${e.swinging}"
            ${e.on?"":"disabled"}>${d("swing")}${a(C("ui.swing"))}</button>`)}if(this._config.show_presets)for(let V of e.presets)t.push(`
          <button type="button" class="ghost" data-action="preset" data-value="${V.key}"
            data-target="${a(e.entityId)}" aria-pressed="${V.on}"
            ${e.on?"":"disabled"}>${d(V.icon)}${a(C(`preset.${V.key}`))}</button>`);return t.length?`<div class="btnrow">${t.join("")}</div>`:""}_renderGroup(e,C){this._section("top",this._topHtml(e,C)),this._groupHero(e,C),this._section("alerts",this._alertsHtml(e,C)),this._section("modes",this._config.show_modes?this._segHtml(e,C):""),this._section("fan",""),this._section("buttons",""),this._unitsSection(e,C)}_groupHero(e,C){this._sections.hero.querySelector(".hero")||(this._sections.hero.innerHTML=`
        <div class="hero no-art">
          <div class="status"></div>
          <div class="dial"></div>
        </div>`,this._heroNode=this._sections.hero.querySelector(".hero"),this._statusNode=this._sections.hero.querySelector(".status"),this._dialNode=this._sections.hero.querySelector(".dial")),this._heroNode.classList.add("no-art");let t=this._sections.hero.querySelector(".art");t&&(t.hidden=!0);let V=e.running===0?C("group.all_off"):e.mixed?C("group.mixed"):C(`mode_long.${e.mode}`,e.mode),r=`
      <div class="mode-name">${a(V)}</div>
      <div class="state">${a(v1(C("group.running"),e))}</div>
      <div class="state-sub">${a(e.mixed&&e.running?C("group.mixed_note"):C("group.in_step"))}</div>`;this._signatures.status!==r&&(this._signatures.status=r,this._statusNode.innerHTML=r);let L=this._dialHtml({...e,on:!0});this._signatures.dial!==L&&(this._signatures.dial=L,this._dialNode.innerHTML=L)}_unitsSection(e,C){let t=this._sections.units;t.querySelector(".rows")||(t.innerHTML=`
        <div class="divider"></div>
        <div class="sec-cap">${a(C("group.units"))}
          <span style="float:right;font-weight:500;letter-spacing:0;text-transform:none">
            ${a(C("group.tap_hint"))}</span></div>
        <div class="rows"></div>`,this._rowsNode=t.querySelector(".rows"),this._rows.clear()),t.hidden=!1;let V=new Set;for(let r of e.units){V.add(r.entityId);let L=this._rows.get(r.entityId);if(!L){let p=document.createElement("div");p.className="row",p.innerHTML=`
          <button class="row-head" type="button" data-action="toggle-row" data-target="${a(r.entityId)}">
            ${Z8(this._uid)}
            <span><span class="rname"></span><span class="rstate"></span></span>
            <span class="rtemp"></span>
            ${d("chevron","icon caret")}
          </button>
          <div class="row-body"></div>`,this._rowsNode.appendChild(p),L={el:p,mini:p.querySelector(".mini"),name:p.querySelector(".rname"),state:p.querySelector(".rstate"),temp:p.querySelector(".rtemp"),body:p.querySelector(".row-body"),sig:{}},this._rows.set(r.entityId,L)}let i=this._open.has(r.entityId);L.el.classList.toggle("open",i),L.el.style.setProperty("--row-accent",this._accent(r.on?r.mode:"off")),F3(L.mini,r);let o=r.name;L.sig.name!==o&&(L.sig.name=o,L.name.textContent=o);let n=`${a(C(`mode_long.${r.on?r.mode:"off"}`,r.mode))}${r.on&&r.fanMode?` \xB7 ${a(this._fanLabel(r.fanMode,C))}`:""}${r.power!==null?`<em> \xB7 ${$(r.power,0)} ${a(r.powerUnit)}</em>`:""}${this._openBadge(r,C)}`;L.sig.state!==n&&(L.sig.state=n,L.state.innerHTML=n);let M=r.measured===null?"\u2013\u2013":$(r.measured,1),s=r.on?`${M} ${a(r.unit)} \u2192 <b>${$(r.target,1)} ${a(r.unit)}</b>`:`${M} ${a(r.unit)} \xB7 <b>${a(C("ui.standby_short"))}</b>`;L.sig.temp!==s&&(L.sig.temp=s,L.temp.innerHTML=s);let l=i?`${this._segHtml(r,C)}
           ${this._config.show_fan?this._fanHtml(r,C):""}
           <div class="rowbottom">
             <div>${this._buttonsHtml(r,C)}</div>
             <div class="dial">${this._dialHtml(r,!0)}</div>
           </div>`:"";L.sig.body!==l&&(L.sig.body=l,L.body.innerHTML=l)}for(let[r,L]of this._rows)V.has(r)||(L.el.remove(),this._rows.delete(r))}_onClick(e){let C=e.target.closest("[data-action]");if(!C||C.hasAttribute("disabled"))return;let{action:t,entity:V,value:r,dir:L,target:i}=C.dataset,o=this._model;if(!(!o?.ok&&t!=="more-info"))switch(t){case"more-info":this._moreInfo(V||o?.entityId);break;case"toggle-row":this._haptic("selection"),this._open.has(i)?this._open.delete(i):this._open.add(i),this._render();break;case"mode":this._haptic(r==="off"?"medium":"light"),this._call("set_hvac_mode",{entity_id:i,hvac_mode:r});break;case"fan":this._haptic("light"),this._call("set_fan_mode",{entity_id:i,fan_mode:r});break;case"swing":this._haptic("light"),this._call("set_swing_mode",{entity_id:i,swing_mode:r});break;case"preset":this._haptic("light"),this._call("set_preset_mode",{entity_id:i,preset_mode:C.getAttribute("aria-pressed")==="true"?"none":r});break;case"temp":this._stepTemperature(i,Number(L));break;default:break}}_stepTemperature(e,C){let t=this._model,V=t.isGroup&&e===t.entityId?t:t.isGroup?t.units.find(i=>i.entityId===e):t;if(!V||V.target===null)return;let r=V.targetStep||1,L=Math.min(V.maxTemp,Math.max(V.minTemp,Math.round((V.target+C*r)*10)/10));L!==V.target&&(this._haptic("light"),this._call("set_temperature",{entity_id:e,temperature:L}))}_call(e,C){return C.entity_id?this._hass.callService("climate",e,C):Promise.resolve()}_moreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_haptic(e){this.dispatchEvent(new CustomEvent("haptic",{detail:e,bubbles:!0,composed:!0}))}};function b8(){customElements.get(u1)||(customElements.define(u1,D3),window.customCards=window.customCards||[],window.customCards.push({type:u1,name:"Daikin AC Card",description:"Card for Daikin air conditioners: modes, target temperature, fan and louver, with room sensors and a plug meter. Drives a climate group too.",preview:!0,documentationURL:"https://github.com/gabor-io/ha-appliance-custom-card"}),console.info(`%c ${u1} %c ${V8} `,"color:#fff;background:#0288d1;font-weight:700;border-radius:3px 0 0 3px","color:#0288d1;background:#e1f5fe;font-weight:700;border-radius:0 3px 3px 0"))}var TH=D({cardName:u1,toggles:["show_art","show_readings","show_modes","show_fan","show_presets","show_all_swing","show_openings","compact","animate"],defaults:I3,listDevices:u5,getLanguage:c5,translator:A5,languages:z3});function w8(){customElements.get(y2)||customElements.define(y2,TH)}w8();b8();var h1="netatmo-heating-card",b2="netatmo-heating-card-editor",k8="1.36.1",V2="netatmo",I1=[{key:"schedule",icon:"calendar",colour:"var(--nh-heat)"},{key:"away",icon:"away",colour:"var(--nh-away)"},{key:"frost_guard",icon:"frost_guard",colour:"var(--nh-frost)"}],O8=I1.map(H=>H.key);var v5=30,x5=15;var RH={card_name:"F\u0171t\xE9s",mode:{schedule:"\xDCtemterv",away:"T\xE1voll\xE9t",frost_guard:"Fagyv\xE9delem"},state:{heating_rooms:"{count} szob\xE1ban megy a f\u0171t\xE9s",nothing:"Egyik szoba sem k\xE9r h\u0151t",all_off:"A f\u0171t\xE9s \xE1ll",unavailable:"A f\u0171t\xE9s nem el\xE9rhet\u0151",room_heating:"F\u0171t {temp} \xB0C-ra",room_reached:"{temp} \xB0C-ot tart",room_dead:"A szelep nem v\xE1laszol"},sub:{schedule:"\xDCtemterv: {name}",away:"T\xE1voll\xE9ti h\u0151fok: {temp} \xB0C",frost_guard:"Fagyv\xE9delmi h\u0151fok: {temp} \xB0C"},head:{thermostat:"termoszt\xE1t",valve:"szelep"},room:{heating:"F\u0171t",reached:"El\xE9rte a h\u0151fokot",boost:"R\xE1seg\xEDt\xE9s",away:"T\xE1voll\xE9t",frost_guard:"Fagyv\xE9delem",unavailable:"Nem v\xE1laszol"},alert:{frost_guard:"Fagyv\xE9delem \u2013 a f\u0171t\xE9s ki van kapcsolva, csak {temp} \xB0C al\xE1 nem engedi a h\xE1zat",room_dead:"{room} \xB7 a szelep nem v\xE1laszol",battery_low:"{room} ({head}) \xB7 fogy az elem ({value} %)",battery_critical:"{room} ({head}) \xB7 az elem kritikus ({value} %) \u2013 cser\xE9ld ki",battery_silent:"{count} fej nem jelent elemszintet \u2013 n\xE9zd meg \u0151ket",window_open:"{room} \xB7 nyitva az ablak, mik\xF6zben f\u0171t ({duration})",window_tilted:"{room} \xB7 buk\xF3ra van az ablak, mik\xF6zben f\u0171t ({duration})",window_open_here:"Nyitva az ablak, mik\xF6zben f\u0171t ({duration})",window_tilted_here:"Buk\xF3ra van az ablak, mik\xF6zben f\u0171t ({duration})"},ui:{rooms:"Szob\xE1k",rooms_count:"{count} szoba",schedule:"\xDCtemterv",tap_hint:"koppints a vez\xE9rl\u0151k\xE9rt",outside:"Kint",boost:"R\xE1seg\xEDt\xE9s",turn_off:"Kikapcsol\xE1s",heads:"Fejek",heads_count:"{count} fej",no_sensor:"nincs \xE9rz\xE9kel\u0151",window_open:"nyitva",window_tilted:"buk\xF3ra",windows_open:"{count} nyitva",silent:"nem jelent",dead_hint:"A szelep nem jelentkezik be \u2013 val\xF3sz\xEDn\u0171leg lemer\xFClt az eleme.",stale:"nem friss\xFCl",current:"Most",no_entity:"Nem tal\xE1ltam Netatmo f\u0171t\xE9st ebben a Home Assistantban.",minute_short:"perce",hour_short:"\xF3r\xE1ja"},editor:{device:"K\xE9sz\xFCl\xE9k",device_auto:"Automatikus",language:"Nyelv",language_auto:"Automatikus",show_art:"K\xE9sz\xFCl\xE9krajz",show_schedule:"\xDCtemtervek",show_openings:"Nyit\xE1s\xE9rz\xE9kel\u0151k",show_batteries:"Elemszintek",compact:"Kompakt",animate:"Anim\xE1ci\xF3k"}},NH={card_name:"Heating",mode:{schedule:"Schedule",away:"Away",frost_guard:"Frost guard"},state:{heating_rooms:"Heating in {count} rooms",nothing:"No room is calling for heat",all_off:"Heating is off",unavailable:"Heating is unavailable",room_heating:"Heating to {temp} \xB0C",room_reached:"Holding {temp} \xB0C",room_dead:"The valve is not responding"},sub:{schedule:"Schedule: {name}",away:"Away temperature: {temp} \xB0C",frost_guard:"Frost guard: {temp} \xB0C"},head:{thermostat:"thermostat",valve:"valve"},room:{heating:"Heating",reached:"At temperature",boost:"Boost",away:"Away",frost_guard:"Frost guard",unavailable:"Not responding"},alert:{frost_guard:"Frost guard \u2013 heating is off, the house is only kept above {temp} \xB0C",room_dead:"{room} \xB7 the valve is not responding",battery_low:"{room} ({head}) \xB7 battery getting low ({value} %)",battery_critical:"{room} ({head}) \xB7 battery critical ({value} %) \u2013 replace it",battery_silent:"{count} heads report no battery level \u2013 check them",window_open:"{room} \xB7 window open while heating ({duration})",window_tilted:"{room} \xB7 window on the latch while heating ({duration})",window_open_here:"Window open while heating ({duration})",window_tilted_here:"Window on the latch while heating ({duration})"},ui:{rooms:"Rooms",rooms_count:"{count} rooms",schedule:"Schedule",tap_hint:"tap for controls",outside:"Outside",boost:"Boost",turn_off:"Turn off",heads:"Heads",heads_count:"{count} heads",no_sensor:"no sensor",window_open:"open",window_tilted:"on the latch",windows_open:"{count} open",silent:"silent",dead_hint:"The valve is not checking in \u2013 most likely a flat battery.",stale:"stale",current:"Now",no_entity:"No Netatmo heating found in this Home Assistant.",minute_short:"min",hour_short:"h"},editor:{device:"Device",device_auto:"Automatic",language:"Language",language_auto:"Automatic",show_art:"Device drawing",show_schedule:"Schedules",show_openings:"Opening sensors",show_batteries:"Battery levels",compact:"Compact",animate:"Animations"}},E8={hu:RH,en:NH},W3=Object.keys(E8);function h5(H,e){return P(H,e,W3)}function f5(H){return B(E8,H)}function W(H,e={}){return Object.entries(e).reduce((C,[t,V])=>C.replace(`{${t}}`,String(V)),H)}function w2(H){return Object.values(H?.entities||{})}function $8(H){return w2(H).filter(e=>e.platform===V2&&e.entity_id.startsWith("climate.")).map(e=>e.entity_id).sort()}function T8(H){return w2(H).find(C=>C.platform===V2&&C.entity_id.startsWith("select."))?.entity_id||null}function R8(H,e){return e?w2(H).filter(C=>C.device_id===e&&C.platform===V2&&C.entity_id.startsWith("climate.")).map(C=>C.entity_id):[]}function N8(H){let e=new Map;for(let C of w2(H)){if(C.platform!==V2||!C.device_id||!C.entity_id.startsWith("climate."))continue;let t=H.devices?.[C.device_id];t&&e.set(C.device_id,t.name_by_user||t.name||C.device_id)}return[...e.entries()].map(([C,t])=>({id:C,name:t}))}function P8(H,e,C){let t=C?H?.areas?.[C]:null;if(t?.name)return t.name;let V=H?.states?.[e]?.attributes?.friendly_name;return V?V.replace(/\s+Netatmo\s+(Valve|Thermostat)$/i,"").trim()||V:e}function PH(H,e){let C=H.replace(/^sensor\./,"").replace(/_battery(_percent)?$/,"");e&&C.startsWith(`${e}_`)&&(C=C.slice(e.length+1)),C=C.replace(/^netatmo_/,"");let t=/^(valve|thermostat)_(.+)$/.exec(C);return t&&(C=t[2]),C.replace(/_/g," ").trim()||H}function B8(H,e){if(!e)return[];let C=[];for(let t of w2(H)){if(t.platform!==V2||!t.entity_id.startsWith("sensor.")||K(H,t.entity_id)!==e)continue;let V=H.states?.[t.entity_id];if((V?.attributes?.device_class||t.original_device_class)!=="battery")continue;let L=f(V)?null:Number(V.state);C.push({entityId:t.entity_id,label:PH(t.entity_id,e),battery:Number.isFinite(L)?L:null})}return C.sort((t,V)=>t.entityId.localeCompare(V.entityId))}function z8(H,e,C,t){let V=C?.openings||{};return V.auto===!1&&!V.rooms?.[t]?[]:t2(H,{areas:e?[e]:[],classes:V.classes||F1,include:V.rooms?.[t]||[],exclude:V.ignore||[]})}function BH(H,e){if(!e)return null;let C=H?.states?.[e];if(f(C))return null;let t=Number(C.state);return Number.isFinite(t)?t:null}function zH(H,e,C){let t=H?.states?.[e];if(!t)return null;let V=t.attributes||{},r=K(H,e),L=!f(t),i=Object.prototype.hasOwnProperty.call(V,"heating_power_request"),o=i?Number(V.heating_power_request):null,n=L?i?o>0:V.hvac_action==="heating":!1,M=C?.show_batteries===!1?[]:B8(H,r),s=C?.show_openings===!1?[]:z8(H,r,C,e);return{entityId:e,area:r,name:C?.rooms?.[e]?.name||P8(H,e,r),available:L,mode:t.state,action:V.hvac_action||null,preset:V.preset_mode||null,boost:V.preset_mode==="boost",current:V.current_temperature??null,target:V.temperature??null,minTemp:V.min_temp??7,maxTemp:V.max_temp??30,step:V.target_temp_step??.5,schedule:V.selected_schedule||null,request:i?o:null,heating:n,canTurnOff:(V.hvac_modes||[]).includes("off"),heads:M,openings:x1(s,C?.open_delay??D1,{pairs:C?.openings?.pairs,windows:C?.openings?.windows})}}function FH(H){let e=H.filter(C=>C.available&&C.preset&&O8.includes(C.preset)).map(C=>C.preset);return e.length?[...new Set(e)].sort((C,t)=>e.filter(V=>V===t).length-e.filter(V=>V===C).length)[0]:"schedule"}function DH(H,e){if(e?.entity)return{ids:[e.entity],picked:!0};if(e?.device){let C=R8(H,e.device);if(C.length)return{ids:C,picked:!0}}return e?.entities?.length?{ids:e.entities,picked:!0}:{ids:$8(H),picked:!1}}function F8(H,e){let{ids:C,picked:t}=DH(H,e);if(!C.length)return{ok:!1,reason:"no_entity"};let V=C.map(l=>zH(H,l,e)).filter(Boolean);if(!V.length)return{ok:!1,reason:"no_entity"};let r=e?.schedule_entity||T8(H),L=r?H?.states?.[r]:null,i=V.filter(l=>l.available),o=V.filter(l=>l.heating),n=i[0]||V[0],M=V.flatMap(l=>l.heads.map(p=>({...p,room:l.name})));return{ok:!0,single:e?.view==="room"||e?.view!=="house"&&t&&V.length===1,room:V[0],rooms:V,heating:o.length,mode:FH(V),schedule:{entityId:r,current:L&&!f(L)?L.state:null,options:L?.attributes?.options||[]},setpoint:n?.target??null,outside:BH(H,e?.sources?.outside),outsideStale:IH(H,e?.sources?.outside_connectivity),heads:M,batteryLow:M.filter(l=>l.battery!==null&&l.battery<=v5),batteryCritical:M.filter(l=>l.battery!==null&&l.battery<=x5),batterySilent:M.filter(l=>l.battery===null).length,dead:V.filter(l=>!l.available),draughty:V.filter(l=>l.heating&&l.openings.warn)}}function IH(H,e){if(!e)return!1;let C=H?.states?.[e];return C?C.state==="off":!1}function D8(H){return`
  <svg class="defs" width="0" height="0" aria-hidden="true"><defs>
    <linearGradient id="${H}-knurl" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b9bec2"/><stop offset=".3" stop-color="#eceef0"/>
      <stop offset=".6" stop-color="#c3c8cc"/><stop offset="1" stop-color="#9aa0a5"/>
    </linearGradient>
    <linearGradient id="${H}-body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f7f9fa"/>
      <stop offset="1" stop-color="#e2e6e9"/>
    </linearGradient>
    <filter id="${H}-warm" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="4"/>
    </filter>
    <filter id="${H}-soft" x="-50%" y="-40%" width="200%" height="190%">
      <feGaussianBlur stdDeviation="3"/>
    </filter>
  </defs></svg>`}function U3(H){return`
  <svg class="dev thermostat" viewBox="0 0 120 120" role="img" aria-hidden="true">
    <ellipse class="shadow" cx="62" cy="106" rx="40" ry="5" filter="url(#${H}-soft)"/>
    <rect class="glow soft" x="12" y="10" width="84" height="84" rx="9" filter="url(#${H}-warm)"/>
    <rect class="shade" x="14" y="12" width="80" height="80" rx="8"/>
    <rect class="edge" x="14" y="12" width="80" height="80" rx="8"/>
    <rect class="glow soft" x="24" y="20" width="86" height="86" rx="10" filter="url(#${H}-warm)"/>
    <rect x="26" y="22" width="82" height="82" rx="9" fill="url(#${H}-body)"/>
    <rect class="edge" x="26" y="22" width="82" height="82" rx="9"/>
    <rect class="glow" x="26" y="98" width="82" height="6" rx="3"/>
    <rect class="glow" x="104" y="22" width="4" height="82" rx="2"/>
    <rect class="screen" x="46" y="42" width="42" height="42" rx="3"/>
    <text class="digit current" x="52" y="66" font-size="22">--</text>
    <text class="digit frac" x="78" y="55" font-size="10"></text>
    <text class="digit ghost target" x="52" y="80" font-size="13">--</text>
  </svg>`}function G3(H){return`
  <svg class="dev valve" viewBox="0 0 120 70" role="img" aria-hidden="true">
    <ellipse class="shadow" cx="62" cy="60" rx="38" ry="4" filter="url(#${H}-soft)"/>
    <rect x="8" y="20" width="16" height="26" rx="3" fill="url(#${H}-knurl)"/>
    <rect class="glow soft" x="20" y="10" width="86" height="46" rx="12" filter="url(#${H}-warm)"/>
    <rect x="22" y="12" width="82" height="42" rx="11" fill="url(#${H}-body)"/>
    <rect class="edge" x="22" y="12" width="82" height="42" rx="11"/>
    <rect class="glow" x="88" y="12" width="7" height="42" rx="3.5"/>
    <ellipse class="shade" cx="99" cy="33" rx="9" ry="21"/>
    <ellipse cx="99" cy="33" rx="7" ry="18" fill="#fcfdfd"/>
    <ellipse class="edge" cx="99" cy="33" rx="9" ry="21"/>
    <rect class="screen" x="40" y="20" width="26" height="17" rx="2"/>
    <text class="digit target" x="44" y="34" font-size="13">--</text>
  </svg>`}function j3(H,e){if(!H)return;H.classList.toggle("lit",!!e.heating),H.classList.toggle("dead",!e.available);let C=e.request===null?.85:.4+Math.min(100,e.request)/200;H.style.setProperty("--lit",C.toFixed(2));let t=(V,r)=>{let L=H.querySelector(V);L&&L.textContent!==r&&(L.textContent=r)};if(!e.available){t(".current","--"),t(".frac",""),t(".target","--");return}e.current!==null&&(t(".current",String(Math.floor(e.current))),t(".frac",String(Math.round(e.current%1*10)))),e.target!==null&&t(".target",String(e.target).replace(".5","\u2075"))}var I8=`
${z}

:host {
  --nh-heat: #f57c00;
  --nh-away: #6c4ec4;
  --nh-frost: #0288d1;
  --nh-idle: var(--state-icon-color, #8a9199);
}

.wrap { padding: 14px 16px 16px; gap: 12px; position: relative; }
.wrap::before {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(120% 80% at 0% 0%,
    color-mix(in srgb, var(--ap-accent) 11%, transparent), transparent 62%);
}
.wrap > * { position: relative; }

/* ---------- header ---------- */
.top { display: flex; align-items: flex-start; gap: 10px; }
.top .name { font-size: 1rem; font-weight: 650; letter-spacing: -.01em; cursor: pointer; }
.top .sub { font-size: .72rem; color: var(--ap-muted); margin-top: 1px; }
.top .spacer { flex: 1; }

/* ---------- hero ---------- */
.hero { display: grid; grid-template-columns: 92px minmax(0,1fr) auto; gap: 14px; align-items: center; }
.compact .hero { grid-template-columns: 70px minmax(0,1fr) auto; }
@container (max-width: 340px) { .hero { grid-template-columns: minmax(0,1fr) auto; } .hero .art { display: none; } }
.mode-name { font-size: .68rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--ap-accent); }
.state { font-size: 1.02rem; font-weight: 600; line-height: 1.25; margin-top: 2px; letter-spacing: -.01em; }
.state-sub { font-size: .76rem; color: var(--ap-muted); margin-top: 2px; }
.outside { text-align: right; }
.outside .cap { margin-bottom: 2px; }
.big {
  white-space: nowrap; font-size: 2.5rem; font-weight: 600; letter-spacing: -.04em;
  line-height: .9; font-variant-numeric: tabular-nums; color: var(--ap-text);
}
.big small { font-size: .95rem; font-weight: 600; color: var(--ap-muted); letter-spacing: 0; }
.big.muted { color: var(--ap-muted); }

/* ---------- segmented house mode ---------- */
.seg {
  display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 2px;
  background: color-mix(in srgb, var(--ap-text) 6%, transparent); border-radius: 13px; padding: 3px;
}
.seg button {
  border: 0; background: transparent; cursor: pointer; color: var(--ap-muted); font: inherit;
  font-size: .68rem; font-weight: 600; display: grid; justify-items: center; gap: 2px;
  padding: 7px 2px 6px; border-radius: 10px; transition: background .18s, color .18s, box-shadow .18s;
}
.seg .icon { width: 18px; height: 18px; }
.seg button:hover { color: var(--ap-text); }
.seg button[aria-pressed="true"] {
  background: var(--card-background-color, #fff); color: var(--ap-accent);
  box-shadow: 0 1px 3px rgba(0,0,0,.14), 0 0 0 1px color-mix(in srgb, var(--ap-accent) 22%, transparent);
}

/* ---------- chips ---------- */
.cap { font-size: .66rem; font-weight: 700; letter-spacing: .09em; text-transform: uppercase; color: var(--ap-muted); }
.cap .hint { float: right; font-weight: 500; letter-spacing: 0; text-transform: none; }
.chips { display: flex; flex-wrap: wrap; gap: 6px; }
.chip {
  display: inline-flex; align-items: center; gap: 5px; padding: 6px 11px; border-radius: 999px;
  border: 1px solid var(--ap-line); background: transparent; color: var(--ap-text);
  font: inherit; font-size: .76rem; font-weight: 500; cursor: pointer;
}
.chip .icon { width: 15px; height: 15px; color: var(--ap-muted); }
.chip:hover:not([disabled]) { border-color: var(--ap-accent); }
.chip[aria-pressed="true"] {
  background: color-mix(in srgb, var(--ap-accent) 14%, transparent);
  border-color: color-mix(in srgb, var(--ap-accent) 40%, transparent);
  color: var(--ap-accent); font-weight: 650;
}
.chip[aria-pressed="true"] .icon { color: var(--ap-accent); }
.chip[disabled] { opacity: .4; cursor: not-allowed; }
.divider { height: 1px; background: var(--ap-line); }

/* ---------- alerts ---------- */
.alert {
  display: flex; align-items: center; gap: 9px; padding: 9px 11px; border-radius: 11px;
  font-size: .79rem; line-height: 1.3;
  background: color-mix(in srgb, var(--ap-accent) 13%, transparent);
}
.alert .icon { width: 17px; height: 17px; flex: 0 0 auto; color: var(--ap-accent); }
.alert.quiet { background: color-mix(in srgb, var(--ap-text) 7%, transparent); }
.alert.quiet .icon { color: var(--ap-muted); }
.alert.warn { background: color-mix(in srgb, var(--nh-heat) 15%, transparent); }
.alert.warn .icon { color: var(--nh-heat); }

/* ---------- rooms ---------- */
.rooms { display: grid; gap: 6px; }
.room { border-radius: 13px; --ap-accent: var(--row-accent); }
.room.open { background: color-mix(in srgb, var(--row-accent) 8%, transparent); }
.rhead {
  display: grid; grid-template-columns: 52px minmax(0,1fr) auto 16px; gap: 10px; align-items: center;
  width: 100%; padding: 7px 10px 7px 6px; border: 0; background: transparent; cursor: pointer;
  border-radius: 13px; font: inherit; color: var(--ap-text); text-align: left;
}
.rhead:hover { background: color-mix(in srgb, var(--ap-text) 4%, transparent); }
.room.open .rhead:hover { background: transparent; }
.rname { display: block; font-size: .89rem; font-weight: 600; letter-spacing: -.01em; }
.rname em { font-style: normal; font-weight: 500; color: var(--ap-muted); font-size: .74rem; }
.rstate { display: block; font-size: .71rem; font-weight: 600; color: var(--row-accent); margin-top: 1px; }
.rstate em { font-style: normal; color: var(--ap-muted); font-weight: 500; }
.rtemp { text-align: right; font-size: .78rem; color: var(--ap-muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
.rtemp b { font-size: 1.02rem; color: var(--ap-text); font-weight: 650; letter-spacing: -.02em; }
.caret { width: 16px; height: 16px; color: var(--ap-muted); transition: transform .25s; }
.room.open .caret { transform: rotate(180deg); }
.room.dead .rname, .room.dead .rtemp { color: var(--ap-muted); }
.room.dead .rhead { opacity: .62; }

/* the heating request, where the device reports one */
.req { grid-column: 2 / -1; margin-top: 4px; }
.req .track { height: 5px; border-radius: 999px; background: color-mix(in srgb, var(--ap-text) 10%, transparent); overflow: hidden; }
.req .track i { display: block; height: 100%; border-radius: 999px; background: var(--nh-heat); transition: width .6s ease; }

.rbody { display: none; padding: 2px 10px 11px; gap: 9px; }
.room.open .rbody { display: grid; }
/* a one-room card is nothing but the body, so it is never folded away */
.rbody.single { display: grid; padding: 10px 2px 2px; gap: 11px; }
/* the same request bar as a room row, but inline under the hero's state */
.req.single { display: flex; align-items: center; gap: 8px; margin-top: 7px; }
.req.single .track { flex: 1; }
.req.single .req-val {
  font-size: .72rem; font-weight: 650; color: var(--nh-heat);
  font-variant-numeric: tabular-nums;
}
.rrow { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.updown { display: inline-grid; grid-auto-flow: column; gap: 5px; }
.updown button {
  width: 31px; height: 29px; border-radius: 9px; cursor: pointer; padding: 0;
  border: 1px solid var(--ap-line); background: transparent; color: var(--ap-text);
  display: grid; place-items: center;
}
.updown .icon { width: 15px; height: 15px; }
.updown button:hover:not([disabled]) { border-color: var(--ap-accent); color: var(--ap-accent); }
.updown button[disabled] { opacity: .35; cursor: not-allowed; }
.rbody .big { font-size: 1.45rem; }
.rbody .big small { font-size: .72rem; }
.quiet { font-size: .76rem; color: var(--ap-muted); }

/* ---------- heads and openings ---------- */
.tags { display: flex; flex-wrap: wrap; gap: 6px; }
.tag {
  display: inline-flex; align-items: center; gap: 4px; padding: 4px 9px; border-radius: 999px;
  background: color-mix(in srgb, var(--ap-text) 6%, transparent);
  font-size: .7rem; color: var(--ap-muted);
}
.tag .icon { width: 12px; height: 12px; }
.tag b { color: var(--ap-text); font-weight: 650; }
.tag.low { background: color-mix(in srgb, var(--nh-heat) 15%, transparent); color: var(--nh-heat); }
.tag.low b { color: var(--nh-heat); }
.tag.silent b { color: var(--ap-muted); font-weight: 500; font-style: italic; }

.open-badge {
  display: inline-flex; align-items: center; gap: 4px; margin-left: 7px; padding: 1px 7px;
  border-radius: 999px; font-size: .64rem; font-weight: 700; vertical-align: 1px;
  background: color-mix(in srgb, var(--nh-heat) 18%, transparent); color: var(--nh-heat);
}
.open-badge .icon { width: 11px; height: 11px; }
.open-badge.none { background: color-mix(in srgb, var(--ap-text) 8%, transparent); color: var(--ap-muted); font-weight: 600; }

/* ---------- the devices ---------- */
.defs { position: absolute; width: 0; height: 0; }
.dev { display: block; width: 100%; height: auto; }
.art { cursor: pointer; }
.shell { fill: #fdfdfd; }
.shade { fill: #eceff1; }
.edge { fill: none; stroke: #000; stroke-opacity: .1; }
.shadow { fill: #000; opacity: .15; }
.screen { fill: #e4e7e8; }
.digit { fill: #4a5158; font-family: "DIN Alternate", "Helvetica Neue", Arial, sans-serif; font-weight: 700; }
.digit.ghost { fill: none; stroke: #8b9298; stroke-width: 1.1; }

.glow { fill: var(--nh-heat); opacity: 0; transition: opacity .5s ease; }
.lit .glow { opacity: var(--lit, .85); animation: nh-ember 5s ease-in-out infinite; }
.lit .glow.soft { opacity: calc(var(--lit, .85) * .7); }
@keyframes nh-ember {
  0%, 100% { opacity: var(--lit, .85); }
  50% { opacity: calc(var(--lit, .85) * .62); }
}
.dev.dead { opacity: .45; }
`;var Q3={language:"auto",compact:!1,animate:!0,show_art:!0,show_schedule:!0,show_openings:!0,show_batteries:!0,show_modes:null},W8=0,K3=class extends HTMLElement{static getConfigElement(){return document.createElement(b2)}static getStubConfig(){return{type:`custom:${h1}`}}constructor(){super(),this.attachShadow({mode:"open"}),this._sections={},this._signatures={},this._rows=new Map,this._open=new Set,this._built=!1,W8+=1,this._uid=`nheat${W8}`}setConfig(e){this._config={...Q3,...e||{}},this._signatures={},this._rows.clear(),this._hass&&this._render()}set hass(e){this._hass=e,this._render()}get hass(){return this._hass}connectedCallback(){this._timer=window.setInterval(()=>this._render(),6e4)}disconnectedCallback(){this._timer&&window.clearInterval(this._timer),this._timer=void 0}getCardSize(){return 5+(this._model?.rooms?.length||0)}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_build(){let e=document.createElement("style");e.textContent=I8;let C=document.createElement("ha-card"),t=document.createElement("div");t.className="wrap",t.addEventListener("click",V=>this._onClick(V)),t.insertAdjacentHTML("beforeend",D8(this._uid));for(let V of["top","hero","alerts","modes","schedule","rooms"]){let r=document.createElement("div");r.dataset.section=V,this._sections[V]=r,t.appendChild(r)}C.appendChild(t),this.shadowRoot.replaceChildren(e,C),this._wrap=t,this._built=!0}_render(){if(!this._hass||!this._config)return;this._built||this._build();let e=f5(h5(this._config,this._hass)),C=F8(this._hass,this._config);if(this._model=C,!C.ok){this._renderEmpty(C,e);return}this._emptyShown=!1,this._applyWrapClasses(C),this._section("top",this._topHtml(C,e)),this._heroSection(C,e),this._section("alerts",this._alertsHtml(C,e));let t=this._config.show_modes??!C.single;this._section("modes",t?this._segHtml(C,e):""),this._section("schedule",t?this._scheduleHtml(C,e):""),C.single?this._singleRoomSection(C,e):this._roomsSection(C,e)}_singleRoomSection(e,C){this._rows.clear();let t=this._sections.rooms,V=`<div class="divider"></div>
      <div class="rbody single">${this._roomBodyHtml(e.room,C)}</div>`;this._signatures.single!==V&&(this._signatures.single=V,t.innerHTML=V),t.hidden=!1}_renderEmpty(e,C){if(this._emptyShown!==e.reason){this._emptyShown=e.reason,this._signatures={},this._rows.clear();for(let[t,V]of Object.entries(this._sections))V.innerHTML="",V.hidden=t!=="top";this._sections.top.innerHTML=`
      <div class="empty">${d("radiator")}
        <div>${a(C(`ui.${e.reason}`))}</div>
      </div>`}}_section(e,C){this._signatures[e]!==C&&(this._signatures[e]=C,this._sections[e].innerHTML=C,this._sections[e].hidden=!C)}_applyWrapClasses(e){let C=["wrap"];this._config.compact&&C.push("compact"),this._config.animate||C.push("no-animation"),this._hass.themes?.darkMode&&C.push("dark");let t=C.join(" ");this._wrap.className!==t&&(this._wrap.className=t);let V=(I1.find(r=>r.key===e.mode)||I1[0]).colour;this._wrap.style.getPropertyValue("--ap-accent")!==V&&this._wrap.style.setProperty("--ap-accent",V)}_topHtml(e,C){let t=I1.find(L=>L.key===e.mode)||I1[0],V=this._config.name||(e.single?e.room.name:C("card_name")),r=e.single?`Netatmo \xB7 ${a(W(C("ui.heads_count"),{count:e.room.heads.length}))}`:`Netatmo \xB7 ${a(W(C("ui.rooms_count"),{count:e.rooms.length}))}${e.heads.length?`, ${a(W(C("ui.heads_count"),{count:e.heads.length}))}`:""}`;return`
      <div class="top">
        <div>
          <div class="name">${a(V)}</div>
          <div class="sub">${r}</div>
        </div>
        <div class="spacer"></div>
        <span class="pill">${d(t.icon)}${a(C(`mode.${t.key}`))}</span>
      </div>`}_hasThermostat(e){return!!e?.heads.some(C=>/thermostat/i.test(C.label))}_heroSection(e,C){let t=e.single&&!this._hasThermostat(e.room);this._heroShape!==(t?"valve":"thermostat")&&(this._heroShape=t?"valve":"thermostat",this._sections.hero.innerHTML=`
        <div class="hero">
          <div class="art">${t?G3(this._uid):U3(this._uid)}</div>
          <div class="status"></div>
          <div class="outside"></div>
        </div>`,this._statusNode=this._sections.hero.querySelector(".status"),this._outsideNode=this._sections.hero.querySelector(".outside"),this._signatures.status=null,this._signatures.outside=null);let V=this._sections.hero.querySelector(".art");if(V.hidden=!this._config.show_art,this._config.show_art){let l=e.single?e.room:e.rooms.find(p=>this._hasThermostat(p))||e.rooms.find(p=>p.heating)||e.rooms[0];j3(V.querySelector(".dev"),{...l,heating:e.single?l.heating:e.heating>0,request:e.single?l.request:null})}let r=e.single?this._roomHeadline(e.room,e.mode,C):e.heating?W(C("state.heating_rooms"),{count:e.heating}):e.mode==="frost_guard"?C("state.all_off"):C("state.nothing"),L=e.mode==="schedule"?W(C("sub.schedule"),{name:e.schedule.current||"\u2013"}):W(C(`sub.${e.mode}`),{temp:h(e.setpoint,this._hass,1)}),i=e.single?e.room:null,n=!!(i?.heating&&i.request!==null)?`<div class="req single"><div class="track"><i style="width:${Math.min(100,i.request)}%"></i></div>
           <span class="req-val">${i.request} %</span></div>`:"",M=`
      <div class="mode-name">${a(C(`mode.${e.mode}`))}</div>
      <div class="state">${a(r)}</div>
      <div class="state-sub">${a(L)}</div>
      ${n}`;this._signatures.status!==M&&(this._signatures.status=M,this._statusNode.innerHTML=M);let s=e.single?this._roomReadingHtml(e.room,C):e.outside===null?"":`<div class="cap">${a(C("ui.outside"))}${e.outsideStale?`<span class="open-badge none">${a(C("ui.stale"))}</span>`:""}</div>
           <div class="big ${e.outsideStale?"muted":""}">${h(e.outside,this._hass,1)}<small> \xB0C</small></div>`;this._signatures.outside!==s&&(this._signatures.outside=s,this._outsideNode.innerHTML=s)}_roomHeadline(e,C,t){return e.available?e.heating&&e.target!==null?W(t("state.room_heating"),{temp:h(e.target,this._hass,1)}):e.target!==null?W(t("state.room_reached"),{temp:h(e.target,this._hass,1)}):this._roomState(e,C,t):t("state.room_dead")}_roomReadingHtml(e,C){let t=e.current===null?"\u2013":`${h(e.current,this._hass,1)}<small> \xB0C</small>`;return`<div class="cap">${a(C("ui.current"))}</div>
      <div class="big ${e.available?"":"muted"}">${t}</div>`}_alertsHtml(e,C){let t=[];e.mode==="frost_guard"&&t.push(["","frost_guard",W(C("alert.frost_guard"),{temp:h(e.setpoint,this._hass,1)})]);for(let V of e.draughty){let L=`alert.window_${V.openings.longest?.tilted?"tilted":"open"}${e.single?"_here":""}`;t.push(["warn","window_open",W(C(L),{room:V.name,duration:this._ago(V.openings.openFor,C)})])}if(!e.single)for(let V of e.dead)t.push(["quiet","battery",W(C("alert.room_dead"),{room:V.name})]);for(let V of e.batteryLow){let r=V.battery<=x5;t.push([r?"warn":"quiet","battery",W(C(r?"alert.battery_critical":"alert.battery_low"),{room:V.room,head:V.label,value:V.battery})])}return e.batterySilent&&t.push(["quiet","battery",W(C("alert.battery_silent"),{count:e.batterySilent})]),t.length?t.map(([V,r,L])=>`<div class="alert ${V}">${d(r)}<span>${a(L)}</span></div>`).join(""):""}_ago(e,C){return t1(e,C("ui.minute_short"),C("ui.hour_short"))}_segHtml(e,C){return`<div class="seg">${I1.map(V=>`
      <button type="button" data-action="mode" data-value="${V.key}"
        aria-pressed="${V.key===e.mode}">
        ${d(V.icon)}<span>${a(C(`mode.${V.key}`))}</span>
      </button>`).join("")}</div>`}_scheduleHtml(e,C){if(!this._config.show_schedule||e.mode!=="schedule"||!e.schedule.options.length)return"";let t=e.schedule.options.map(V=>`
        <button type="button" class="chip" data-action="schedule" data-value="${a(V)}"
          aria-pressed="${V===e.schedule.current}">${a(V)}</button>`).join("");return`
      <div>
        <div class="cap" style="margin-bottom:6px">${a(C("ui.schedule"))}</div>
        <div class="chips">${t}</div>
      </div>`}_roomsSection(e,C){let t=this._sections.rooms;t.querySelector(".rooms")||(t.innerHTML=`
        <div class="divider"></div>
        <div class="cap">${a(C("ui.rooms"))}<span class="hint">${a(C("ui.tap_hint"))}</span></div>
        <div class="rooms"></div>`,this._roomsNode=t.querySelector(".rooms"),this._rows.clear()),t.hidden=!1;let V=new Set;for(let r of e.rooms){V.add(r.entityId);let L=this._rows.get(r.entityId);if(!L){let A=document.createElement("div");A.className="room",A.innerHTML=`
          <button class="rhead" type="button" data-action="toggle-row" data-room="${a(r.entityId)}">
            <div class="art">${r.heads.some(u=>/thermostat/.test(u.label))?U3(this._uid):G3(this._uid)}</div>
            <span><span class="rname"></span><span class="rstate"></span></span>
            <span class="rtemp"></span>
            ${d("chevron","icon caret")}
            <div class="req" hidden><div class="track"><i></i></div></div>
          </button>
          <div class="rbody"></div>`,this._roomsNode.appendChild(A),L={el:A,dev:A.querySelector(".dev"),name:A.querySelector(".rname"),state:A.querySelector(".rstate"),temp:A.querySelector(".rtemp"),req:A.querySelector(".req"),bar:A.querySelector(".req i"),body:A.querySelector(".rbody"),sig:{}},this._rows.set(r.entityId,L)}let i=this._open.has(r.entityId);L.el.classList.toggle("open",i),L.el.classList.toggle("dead",!r.available),L.el.style.setProperty("--row-accent",this._roomColour(r,e.mode)),j3(L.dev,r);let o=this._openBadge(r,C),n=`${a(r.name)}${r.heads.length>1?` <em>\xB7 ${a(W(C("ui.heads_count"),{count:r.heads.length}))}</em>`:""}${o}`;L.sig.name!==n&&(L.sig.name=n,L.name.innerHTML=n);let M=`${a(this._roomState(r,e.mode,C))}${r.heating&&r.request!==null?`<em> \xB7 ${r.request} %</em>`:""}`;L.sig.state!==M&&(L.sig.state=M,L.state.innerHTML=M);let s=r.available?`${h(r.current,this._hass,1)} \xB0C \u2192 <b>${h(r.target,this._hass,1)} \xB0C</b>`:"<b>\u2013</b>";L.sig.temp!==s&&(L.sig.temp=s,L.temp.innerHTML=s);let l=r.heating&&r.request!==null;L.req.hidden=!l,l&&(L.bar.style.width=`${Math.min(100,r.request)}%`);let p=i?this._roomBodyHtml(r,C):"";L.sig.body!==p&&(L.sig.body=p,L.body.innerHTML=p)}for(let[r,L]of this._rows)V.has(r)||(L.el.remove(),this._rows.delete(r))}_roomColour(e,C){return e.available?e.heating?"var(--nh-heat)":C==="frost_guard"?"var(--nh-frost)":C==="away"?"var(--nh-away)":"var(--nh-idle)":"var(--nh-idle)"}_roomState(e,C,t){return e.available?e.boost?t("room.boost"):e.heating?t("room.heating"):t(C==="frost_guard"?"room.frost_guard":C==="away"?"room.away":"room.reached"):t("room.unavailable")}_openBadge(e,C){if(!this._config.show_openings)return"";let t=e.openings;if(t.none)return`<span class="open-badge none">${d("window_open")}${a(C("ui.no_sensor"))}</span>`;if(!t.open)return"";let V=this._openLabel(t,C);return`<span class="open-badge">${d("window_open")}${a(V)}</span>`}_openLabel(e,C){return e.open>1?W(C("ui.windows_open"),{count:e.open}):C(e.tilted?"ui.window_tilted":"ui.window_open")}_roomBodyHtml(e,C){if(!e.available)return`<div class="quiet">${a(C("ui.dead_hint"))}</div>${this._headsHtml(e,C)}`;let t=e.target===null;return`${`
      <div class="rrow">
        <div class="chips">
          <button type="button" class="chip" data-action="boost" data-room="${a(e.entityId)}"
            aria-pressed="${e.boost}">${d("boost")}${a(C("ui.boost"))}</button>
          ${e.canTurnOff?`<button type="button" class="chip" data-action="off" data-room="${a(e.entityId)}"
                 aria-pressed="${e.mode==="off"}">${d("power")}${a(C("ui.turn_off"))}</button>`:""}
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <div class="updown">
            <button type="button" data-action="temp" data-room="${a(e.entityId)}" data-dir="-1"
              ${t||e.target<=e.minTemp?"disabled":""}>${d("chevron")}</button>
            <button type="button" data-action="temp" data-room="${a(e.entityId)}" data-dir="1"
              ${t||e.target>=e.maxTemp?"disabled":""}>${d("chevron_up")}</button>
          </div>
          <div class="big">${h(e.target,this._hass,1)}<small> \xB0C</small></div>
        </div>
      </div>`}${this._openingsHtml(e,C)}${this._headsHtml(e,C)}`}_openingsHtml(e,C){if(!this._config.show_openings||e.openings.none)return"";let t=e.openings;if(!t.open)return"";let V=t.longest?.name||C("ui.window_open"),r=t.longest?.tilted?` \xB7 ${C("ui.window_tilted")}`:"";return`<div class="tags"><span class="tag low">${d("window_open")}
      ${a(V+r)}
      <b>${a(this._ago(t.openFor,C))}</b></span></div>`}_headsHtml(e,C){return!this._config.show_batteries||!e.heads.length?"":`<div class="tags">${e.heads.map(V=>{let r=V.battery===null?"silent":V.battery<=v5?"low":"",L=V.battery===null?C("ui.silent"):`${V.battery} %`,i=C(`head.${V.label}`,V.label);return`<span class="tag ${r}" data-action="more-info" data-entity="${a(V.entityId)}">
          ${d("battery")}${a(i)} <b>${a(L)}</b></span>`}).join("")}</div>`}_onClick(e){let C=e.target.closest("[data-action]");if(!C||C.hasAttribute("disabled"))return;let{action:t,room:V,value:r,dir:L,entity:i}=C.dataset,o=this._model;if(!(!o?.ok&&t!=="more-info"))switch(t){case"more-info":this._moreInfo(i);break;case"toggle-row":this._haptic("selection"),this._open.has(V)?this._open.delete(V):this._open.add(V),this._render();break;case"mode":this._haptic("medium"),this._call("set_preset_mode",{entity_id:o.rooms.map(n=>n.entityId),preset_mode:r});break;case"schedule":this._haptic("light"),o.schedule.entityId&&this._hass.callService("select","select_option",{entity_id:o.schedule.entityId,option:r});break;case"boost":{this._haptic("light");let n=o.rooms.find(M=>M.entityId===V);this._call("set_preset_mode",{entity_id:V,preset_mode:n?.boost?"schedule":"boost"});break}case"off":this._haptic("medium"),this._call("set_hvac_mode",{entity_id:V,hvac_mode:"off"});break;case"temp":this._stepTemperature(V,Number(L));break;default:break}}_stepTemperature(e,C){let t=this._model?.rooms?.find(r=>r.entityId===e);if(!t||t.target===null)return;let V=Math.min(t.maxTemp,Math.max(t.minTemp,Math.round((t.target+C*t.step)*10)/10));V!==t.target&&(this._haptic("light"),this._call("set_temperature",{entity_id:e,temperature:V}))}_call(e,C){return C.entity_id?this._hass.callService("climate",e,C):Promise.resolve()}_moreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_haptic(e){this.dispatchEvent(new CustomEvent("haptic",{detail:e,bubbles:!0,composed:!0}))}};function U8(){customElements.get(h1)||(customElements.define(h1,K3),window.customCards=window.customCards||[],window.customCards.push({type:h1,name:"Netatmo Heating Card",description:"Card for a Netatmo heating system: rooms, schedules, frost guard, battery levels and open windows.",preview:!0,documentationURL:"https://github.com/gabor-io/ha-appliance-custom-card"}),console.info(`%c ${h1} %c ${k8} `,"color:#fff;background:#f57c00;font-weight:700;border-radius:3px 0 0 3px","color:#f57c00;background:#fff3e0;font-weight:700;border-radius:0 3px 3px 0"))}var WH=D({cardName:h1,toggles:["show_art","show_schedule","show_openings","show_batteries","compact","animate"],defaults:Q3,listDevices:N8,getLanguage:h5,translator:f5,languages:W3});function G8(){customElements.get(b2)||customElements.define(b2,WH)}G8();U8();var f1="netatmo-weather-card",k2="netatmo-weather-card-editor",j8="1.36.1",K8="netatmo",g5=[{level:"excellent",max:800},{level:"good",max:1e3},{level:"fair",max:1400},{level:"poor",max:2e3},{level:"bad",max:1/0}],Q8=2e3,Y8=1e3,Y3=1400,_5=[{max:800,colour:"var(--air-excellent)"},{max:Y3,colour:"var(--air-fair)"},{max:1/0,colour:"var(--air-bad)"}],q8=30,X8=15,J8={up:"trend_up",down:"trend_down",stable:"trend_stable"},ee=20;var UH={card_name:"Id\u0151j\xE1r\xE1s-\xE1llom\xE1s",trend:{up:"emelkedik",down:"s\xFCllyed",stable:"\xE1lland\xF3"},band:{excellent:"Kiv\xE1l\xF3",good:"J\xF3",fair:"K\xF6zepes",poor:"Gyenge",bad:"Rossz"},state:{outdoor_stale:"A k\xFClt\xE9ri modul leszakadt",outdoor_dead:"A k\xFClt\xE9ri modul nem v\xE1laszol",no_outdoor:"Nincs k\xFClt\xE9ri modul"},alert:{co2_high:"{name} \xB7 kezd elhaszn\xE1l\xF3dni a leveg\u0151 ({value} ppm)",co2_bad:"{name} \xB7 szell\u0151ztess, magas a CO\u2082 ({value} ppm)",stale:"{name} \xB7 a modul leszakadt, az adat nem friss\xFCl",dead:"{name} \xB7 a modul nem v\xE1laszol",battery_low:"{name} \xB7 fogy az elem ({value} %)",battery_critical:"{name} \xB7 az elem kritikus ({value} %) \u2013 cser\xE9ld ki"},ui:{outside:"Kint",rooms:"Szob\xE1k",stale_badge:"nem friss\xFCl",dead_badge:"nem v\xE1laszol",stale_hint:"A modul leszakadt \u2013 ezek a legut\xF3bbi m\xE9rt \xE9rt\xE9kek.",dead_hint:"A modul nem k\xFCld m\xE9r\xE9st.",co2:"CO\u2082",updated:"{age} friss\xFClt",just_now:"\xE9pp most",minute_short:"perce",hour_short:"\xF3r\xE1ja",no_station:"Nem tal\xE1ltam Netatmo id\u0151j\xE1r\xE1s-\xE1llom\xE1st."},editor:{device:"K\xE9sz\xFCl\xE9k",device_auto:"Automatikus",language:"Nyelv",language_auto:"Automatikus",show_art:"K\xE9sz\xFCl\xE9krajz",show_rooms:"Szob\xE1k",show_co2:"CO\u2082 m\xE9r\u0151s\xE1v",show_alerts:"Figyelmeztet\xE9sek",compact:"Kompakt",animate:"Anim\xE1ci\xF3k"}},GH={card_name:"Weather station",trend:{up:"rising",down:"falling",stable:"steady"},band:{excellent:"Excellent",good:"Good",fair:"Fair",poor:"Poor",bad:"Bad"},state:{outdoor_stale:"The outdoor module is offline",outdoor_dead:"The outdoor module is not responding",no_outdoor:"No outdoor module"},alert:{co2_high:"{name} \xB7 the air is getting stale ({value} ppm)",co2_bad:"{name} \xB7 open a window, CO\u2082 is high ({value} ppm)",stale:"{name} \xB7 the module is offline, the reading is not updating",dead:"{name} \xB7 the module is not responding",battery_low:"{name} \xB7 battery getting low ({value} %)",battery_critical:"{name} \xB7 battery critical ({value} %) \u2013 replace it"},ui:{outside:"Outside",rooms:"Rooms",stale_badge:"not updating",dead_badge:"no answer",stale_hint:"The module is offline \u2013 these are its last readings.",dead_hint:"The module is sending no readings.",co2:"CO\u2082",updated:"updated {age}",just_now:"just now",minute_short:"min ago",hour_short:"h ago",no_station:"No Netatmo weather station found."},editor:{device:"Device",device_auto:"Automatic",language:"Language",language_auto:"Automatic",show_art:"Device drawing",show_rooms:"Rooms",show_co2:"CO\u2082 meter",show_alerts:"Alerts",compact:"Compact",animate:"Animations"}},Ce={hu:UH,en:GH},q3=Object.keys(Ce);function Z5(H,e){return P(H,e,q3)}function S5(H){return B(Ce,H)}function X3(H,e={}){return Object.entries(e).reduce((C,[t,V])=>C.replace(`{${t}}`,String(V)),H)}var jH={temperature:["temperature"],humidity:["humidity"],co2:["carbon_dioxide"],pressure:["atmospheric_pressure","pressure"],noise:["sound_pressure"],battery:["battery"],signal:["signal_strength"],rain:["precipitation","precipitation_intensity"],wind:["wind_speed"]};function KH(H){return Object.values(H?.entities||{})}function QH(H){return H.translation_key==="temp_trend"?"temperature":H.translation_key==="pressure_trend"?"pressure":/_(temp|temperature)_trend$/.test(H.entity_id)?"temperature":/_pressure_trend$/.test(H.entity_id)?"pressure":null}function YH(H,e){return H?.states?.[e.entity_id]?.attributes?.device_class||e.original_device_class||null}function qH(H){let e=new Map,C=t=>(e.has(t)||e.set(t,{sensors:{},trend:{},reachable:null}),e.get(t));for(let t of KH(H)){if(t.platform!==K8||!t.device_id)continue;let V=YH(H,t);if(t.entity_id.startsWith("binary_sensor.")){V==="connectivity"&&(C(t.device_id).reachable=t.entity_id);continue}if(!t.entity_id.startsWith("sensor."))continue;let r=QH(t);if(r){C(t.device_id).trend[r]=t.entity_id;continue}for(let[L,i]of Object.entries(jH))i.includes(V)&&(C(t.device_id).sensors[L]=t.entity_id)}return e}function XH(H,e){return/public/i.test(H?.model||"")?!0:!!(e.rain||e.wind)}function J3(H,e={}){let C=e.sources||{},t=qH(H),V=[];for(let[n,M]of t){if(!M.sensors.temperature)continue;let s=H?.devices?.[n];XH(s,M.sensors)||V.push({deviceId:n,name:s?.name_by_user||s?.name||n,model:s?.model||"",area:s?.area_id||K(H,M.sensors.temperature),...M})}let r=n=>V.find(M=>M.deviceId===n)||null,L=C.main?r(C.main):null;L||(L=V.find(n=>n.sensors.pressure)||null);let i=C.outdoor?r(C.outdoor):null;i||(i=V.find(n=>n!==L&&/outdoor/i.test(n.model))||null),i||(i=V.find(n=>n!==L&&!n.sensors.co2)||null);for(let n of V)n.label=JH(n.name,L?.name);let o=V.filter(n=>n!==i);return{main:L,outdoor:i,indoor:o,all:V}}function JH(H,e){if(!e||H===e)return H;let C=`${e} `;return H.startsWith(C)?H.slice(C.length):H}function e0(H){return J3(H).all.map(e=>({id:e.deviceId,name:e.name}))}function te(H,e){let C=e.area?H?.areas?.[e.area]:null;return C?.name?C.name:e.label||e.name}function r2(H,e){if(!e)return null;let C=H?.states?.[e];if(f(C))return null;let t=Number(C.state);return Number.isFinite(t)?t:null}function C0(H,e){if(!e)return null;let C=H?.states?.[e];return f(C)?null:C.state}function eV(H,e,C){return H?.states?.[e]?.attributes?.unit_of_measurement||C}function CV(H,e){let C=H?.states?.[e]?.last_updated||H?.states?.[e]?.last_changed;if(!C)return null;let t=(Date.now()-new Date(C).getTime())/1e3;return Number.isFinite(t)?Math.max(0,t):null}function tV(H){return H==null?null:{level:(g5.find(C=>H<C.max)||g5[g5.length-1]).level,ratio:Math.min(1,H/Q8)}}function He(H){return H==null?null:(_5.find(e=>H<e.max)||_5[_5.length-1]).colour}function t0(H,e,C){if(!e)return null;let{sensors:t,trend:V,reachable:r}=e,L=r2(H,t.temperature),i=L===null,o=C0(H,r),n=!i&&o==="off",M=r2(H,t.co2);return{kind:C,deviceId:e.deviceId,name:te(H,e),entityId:t.temperature||t.battery||null,sensors:t,live:!i&&!n,stale:n,dead:i,temperature:L,temperatureTrend:C0(H,V.temperature),humidity:r2(H,t.humidity),co2:M,band:tV(M),glow:i||n?null:He(M),noise:r2(H,t.noise),pressure:r2(H,t.pressure),pressureUnit:eV(H,t.pressure,"hPa"),pressureTrend:C0(H,V.pressure),battery:r2(H,t.battery),age:CV(H,t.temperature)}}function Ve(H,e){let C=J3(H,e);if(!C.main&&!C.outdoor&&!C.indoor.length)return{ok:!1,reason:"no_station"};let t=t0(H,C.main,"main"),V=t0(H,C.outdoor,"outdoor"),r=C.indoor.map(s=>t0(H,s,s===C.main?"main":"module")).filter(Boolean),L=t?.pressure??null,o=r.filter(s=>s.live).reduce((s,l)=>l.co2!==null&&l.co2>s?l.co2:s,0),n=[];for(let s of r){if(s.dead){n.push({kind:"quiet",icon:"offline",key:"alert.dead",values:{name:s.name}});continue}if(s.stale){n.push({kind:"",icon:"offline",key:"alert.stale",values:{name:s.name}});continue}s.co2!==null&&s.co2>=Y3?n.push({kind:"error",icon:"alert",key:"alert.co2_bad",values:{name:s.name,value:s.co2}}):s.co2!==null&&s.co2>=Y8&&n.push({kind:"",icon:"alert",key:"alert.co2_high",values:{name:s.name,value:s.co2}})}V?.dead?n.push({kind:"quiet",icon:"offline",key:"alert.dead",values:{name:V.name}}):V?.stale&&n.push({kind:"",icon:"offline",key:"alert.stale",values:{name:V.name}});for(let s of[...r,V].filter(Boolean))s.battery!==null&&(s.battery<=X8?n.push({kind:"error",icon:"battery",key:"alert.battery_critical",values:{name:s.name,value:s.battery}}):s.battery<=q8&&n.push({kind:"quiet",icon:"battery",key:"alert.battery_low",values:{name:s.name,value:s.battery}}));let M=[t,V,...r].filter(s=>s?.live&&s.age!==null).map(s=>s.age);return{ok:!0,main:t,outdoor:V,indoor:r,pressure:L,pressureUnit:t?.pressureUnit||"hPa",pressureTrend:t?.pressureTrend??null,worstCo2:o||null,heroGlow:He(o||null),alerts:n,age:M.length?Math.min(...M):null,quietFor:M.length&&Math.min(...M)>ee*60}}function re(H){return`
  <svg class="defs" width="0" height="0" aria-hidden="true">
    <defs>
      <linearGradient id="${H}-alu" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#b4b9bc"/>
        <stop offset=".18" stop-color="#dfe3e5"/>
        <stop offset=".42" stop-color="#f4f6f7"/>
        <stop offset=".72" stop-color="#dde1e4"/>
        <stop offset="1" stop-color="#aeb3b7"/>
      </linearGradient>
      <filter id="${H}-soft" x="-60%" y="-20%" width="220%" height="170%">
        <feGaussianBlur stdDeviation="3"/>
      </filter>
    </defs>
  </svg>`}function H0(H,{tall:e=!1,notch:C=!1}={}){let t=e?196:138,V=16,r=e?162:104,L=52,i=(100-L)/2,o=V+r*.22,n=r*.56,M=16,s=V+r-M;return`
  <svg class="dev" viewBox="0 0 100 ${t}" role="img" aria-hidden="true">
    <ellipse class="shadow" cx="50" cy="${V+r+6}" rx="30" ry="5" filter="url(#${H}-soft)"/>
    <rect class="shell" x="${i}" y="${V}" width="${L}" height="${r}" rx="3"
      fill="url(#${H}-alu)"/>
    <rect class="base" x="${i}" y="${s}" width="${L}" height="${M}" rx="3"/>
    <ellipse class="base" cx="50" cy="${V+r}" rx="${L/2}" ry="4.5"/>
    ${C?`<rect class="groove" x="48" y="${V+r-3}" width="4" height="6" rx="2"/>`:""}
    <ellipse class="cap" cx="50" cy="${V}" rx="${L/2}" ry="6"/>
    <ellipse class="cap-inner" cx="50" cy="${V+.6}" rx="${L/2-7}" ry="3.6"/>
    <rect class="groove" x="48.3" y="${o}" width="3.4" height="${n}" rx="1.7"/>
    <rect class="halo" x="47.2" y="${o}" width="5.6" height="${n}" rx="2.8"/>
    <rect class="lamp" x="48.3" y="${o}" width="3.4" height="${n}" rx="1.7"/>
  </svg>`}function V0(H,{glow:e=null,dead:C=!1,stale:t=!1}={}){if(!H)return;H.classList.toggle("lit",!!e),H.classList.toggle("dead",!!C),H.classList.toggle("stale",!!t);let V=H.style.getPropertyValue("--glow");e&&V!==e&&H.style.setProperty("--glow",e),!e&&V&&H.style.removeProperty("--glow")}var Le=`
${z}

:host {
  /* the same five bands the ventilation card uses */
  --air-excellent: #2e9e5b;
  --air-good: #7cb342;
  --air-fair: #e8b02a;
  --air-poor: #ef7b23;
  --air-bad: #d93a2b;
  --nw-cool: #0288d1;
}

.wrap { padding: 14px 16px 16px; gap: 12px; position: relative; }
.wrap::before {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(120% 80% at 0% 0%,
    color-mix(in srgb, var(--ap-accent) 11%, transparent), transparent 62%);
}
.wrap > * { position: relative; }

/* ---------- header ---------- */
.top { display: flex; align-items: baseline; gap: 10px; }
.top .name { font-size: 1rem; font-weight: 650; letter-spacing: -.01em; cursor: pointer; }
.top .spacer { flex: 1; }
.top .age { font-size: .72rem; color: var(--ap-muted); }
.top .age.late { color: var(--air-poor); font-weight: 600; }

/* ---------- hero ---------- */
.hero { display: grid; grid-template-columns: 92px minmax(0,1fr) auto; gap: 14px; align-items: center; }
.compact .hero { grid-template-columns: 68px minmax(0,1fr) auto; }
@container (max-width: 340px) { .hero { grid-template-columns: minmax(0,1fr) auto; } .hero .art { display: none; } }
.hero .art { cursor: pointer; }
.cap { font-size: .66rem; font-weight: 700; letter-spacing: .09em; text-transform: uppercase; color: var(--ap-muted); }
.state { font-size: .96rem; font-weight: 600; line-height: 1.25; margin-top: 2px; letter-spacing: -.01em; }
.big {
  white-space: nowrap; font-size: 2.5rem; font-weight: 600; letter-spacing: -.04em;
  line-height: .9; font-variant-numeric: tabular-nums; color: var(--ap-text);
}
.big small { font-size: .95rem; font-weight: 600; color: var(--ap-muted); letter-spacing: 0; }
.big.muted { color: var(--ap-muted); }

/* ---------- facts: humidity, pressure, noise ---------- */
.facts { display: flex; flex-wrap: wrap; gap: 4px 13px; margin-top: 6px; }
/* the shared .fact is a tile; here they sit inline on one line, so the
   padding and the pill background are taken back off */
.fact {
  display: inline-flex; align-items: center; gap: 5px; padding: 0; border-radius: 0;
  background: none; font-size: .78rem; color: var(--ap-muted); font-variant-numeric: tabular-nums;
}
.fact .icon { width: 14px; height: 14px; color: var(--ap-muted); }
.fact b { color: var(--ap-text); font-weight: 600; }

/* ---------- the trend arrow ---------- */
.trend {
  display: inline-flex; align-items: center; gap: 3px;
  font-size: .74rem; color: var(--ap-muted); white-space: nowrap;
}
.trend .icon { width: 14px; height: 14px; }
.trend.up { color: var(--air-poor); }
.trend.down { color: var(--nw-cool); }

/* ---------- badges ---------- */
.tag {
  display: inline-flex; align-items: center; gap: 4px; margin-left: 7px; padding: 1px 7px;
  border-radius: 999px; font-size: .62rem; font-weight: 700; vertical-align: 1px;
  text-transform: uppercase; letter-spacing: .04em;
  background: color-mix(in srgb, var(--air-poor) 18%, transparent); color: var(--air-poor);
}
.tag.quiet {
  background: color-mix(in srgb, var(--ap-text) 8%, transparent);
  color: var(--ap-muted); text-transform: none; letter-spacing: 0; font-weight: 600;
}

/* a module that has gone quiet is a note, not a warning: it needs a new
   battery some time this week, not a window opened now */
.alert.quiet { background: color-mix(in srgb, var(--ap-text) 7%, transparent); }
.alert.quiet .icon { color: var(--ap-muted); }

/* ---------- rooms ---------- */
.divider { height: 1px; background: var(--ap-line); }
.sec-cap { font-size: .66rem; font-weight: 700; letter-spacing: .09em; text-transform: uppercase; color: var(--ap-muted); }
.rooms { display: grid; gap: 4px; }
.room {
  display: grid; grid-template-columns: 38px minmax(0,1fr); gap: 10px; align-items: center;
  width: 100%; padding: 6px 8px; border: 0; background: transparent; border-radius: 12px;
  font: inherit; color: var(--ap-text); text-align: left; cursor: pointer;
}
.room:hover { background: color-mix(in srgb, var(--ap-text) 4%, transparent); }
.rname { display: block; font-size: .88rem; font-weight: 600; letter-spacing: -.01em; }
.rline { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 12px; margin-top: 1px; }
.rtemp { font-size: 1.02rem; font-weight: 650; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.room.dead .rname, .room.dead .rtemp { color: var(--ap-muted); }
.room.dead, .room.stale { opacity: .78; }
.quiet { font-size: .73rem; color: var(--ap-muted); margin-top: 2px; }

/* ---------- the CO2 meter ---------- */
.co2 { margin-top: 5px; }
.co2 .track {
  height: 5px; border-radius: 999px; overflow: hidden;
  background: color-mix(in srgb, var(--ap-text) 10%, transparent);
}
.co2 .track i { display: block; height: 100%; border-radius: 999px; transition: width .6s ease, background-color .6s ease; }
.co2 .read { display: flex; align-items: baseline; gap: 7px; margin-top: 3px; font-size: .74rem; color: var(--ap-muted); }
.co2 .read b { color: var(--ap-text); font-weight: 650; font-variant-numeric: tabular-nums; }
.co2 .read .band { font-weight: 700; }

.fill-excellent { background: var(--air-excellent); }
.fill-good { background: var(--air-good); }
.fill-fair { background: var(--air-fair); }
.fill-poor { background: var(--air-poor); }
.fill-bad { background: var(--air-bad); }
.level-excellent { color: var(--air-excellent); }
.level-good { color: var(--air-good); }
.level-fair { color: var(--air-fair); }
.level-poor { color: var(--air-poor); }
.level-bad { color: var(--air-bad); }

/* ---------- the drawing ---------- */
.defs { position: absolute; width: 0; height: 0; }
.dev { display: block; width: 100%; height: auto; }
.shell { stroke: rgba(0,0,0,.08); stroke-width: .8; }
.base, .cap { fill: #fcfdfd; stroke: rgba(0,0,0,.07); stroke-width: .7; }
.cap-inner { fill: #eef1f2; }
.groove { fill: #aeb4b8; opacity: .55; }
.shadow { fill: #000; opacity: .16; }

.halo, .lamp { fill: var(--glow, transparent); opacity: 0; transition: opacity .5s ease; }
.dev.lit .lamp { opacity: .95; animation: nw-breathe 5.5s ease-in-out infinite; }
.dev.lit .halo { opacity: .3; filter: blur(2.6px); animation: nw-breathe 5.5s ease-in-out infinite; }
@keyframes nw-breathe {
  0%, 100% { opacity: .95; }
  50% { opacity: .62; }
}
.dev.lit .halo { animation-name: nw-breathe-halo; }
@keyframes nw-breathe-halo {
  0%, 100% { opacity: .3; }
  50% { opacity: .16; }
}
.no-animation .dev.lit .lamp, .no-animation .dev.lit .halo { animation: none; }
.dev.dead { opacity: .4; }
.dev.stale { opacity: .62; filter: saturate(.25); }
`;var L0={language:"auto",compact:!1,animate:!0,show_art:!0,show_rooms:!0,show_co2:!0,show_alerts:!0},ie=0,r0=class extends HTMLElement{static getConfigElement(){return document.createElement(k2)}static getStubConfig(){return{type:`custom:${f1}`}}constructor(){super(),this.attachShadow({mode:"open"}),this._sections={},this._signatures={},this._rows=new Map,this._built=!1,ie+=1,this._uid=`netatmo${ie}`}setConfig(e){this._config={...L0,...e||{}},this._signatures={},this._rows.clear(),this._hass&&this._render()}set hass(e){this._hass=e,this._render()}get hass(){return this._hass}getCardSize(){let e=this._model?.indoor?.length||1;return(this._config?.compact?3:4)+e}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_build(){let e=document.createElement("style");e.textContent=Le;let C=document.createElement("ha-card"),t=document.createElement("div");t.className="wrap",t.addEventListener("click",V=>this._onClick(V)),t.insertAdjacentHTML("beforeend",re(this._uid));for(let V of["top","hero","alerts","rooms"]){let r=document.createElement("div");r.dataset.section=V,this._sections[V]=r,t.appendChild(r)}C.appendChild(t),this.shadowRoot.replaceChildren(e,C),this._wrap=t,this._built=!0}_render(){if(!this._hass||!this._config)return;this._built||this._build();let e=S5(Z5(this._config,this._hass)),C=Ve(this._hass,this._config);if(this._model=C,!C.ok){this._renderEmpty(C,e);return}this._emptyShown=!1,this._applyWrapClasses(C),this._section("top",this._topHtml(C,e)),this._heroSection(C,e),this._section("alerts",this._config.show_alerts?this._alertsHtml(C,e):""),this._roomsSection(C,e)}_renderEmpty(e,C){if(this._emptyShown!==e.reason){this._emptyShown=e.reason,this._signatures={},this._rows.clear();for(let[t,V]of Object.entries(this._sections))V.innerHTML="",V.hidden=t!=="top";this._sections.top.innerHTML=`
      <div class="empty">
        ${d("gauge")}
        <div>${a(C(`ui.${e.reason}`))}</div>
      </div>`}}_section(e,C){this._signatures[e]!==C&&(this._signatures[e]=C,this._sections[e].innerHTML=C,this._sections[e].hidden=!C)}_applyWrapClasses(e){let C=["wrap"];this._config.compact&&C.push("compact"),this._config.animate||C.push("no-animation"),this._hass.themes?.darkMode&&C.push("dark");let t=C.join(" ");this._wrap.className!==t&&(this._wrap.className=t);let V=e.heroGlow||"var(--primary-color, #03a9f4)";this._wrap.style.getPropertyValue("--ap-accent")!==V&&this._wrap.style.setProperty("--ap-accent",V)}_topHtml(e,C){let t=e.age===null?"":`<span class="age ${e.quietFor?"late":""}">${a(X3(C("ui.updated"),{age:this._ago(e.age,C)}))}</span>`;return`
      <div class="top">
        <span class="name" data-action="more-info" data-entity="${a(e.main?.entityId||"")}">${a(this._config.name||C("card_name"))}</span>
        <span class="spacer"></span>
        ${t}
      </div>`}_heroSection(e,C){this._sections.hero.querySelector(".hero")||(this._sections.hero.innerHTML=`
        <div class="hero">
          <div class="art" data-action="more-info">${H0(this._uid,{tall:!0})}</div>
          <div class="status"></div>
          <div class="reading"></div>
        </div>`,this._heroNode=this._sections.hero.querySelector(".hero"),this._statusNode=this._sections.hero.querySelector(".status"),this._readingNode=this._sections.hero.querySelector(".reading"));let t=this._sections.hero.querySelector(".art");t.hidden=!this._config.show_art,this._config.show_art&&(V0(t.querySelector(".dev"),{glow:e.heroGlow,dead:!!e.main?.dead,stale:!!e.main?.stale}),t.dataset.entity=e.main?.entityId||"");let V=e.outdoor,r=V?V.dead?C("state.outdoor_dead"):V.stale?C("state.outdoor_stale"):this._trendHtml(V.temperatureTrend,C):C("state.no_outdoor"),L=[];V?.live&&V.humidity!==null&&L.push(this._fact("water_percent",`${Math.round(V.humidity)} %`)),e.pressure!==null&&L.push(this._fact("gauge",`${h(e.pressure,this._hass,1)} ${a(e.pressureUnit)}`,this._trendHtml(e.pressureTrend,C)));let i=V?.stale||V?.dead?`<span class="tag">${a(C(V.dead?"ui.dead_badge":"ui.stale_badge"))}</span>`:"",o=`
      <div class="cap">${a(C("ui.outside"))}${i}</div>
      <div class="state">${r}</div>
      ${L.length?`<div class="facts">${L.join("")}</div>`:""}`;this._signatures.status!==o&&(this._signatures.status=o,this._statusNode.innerHTML=o);let n=!V||V.dead?"\u2013":`${h(V.temperature,this._hass,1)}<small> \xB0C</small>`,M=`<div class="big ${V?.live?"":"muted"}">${n}</div>`;this._signatures.reading!==M&&(this._signatures.reading=M,this._readingNode.innerHTML=M)}_fact(e,C,t=""){return`<span class="fact">${d(e)}<b>${C}</b>${t}</span>`}_trendHtml(e,C){let t=J8[e];return t?`<span class="trend ${a(e)}">${d(t)}${a(C(`trend.${e}`))}</span>`:""}_alertsHtml(e,C){return e.alerts.length?`<div class="alerts">${e.alerts.map(V=>`<div class="alert${V.kind?` ${V.kind}`:""}">${d(V.icon)}<span>${a(X3(C(V.key),V.values))}</span></div>`).join("")}</div>`:""}_roomsSection(e,C){let t=this._sections.rooms;if(!this._config.show_rooms||!e.indoor.length){t.innerHTML="",t.hidden=!0,this._rows.clear();return}t.querySelector(".rooms")||(t.innerHTML=`
        <div class="divider"></div>
        <div class="sec-cap">${a(C("ui.rooms"))}</div>
        <div class="rooms"></div>`,this._roomsNode=t.querySelector(".rooms"),this._rows.clear()),t.hidden=!1;let V=new Set;for(let r of e.indoor){V.add(r.deviceId);let L=this._rows.get(r.deviceId);if(!L){let M=document.createElement("button");M.type="button",M.className="room",M.dataset.action="more-info",M.innerHTML=`
          <span class="art">${H0(this._uid)}</span>
          <span>
            <span class="rname"></span>
            <span class="body"></span>
          </span>`,this._roomsNode.appendChild(M),L={el:M,dev:M.querySelector(".dev"),name:M.querySelector(".rname"),body:M.querySelector(".body"),sig:{}},this._rows.set(r.deviceId,L)}L.el.dataset.entity=r.entityId||"",L.el.classList.toggle("dead",r.dead),L.el.classList.toggle("stale",r.stale),L.el.querySelector(".art").hidden=!this._config.show_art,V0(L.dev,{glow:r.glow,dead:r.dead,stale:r.stale});let i=r.dead?`<span class="tag quiet">${a(C("ui.dead_badge"))}</span>`:r.stale?`<span class="tag">${a(C("ui.stale_badge"))}</span>`:"",o=`${a(r.name)}${i}`;L.sig.name!==o&&(L.sig.name=o,L.name.innerHTML=o);let n=this._roomBodyHtml(r,C);L.sig.body!==n&&(L.sig.body=n,L.body.innerHTML=n)}for(let[r,L]of this._rows)V.has(r)||(L.el.remove(),this._rows.delete(r))}_roomBodyHtml(e,C){if(e.dead)return`<span class="rline"><span class="rtemp">\u2013</span></span>
        <div class="quiet">${a(C("ui.dead_hint"))}</div>`;let t=[];e.humidity!==null&&t.push(this._fact("water_percent",`${Math.round(e.humidity)} %`)),e.noise!==null&&t.push(this._fact("noise",`${Math.round(e.noise)} dB`));let V=`
      <span class="rline">
        <span class="rtemp">${h(e.temperature,this._hass,1)} \xB0C</span>
        ${e.stale?"":this._trendHtml(e.temperatureTrend,C)}
        ${t.join("")}
      </span>`;return e.stale?`${V}<div class="quiet">${a(C("ui.stale_hint"))}</div>`:!this._config.show_co2||!e.band?V:`${V}
      <div class="co2">
        <div class="track"><i class="fill-${e.band.level}"
          style="width:${Math.round(e.band.ratio*100)}%"></i></div>
        <div class="read">
          <span>${a(C("ui.co2"))}</span>
          <b>${e.co2} ppm</b>
          <span class="band level-${e.band.level}">${a(C(`band.${e.band.level}`))}</span>
        </div>
      </div>`}_ago(e,C){return e<90?C("ui.just_now"):t1(e,C("ui.minute_short"),C("ui.hour_short"))}_onClick(e){let C=e.target.closest("[data-action]");C&&C.dataset.action==="more-info"&&this._moreInfo(C.dataset.entity)}_moreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}};function ae(){customElements.get(f1)||(customElements.define(f1,r0),window.customCards=window.customCards||[],window.customCards.push({type:f1,name:"Netatmo Weather Card",description:"Card for a Netatmo weather station: outdoor temperature, pressure, and CO\u2082 per room, with modules that have gone quiet called out rather than shown as current.",preview:!0,documentationURL:"https://github.com/gabor-io/ha-appliance-custom-card"}),console.info(`%c ${f1} %c ${j8} `,"color:#fff;background:#0288d1;font-weight:700;border-radius:3px 0 0 3px","color:#0288d1;background:#e1f5fe;font-weight:700;border-radius:0 3px 3px 0"))}var HV=D({cardName:f1,toggles:["show_art","show_rooms","show_co2","show_alerts","compact","animate"],defaults:L0,listDevices:e0,getLanguage:Z5,translator:S5,languages:q3});function oe(){customElements.get(k2)||customElements.define(k2,HV)}oe();ae();var g1="aeno-heater-card",O2="aeno-heater-card-editor",ne="1.36.1",i0="tuya_local",Me="heater",_1={lock:"child_lock",limit:"maximum_temperature",remaining:"time_remaining",timer:"timer",unit:"temperature_unit"},L2=[{key:"off",icon:"power",colour:"var(--ae-off)"},{key:"heat",icon:"heat",colour:"var(--ae-heat)"}],se=L2.map(H=>H.key),le=[{key:"comfort",icon:"target"},{key:"manual",icon:"manual"}],de="manual",a0=.5,pe=50,ce=120,Ae=.4,o0={min:0,max:40};var VV={card_name:"Infrapanel",mode:{off:"Ki",heat:"F\u0171t\xE9s"},mode_long:{off:"Kikapcsolva",heat:"F\u0171t\xE9s"},preset:{comfort:"Smart",manual:"Folyamatos"},state:{unavailable:"A panel nem v\xE1laszol",off:"Kikapcsolva",heating_to:"F\u0171t {temp} \xB0C-ra",holding:"{temp} \xB0C-ot tart",above:"Melegebb a be\xE1ll\xEDtottn\xE1l",continuous:"Folyamatosan f\u0171t",warming_up:"Melegszik"},sub:{unavailable:"Nincs v\xE1lasz a panelr\u0151l \u2013 \xE1ram vagy h\xE1l\xF3zat",off:"Legut\xF3bbi c\xE9l: {temp} \xB0C",off_no_target:"A panel \xE1ll",reached:"El\xE9rte a h\u0151fokot, az elem nem f\u0171t",below_by:"{diff} \xB0C-kal hidegebb a szoba",above_by:"{diff} \xB0C-kal melegebb a szoba",continuous:"Folyamatos m\xF3dban az elem a be\xE1ll\xEDtott h\u0151fokt\xF3l f\xFCggetlen\xFCl megy",panel_warming:"A lap {temp} \xB0C-os, m\xE9g melegszik",panel_hot:"A lap {temp} \xB0C-os"},alert:{window_open:"{name} nyitva {duration} \u2013 a panel nyitott ablakba f\u0171t",window_tilted:"{name} buk\xF3ra van {duration} \u2013 a panel nyitott ablakba f\u0171t",continuous:"Folyamatos m\xF3d: a panel a h\u0151fok el\xE9r\xE9se ut\xE1n sem \xE1ll le",locked:"Gyerekz\xE1r \u2013 a panel gombjai nem m\u0171k\xF6dnek",timer:"Id\u0151z\xEDt\u0151: {remaining} m\xFAlva kikapcsol"},ui:{device:"AENO AGH0001S",room:"Szoba",panel:"Lap",power:"Teljes\xEDtm\xE9ny",energy:"Fogyaszt\xE1s",device_reads:"a panel szerint",limit:"Lap max.",lock:"Gyerekz\xE1r",timer:"Id\u0151z\xEDt\u0151",timer_off:"nincs",timer_cancel:"Id\u0151z\xEDt\u0151 t\xF6rl\xE9se",window:"Ablak",window_open:"nyitva",window_tilted:"buk\xF3ra",windows_open:"{count} ablak nyitva",no_window_sensor:"nincs nyit\xE1s\xE9rz\xE9kel\u0151",minute_short:"perc",hour_short:"\xF3",no_entity:"Nem tal\xE1ltam infrapanelt ebben a Home Assistantban.",many_entities:"T\xF6bb panel is van \u2013 v\xE1laszd ki, melyikr\u0151l sz\xF3ljon a k\xE1rtya.",missing_entity:"A megadott entit\xE1s nem l\xE9tezik."},editor:{device:"Eszk\xF6z",device_auto:"Automatikus",name:"N\xE9v (\xFCresen a ter\xFClet neve)",language:"Nyelv",language_auto:"Automatikus",sections:"Mit mutasson",show_art:"Panelrajz",show_readings:"M\xE9rt \xE9rt\xE9kek",show_modes:"Be/ki s\xE1v",show_presets:"F\u0171t\xE9si m\xF3d",show_setpoint:"H\u0151fok a panelen",show_extras:"Gyerekz\xE1r, lap max.",show_openings:"Nyit\xE1s\xE9rz\xE9kel\u0151k",compact:"Kompakt",animate:"Anim\xE1ci\xF3k"}},rV={card_name:"Panel heater",mode:{off:"Off",heat:"Heat"},mode_long:{off:"Off",heat:"Heating"},preset:{comfort:"Smart",manual:"Constant"},state:{unavailable:"The panel is not responding",off:"Off",heating_to:"Heating to {temp} \xB0C",holding:"Holding {temp} \xB0C",above:"Warmer than the setpoint",continuous:"Heating continuously",warming_up:"Warming up"},sub:{unavailable:"No answer from the panel - power or network",off:"Last target: {temp} \xB0C",off_no_target:"The panel is idle",reached:"At temperature, the element is off",below_by:"The room is {diff} \xB0C cooler",above_by:"The room is {diff} \xB0C warmer",continuous:"In Constant mode the element runs whatever the setpoint says",panel_warming:"The surface is at {temp} \xB0C and still warming",panel_hot:"The surface is at {temp} \xB0C"},alert:{window_open:"{name} has been open {duration} - the panel is heating it",window_tilted:"{name} has been on the latch {duration} - the panel is heating it",continuous:"Constant mode: the panel will not stop at the setpoint",locked:"Child lock - the panel buttons do nothing",timer:"Timer: switches off in {remaining}"},ui:{device:"AENO AGH0001S",room:"Room",panel:"Surface",power:"Power",energy:"Energy",device_reads:"panel reads",limit:"Element max.",lock:"Child lock",timer:"Timer",timer_off:"none",timer_cancel:"Cancel timer",window:"Window",window_open:"open",window_tilted:"on the latch",windows_open:"{count} windows open",no_window_sensor:"no opening sensor",minute_short:"min",hour_short:"h",no_entity:"No panel heater found in this Home Assistant.",many_entities:"There is more than one panel - pick the one this card is about.",missing_entity:"The configured entity does not exist."},editor:{device:"Device",device_auto:"Automatic",name:"Name (the area name when empty)",language:"Language",language_auto:"Automatic",sections:"Sections",show_art:"Panel drawing",show_readings:"Readings",show_modes:"On/off bar",show_presets:"Heating mode",show_setpoint:"Setpoint on the panel",show_extras:"Child lock, element max.",show_openings:"Opening sensors",compact:"Compact",animate:"Animations"}},me={hu:VV,en:rV},n0=Object.keys(me);function y5(H,e){return P(H,e,n0)}function b5(H){return B(me,H)}function i2(H,e={}){return Object.entries(e).reduce((C,[t,V])=>C.replace(`{${t}}`,String(V)),H)}function w5(H){return Object.values(H?.entities||{})}function ue(H,e){if(e.platform!==i0||!e.entity_id.startsWith("climate."))return!1;if(e.translation_key===Me)return!0;let C=H?.states?.[e.entity_id]?.attributes?.hvac_modes;return Array.isArray(C)&&C.length>0&&C.every(t=>t==="off"||t==="heat")}function ve(H){return w5(H).filter(e=>ue(H,e)).map(e=>e.entity_id)}function k5(H){let e=new Map;for(let C of w5(H)){if(!C.device_id||!ue(H,C))continue;let t=H.devices?.[C.device_id];if(!t)continue;let V=t.name_by_user||t.name||C.device_id,r=M0(H,t.area_id);e.set(C.device_id,r?`${r} \u2013 ${V}`:V)}return[...e.entries()].map(([C,t])=>({id:C,name:t}))}function M0(H,e){return e&&H?.areas?.[e]?.name||null}function xe(H,e){let C=e?.device?w5(H).find(V=>V.device_id===e.device&&V.entity_id.startsWith("climate."))?.entity_id:null;if(e?.entity&&(!C||H?.entities?.[e.entity]?.device_id===e.device))return e.entity;if(C)return C;let t=ve(H);return t.length===1?t[0]:null}function he(H){return ve(H).length>1}function LV(H,e){let C=H?.entities?.[e]?.device_id;if(!C)return{};let t=w5(H).filter(M=>M.device_id===C&&M.platform===i0),V={},r=M=>t.find(s=>s.translation_key===M)?.entity_id,L=t.filter(M=>M.entity_id.startsWith("sensor.")),i=M=>H.states?.[M.entity_id]?.attributes?.device_class||M.original_device_class||null,o=M=>L.find(s=>i(s)===M)?.entity_id,n=(M,s=[])=>{let l=t.filter(p=>p.entity_id.startsWith(`${M}.`)&&!s.includes(p.translation_key));return l.length===1?l[0].entity_id:void 0};return V.unit=r(_1.unit),V.lock=r(_1.lock),V.limit=r(_1.limit),V.timer=r(_1.timer),V.remaining=r(_1.remaining),V.power=o("power"),V.energy=o("energy"),V.panel=o("temperature"),V.mount=n("switch"),V.brightness=n("select",[_1.unit,_1.timer]),V}function fe(H,e,C={}){let t=LV(H,e);return{climate:e,room:C.temperature||null,humidity:C.humidity||null,panel:t.panel,power:C.power||t.power,energy:C.energy||t.energy,lock:t.lock,limit:t.limit,timer:t.timer,remaining:t.remaining,mount:t.mount,brightness:t.brightness,unit:t.unit}}function ge(H,e,C={}){let t=C.openings||{},V=t.entities||[];if(t.auto===!1&&!V.length)return[];let r=t.area||K(H,e);return t2(H,{areas:t.auto===!1?[]:[r].filter(Boolean),classes:t.classes||F1,include:V,exclude:t.ignore||[]})}function a2(H,e){if(!e)return null;let C=H?.states?.[e];if(f(C))return null;let t=Number(C.state);return Number.isFinite(t)?t:null}function iV(H,e){if(!e)return null;let C=H?.states?.[e];return f(C)?null:C.state}function _e(H,e,C=""){return H?.states?.[e]?.attributes?.unit_of_measurement||C}function aV(H,e){return H?.states?.[e]?.attributes?.friendly_name||""}function oV(H,e,C){if(e?.name)return e.name;let t=M0(H,K(H,C));if(t)return t;let V=H?.entities?.[C]?.device_id,r=V?H.devices?.[V]:null;return r?.name_by_user||r?.name||aV(H,C)||C}function nV(H){return H===null?null:Math.max(0,Math.min(1,H/ce))}function MV(H,e,C={}){let t=H?.states?.[e];if(!t)return null;let V=fe(H,e,C?.sources||{}),r=t.attributes||{},L=!f(t),i=t.state,o=L&&i!=="off",n=r.current_temperature??null,M=a2(H,V.room),s=M??n,l=r.temperature??null,p=r.preset_modes||[],A=le.filter(N=>p.includes(N.key)).map(N=>({...N,on:r.preset_mode===N.key})),u=o&&r.preset_mode===de,c=a2(H,V.power),g=a2(H,V.panel),m=o?r.hvac_action||null:L?"off":null,Z=m!==null||c!==null,y;o?m?y=m==="heating":c!==null?y=c>=pe:y=s===null||l===null?!0:s<l-a0:y=!1;let w=H?.states?.[V.limit],_=w&&!f(w)?{entityId:V.limit,value:Number(w.state),min:w.attributes?.min??60,max:w.attributes?.max??120,step:w.attributes?.step??5,unit:w.attributes?.unit_of_measurement||"\xB0C"}:null,k=H?.states?.[V.lock],E=k&&!f(k)?k.state==="locked":null,q=iV(H,V.timer),J={entityId:V.timer,set:!!q&&q!=="cancel"&&q!=="off",label:q,remaining:a2(H,V.remaining)},j=C.show_openings===!1?x1([]):x1(ge(H,e,C),C.open_delay??D1,{pairs:C.openings?.pairs,windows:C.openings?.windows});return{entityId:e,entities:V,name:oV(H,C,e),available:L,on:o,mode:i,modes:(r.hvac_modes||[]).filter(N=>se.includes(N)),action:m,heating:y,heatingKnown:Z,continuous:u,target:l,targetStep:r.target_temp_step||1,minTemp:r.min_temp??o0.min,maxTemp:r.max_temp??o0.max,unit:H?.config?.unit_system?.temperature||"\xB0C",inside:n,room:M,measured:s,external:M!==null,humidity:a2(H,V.humidity),panelTemp:g,glow:nV(g),power:c,powerUnit:_e(H,V.power,"W"),energy:a2(H,V.energy),energyUnit:_e(H,V.energy,"kWh"),presets:A,presetMode:r.preset_mode||null,locked:E,limit:_,timer:J,openings:j,draughty:o&&y&&j.warn}}function Ze(H){if(H.measured===null||H.target===null)return null;let e=H.measured-H.target;return Math.abs(e)<a0?"at":e>0?"above":"below"}function Se(H){if(!H.available)return{key:"state.unavailable"};if(!H.on)return{key:"state.off"};if(H.continuous)return{key:"state.continuous"};if(H.target===null)return{key:H.heating?"state.warming_up":"state.off"};let e=Ze(H);return H.heating&&e!=="above"?{key:"state.heating_to",temp:H.target}:e==="above"?{key:"state.above"}:{key:"state.holding",temp:H.target}}function ye(H){if(!H.available)return{key:"sub.unavailable"};if(!H.on)return H.target===null?{key:"sub.off_no_target"}:{key:"sub.off",temp:H.target};if(H.panelTemp!==null&&H.heating&&H.glow!==null&&H.glow<Ae)return{key:"sub.panel_warming",temp:Math.round(H.panelTemp)};if(!H.heating&&H.heatingKnown)return{key:"sub.reached"};let e=Ze(H);if(e===null||e==="at")return H.panelTemp!==null?{key:"sub.panel_hot",temp:Math.round(H.panelTemp)}:{key:""};let C=Math.round(Math.abs(H.measured-H.target)*10)/10;return{key:e==="above"?"sub.above_by":"sub.below_by",diff:C}}function be(H,e){let C=xe(H,e);if(!C)return{ok:!1,reason:he(H)?"many_entities":"no_entity"};if(!H?.states?.[C])return{ok:!1,reason:"missing_entity"};let t=MV(H,C,e);return t?{ok:!0,...t}:{ok:!1,reason:"missing_entity"}}var n1=[[0,[154,163,168]],[.2,[168,176,181]],[.42,[240,169,43]],[.7,[239,108,42]],[1,[216,27,27]]];function sV(H){if(H==null)return`rgb(${n1[0][1].join()})`;let e=Math.max(0,Math.min(1,H)),C=n1[0],t=n1[n1.length-1];for(let i=0;i<n1.length-1;i+=1)if(e>=n1[i][0]&&e<=n1[i+1][0]){C=n1[i],t=n1[i+1];break}let V=t[0]-C[0],r=V===0?0:(e-C[0])/V;return`rgb(${C[1].map((i,o)=>Math.round(i+(t[1][o]-i)*r)).join()})`}function we(H){return`
  <svg class="defs" width="0" height="0" aria-hidden="true">
    <defs>
      <!-- the glass: light at the top, a reflection band, a paler foot -->
      <linearGradient id="${H}-glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset=".30" stop-color="#f6f8fa"/>
        <stop offset=".345" stop-color="#dfe5ea"/>
        <stop offset=".40" stop-color="#fbfcfd"/>
        <stop offset=".78" stop-color="#eff2f5"/>
        <stop offset="1" stop-color="#e4e9ed"/>
      </linearGradient>
      <!-- the bright band that runs across the real plate -->
      <linearGradient id="${H}-sheen" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#fff" stop-opacity="0"/>
        <stop offset=".18" stop-color="#fff" stop-opacity=".95"/>
        <stop offset=".62" stop-color="#fff" stop-opacity=".75"/>
        <stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
      <filter id="${H}-wall" x="-30%" y="-40%" width="160%" height="200%">
        <feGaussianBlur stdDeviation="4"/>
      </filter>
      <filter id="${H}-glow" x="-45%" y="-70%" width="190%" height="260%">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
    </defs>
  </svg>`}function ke(H){return`
  <svg class="panel" viewBox="0 0 264 124" role="img" aria-hidden="true">
    <!-- the radiated heat, leaving the face of the plate -->
    <g class="heat">
      <rect class="halo" x="16" y="14" width="232" height="96" rx="7" filter="url(#${H}-glow)"/>
      <g class="waves" filter="url(#${H}-glow)">
        <rect class="wave w0" x="16" y="14" width="232" height="96" rx="7" fill="none"/>
        <rect class="wave w1" x="16" y="14" width="232" height="96" rx="7" fill="none"/>
        <rect class="wave w2" x="16" y="14" width="232" height="96" rx="7" fill="none"/>
      </g>
    </g>

    <!-- the wall behind: the panel stands a few centimetres off it -->
    <rect class="wall" x="22" y="22" width="220" height="92" rx="6" filter="url(#${H}-wall)"/>

    <rect class="glass" x="16" y="14" width="232" height="96" rx="6" fill="url(#${H}-glass)"/>
    <rect class="sheen" x="21" y="40" width="222" height="7" rx="3.5" fill="url(#${H}-sheen)"/>
    <rect class="sheen-soft" x="21" y="47" width="222" height="15" rx="7.5" fill="url(#${H}-sheen)" opacity=".3"/>

    <!-- The frame carries the plate's own temperature as colour. The real
         panel has an aluminium edge, so this is the part of it that is
         actually getting hot - not an indicator bolted onto the picture. -->
    <rect class="frame" x="17.3" y="15.3" width="229.4" height="93.4" rx="5.4" fill="none"/>

    <!-- The setpoint, etched into the glass, with the plate's own temperature
         beside it. The real panel has no display at all, so neither is drawn
         as a lit readout: they are the card's annotation of the thing. -->
    <text class="setpoint" x="38" y="80"><tspan class="value"></tspan
      ><tspan class="unit" dx="5" dy="-16"></tspan></text>
    <text class="surface" x="228" y="40" text-anchor="end"></text>

    <text class="brand" x="228" y="99" text-anchor="end">AENO</text>

    <!-- control box on the right edge, with its indicator -->
    <rect class="box" x="246" y="46" width="10" height="30" rx="3"/>
    <circle class="led-halo" cx="251" cy="61" r="4.6"/>
    <circle class="led" cx="251" cy="61" r="2.3"/>
  </svg>`}function Oe(H,e,C=!0){if(!H)return;let t=e.on&&e.heating;H.classList.toggle("hot",!!t),H.classList.toggle("dead",!e.available),H.classList.toggle("measured",e.glow!==null);let V=e.glow!==null?e.glow:t?.5:0;H.style.setProperty("--ae-glow",V.toFixed(2)),H.style.setProperty("--ae-frame",sV(e.glow));let r=C&&e.target!==null?String(Math.round(e.target)):"",L=H.querySelector(".setpoint .value"),i=H.querySelector(".setpoint .unit");L.textContent!==r&&(L.textContent=r);let o=r?"\xB0C":"";i.textContent!==o&&(i.textContent=o);let n=H.querySelector(".surface"),M=e.panelTemp===null?"":`${Math.round(e.panelTemp)} \xB0C`;n.textContent!==M&&(n.textContent=M)}var Ee=`
${z}

:host {
  --ae-heat: #ef6c00;
  --ae-off: var(--state-icon-color, #8a9199);
  /* how far along cold -> hot the panel surface is, 0 to 1 */
  --ae-glow: 0;
}

.wrap { padding: 14px 16px 16px; gap: 12px; position: relative; }
/* a wash of the accent, so the card reads as warm at a glance */
.wrap::before {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(120% 80% at 0% 0%,
    color-mix(in srgb, var(--ap-accent) 11%, transparent), transparent 62%);
}
.wrap > * { position: relative; }

/* ---------- header with the readings ---------- */
.top { display: flex; align-items: flex-start; gap: 10px; }
.top .name { font-size: 1rem; font-weight: 650; letter-spacing: -.01em; line-height: 1.15; cursor: pointer; }
.top .sub { font-size: .72rem; color: var(--ap-muted); margin-top: 1px; }
.top .spacer { flex: 1; }

.ind { display: flex; gap: 6px 10px; flex-wrap: wrap; justify-content: flex-end; }
.ind > span {
  display: inline-flex; align-items: center; gap: 4px; cursor: pointer;
  font-size: .74rem; color: var(--ap-muted); font-variant-numeric: tabular-nums; white-space: nowrap;
}
.ind b { color: var(--ap-text); font-weight: 600; }
.ind .icon { width: 13px; height: 13px; opacity: .75; }
.ind .raw { font-size: .68rem; }

.open-badge {
  display: inline-flex; align-items: center; gap: 3px; margin-left: 6px;
  color: var(--warning-color, #fb8c00); font-weight: 600;
}
.open-badge .icon { width: 12px; height: 12px; }
.open-badge.calm { color: var(--ap-muted); font-weight: 500; }

/* ---------- hero ---------- */
.hero { display: grid; grid-template-columns: 132px minmax(0,1fr) auto; gap: 14px; align-items: center; }
.hero.no-art { grid-template-columns: minmax(0,1fr) auto; }
.compact .hero { grid-template-columns: 104px minmax(0,1fr) auto; gap: 10px; }
/* On a narrow card the readings cannot share a line with the name without
   breaking the model number in half, so they drop to a line of their own. */
@container (max-width: 420px) {
  .top { flex-wrap: wrap; }
  .top .spacer { display: none; }
  .ind { width: 100%; justify-content: flex-start; }
}

/* A phone card in portrait is about 390px wide: too narrow for the drawing,
   the status text and the setpoint side by side, but no reason to drop the
   drawing - it stacks above the other two instead. */
@container (max-width: 420px) {
  .hero {
    grid-template-columns: minmax(0,1fr) auto;
    grid-template-areas: 'art art' 'status dial';
    gap: 10px 12px;
  }
  .hero .art { grid-area: art; width: 100%; max-width: 230px; justify-self: center; }
  .hero .status { grid-area: status; }
  .hero .dial { grid-area: dial; }
  .hero.no-art { grid-template-areas: 'status dial'; }
}

.mode-name { font-size: .68rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--ap-accent); }
.state { font-size: 1.02rem; font-weight: 600; line-height: 1.25; margin-top: 2px; letter-spacing: -.01em; }
.state-sub { font-size: .76rem; color: var(--ap-muted); margin-top: 2px; }

.dial { display: flex; align-items: center; gap: 8px; }
.dial .big {
  font-size: 2rem; font-weight: 300; letter-spacing: -.03em; line-height: 1;
  color: var(--ap-text); font-variant-numeric: tabular-nums; white-space: nowrap;
}
.compact .dial .big { font-size: 1.6rem; }
.dial .big small { font-size: .8rem; font-weight: 600; color: var(--ap-muted); margin-left: 3px; }
.updown { display: grid; gap: 4px; }
.updown button {
  width: 30px; height: 26px; border-radius: 8px; cursor: pointer; padding: 0;
  border: 1px solid var(--ap-line); background: transparent; color: var(--ap-text);
  display: inline-flex; align-items: center; justify-content: center;
  transition: border-color .2s ease, transform .1s ease;
}
.updown button .icon { width: 18px; height: 18px; }
.updown button:hover:not([disabled]) { border-color: var(--ap-accent); }
.updown button:active:not([disabled]) { transform: scale(.94); }
.updown button[disabled] { opacity: .32; cursor: not-allowed; }

/* ---------- on/off bar ---------- */
.seg {
  display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 4px;
  padding: 4px; border-radius: 14px; background: color-mix(in srgb, var(--ap-text) 6%, transparent);
}
.seg button {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 9px 6px; border-radius: 10px; cursor: pointer; min-width: 0;
  border: 0; background: transparent; color: var(--ap-muted);
  font: inherit; font-size: .78rem; font-weight: 600;
  transition: background .2s ease, color .2s ease, transform .1s ease;
}
.seg button .icon { width: 17px; height: 17px; flex: 0 0 auto; }
.seg button span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.seg button:active { transform: scale(.98); }
.seg button[aria-pressed="true"] {
  background: var(--card-background-color, #fff); color: var(--ap-accent);
  box-shadow: 0 1px 4px rgba(0,0,0,.14);
}
.dark .seg button[aria-pressed="true"] { background: color-mix(in srgb, var(--ap-text) 14%, transparent); }
.seg button.power[aria-pressed="true"] { color: var(--ae-off); }
@container (max-width: 320px) { .seg button span { display: none; } }

/* ---------- control row ---------- */
.btnrow { display: flex; flex-wrap: wrap; gap: 8px; }
.ghost {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 7px 12px; border-radius: 999px; cursor: pointer;
  border: 1px solid var(--ap-line); background: transparent; color: var(--ap-text);
  font: inherit; font-size: .78rem; font-weight: 500;
  transition: border-color .2s ease, background .2s ease, color .2s ease, transform .1s ease;
}
.ghost .icon { width: 15px; height: 15px; color: var(--ap-muted); }
.ghost:hover:not([disabled]) { border-color: var(--ap-accent); }
.ghost:active:not([disabled]) { transform: scale(.97); }
.ghost[aria-pressed="true"] {
  background: color-mix(in srgb, var(--ap-accent) 15%, transparent);
  border-color: color-mix(in srgb, var(--ap-accent) 45%, transparent);
  color: var(--ap-accent);
}
.ghost[aria-pressed="true"] .icon { color: var(--ap-accent); }
.ghost[disabled] { opacity: .4; cursor: not-allowed; }

/* the element limit, as a small stepper on the same row */
.limit {
  display: inline-flex; align-items: center; gap: 6px; padding: 4px 6px 4px 12px;
  border-radius: 999px; border: 1px solid var(--ap-line);
  font-size: .78rem; color: var(--ap-muted);
}
.limit b { color: var(--ap-text); font-weight: 600; font-variant-numeric: tabular-nums; }
.limit button {
  width: 24px; height: 24px; border-radius: 50%; cursor: pointer; padding: 0;
  border: 0; background: color-mix(in srgb, var(--ap-text) 8%, transparent); color: var(--ap-text);
  display: inline-flex; align-items: center; justify-content: center;
}
.limit button .icon { width: 15px; height: 15px; }
.limit button:active:not([disabled]) { transform: scale(.92); }
.limit button[disabled] { opacity: .32; cursor: not-allowed; }

/* ---------- the panel drawing ---------- */
.art { display: block; }
.art[hidden] { display: none; }
.panel { width: 100%; height: auto; display: block; overflow: visible; }
.panel .wall { fill: #000; opacity: .16; }
.panel .glass { stroke: rgba(0,0,0,.06); stroke-width: .6; }
.panel .box { fill: #f1f4f5; stroke: rgba(0,0,0,.14); stroke-width: .7; }
.panel .led { fill: #9aa3a8; transition: fill .5s ease; }
.panel .led-halo { fill: #5bd07a; opacity: 0; transition: opacity .5s ease; }
.panel.hot .led { fill: #5bd07a; }
.panel.hot .led-halo { opacity: .3; }
.panel .brand { font: 600 7px/1 Roboto, Arial, sans-serif; letter-spacing: 1.9px; fill: #a7aeb3; }

/* the frame carries the plate's measured temperature, 0 \xB0C grey to 120 red */
.panel .frame {
  stroke: var(--ae-frame, #9aa3a8); stroke-width: 2.6;
  transition: stroke 1.2s ease, stroke-width .6s ease;
}
/* while the element runs the frame breathes, so motion says "working" and
   colour says "hot" - a panel can be either without being the other */
.panel.hot .frame { stroke-width: 3.4; animation: ae-frame 2.4s ease-in-out infinite; }
@keyframes ae-frame { 0%, 100% { opacity: 1; } 50% { opacity: .55; } }

/* the two numbers etched into the glass */
.panel .setpoint {
  font: 300 46px/1 "DIN Alternate", "Helvetica Neue", Arial, sans-serif;
  letter-spacing: -1.5px; transition: fill 1.2s ease;
  fill: color-mix(in srgb, var(--ae-frame, #9aa3a8) 70%, #6d767c);
}
.panel .setpoint .unit {
  font: 600 14px/1 Roboto, Arial, sans-serif; letter-spacing: 0;
}
.panel .surface {
  font: 600 17px/1 Roboto, Arial, sans-serif; transition: fill 1.2s ease;
  fill: var(--ae-frame, #9aa3a8);
}

/* the radiated heat: colour and strength both follow the surface temperature */
.panel .halo { fill: var(--ae-frame, #ff9336); opacity: 0; transition: opacity 1.2s ease, fill 1.2s ease; }
.panel.hot .halo {
  opacity: calc(.12 + var(--ae-glow) * .34);
  animation: ae-breathe 2.4s ease-in-out infinite;
}
.panel .wave {
  stroke: var(--ae-frame, #ff9336); stroke-width: 5; opacity: 0;
  transform-box: view-box; transform-origin: 50% 50%;
}
.panel.hot .wave { animation: ae-radiate 2.8s ease-out infinite; }
.panel.hot .wave.w1 { animation-delay: -.93s; }
.panel.hot .wave.w2 { animation-delay: -1.86s; }
@keyframes ae-radiate {
  0% { opacity: 0; transform: scale(1); }
  22% { opacity: calc(.3 + var(--ae-glow) * .4); }
  100% { opacity: 0; transform: scale(1.2); }
}
@keyframes ae-breathe {
  0%, 100% { opacity: calc(.12 + var(--ae-glow) * .34); }
  50% { opacity: calc(.06 + var(--ae-glow) * .18); }
}
.panel.dead { opacity: .45; filter: saturate(.25); }

.dark .panel .wall { opacity: .34; }
.dark .panel .box { fill: #d9dee1; }
.dark .panel .brand { fill: #868f96; }
`;var l0={language:"auto",compact:!1,animate:!0,show_art:!0,show_readings:!0,show_modes:!0,show_presets:!0,show_setpoint:!0,show_extras:!0,show_openings:!0},$e=0,s0=class extends HTMLElement{static getConfigElement(){return document.createElement(O2)}static getStubConfig(e){let C=k5(e);return{type:`custom:${g1}`,device:C[0]?.id}}constructor(){super(),this.attachShadow({mode:"open"}),this._sections={},this._signatures={},this._built=!1,$e+=1,this._uid=`aeno${$e}`}setConfig(e){this._config={...l0,...e||{}},this._signatures={},this._hass&&this._render()}set hass(e){this._hass=e,this._render()}get hass(){return this._hass}getCardSize(){return this._config?.compact?4:5}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_build(){let e=document.createElement("style");e.textContent=Ee;let C=document.createElement("ha-card"),t=document.createElement("div");t.className="wrap",t.addEventListener("click",V=>this._onClick(V)),t.insertAdjacentHTML("beforeend",we(this._uid));for(let V of["top","hero","alerts","modes","buttons"]){let r=document.createElement("div");r.dataset.section=V,this._sections[V]=r,t.appendChild(r)}C.appendChild(t),this.shadowRoot.replaceChildren(e,C),this._wrap=t,this._built=!0}_render(){if(!this._hass||!this._config)return;this._built||this._build();let e=b5(y5(this._config,this._hass)),C=be(this._hass,this._config);if(this._model=C,!C.ok){this._renderEmpty(C,e);return}this._emptyShown=!1,this._applyWrapClasses(C),this._section("top",this._topHtml(C,e)),this._heroSection(C,e),this._section("alerts",this._alertsHtml(C,e)),this._section("modes",this._config.show_modes?this._segHtml(C,e):""),this._section("buttons",this._buttonsHtml(C,e))}_renderEmpty(e,C){if(this._emptyShown!==e.reason){this._emptyShown=e.reason,this._signatures={},this._wrap.style.setProperty("--ap-accent","var(--ae-off)");for(let[t,V]of Object.entries(this._sections))V.innerHTML="",V.hidden=t!=="top";this._sections.top.innerHTML=`
      <div class="empty">
        ${d("radiator")}
        <div>${a(C(`ui.${e.reason}`))}</div>
      </div>`}}_section(e,C){this._signatures[e]!==C&&(this._signatures[e]=C,this._sections[e].innerHTML=C,this._sections[e].hidden=!C)}_applyWrapClasses(e){let C=["wrap"];this._config.compact&&C.push("compact"),this._config.animate||C.push("no-animation"),this._hass.themes?.darkMode&&C.push("dark");let t=C.join(" ");this._wrap.className!==t&&(this._wrap.className=t);let V=(L2.find(r=>r.key===(e.on?"heat":"off"))||L2[0]).colour;this._wrap.style.getPropertyValue("--ap-accent")!==V&&this._wrap.style.setProperty("--ap-accent",V)}_topHtml(e,C){let t=e.draughty?"":this._openBadge(e,C);return`
      <div class="top">
        <div>
          <div class="name" data-action="more-info">${a(e.name)}</div>
          <div class="sub">${a(C("ui.device"))}${t}</div>
        </div>
        <div class="spacer"></div>
        <div class="ind">${this._readingsHtml(e,C)}</div>
      </div>`}_readingsHtml(e,C){if(!this._config.show_readings)return"";let t=[],V=(L,i,o,n,M,s="")=>{i!=null&&t.push(`
        <span data-action="more-info" data-entity="${a(M||"")}">
          ${d(L)}<b>${this._decimal(i,o)} ${a(n)}</b>${s}
        </span>`)},r=e.external&&e.inside!==null?`<span class="raw">${a(C("ui.device_reads"))} ${this._decimal(e.inside,0)}</span>`:"";return V("indoor",e.measured,1,e.unit,e.entities.room||e.entityId,r),V("water_percent",e.humidity,0,"%",e.entities.humidity),V("temperature",e.panelTemp,0,e.unit,e.entities.panel),V("energy",e.power,0,e.powerUnit,e.entities.power),V("counter",e.energy,1,e.energyUnit,e.entities.energy),t.join("")}_openBadge(e,C){if(!this._config.show_openings)return"";let t=e.openings;if(t.none||!t.open)return"";let V=t.open>1?i2(C("ui.windows_open"),{count:t.open}):C(t.tilted?"ui.window_tilted":"ui.window_open");return` <span class="open-badge${e.draughty?"":" calm"}">${d("window_open")}${a(V)}</span>`}_heroSection(e,C){let t=this._config.show_art;this._sections.hero.querySelector(".hero")||(this._sections.hero.innerHTML=`
        <div class="hero">
          <div class="art" data-action="more-info">${ke(this._uid)}</div>
          <div class="status"></div>
          <div class="dial"></div>
        </div>`,this._heroNode=this._sections.hero.querySelector(".hero"),this._statusNode=this._sections.hero.querySelector(".status"),this._dialNode=this._sections.hero.querySelector(".dial")),this._heroNode.classList.toggle("no-art",!t);let V=this._sections.hero.querySelector(".art");V.hidden=!t,t&&Oe(V.querySelector(".panel"),e,this._config.show_setpoint);let r=this._localise(Se(e)),L=this._localise(ye(e)),i=`
      <div class="mode-name">${a(C(`mode_long.${e.on?"heat":"off"}`))}</div>
      <div class="state">${a(i2(C(r.key),r))}</div>
      <div class="state-sub">${a(L.key?i2(C(L.key),L):"")}</div>`;this._signatures.status!==i&&(this._signatures.status=i,this._statusNode.innerHTML=i);let o=this._dialHtml(e);this._signatures.dial!==o&&(this._signatures.dial=o,this._dialNode.innerHTML=o)}_dialHtml(e){let C=e.target,t=!e.available||C===null,V=`<button type="button" data-action="temp" data-dir="1"
      ${t||C>=e.maxTemp?"disabled":""} aria-label="+">${d("chevron_up")}</button>`,r=`<button type="button" data-action="temp" data-dir="-1"
      ${t||C<=e.minTemp?"disabled":""} aria-label="\u2212">${d("chevron")}</button>`;return`${`<div class="big">${C===null?"\u2013\u2013":this._decimal(C,1)}<small> ${a(e.unit)}</small></div>`}<div class="updown">${V}${r}</div>`}_alertsHtml(e,C){let t=[];if(this._config.show_openings&&e.draughty){let r=this._ago(e.openings.openFor,C),L=e.openings.longest?.tilted;t.push(["","window_open",i2(C(L?"alert.window_tilted":"alert.window_open"),{name:e.openings.longest?.name||C("ui.window"),duration:r})])}return e.continuous&&t.push(["","manual",C("alert.continuous")]),e.on&&e.timer.set&&e.timer.remaining!==null&&t.push(["info","timer",i2(C("alert.timer"),{remaining:this._ago(e.timer.remaining*60,C)})]),e.locked&&t.push(["info","lock",C("alert.locked")]),t.length?`<div class="alerts">${t.map(([r,L,i])=>`<div class="alert${r?` ${r}`:""}">${d(L)}<span>${a(i)}</span></div>`).join("")}</div>`:""}_ago(e,C){return t1(e,C("ui.minute_short"),C("ui.hour_short"))}_decimal(e,C=1){return h(e,this._hass,C)}_localise(e){let C={...e};return typeof C.temp=="number"&&(C.temp=this._decimal(C.temp,1)),typeof C.diff=="number"&&(C.diff=this._decimal(C.diff,1)),C}_segHtml(e,C){let t=e.modes?.length?e.modes:L2.map(r=>r.key);return`<div class="seg">${L2.filter(r=>r.key==="off"||t.includes(r.key)).map(r=>{let L=e.available&&(r.key==="off"?!e.on:e.on);return`
        <button type="button" class="${r.key==="off"?"power":""}"
          data-action="mode" data-value="${r.key}" aria-pressed="${L}"
          ${e.available?"":"disabled"}>
          ${d(r.icon)}<span>${a(C(`mode.${r.key}`))}</span>
        </button>`}).join("")}</div>`}_buttonsHtml(e,C){let t=[];if(this._config.show_presets)for(let V of e.presets)t.push(`
          <button type="button" class="ghost" data-action="preset" data-value="${V.key}"
            aria-pressed="${V.on}" ${e.on?"":"disabled"}>
            ${d(V.icon)}${a(C(`preset.${V.key}`))}
          </button>`);if(this._config.show_extras&&(e.locked!==null&&t.push(`
          <button type="button" class="ghost" data-action="lock" aria-pressed="${e.locked}"
            ${e.available?"":"disabled"}>
            ${d(e.locked?"lock":"lock_open")}${a(C("ui.lock"))}
          </button>`),e.timer.set&&e.timer.entityId&&t.push(`
          <button type="button" class="ghost" data-action="timer-cancel"
            ${e.available?"":"disabled"}>
            ${d("timer")}${a(C("ui.timer_cancel"))}
          </button>`),e.limit)){let{value:V,min:r,max:L,unit:i}=e.limit;t.push(`
          <span class="limit">
            ${a(C("ui.limit"))} <b>${$(V,0)} ${a(i)}</b>
            <button type="button" data-action="limit" data-dir="-1"
              ${!e.available||V<=r?"disabled":""} aria-label="\u2212">${d("chevron")}</button>
            <button type="button" data-action="limit" data-dir="1"
              ${!e.available||V>=L?"disabled":""} aria-label="+">${d("chevron_up")}</button>
          </span>`)}return t.length?`<div class="btnrow">${t.join("")}</div>`:""}_onClick(e){let C=e.target.closest("[data-action]");if(!C||C.hasAttribute("disabled"))return;let{action:t,entity:V,value:r,dir:L}=C.dataset,i=this._model;if(!(!i?.ok&&t!=="more-info"))switch(t){case"more-info":this._moreInfo(V||i?.entityId);break;case"mode":this._haptic(r==="off"?"medium":"light"),this._climate("set_hvac_mode",{entity_id:i.entityId,hvac_mode:r});break;case"preset":this._haptic("light"),C.getAttribute("aria-pressed")!=="true"&&this._climate("set_preset_mode",{entity_id:i.entityId,preset_mode:r});break;case"timer-cancel":this._haptic("medium"),this._hass.callService("select","select_option",{entity_id:i.timer.entityId,option:"cancel"});break;case"lock":this._haptic("medium"),this._hass.callService("lock",i.locked?"unlock":"lock",{entity_id:i.entities.lock});break;case"temp":this._stepTemperature(Number(L));break;case"limit":this._stepLimit(Number(L));break;default:break}}_stepTemperature(e){let C=this._model;if(!C||C.target===null)return;let t=C.targetStep||1,V=Math.min(C.maxTemp,Math.max(C.minTemp,Math.round((C.target+e*t)*10)/10));V!==C.target&&(this._haptic("light"),this._climate("set_temperature",{entity_id:C.entityId,temperature:V}))}_stepLimit(e){let C=this._model?.limit;if(!C||!Number.isFinite(C.value))return;let t=Math.min(C.max,Math.max(C.min,C.value+e*(C.step||5)));t!==C.value&&(this._haptic("light"),this._hass.callService("number","set_value",{entity_id:C.entityId,value:t}))}_climate(e,C){return C.entity_id?this._hass.callService("climate",e,C):Promise.resolve()}_moreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_haptic(e){this.dispatchEvent(new CustomEvent("haptic",{detail:e,bubbles:!0,composed:!0}))}};function Te(){customElements.get(g1)||(customElements.define(g1,s0),window.customCards=window.customCards||[],window.customCards.push({type:g1,name:"AENO Heater Card",description:"Card for AENO infrared panel heaters behind tuya-local: the panel drawn with the setpoint etched on it, radiated heat scaled to the measured surface temperature, heating mode, child lock, element limit and window contacts.",preview:!0,documentationURL:"https://github.com/gabor-io/ha-appliance-custom-card"}),console.info(`%c ${g1} %c ${ne} `,"color:#fff;background:#ef6c00;font-weight:700;border-radius:3px 0 0 3px","color:#ef6c00;background:#fff3e0;font-weight:700;border-radius:0 3px 3px 0"))}var lV=D({cardName:g1,toggles:["show_art","show_readings","show_modes","show_presets","show_setpoint","show_extras","show_openings","compact","animate"],defaults:l0,listDevices:k5,getLanguage:y5,translator:b5,languages:n0});function Re(){customElements.get(O2)||customElements.define(O2,lV)}Re();Te();var Z1="nanoleaf-shapes-card",E2="nanoleaf-shapes-card-editor",Ne="1.36.1",O5="nanoleaf",Pe=[{key:"single_tap",icon:"gesture_tap"},{key:"double_tap",icon:"gesture_tap"},{key:"swipe_up",icon:"chevron_up"},{key:"swipe_down",icon:"chevron"},{key:"swipe_left",icon:"chevron"},{key:"swipe_right",icon:"chevron"}],Be=[1200,2700,4e3,5e3,6500],d0={beatdrop:["#ff2d95","#7b2ff7","#00e5ff"],blaze:["#7a0d00","#ff4d00","#ffb300"],"cocoa beach":["#ffd9a0","#ff8a5c","#19c6c6"],"cotton candy":["#ffc2e2","#c9b6ff","#a6e8ff"],"date night":["#4a0032","#c2185b","#ff5c8a"],"hip hop":["#ff6f00","#ff1f6b","#8e24aa"],"hot sauce":["#8b0000","#ff2a00","#ff7a00"],jungle:["#063d1e","#2e9e3e","#b5e61d"],lightscape:["#ffb3c7","#b8c6ff","#9ef0d9"],"morning sky":["#1b3a6b","#7aa8e0","#ffc7a8"],"northern lights":["#06243d","#1de9b6","#7c4dff"],"pop rocks":["#ff1744","#ffea00","#00e5ff"],prism:["#ff0000","#ffd400","#00c853","#00b0ff","#aa00ff"],starlight:["#0b1736","#cfe3ff","#ffffff"],sundown:["#ff8f00","#ff4081","#6a1b9a"],waterfall:["#003f73","#00a3e0","#b3ecff"]},ze=["#8a9199","#c3c9cf","#8a9199"],$2={flower7:[[0,0],[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]],zigzag9:[[0,0],[1,-1],[2,-1],[3,-2],[4,-2],[5,-3],[6,-3],[7,-4],[8,-4]],row5:[[0,0],[1,0],[2,0],[3,0],[4,0]]},p0=$2.flower7,Fe=2.4;var dV={card_name:"Nanoleaf",mode:{off:"Kikapcsolva",effect:"Jelenet",white:"Feh\xE9r",colour:"Sz\xEDn"},power:{off:"Ki",on:"Be"},state:{unavailable:"A panelek nem v\xE1laszolnak",off:"Kikapcsolva",effect:"{effect}",white:"{kelvin} K feh\xE9r",colour:"Fix sz\xEDn"},sub:{unavailable:"Nincs v\xE1lasz \u2013 \xE1ram vagy h\xE1l\xF3zat",off:"A panelek s\xF6t\xE9tek",brightness:"F\xE9nyer\u0151 {percent}%"},ui:{device:"Nanoleaf Shapes",brightness:"F\xE9nyer\u0151",effects:"Jelenetek",white:"Feh\xE9r",colour:"Sz\xEDn",identify:"Felvillant\xE1s",touch:"\xC9rint\xE9s",touch_never:"m\xE9g nem volt",open_colour:"Sz\xEDnv\xE1laszt\xF3",no_entity:"Nem tal\xE1ltam Nanoleaf panelt ebben a Home Assistantban.",many_entities:"T\xF6bb Nanoleaf is van \u2013 v\xE1laszd ki, melyikr\u0151l sz\xF3ljon a k\xE1rtya.",missing_entity:"A megadott entit\xE1s nem l\xE9tezik.",minute_short:"perc",hour_short:"\xF3",unknown_effect:"ismeretlen jelenet"},gesture:{single_tap:"Koppint\xE1s",double_tap:"Dupla koppint\xE1s",swipe_up:"Felfel\xE9 h\xFAz\xE1s",swipe_down:"Lefel\xE9 h\xFAz\xE1s",swipe_left:"Balra h\xFAz\xE1s",swipe_right:"Jobbra h\xFAz\xE1s"},editor:{device:"Eszk\xF6z",device_auto:"Automatikus",name:"N\xE9v",language:"Nyelv",language_auto:"Automatikus",layout:"Elrendez\xE9s",custom:"Egyedi (YAML-ben)",sections:"Mit mutasson",show_art:"Panelrajz",show_brightness:"F\xE9nyer\u0151",show_effects:"Jelenetek",show_white:"Feh\xE9r fokozatok",show_touch:"\xC9rint\xE9s",show_identify:"Felvillant\xE1s",compact:"Kompakt",animate:"Anim\xE1ci\xF3k"}},pV={card_name:"Nanoleaf",mode:{off:"Off",effect:"Scene",white:"White",colour:"Colour"},power:{off:"Off",on:"On"},state:{unavailable:"The panels are not responding",off:"Off",effect:"{effect}",white:"{kelvin} K white",colour:"Solid colour"},sub:{unavailable:"No answer - power or network",off:"The panels are dark",brightness:"Brightness {percent}%"},ui:{device:"Nanoleaf Shapes",brightness:"Brightness",effects:"Scenes",white:"White",colour:"Colour",identify:"Identify",touch:"Touch",touch_never:"nothing yet",open_colour:"Colour picker",no_entity:"No Nanoleaf found in this Home Assistant.",many_entities:"There is more than one Nanoleaf - pick the one this card is about.",missing_entity:"The configured entity does not exist.",minute_short:"min",hour_short:"h",unknown_effect:"unknown scene"},gesture:{single_tap:"Tap",double_tap:"Double tap",swipe_up:"Swipe up",swipe_down:"Swipe down",swipe_left:"Swipe left",swipe_right:"Swipe right"},editor:{device:"Device",device_auto:"Automatic",name:"Name",language:"Language",language_auto:"Automatic",layout:"Layout",custom:"Custom (in YAML)",sections:"Sections",show_art:"Panel drawing",show_brightness:"Brightness",show_effects:"Scenes",show_white:"White presets",show_touch:"Touch",show_identify:"Identify",compact:"Compact",animate:"Animations"}},De={hu:dV,en:pV},c0=Object.keys(De);function E5(H,e){return P(H,e,c0)}function $5(H){return B(De,H)}function A0(H,e={}){return Object.entries(e).reduce((C,[t,V])=>C.replace(`{${t}}`,String(V)),H)}function T5(H){return Object.values(H?.entities||{})}function Ie(H){return T5(H).filter(e=>e.platform===O5&&e.entity_id.startsWith("light.")).map(e=>e.entity_id)}function R5(H){let e=new Map;for(let C of T5(H)){if(C.platform!==O5||!C.device_id||!C.entity_id.startsWith("light."))continue;let t=H.devices?.[C.device_id];t&&e.set(C.device_id,t.name_by_user||t.name||C.device_id)}return[...e.entries()].map(([C,t])=>({id:C,name:t}))}function We(H,e){let C=e?.device?T5(H).find(V=>V.device_id===e.device&&V.entity_id.startsWith("light."))?.entity_id:null;if(e?.entity&&(!C||H?.entities?.[e.entity]?.device_id===e.device))return e.entity;if(C)return C;let t=Ie(H);return t.length===1?t[0]:null}function Ue(H){return Ie(H).length>1}function Ge(H,e){let C=H?.entities?.[e]?.device_id;if(!C)return{};let t=T5(H).filter(r=>r.device_id===C&&r.platform===O5),V=r=>t.find(L=>L.entity_id.startsWith(`${r}.`))?.entity_id;return{identify:V("button"),touch:V("event")}}function m0(H){return H?d0[String(H).trim().toLowerCase()]||ze:null}function u0(H){return!!H&&String(H).trim().toLowerCase()in d0}function je(H,e){let C=H?.states?.[e]?.attributes?.friendly_name;if(C)return C;let t=H?.entities?.[e]?.device_id,V=t?H.devices?.[t]:null;return V?.name_by_user||V?.name||""}function cV(H,e,C){let t=H?.entities?.[e]?.device_id,V=t?H.devices?.[t]:null,r=(C||"").toLowerCase();return[V?.model_id,V?.model].filter(Boolean).find(i=>!r.includes(String(i).toLowerCase()))||null}function AV(H,e){return H==null||e===null||e===void 0?null:{hue:H,saturation:e,css:`hsl(${H} ${e}% 50%)`}}function v0(H){if(H==null)return null;let e=[[1200,[255,147,41]],[2700,[255,197,143]],[4e3,[255,228,206]],[5e3,[255,244,237]],[6500,[227,238,255]]],C=Math.max(e[0][0],Math.min(e[e.length-1][0],H)),t=e[0],V=e[e.length-1];for(let o=0;o<e.length-1;o+=1)if(C>=e[o][0]&&C<=e[o+1][0]){t=e[o],V=e[o+1];break}let r=V[0]-t[0],L=r===0?0:(C-t[0])/r;return`rgb(${t[1].map((o,n)=>Math.round(o+(V[1][n]-o)*L)).join()})`}function mV(H,e){let C=e?H?.states?.[e]:null;if(!C||f(C))return null;let t=C.attributes?.event_type||null,V=Date.parse(C.state);return!t||Number.isNaN(V)?null:{entityId:e,type:t,icon:Pe.find(r=>r.key===t)?.icon||"gesture_tap",secondsAgo:Math.max(0,Math.round((Date.now()-V)/1e3))}}function Ke(H,e){let C=We(H,e);if(!C)return{ok:!1,reason:Ue(H)?"many_entities":"no_entity"};let t=H?.states?.[C];if(!t)return{ok:!1,reason:"missing_entity"};let V=Ge(H,C),r=t.attributes||{},L=!f(t),i=L&&t.state==="on",o=i&&r.effect||null,n=Array.isArray(r.effect_list)?r.effect_list:[],M=r.brightness??null,s=r.color_temp_kelvin??null,l=i&&!o&&r.color_mode==="color_temp",p=i&&!o&&!l?AV(r.hs_color?.[0],r.hs_color?.[1]):null;return{ok:!0,entityId:C,entities:{light:C,...V},name:e?.name||je(H,C)||C,model:e?.subtitle!==void 0?e.subtitle||null:cV(H,C,e?.name||je(H,C)),available:L,on:i,mode:i?o?"effect":l?"white":"colour":"off",effect:o,effects:n,palette:m0(o),knownEffect:u0(o),brightness:M,brightnessPct:M===null?null:Math.round(M/255*100),kelvin:s,kelvinMin:r.min_color_temp_kelvin??1200,kelvinMax:r.max_color_temp_kelvin??6500,kelvinCss:v0(s),hs:p,gesture:mV(H,V.touch),touchable:!!V.touch}}function Qe(H){return H.available?H.on?H.mode==="effect"?{key:"state.effect",effect:H.effect}:H.mode==="white"?{key:"state.white",kelvin:H.kelvin}:{key:"state.colour"}:{key:"state.off"}:{key:"state.unavailable"}}function Ye(H){return H.available?H.on?H.brightnessPct===null?{key:""}:{key:"sub.brightness",percent:H.brightnessPct}:{key:"sub.off"}:{key:"sub.unavailable"}}function uV([H,e]){return{x:10*1.5*H,y:10*Math.sqrt(3)*(e+H/2)}}function vV(H,e){return Array.from({length:6},(C,t)=>{let V=Math.PI/180*(60*t);return`${(H+10*Math.cos(V)).toFixed(2)},${(e+10*Math.sin(V)).toFixed(2)}`}).join(" ")}function x0(H){let e=H.map((l,p)=>{let{x:A,y:u}=uV(l);return{index:p,x:A,y:u,points:vV(A,u)}});if(!e.length)return{panels:e,viewBox:"0 0 1 1",width:1,height:1};let C=10*.8,t=10*.4,V=10*1.87,r=e.map(l=>l.x),L=e.map(l=>l.y),i=Math.min(...r)-10-C,o=Math.max(...r)+10+C,n=Math.min(...L)-10*.87-t,M=Math.max(...L.map(l=>l+10*.87),e[0].y+V)+t,s=Math.max(1,o-i+(M-n));for(let l of e)l.phase=(l.x-i+(l.y-n))/s;return{panels:e,viewBox:`${i.toFixed(2)} ${n.toFixed(2)} ${(o-i).toFixed(2)} ${(M-n).toFixed(2)}`,width:o-i,height:M-n}}function qe(H){return`
  <svg class="defs" width="0" height="0" aria-hidden="true">
    <defs>
      <filter id="${H}-bloom" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="6"/>
      </filter>
      <!-- The diffuser is a shallow dome, not a flat pane: on the wall each
           panel is brightest in the middle and falls off into its frame. A
           top-to-bottom wash makes them look like printed tiles instead. -->
      <radialGradient id="${H}-face" cx=".5" cy=".42" r=".62">
        <stop offset="0" stop-color="#fff" stop-opacity=".30"/>
        <stop offset=".45" stop-color="#fff" stop-opacity=".10"/>
        <stop offset=".78" stop-color="#000" stop-opacity=".06"/>
        <stop offset="1" stop-color="#000" stop-opacity=".26"/>
      </radialGradient>
    </defs>
  </svg>`}function Xe(H,e){let{panels:C,viewBox:t}=x0(e),V=C.map(n=>`<polygon class="glow" points="${n.points}" style="--phase:${n.phase.toFixed(3)}"/>`).join(""),r=C.map(n=>`<g class="panel" style="--phase:${n.phase.toFixed(3)}">
        <polygon class="lit" points="${n.points}"/>
        <polygon class="sheen" points="${n.points}" fill="url(#${H}-face)"/>
        <polygon class="frame" points="${n.points}"/>
      </g>`).join(""),L=C[0],i=L?L.x-10*.5:0,o=L?`<g class="lead">
        <path d="M${i.toFixed(2)} ${(L.y+10*.87).toFixed(2)}
                 c0 ${(10*.5).toFixed(2)} ${(-10*.35).toFixed(2)} ${(10*.5).toFixed(2)}
                 ${(-10*.35).toFixed(2)} ${10 .toFixed(2)}"/>
      </g>`:"";return`
  <svg class="panels" viewBox="${t}" role="img" aria-hidden="true">
    <g class="bloom" filter="url(#${H}-bloom)">${V}</g>
    ${r}
    ${o}
  </svg>`}function Je(H,e){if(!H)return;H.classList.toggle("on",!!e.on),H.classList.toggle("dead",!e.available),H.classList.toggle("scene",e.mode==="effect");let C=e.mode==="effect"?e.palette:[e.mode==="white"?e.kelvinCss:e.hs?.css].filter(Boolean),t=C&&C.length?C:["#2b2f33"];for(let r=0;r<5;r+=1)H.style.setProperty(`--nl-c${r}`,t[r%t.length]);let V=e.on&&e.brightness!==null?e.brightness/255:0;H.style.setProperty("--nl-level",e.on?Math.max(.25,V).toFixed(2):"0")}var eC=`
${z}

:host {
  --nl-frame: #15181b;
  --nl-dark: #23272b;
  /* the five palette slots the cluster cycles through */
  --nl-c0: #2b2f33; --nl-c1: #2b2f33; --nl-c2: #2b2f33; --nl-c3: #2b2f33; --nl-c4: #2b2f33;
  --nl-level: 0;
}

.wrap { padding: 14px 16px 16px; gap: 12px; position: relative; }
.wrap::before {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(120% 80% at 0% 0%,
    color-mix(in srgb, var(--ap-accent) 13%, transparent), transparent 62%);
}
.wrap > * { position: relative; }

/* ---------- header ---------- */
.top { display: flex; align-items: flex-start; gap: 10px; }
.top .name { font-size: 1rem; font-weight: 650; letter-spacing: -.01em; line-height: 1.15; cursor: pointer; }
.top .sub { font-size: .72rem; color: var(--ap-muted); margin-top: 1px; }
.top .spacer { flex: 1; }
.ind { display: flex; gap: 6px 10px; flex-wrap: wrap; justify-content: flex-end; }
.ind > span { display: inline-flex; align-items: center; gap: 4px; font-size: .74rem; color: var(--ap-muted); white-space: nowrap; }
.ind .icon { width: 13px; height: 13px; opacity: .75; }
.ind b { color: var(--ap-text); font-weight: 600; }

/* ---------- hero ---------- */
.hero { display: grid; grid-template-columns: 150px minmax(0,1fr); gap: 14px; align-items: center; }
.hero.no-art { grid-template-columns: minmax(0,1fr); }
/* a long run of panels takes the full width and the text goes underneath:
   squeezed into the side column it would be a stripe */
.hero.wide { grid-template-columns: minmax(0,1fr); gap: 10px; }
.compact .hero { grid-template-columns: 112px minmax(0,1fr); gap: 10px; }
@container (max-width: 420px) {
  .hero { grid-template-columns: minmax(0,1fr); }
  .hero .art { max-width: 230px; justify-self: center; }
}

.mode-name { font-size: .68rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--ap-accent); }
.state { font-size: 1.02rem; font-weight: 600; line-height: 1.25; margin-top: 2px; }
.state-sub { font-size: .76rem; color: var(--ap-muted); margin-top: 2px; }

/* ---------- the panels ---------- */
.art { display: block; cursor: pointer; }
.art[hidden] { display: none; }
.panels { width: 100%; height: auto; display: block; overflow: visible; }

/* The seam is the frames of two neighbouring panels meeting, and on the wall
   it is a thin dark line, not a bar: about a fifteenth of a panel's width.
   The stroke straddles the shared edge, so this is the whole visible band. */
.panels .frame { fill: none; stroke: var(--nl-frame); stroke-width: 1.3; }
.panels .lit { fill: var(--nl-dark); transition: fill 1s ease, opacity .6s ease; }
.panels .sheen { opacity: .9; pointer-events: none; }
.panels .glow { fill: var(--nl-c0); opacity: 0; transition: opacity 1s ease, fill 1s ease; }

.panels.on .lit { fill: var(--nl-c0); opacity: var(--nl-level); }
.panels.on .glow { opacity: calc(var(--nl-level) * .42); }

/* a running scene travels across the wall rather than changing it at once:
   each panel starts the same cycle a little later, by its position */
.panels.scene .lit,
.panels.scene .glow {
  animation: nl-wash 7s linear infinite;
  animation-delay: calc(var(--phase) * -7s);
}
@keyframes nl-wash {
  0%, 100% { fill: var(--nl-c0); }
  20% { fill: var(--nl-c1); }
  40% { fill: var(--nl-c2); }
  60% { fill: var(--nl-c3); }
  80% { fill: var(--nl-c4); }
}
.panels .lead path { stroke: var(--nl-frame); stroke-width: 1.3; fill: none; stroke-linecap: round; }
.panels.dead { opacity: .4; filter: saturate(.2); }

/* ---------- brightness ---------- */
.bright { display: flex; align-items: center; gap: 10px; }
.bright .icon { width: 17px; height: 17px; color: var(--ap-muted); flex: 0 0 auto; }
.bright input {
  flex: 1; min-width: 0; height: 22px; margin: 0; cursor: pointer;
  accent-color: var(--ap-accent); background: transparent;
}
.bright .val { font-size: .8rem; font-weight: 600; font-variant-numeric: tabular-nums; min-width: 42px; text-align: right; }
.bright input[disabled] { opacity: .4; cursor: not-allowed; }

/* ---------- scenes ---------- */
.scenes { display: flex; flex-wrap: wrap; gap: 7px; }
.scene-chip {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 5px 11px 5px 5px; border-radius: 999px; cursor: pointer;
  border: 1px solid var(--ap-line); background: transparent; color: var(--ap-text);
  font: inherit; font-size: .76rem; font-weight: 500;
  transition: border-color .2s ease, background .2s ease, transform .1s ease;
}
.scene-chip .swatch {
  width: 18px; height: 18px; border-radius: 50%; flex: 0 0 auto;
  box-shadow: inset 0 0 0 1px rgba(0,0,0,.18);
}
.scene-chip:hover:not([disabled]) { border-color: var(--ap-accent); }
.scene-chip:active:not([disabled]) { transform: scale(.97); }
.scene-chip[aria-pressed="true"] {
  background: color-mix(in srgb, var(--ap-accent) 16%, transparent);
  border-color: color-mix(in srgb, var(--ap-accent) 48%, transparent);
  font-weight: 650;
}
.scene-chip[disabled] { opacity: .45; cursor: not-allowed; }
/* a scene the card has no palette for says so instead of inventing colours */
.scene-chip.unknown .swatch { box-shadow: inset 0 0 0 1px rgba(127,127,127,.5); }

/* ---------- whites and the rest ---------- */
.whites { display: flex; flex-wrap: wrap; gap: 7px; align-items: center; }
.white-chip {
  width: 30px; height: 30px; border-radius: 50%; cursor: pointer; padding: 0;
  border: 1px solid var(--ap-line); font: inherit;
  transition: transform .1s ease, box-shadow .2s ease, border-color .2s ease;
}
.white-chip:hover:not([disabled]) { border-color: var(--ap-accent); }
.white-chip:active:not([disabled]) { transform: scale(.94); }
.white-chip[aria-pressed="true"] { box-shadow: 0 0 0 2px var(--ap-accent); }
.white-chip[disabled] { opacity: .4; cursor: not-allowed; }
.whites .cap { font-size: .72rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--ap-muted); margin-right: 2px; }

.btnrow { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.ghost {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 7px 12px; border-radius: 999px; cursor: pointer;
  border: 1px solid var(--ap-line); background: transparent; color: var(--ap-text);
  font: inherit; font-size: .78rem; font-weight: 500;
  transition: border-color .2s ease, transform .1s ease;
}
.ghost .icon { width: 15px; height: 15px; color: var(--ap-muted); }
.ghost:hover:not([disabled]) { border-color: var(--ap-accent); }
.ghost:active:not([disabled]) { transform: scale(.97); }
.ghost[disabled] { opacity: .4; cursor: not-allowed; }

.touch { display: inline-flex; align-items: center; gap: 6px; font-size: .76rem; color: var(--ap-muted); }
.touch .icon { width: 15px; height: 15px; }
.touch b { color: var(--ap-text); font-weight: 600; }

.seg {
  display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 4px;
  padding: 4px; border-radius: 14px; background: color-mix(in srgb, var(--ap-text) 6%, transparent);
}
.seg button {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 9px 6px; border-radius: 10px; cursor: pointer; min-width: 0;
  border: 0; background: transparent; color: var(--ap-muted);
  font: inherit; font-size: .78rem; font-weight: 600;
  transition: background .2s ease, color .2s ease, transform .1s ease;
}
.seg button .icon { width: 17px; height: 17px; flex: 0 0 auto; }
.seg button:active { transform: scale(.98); }
.seg button[aria-pressed="true"] {
  background: var(--card-background-color, #fff); color: var(--ap-accent);
  box-shadow: 0 1px 4px rgba(0,0,0,.14);
}
.dark .seg button[aria-pressed="true"] { background: color-mix(in srgb, var(--ap-text) 14%, transparent); }
`;var f0={language:"auto",compact:!1,animate:!0,show_art:!0,show_brightness:!0,show_effects:!0,show_white:!0,show_touch:!0,show_identify:!0},CC=0,h0=class extends HTMLElement{static getConfigElement(){return document.createElement(E2)}static getStubConfig(e){let C=R5(e);return{type:`custom:${Z1}`,device:C[0]?.id}}constructor(){super(),this.attachShadow({mode:"open"}),this._sections={},this._signatures={},this._built=!1,CC+=1,this._uid=`nl${CC}`}setConfig(e){this._config={...f0,...e||{}},this._signatures={},this._layoutKey=null,this._hass&&this._render()}set hass(e){this._hass=e,this._render()}get hass(){return this._hass}getCardSize(){return this._config?.compact?4:6}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}get _layout(){let e=this._config?.layout;return typeof e=="string"?$2[e]||p0:!Array.isArray(e)||!e.length?p0:e.map(C=>Array.isArray(C)?[Number(C[0]),Number(C[1])]:null).filter(C=>C&&Number.isFinite(C[0])&&Number.isFinite(C[1]))}_build(){let e=document.createElement("style");e.textContent=eC;let C=document.createElement("ha-card"),t=document.createElement("div");t.className="wrap",t.addEventListener("click",V=>this._onClick(V)),t.addEventListener("input",V=>this._onInput(V)),t.insertAdjacentHTML("beforeend",qe(this._uid));for(let V of["top","hero","bright","scenes","whites","buttons"]){let r=document.createElement("div");r.dataset.section=V,this._sections[V]=r,t.appendChild(r)}C.appendChild(t),this.shadowRoot.replaceChildren(e,C),this._wrap=t,this._built=!0}_render(){if(!this._hass||!this._config)return;this._built||this._build();let e=$5(E5(this._config,this._hass)),C=Ke(this._hass,this._config);if(this._model=C,!C.ok){this._renderEmpty(C,e);return}this._emptyShown=!1,this._applyWrapClasses(C),this._section("top",this._topHtml(C,e)),this._heroSection(C,e),this._section("bright",this._config.show_brightness?this._brightHtml(C,e):""),this._section("scenes",this._config.show_effects?this._scenesHtml(C,e):""),this._section("whites",this._config.show_white?this._whitesHtml(C,e):""),this._section("buttons",this._buttonsHtml(C,e))}_renderEmpty(e,C){if(this._emptyShown!==e.reason){this._emptyShown=e.reason,this._signatures={},this._wrap.style.setProperty("--ap-accent","var(--state-icon-color, #8a9199)");for(let[t,V]of Object.entries(this._sections))V.innerHTML="",V.hidden=t!=="top";this._sections.top.innerHTML=`
      <div class="empty">
        ${d("bulb")}
        <div>${a(C(`ui.${e.reason}`))}</div>
      </div>`}}_section(e,C){this._signatures[e]!==C&&(this._signatures[e]=C,this._sections[e].innerHTML=C,this._sections[e].hidden=!C)}_applyWrapClasses(e){let C=["wrap"];this._config.compact&&C.push("compact"),this._config.animate||C.push("no-animation"),this._hass.themes?.darkMode&&C.push("dark");let t=C.join(" ");this._wrap.className!==t&&(this._wrap.className=t);let V=e.on?e.mode==="effect"?e.palette[Math.floor(e.palette.length/2)]:e.mode==="white"?e.kelvinCss:e.hs?.css||"var(--primary-color, #03a9f4)":"var(--state-icon-color, #8a9199)";this._wrap.style.getPropertyValue("--ap-accent")!==V&&this._wrap.style.setProperty("--ap-accent",V)}_topHtml(e,C){let t=[];return e.available?(e.brightnessPct!==null&&e.on&&t.push(`<span>${d("brightness")}<b>${e.brightnessPct}%</b></span>`),this._config.show_touch&&e.gesture&&t.push(`<span>${d("touch")}<b>${a(C(`gesture.${e.gesture.type}`,e.gesture.type))}</b></span>`),this._headerHtml(e,t.join(""))):this._headerHtml(e,"")}_headerHtml(e,C){return`
      <div class="top">
        <div>
          <div class="name" data-action="more-info">${a(e.name)}</div>
          ${e.model?`<div class="sub">${a(e.model)}</div>`:""}
        </div>
        <div class="spacer"></div>
        <div class="ind">${C}</div>
      </div>`}_heroSection(e,C){let t=JSON.stringify(this._layout);t!==this._layoutKey&&(this._layoutKey=t,this._sections.hero.innerHTML=`
        <div class="hero">
          <div class="art" data-action="toggle">${Xe(this._uid,this._layout)}</div>
          <div class="status"></div>
        </div>`,this._heroNode=this._sections.hero.querySelector(".hero"),this._statusNode=this._sections.hero.querySelector(".status"),this._signatures.status=null);let V=this._config.show_art,{width:r,height:L}=x0(this._layout);this._heroNode.classList.toggle("wide",V&&r/L>=Fe),this._heroNode.classList.toggle("no-art",!V);let i=this._sections.hero.querySelector(".art");i.hidden=!V,V&&Je(i.querySelector(".panels"),e);let o=Qe(e),n=Ye(e),M=`
      <div class="mode-name">${a(C(`mode.${e.mode}`))}</div>
      <div class="state">${a(A0(C(o.key),o))}</div>
      <div class="state-sub">${a(n.key?A0(C(n.key),n):"")}</div>
      ${this._seg(e,C)}`;this._signatures.status!==M&&(this._signatures.status=M,this._statusNode.innerHTML=M)}_seg(e,C){let t=(V,r,L,i)=>`
      <button type="button" data-action="power" data-value="${V}" aria-pressed="${i}"
        ${e.available?"":"disabled"}>${d(r)}<span>${a(L)}</span></button>`;return`<div class="seg">
      ${t("off","power",C("power.off"),e.available&&!e.on)}
      ${t("on","bulb",C("power.on"),e.on)}
    </div>`}_brightHtml(e,C){let t=e.brightnessPct??0;return`
      <div class="bright">
        ${d("brightness")}
        <input type="range" min="1" max="100" step="1" value="${t}"
          data-action="brightness" aria-label="${a(C("ui.brightness"))}"
          ${e.on?"":"disabled"}>
        <span class="val">${e.on?`${t}%`:"\u2013"}</span>
      </div>`}_scenesHtml(e,C){if(!e.effects.length)return"";let t=e.effects.map(V=>{let r=m0(V),L=u0(V),i=`linear-gradient(135deg, ${r.join(", ")})`;return`
        <button type="button" class="scene-chip${L?"":" unknown"}"
          data-action="effect" data-value="${a(V)}"
          aria-pressed="${e.effect===V}" ${e.available?"":"disabled"}
          ${L?"":`title="${a(C("ui.unknown_effect"))}"`}>
          <span class="swatch" style="background:${i}"></span>${a(V)}
        </button>`}).join("");return`<div class="section">
      <div class="section-title">${a(C("ui.effects"))}</div>
      <div class="scenes">${t}</div>
    </div>`}_whitesHtml(e,C){let t=Be.filter(r=>r>=e.kelvinMin&&r<=e.kelvinMax);if(!t.length)return"";let V=t.map(r=>`
        <button type="button" class="white-chip" data-action="kelvin" data-value="${r}"
          style="background:${v0(r)}"
          aria-pressed="${e.mode==="white"&&e.kelvin===r}"
          ${e.available?"":"disabled"}
          aria-label="${r} K" title="${r} K"></button>`).join("");return`<div class="whites"><span class="cap">${a(C("ui.white"))}</span>${V}</div>`}_buttonsHtml(e,C){let t=[];if(t.push(`
      <button type="button" class="ghost" data-action="more-info" data-entity="${a(e.entityId)}">
        ${d("palette")}${a(C("ui.open_colour"))}
      </button>`),this._config.show_identify&&e.entities.identify&&t.push(`
        <button type="button" class="ghost" data-action="identify" ${e.available?"":"disabled"}>
          ${d("sparkle")}${a(C("ui.identify"))}
        </button>`),this._config.show_touch&&e.touchable){let V=e.gesture?`<b>${a(C(`gesture.${e.gesture.type}`,e.gesture.type))}</b> \xB7 ${a(t1(e.gesture.secondsAgo,C("ui.minute_short"),C("ui.hour_short")))}`:a(C("ui.touch_never"));t.push(`
        <span class="touch" data-action="more-info" data-entity="${a(e.entities.touch||"")}">
          ${d("touch")}${V}
        </span>`)}return`<div class="btnrow">${t.join("")}</div>`}_onInput(e){let C=e.target.closest('[data-action="brightness"]');if(!C||C.hasAttribute("disabled"))return;let t=Number(C.value),V=C.parentElement.querySelector(".val");V&&(V.textContent=`${t}%`),clearTimeout(this._brightTimer),this._brightTimer=setTimeout(()=>{this._haptic("light"),this._call("turn_on",{brightness:Math.round(t/100*255)})},220)}_onClick(e){let C=e.target.closest("[data-action]");if(!C||C.hasAttribute("disabled"))return;let{action:t,entity:V,value:r}=C.dataset,L=this._model;if(!(!L?.ok&&t!=="more-info"))switch(t){case"more-info":this._moreInfo(V||L?.entityId);break;case"toggle":case"power":{let i=t==="toggle"?!L.on:r==="on";this._haptic(i?"light":"medium"),this._call(i?"turn_on":"turn_off",{});break}case"effect":this._haptic("light"),this._call("turn_on",{effect:r});break;case"kelvin":this._haptic("light"),this._call("turn_on",{color_temp_kelvin:Number(r)});break;case"identify":this._haptic("medium"),this._hass.callService("button","press",{entity_id:L.entities.identify});break;default:break}}_call(e,C){let t=this._model;return t?.entityId?this._hass.callService("light",e,{entity_id:t.entityId,...C}):Promise.resolve()}_moreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_haptic(e){this.dispatchEvent(new CustomEvent("haptic",{detail:e,bubbles:!0,composed:!0}))}};function tC(){customElements.get(Z1)||(customElements.define(Z1,h0),window.customCards=window.customCards||[],window.customCards.push({type:Z1,name:"Nanoleaf Shapes Card",description:"Card for Nanoleaf Shapes: the panels drawn in their own arrangement and lit by what is running on them, scenes as colour swatches, brightness, white presets and the last touch gesture.",preview:!0,documentationURL:"https://github.com/gabor-io/ha-appliance-custom-card"}),console.info(`%c ${Z1} %c ${Ne} `,"color:#fff;background:#7c4dff;font-weight:700;border-radius:3px 0 0 3px","color:#7c4dff;background:#ede7f6;font-weight:700;border-radius:0 3px 3px 0"))}var xV=Object.keys($2).map(H=>({value:H,label:{zigzag9:"Cikcakk \xB7 9",flower7:"Vir\xE1g \xB7 7",row5:"Egy sor \xB7 5"}[H]||H})),hV=D({cardName:Z1,selects:[{key:"layout",options:xV}],toggles:["show_art","show_brightness","show_effects","show_white","show_touch","show_identify","compact","animate"],defaults:f0,listDevices:R5,getLanguage:E5,translator:$5,languages:c0});function HC(){customElements.get(E2)||customElements.define(E2,hV)}HC();tC();var S1="house-heating-card",N5="house-heating-card-editor",y1="heating-rooms-card",P5="heating-rooms-card-editor",b1="heating-schedule-card",B5="heating-schedule-card-editor",o2="1.36.1",VC={meter:"sensor.gazora_allas",manual:"input_number.gazora_kezi_allas",manual_time:"input_datetime.gazora_kezi_idopont",stale:"binary_sensor.gazadat_elavult",budget:"sensor.gazkeret_m3",used:"sensor.gazkeret_felhasznalt",left:"sensor.gazkeret_maradek",allowed:"sensor.gazkeret_megengedett_eddig",reserve:"input_number.gazkeret_tartalek",days_left:"sensor.gazkeret_hatralevo_nap",pace:"sensor.gaz_napi_utem",heating_daily:"sensor.gaz_futesi_keret_napi",hot_water_daily:"input_number.gaz_melegviz_napi",forecast:"sensor.gaz_elorejelzes_csak_gaz",balance:"sensor.gaz_elorejelzes_egyenleg",expected:"sensor.gazkeret_varhato_maradek",heating_value:"input_number.gaz_egesho",mode:"input_select.futes_mod",season_select:"input_select.klima_evszak",season_active:"sensor.klima_evszak_aktiv",source:"sensor.futes_forras",reason:"sensor.futes_forras_indoklas",boiler:"input_boolean.kazan_uzemkesz",automation:"input_boolean.futes_automatika",erv_lock:"input_boolean.szellozteto_gaz_retesz",away_heat:"input_number.futes_tavollet_cel",away_cool:"input_number.hutes_tavollet_cel",return_at:"input_datetime.futes_visszaerkezes",return_start:"sensor.futes_hazaerkezes_inditas",away_auto:"input_boolean.futes_automatikus_tavollet",schedule:"schedule.futes_komfort",segment_active:"input_text.futes_szakasz_aktiv",segment_log:"input_text.futes_szakasz_naplo",segment_prefix:"input_text.futes_szakasz_def_",segment_next:"sensor.futes_kovetkezo_elofutes",segment_next_zone:"sensor.futes_kovetkezo_elofutes_szakasz",sleep_focus:"input_text.futes_alvas_fokuszok",zone_select:"input_select.futes_zona",outside:null,outdoor_3day:null,cop:null,heat_cost:null,inefficient:null},rC={temperature:["sensor","homerseklet"],target:["sensor","cel"],override:["input_number","felulir"],override_until:["input_datetime","felulir_vege"],source:["input_select","forras"],active:["sensor","aktiv"],window:["sensor","ablak"],paused:["binary_sensor","szunetel"],preheat:["sensor",null],frost:["binary_sensor","fagyveszely"],target_number:["input_number","cel"],mode:["input_select","uzemmod"],lagging:["binary_sensor","elmarad"],suggestion:["sensor","forras_javaslat"],suggestion_reason:["sensor","forras_indoklas"],leading:["sensor","mertado"],aggregation:["input_select","aggregalas"],overshoot:["binary_sensor","tulloves_korlat"]},LC=[{key:"auto",icon:"auto"},{key:"csak_gaz",icon:"heat"},{key:"csak_klima",icon:"ac"},{key:"tavol",icon:"away"},{key:"fagyvedelem",icon:"frost_guard"},{key:"ki",icon:"power"}],iC=["tavol","fagyvedelem"],aC=[{key:"auto",icon:"auto"},{key:"futes",icon:"heat"},{key:"hutes",icon:"snowflake"}];var oC={gaz:{icon:"heat",accent:"gas"},hibrid:{icon:"manual",accent:"hybrid"},klima:{icon:"ac",accent:"ac"},hutes:{icon:"snowflake",accent:"cool"},fagyvedelem:{icon:"frost_guard",accent:"frost"},ki:{icon:"power",accent:"idle"}},nC={radiator:{icon:"radiator",accent:"gas"},klima_futes:{icon:"ac",accent:"ac"},klima_hutes:{icon:"snowflake",accent:"cool"},aeno:{icon:"reheat",accent:"gas"},nincs:{icon:"power",accent:"idle"}},MC={gaz:{icon:"heat",accent:"gas"},klima:{icon:"ac",accent:"ac"},hutes:{icon:"snowflake",accent:"cool"},aeno:{icon:"reheat",accent:"gas"},szunetel:{icon:"window_open",accent:"idle"},ki:{icon:"power",accent:"idle"}},sC={zarva:{icon:"window_closed",warn:!1},buko:{icon:"window_open",warn:!0},nyitva:{icon:"window_open",warn:!0}},lC={hideg:"cold",huvos:"cold",h\u0171v\u00F6s:"cold",kellemes:"good",meleg:"warm","tul meleg":"hot","t\xFAl meleg":"hot"},z5=["klima","gaz","hutes","aeno","hibrid"],g0=.5,_0=1.5,Z0={default:{start:-.05,stop:.15,hardStop:null},aeno:{start:-.1,stop:.1,hardStop:.3}},C1=["komfort","ejszaka"],W1=[{key:"komfort",icon:"heat",colour:"#f5b301"},{key:"komfort_plusz",icon:"heat",colour:"#f07a1a"},{key:"ejszaka",icon:"night",colour:"#3f6fd8"},{key:"eco",icon:"leaf",colour:"#3d9970"},{key:"tavol",icon:"away",colour:"#9aa0a6"},{key:"fagyvedelem",icon:"frost_guard",colour:"#7fc6e8"}],lM=W1.map(H=>H.key),S0=["#9b59b6","#16a085","#e74c3c","#2c82c9","#c0a000","#8e6e53"],F5=["ido","alszik","ebred"],T2={futes:{min:7,max:30},hutes:{min:16,max:32}},U1=["mon","tue","wed","thu","fri","sat","sun"],X=.5,w1=5,k1=30,D5={month:5,day:1},I5={month:9,day:30},y0={futes:15,hutes:8},dC=24,pC=30;var fV={house_card_name:"F\u0171t\xE9s \xE9s g\xE1zkeret",rooms_card_name:"Szob\xE1k",schedule_card_name:"F\u0171t\xE9si \xFCtemterv",mode:{auto:"Automata",csak_gaz:"Csak g\xE1z",csak_klima:"Csak kl\xEDma",tavol:"T\xE1vol",fagyvedelem:"Fagyv\xE9delem",ki:"Ki"},season:{auto:"Automata",futes:"F\u0171t\xE9s",hutes:"H\u0171t\xE9s",atmeneti:"\xC1tmeneti"},source:{auto:"Automata",gaz:"G\xE1z",hibrid:"Hibrid",klima:"Kl\xEDma",hutes:"H\u0171t\xE9s",aeno:"Infrapanel",fagyvedelem:"Fagyv\xE9delem",ki:"Ki",unknown:"Ismeretlen"},hvac:{heat:"F\u0171t\xE9s",cool:"H\u0171t\xE9s",off:"Ki",auto:"Automata",heat_cool:"F\u0171t\xE9s/h\u0171t\xE9s"},suggestion:{gaz:"G\xE1z f\u0171t",klima:"Kl\xEDma f\u0171t",hutes:"Kl\xEDma h\u0171t",aeno:"Infrapanel",szunetel:"Sz\xFCnetel",ki:"Nem f\u0171t"},active:{radiator:"Radi\xE1tor",klima_futes:"Kl\xEDma f\u0171t",klima_hutes:"Kl\xEDma h\u0171t",aeno:"Infrapanel",nincs:"Nem f\u0171t"},window:{zarva:"Z\xE1rva",buko:"Buk\xF3ban",nyitva:"Nyitva"},zone:{komfort:"Komfort",ejszaka:"\xC9jszaka",eco:"Eco",tavol:"T\xE1vol",fagyvedelem:"Fagyv\xE9delem",komfort_plusz:"Komfort plusz"},day:{mon:"H",tue:"K",wed:"Sze",thu:"Cs",fri:"P",sat:"Szo",sun:"V"},day_long:{mon:"h\xE9tf\u0151",tue:"kedd",wed:"szerda",thu:"cs\xFCt\xF6rt\xF6k",fri:"p\xE9ntek",sat:"szombat",sun:"vas\xE1rnap"},aggregation:{auto:"Automata",atlag:"\xC1tlag",auto_heat:"a leghidegebb pont",auto_cool:"a legmelegebb pont",average:"a h\xE1rom m\xE9r\u0151 \xE1tlaga"},ui:{budget:"G\xE1zkeret",used_of:"{used} / {total} m\xB3",megajoule:"{value} MJ",pace_marker:"Eddig elhaszn\xE1lhat\xF3",reserve:"Tartal\xE9k",left:"Marad\xE9k",days_left:"H\xE1tral\xE9v\u0151 nap: {days}",pace_title:"\xDCtem",pace_actual:"Mostani",pace_allowed:"F\u0171t\xE9sre engedett",pace_average:"\xC1tlagosan jut",per_day:"m\xB3/nap",pace_unknown:"m\xE9g nincs el\xE9g leolvas\xE1s",lasts:"Ezzel az \xFCtemmel a keret ~{days} napig tart",lasts_short:"Ezzel az \xFCtemmel a keret nem tart ki az id\u0151szak v\xE9g\xE9ig",forecast_title:"El\u0151rejelz\xE9s",forecast_ok:"Csak g\xE1zzal is belef\xE9rne, a tartal\xE9kon fel\xFCl {balance} m\xB3 maradna",forecast_reserve:"Csak g\xE1zzal a {reserve} m\xB3-es tartal\xE9kb\xF3l {balance} m\xB3 fogyna, a keretb\u0151l {left} m\xB3 maradna",forecast_bad:"Csak g\xE1zzal {balance} m\xB3-rel l\xE9pn\xE9 t\xFAl a keretet",period_end:"az id\u0151szak v\xE9ge",expected_ok:"V\xE1rhat\xF3an belef\xE9r a keretbe: a v\xE9g\xE9n ({until}) kb. {left} m\xB3 maradna",expected_reserve:"V\xE1rhat\xF3an belef\xE9r a keretbe, de sz\u0171ken: a v\xE9g\xE9n ({until}) kb. {left} m\xB3 maradna, kevesebb a {reserve} m\xB3-es tartal\xE9kn\xE1l",expected_over:"V\xE1rhat\xF3an kb. {amount} m\xB3-rel l\xE9pn\xE9 t\xFAl a keretet az id\u0151szak v\xE9g\xE9ig ({until})",hot_water:"Melegv\xEDz \xE9s f\u0151z\xE9s: {value} m\xB3/nap",source_title:"Most f\u0171t",source_cooling:"Most h\u0171t",source_idle:"F\u0171t\xE9si forr\xE1s",cop:"Kl\xEDma COP {value}",cost_unit:"Ft/kWh",inefficient:"A kl\xEDm\xE1s f\u0171t\xE9s m\xE1r nem hat\xE9kony, \xE9rdemes g\xE1zzal f\u0171teni",inefficient_short:"Kl\xEDma nem hat\xE9kony",season_title:"\xC9vszak",outdoor_3day:"3 napos kinti \xE1tlag: {value} \xB0C",mode_title:"\xDCzemm\xF3d",away_target:"H\u0151m\xE9rs\xE9klet minden szob\xE1ban",away_target_cool:"H\u0171t\xE9s minden szob\xE1ban",away_return:"Vissza\xE9rkez\xE9s",away_return_clear:"Vissza\xE9rkez\xE9s t\xF6rl\xE9se",away_start:"A f\u0171t\xE9s {time}-kor \xE1ll vissza a norm\xE1l \xFCtemez\xE9sre, hogy {back}-ra minden szoba meleg legyen",away_start_cool:"A h\u0171t\xE9s {time}-kor \xE1ll vissza a norm\xE1l \xFCtemez\xE9sre, hogy {back}-ra minden szoba h\u0171v\xF6s legyen",away_no_return:"Nincs megadva vissza\xE9rkez\xE9s: a h\xE1z addig marad \xEDgy, am\xEDg valaki haza nem \xE9r",away_auto:"Automatikusan: 12 \xF3r\xE1ja senki sincs itthon, \xE9s mindenki 20 km-n\xE9l messzebb van",overridden:"A rendszer fel\xFClb\xEDr\xE1lta a v\xE1laszt\xE1st",boiler_off:"A kaz\xE1n nincs \xFCzemk\xE9sz \xE1llapotban",erv_lock:"A szell\u0151ztet\u0151 g\xE1zreteszt kapott",window_warn:"{room} ablaka {minutes} perce {state}",window_warn_cold:"{room} ablaka {minutes} perce {state}, kint {temp} \xB0C",meter_title:"G\xE1z\xF3ra",meter_value:"\xD3ra\xE1ll\xE1s",meter_manual:"K\xE9zi leolvas\xE1s",meter_save:"R\xF6gz\xEDt",meter_invalid:"Sz\xE1mot \xEDrj be, pl. 24781,42",meter_last:"Utols\xF3 leolvas\xE1s: {when}",stale:"Az \xF3ra\xE1ll\xE1s 2 napn\xE1l r\xE9gebbi \u2013 olvasd le a g\xE1z\xF3r\xE1t",power_budget:"\xC1ramkeret: elfogyott",cool_confirm:"F\u0171t\xE9si id\xE9nyben k\xE9zi h\u0171t\xE9s \u2013 biztos?",cool_confirm_hint:"Okt\xF3ber \xE9s \xE1prilis k\xF6z\xF6tt a rendszer mag\xE1t\xF3l soha nem h\u0171t.",yes:"Igen, h\u0171ts\xF6n",cancel:"M\xE9gsem",now:"Most",target:"C\xE9l",boost:"Boost 1 \xF3ra",paused_window:"Sz\xFCnetel \u2013 ablak nyitva",override_until:"Fel\xFCl\xEDrva {when}-ig",hold:"Tart\xE1s:",hold_hours:"{n} \xF3ra",hold_until:"Tart\xE1s eddig",hold_until_suffix:"-ig",hold_cancel:"Vissza az \xFCtemez\xE9sre",preheat:"El\u0151f\u0171t\xE9s indul {when}",precool:"El\u0151h\u0171t\xE9s indul {when}",readonly:"Csak m\xE9r\xE9s",frost_risk:"Fagyvesz\xE9ly",leading:"m\xE9rvad\xF3",kitchen_excluded:"a f\u0151z\xE9s miatt kihagyva",overshoot:"Egy pont t\xFAll\xF6v\xE9s miatt korl\xE1toz",no_rooms:"Add meg a szob\xE1kat a k\xE1rtya be\xE1ll\xEDt\xE1saiban",aggregation_title:"Z\xF3na\xE9rt\xE9k",learning:"tanul\u2026",learning_detail:"{source} \xB7 {from} \xB0C-r\xF3l {target} \xB0C-ra",learned_title:"Tanult sebess\xE9g",learned_title_at:"Tanult sebess\xE9g ({delta} K-on)",rate_now:"Most, \u0394T {delta} K mellett: {value} \xB0C/\xF3ra",rate_now_plain:"Most: {value} \xB0C/\xF3ra",loss:"H\u0151vesztes\xE9g {value} \xB0C/\xF3ra/K",rate_dependence:"\u0394T-f\xFCgg\xE9s: {value} \xB0C/\xF3ra/K, {count} m\xE9r\xE9s",swing:"Lamella",valve_offset:"Szelep-eltol\xE1s {value} \xB0C",predicted:"{minutes} perc m\xFAlva \u2248 {value} \xB0C",trend_rate:"Trend: {value} \xB0C/\xF3ra",verdict_start:"f\u0171t\xE9st k\xE9r",verdict_stop:"nem k\xE9r f\u0171t\xE9st",verdict_cool_start:"h\u0171t\xE9st k\xE9r",verdict_cool_stop:"nem k\xE9r h\u0171t\xE9st",learned_rate:"{source} {value} \xB0C/\xF3ra",felt:"H\u0151\xE9rzet {value} \xB0C",humidity:"P\xE1ratartalom",lagging:"A kl\xEDma nem b\xEDrja",history_hint:"Az elm\xFAlt 24 \xF3ra \u2013 a vonal a m\xE9rt h\u0151m\xE9rs\xE9klet, a l\xE9pcs\u0151 a c\xE9l",thermostat_off:"Kikapcsolva",automation:"F\u0171t\xE9sautomatika",boiler:"Kaz\xE1n \xFCzemk\xE9sz",erv_lock_switch:"Szell\u0151ztet\u0151 g\xE1zretesz",zones_title:"Z\xF3nah\u0151m\xE9rs\xE9kletek",timeline_title:"Napi menetrend",slots_title:"Szakaszok",plan_rooms:"Szob\xE1k",band_until:"{zone} {time}-ig",copy_day:"Nap m\xE1sol\xE1sa",copy_to:"M\xE1sol\xE1s ezekre a napokra",add_slot:"Szakasz hozz\xE1ad\xE1sa",remove_slot:"Szakasz t\xF6rl\xE9se",heating_tab:"F\u0171t\xE9s",cooling_tab:"H\u0171t\xE9s",current_zone:"Most: {zone}",next_change:"{zone} {time}-kor",no_schedule:"Nincs be\xE1ll\xEDtva heti \xFCtemterv",no_bands:"Ezen a napon nincs komfort s\xE1v",outside_bands:"A s\xE1vokon k\xEDv\xFCl: {zone}",loading:"\xDCtemterv bet\xF6lt\xE9se\u2026",schedule_hint:"A s\xE1vok a Home Assistant heti \xFCtemez\u0151j\xE9t \xEDrj\xE1k",save:"Ment\xE9s",saving:"Ment\xE9s\u2026",minute_short:"p",hour_short:"\xF3",unavailable:"Nem el\xE9rhet\u0151",not_configured:"Nincs be\xE1ll\xEDtva"},seg:{list_title:"Szakaszok",order_title:"Napi sorrend",temps_title:"Szakaszok h\u0151m\xE9rs\xE9klete",now:"most",and:"\xE9s",nobody:"senki",since:"{time} \xF3ta",next_preheat:"el\u0151f\u0171t\xE9s: {zone} {time}-ra",rule_time:"{time}-kor indul",rule_preheat:"el\u0151f\u0171t, hogy addigra el\xE9rje a c\xE9lt",rule_sleep:"Amikor {names} alv\xE1sf\xF3kuszba v\xE1lt",rule_wake:"Amikor {names} fel\xE9bred",rule_window:"{from}\u2013{to} k\xF6z\xF6tt, legk\xE9s\u0151bb {to}-kor",add:"\xDAj szakasz",edit:"Szerkeszt\xE9s",move_up:"El\u0151r\xE9bb",move_down:"H\xE1tr\xE9bb",switch_now:"V\xE1lt\xE1s most",delete:"T\xF6rl\xE9s",confirm_delete:"T\xF6rl\xF6d a(z) \u201E{name}\u201D szakaszt \xE9s a h\u0151m\xE9rs\xE9kleteit?",type_ido:"Id\u0151pontban",type_alszik:"Elalv\xE1skor",type_ebred:"\xC9bred\xE9skor",field_name:"N\xE9v",field_type:"Mikor indul",field_time:"Id\u0151pont",field_preheat:"El\u0151f\u0171t\xE9s: addigra \xE9rje el a c\xE9lt",field_people_sleep:"Mindenki alszik, aki otthon van ezek k\xF6z\xFCl",field_people_wake:"Valaki fel\xE9bred ezek k\xF6z\xFCl",field_from:"Figyel\xE9s kezdete",field_until:"Legk\xE9s\u0151bb",field_window_hint:"A telefon alv\xE1sf\xF3kusz\xE1t csak a k\xE9t id\u0151pont k\xF6z\xF6tt figyeli; ha addig nem v\xE1lt, a m\xE1sodik id\u0151pontban mindenk\xE9pp indul. Csak az otthon l\xE9v\u0151k sz\xE1m\xEDtanak.",field_korr:"H\u0151\xE9rzet-korrekci\xF3 kl\xEDm\xE1s f\u0171t\xE9sn\xE9l",field_temps:"H\u0151m\xE9rs\xE9kletek szob\xE1nk\xE9nt",hint:"A szakaszokat a h\xE1z logik\xE1ja v\xE1ltja, a sorrendben csak el\u0151re (az utols\xF3b\xF3l k\xF6rbe). Alv\xE1sf\xF3kusz: {names}.",err_name:"Adj nevet a szakasznak",err_exists:"Ilyen nev\u0171 szakasz m\xE1r van",err_time:"Adj meg id\u0151pontot",err_people:"V\xE1lassz legal\xE1bb egy szem\xE9lyt",err_window:"Add meg a figyel\xE9s kezdet\xE9t \xE9s a legk\xE9s\u0151bbi id\u0151pontot",err_long:"A szakasz le\xEDr\xE1sa t\xFAl hossz\xFA"},editor:{language:"Nyelv",language_auto:"Automatikus",name:"N\xE9v",sections:"Megjelen\u0151 r\xE9szek",custom:"Egyedi (YAML-ben)",prefix:"Entit\xE1s-el\u0151tag",show_gas:"G\xE1zkeret",show_pace:"\xDCtem",show_forecast:"El\u0151rejelz\xE9s",show_source:"Akt\xEDv forr\xE1s",show_mode:"\xDCzemm\xF3d \xE9s \xE9vszak",show_meter:"G\xE1z\xF3ra",show_rooms:"Szobalista",show_history:"24 \xF3r\xE1s g\xF6rbe",show_zones:"Z\xF3n\xE1k",show_switches:"Kaz\xE1n \xE9s retesz kapcsol\xF3",show_power_note:"\xC1ramkeret jelz\xE9s",show_timeline:"Id\u0151vonal",compact:"T\xF6m\xF6r elrendez\xE9s",animate:"Anim\xE1ci\xF3k"}},gV={house_card_name:"Heating and gas budget",rooms_card_name:"Rooms",schedule_card_name:"Heating schedule",mode:{auto:"Automatic",csak_gaz:"Gas only",csak_klima:"Heat pump only",tavol:"Away",fagyvedelem:"Frost guard",ki:"Off"},season:{auto:"Automatic",futes:"Heating",hutes:"Cooling",atmeneti:"Shoulder season"},source:{auto:"Automatic",gaz:"Gas",hibrid:"Hybrid",klima:"Heat pump",hutes:"Cooling",aeno:"Infrared panel",fagyvedelem:"Frost guard",ki:"Off",unknown:"Unknown"},hvac:{heat:"Heat",cool:"Cool",off:"Off",auto:"Auto",heat_cool:"Heat/cool"},suggestion:{gaz:"Gas",klima:"Heat pump",hutes:"Cooling",aeno:"Infrared panel",szunetel:"Paused",ki:"Not heating"},active:{radiator:"Radiator",klima_futes:"Heat pump heating",klima_hutes:"Heat pump cooling",aeno:"Infrared panel",nincs:"Not heating"},window:{zarva:"Closed",buko:"On the latch",nyitva:"Open"},zone:{komfort:"Comfort",komfort_plusz:"Comfort plus",ejszaka:"Night",eco:"Eco",tavol:"Away",fagyvedelem:"Frost guard"},day:{mon:"Mo",tue:"Tu",wed:"We",thu:"Th",fri:"Fr",sat:"Sa",sun:"Su"},day_long:{mon:"Monday",tue:"Tuesday",wed:"Wednesday",thu:"Thursday",fri:"Friday",sat:"Saturday",sun:"Sunday"},aggregation:{auto:"Automatic",atlag:"Average",auto_heat:"the coldest point",auto_cool:"the warmest point",average:"the average of the three sensors"},ui:{budget:"Gas budget",used_of:"{used} / {total} m\xB3",megajoule:"{value} MJ",pace_marker:"Allowed so far",reserve:"Reserve",left:"Left",days_left:"Days left: {days}",pace_title:"Pace",pace_actual:"Current",pace_allowed:"Allowed for heating",pace_average:"Average left per day",per_day:"m\xB3/day",pace_unknown:"not enough readings yet",lasts:"At this pace the budget lasts ~{days} days",lasts_short:"At this pace the budget will not last to the end of the period",forecast_title:"Forecast",forecast_ok:"Gas alone would fit, with {balance} m\xB3 to spare above the reserve",forecast_reserve:"Gas alone would use {balance} m\xB3 of the {reserve} m\xB3 reserve, leaving {left} m\xB3 of the budget",forecast_bad:"Gas alone would overshoot the budget by {balance} m\xB3",period_end:"the end of the period",expected_ok:"Expected to fit the budget: about {left} m\xB3 left at the end ({until})",expected_reserve:"Expected to fit the budget, but only just: about {left} m\xB3 left at the end ({until}), less than the {reserve} m\xB3 reserve",expected_over:"Expected to overshoot the budget by about {amount} m\xB3 by the end of the period ({until})",hot_water:"Hot water and cooking: {value} m\xB3/day",source_title:"Heating now",source_cooling:"Cooling now",source_idle:"Heat source",cop:"Heat pump COP {value}",cost_unit:"/kWh",inefficient:"The heat pump is no longer efficient - gas is the better bet",inefficient_short:"Heat pump inefficient",season_title:"Season",outdoor_3day:"Three-day outdoor average: {value} \xB0C",mode_title:"Mode",away_target:"Temperature in every room",away_target_cool:"Cooling in every room",away_return:"Back home",away_return_clear:"Clear return time",away_start:"Heating returns to the schedule at {time} so every room is warm by {back}",away_start_cool:"Cooling returns to the schedule at {time} so every room is cool by {back}",away_no_return:"No return time set: the house stays like this until someone gets home",away_auto:"Automatic: nobody has been home for 12 hours and everyone is more than 20 km away",overridden:"The system overrode this choice",boiler_off:"The boiler is not ready to heat",erv_lock:"The ventilator holds a gas interlock",window_warn:"{room}: window {state} for {minutes} minutes",window_warn_cold:"{room}: window {state} for {minutes} minutes, {temp} \xB0C outside",meter_title:"Gas meter",meter_value:"Reading",meter_manual:"Manual reading",meter_save:"Save",meter_invalid:"Enter a number, e.g. 24781.42",meter_last:"Last reading: {when}",stale:"The meter reading is over 2 days old - please read the meter",power_budget:"Electricity budget: used up",cool_confirm:"Manual cooling during the heating season - are you sure?",cool_confirm_hint:"Between October and April the system never cools on its own.",yes:"Yes, cool",cancel:"Cancel",now:"Now",target:"Target",boost:"Boost 1 hour",paused_window:"Paused - window open",override_until:"Overridden until {when}",hold:"Hold:",hold_hours:"{n} h",hold_until:"Hold until",hold_until_suffix:"",hold_cancel:"Back to schedule",preheat:"Pre-heating starts at {when}",precool:"Pre-cooling starts at {when}",readonly:"Measurement only",frost_risk:"Frost risk",leading:"leading",kitchen_excluded:"left out while cooking",overshoot:"One point is capping the room",no_rooms:"Add the rooms in the card settings",aggregation_title:"Zone value",learning:"learning...",learning_detail:"{source} \xB7 from {from} \xB0C to {target} \xB0C",learned_title:"Learned rate",learned_title_at:"Learned rate (at {delta} K)",rate_now:"Now, at \u0394T {delta} K: {value} \xB0C/h",rate_now_plain:"Now: {value} \xB0C/h",loss:"Heat loss {value} \xB0C/h/K",rate_dependence:"\u0394T dependence: {value} \xB0C/h/K, {count} measurements",swing:"Swing",valve_offset:"Valve offset {value} \xB0C",predicted:"in {minutes} minutes \u2248 {value} \xB0C",trend_rate:"Trend: {value} \xB0C/h",verdict_start:"calls for heat",verdict_stop:"no heat needed",verdict_cool_start:"calls for cooling",verdict_cool_stop:"no cooling needed",learned_rate:"{source} {value} \xB0C/h",felt:"Feels like {value} \xB0C",humidity:"Humidity",lagging:"The heat pump cannot keep up",history_hint:"The last 24 hours - the line is measured, the step is the target",thermostat_off:"Off",automation:"Heating automation",boiler:"Boiler ready",erv_lock_switch:"Ventilator gas interlock",zones_title:"Zone temperatures",timeline_title:"Daily plan",slots_title:"Segments",plan_rooms:"Rooms",band_until:"{zone} until {time}",copy_day:"Copy day",copy_to:"Copy to these days",add_slot:"Add segment",remove_slot:"Remove segment",heating_tab:"Heating",cooling_tab:"Cooling",current_zone:"Now: {zone}",next_change:"{zone} at {time}",no_schedule:"No weekly schedule is configured",no_bands:"No comfort band on this day",outside_bands:"Outside the bands: {zone}",loading:"Loading the schedule...",schedule_hint:"The bands are stored in Home Assistant's own weekly schedule",save:"Save",saving:"Saving...",minute_short:"min",hour_short:"h",unavailable:"Unavailable",not_configured:"Not configured"},seg:{list_title:"Segments",order_title:"Order of the day",temps_title:"Segment temperatures",now:"now",and:"and",nobody:"nobody",since:"since {time}",next_preheat:"preheating for {zone} at {time}",rule_time:"Starts at {time}",rule_preheat:"preheats to be on target by then",rule_sleep:"When {names} switch to sleep focus",rule_wake:"When {names} wakes up",rule_window:"between {from} and {to}, at {to} at the latest",add:"New segment",edit:"Edit",move_up:"Earlier",move_down:"Later",switch_now:"Switch now",delete:"Delete",confirm_delete:'Delete the segment "{name}" and its temperatures?',type_ido:"At a time",type_alszik:"On falling asleep",type_ebred:"On waking",field_name:"Name",field_type:"When it starts",field_time:"Time",field_preheat:"Preheat: be on target by then",field_people_sleep:"Everyone at home among these is asleep",field_people_wake:"Someone among these wakes up",field_from:"Watch from",field_until:"At the latest",field_window_hint:"The sleep focus is only watched between the two times; if nothing happens, the segment starts at the second one anyway. Only people at home count.",field_korr:"Felt-temperature correction when the heat pump heats",field_temps:"Temperatures per room",hint:"The house logic switches the segments, only forward in this order (from the last back to the first). Sleep focus: {names}.",err_name:"Give the segment a name",err_exists:"A segment with this name already exists",err_time:"Set a time",err_people:"Pick at least one person",err_window:"Set both the watch start and the latest time",err_long:"The segment definition is too long"},editor:{language:"Language",language_auto:"Automatic",name:"Name",sections:"Sections",custom:"Custom (in YAML)",prefix:"Entity prefix",show_gas:"Gas budget",show_pace:"Pace",show_forecast:"Forecast",show_source:"Active source",show_mode:"Mode and season",show_meter:"Gas meter",show_rooms:"Room list",show_history:"24 hour chart",show_zones:"Zones",show_switches:"Boiler and interlock switches",show_power_note:"Electricity budget note",show_timeline:"Timeline",compact:"Compact layout",animate:"Animations"}},cC={hu:fV,en:gV},b0=Object.keys(cC);function H1(H,e){return P(H,e,b0)}function V1(H){return B(cC,H)}function S(H,e){return String(H).replace(/\{(\w+)\}/g,(C,t)=>e[t]===void 0||e[t]===null?C:String(e[t]))}var _V="futes";function r1(H){return{...VC,...H?.entities||{}}}function w0(H,e,C,t){return`${H}.${e}_${C}_${t}`}function R2(H){let e=H?.prefix||_V;return(H?.rooms||[]).filter(C=>C&&(C.key||C.entity)).map(C=>{let t=C.key||C.name||"",V={};for(let[o,[n,M]]of Object.entries(rC))M&&(V[o]=w0(n,e,t,M));V.preheat=`sensor.${e}_elofutes_${t}`,V.learning=`input_text.${e}_tanulas_${t}`,V.trend=`sensor.${e}_trend_${t}`,V.offset=`input_number.${e}_szelep_eltolas_${t}`,V.rate_now=`sensor.${e}_sebesseg_${t}`,V.loss=`input_number.${e}_hoveszteseg_${t}`,V.regression=`input_text.${e}_felfutes_regr_${t}`,C.ac&&(V.ac=C.ac),C.humidity&&(V.humidity=C.humidity),C.history&&(V.history=C.history),C.climate&&(V.climate=C.climate);let r=(C.parts||[]).map(o=>({key:o.key,name:o.name||o.key,comfortKey:o.comfort_key||o.key,humidity:o.humidity||null,entity:o.entity||w0("sensor",e,t,o.key),excluded:o.excluded||w0("binary_sensor",e,t,`${o.key}_kizarva`)})),L={};for(let o of z5)L[o]=C.learned?.[o]||`input_number.${e}_tanult_${t}_${o}`;let i=C.comfort_key||t;return{key:t,name:C.name||t,comfortKey:i,learnedIds:L,readonly:!!C.readonly,scheduleEntity:C.schedule_entity||null,scheduleId:C.schedule_id||null,boost:C.boost,parts:r,entities:{...V,...C.entities||{}}}})}function O1(H,e,C,t){return`${e==="hutes"?H?.cool_prefix||"input_number.hutes_zona":H?.heat_prefix||"input_number.futes_zona"}_${C}_${t}`}function O(H,e){return e?H?.states?.[e]:void 0}function T(H,e){return O(H,e)?.state}function Q(H){return H==null||H==="unavailable"||H==="unknown"}function b(H,e){let C=T(H,e);if(Q(C))return null;let t=Number(C);return Number.isFinite(t)?t:null}function Y(H,e){return T(H,e)==="on"}function n2(H,e){let C=O(H,e)?.attributes;return Array.isArray(C?.options)?C.options:[]}function M2(H,e){let C=O(H,e);if(!C||Q(C.state))return null;let t=C.attributes?.timestamp?C.attributes.timestamp*1e3:Date.parse(C.state),V=new Date(t);return Number.isFinite(V.getTime())?V:null}function AC(H){return H?Math.max(0,Math.round((Date.now()-H.getTime())/6e4)):null}var ZV=34.92,k0=H=>Math.min(1,Math.max(0,H));function SV(H,e,C,t){if(H==null||e===null||e===void 0)return null;let V=Math.min(_0,Math.max(-_0,H)),r=e+V*g0,L=null;return C!=null&&(r<C+t.start?L="start":(r>C+t.stop||t.hardStop!==null&&e>=C+t.hardStop)&&(L="stop")),{rate:H,clamped:V,clipped:V!==H,predicted:r,minutes:Math.round(g0*60),direction:H>.05?"up":H<-.05?"down":"flat",verdict:L}}function yV(H){let[e,C,t,V,r]=String(H).split("|"),L=Number(e);return{raw:H,startedAt:Number.isFinite(L)?new Date(L*1e3):null,from:Number(C),source:t||null,target:Number(V),up:r!=="le"}}function mC(H,e,C){if(!C)return null;let t=`${e?.felt_prefix||"sensor.hoerzet"}_${C}`,V=`${e?.comfort_prefix||"sensor.komfort"}_${C}`,r=b(H,t),L=T(H,V);if(r===null&&(!L||Q(L)))return null;let i=String(L||"").split("\xB7")[0].trim().toLowerCase();return{felt:r,text:Q(L)?null:L,level:lC[i]||null}}function s2(H,e){let C=r1(e),t=Number(e?.heating_value)||b(H,C.heating_value)||ZV,V=b(H,C.used),r=b(H,C.budget),L=b(H,C.left),i=b(H,C.allowed),o=b(H,C.reserve),n=b(H,C.days_left),M=V!==null||r!==null,s=r&&r>0?{used:k0((V||0)/r),allowed:i===null?null:k0(i/r),reserve:o===null?0:k0(o/r)}:null,l="ok";V!==null&&i!==null&&V>i&&(l="warn"),V!==null&&r!==null&&o!==null&&V>r-o&&(l="bad");let p=b(H,C.pace),A=p===null&&Q(T(H,C.pace)),u=b(H,C.heating_daily),c=b(H,C.hot_water_daily),g=L===null?null:L-(o||0),m=p&&p>0&&g!==null?Math.floor(g/p):null,Z=b(H,C.balance),y=o||0,w=null;Z!==null&&(Z>=0?w={state:"ok",amount:Z,budgetLeft:Z+y}:Z+y>=0?w={state:"reserve",amount:-Z,budgetLeft:Z+y}:w={state:"over",amount:-(Z+y),budgetLeft:0});let _=T(H,C.mode)==="csak_gaz",k=b(H,C.expected),E=w?{...w,kind:"gas_only"}:null,q=!!O(H,C.expected)&&!_;q&&(E=k===null?null:{kind:"expected",state:k<0?"over":k<y?"reserve":"ok",amount:k<0?-k:Math.max(y-k,0),budgetLeft:Math.max(k,0)});let J=T(H,C.source),j=oC[J]||null,N=M2(H,C.manual_time);return{ok:M,reason:M?null:"not_configured",entities:C,gas:{used:V,budget:r,left:L,allowed:i,reserve:o,daysLeft:n,ratios:s,level:l,usedMj:V===null?null:Math.round(V*t),budgetMj:Number(e?.budget_mj)||(r===null?null:Math.round(r*t))},pace:{actual:p,unknown:A,heatingDaily:u,hotWater:c,lastsDays:m},forecast:{gasOnly:b(H,C.forecast),balance:Z,reserve:o,outlook:E,seasonal:q},source:{key:Q(J)?null:J,icon:j?.icon||"info",accent:j?.accent||"idle",reason:T(H,C.reason),cooling:J==="hutes"},season:{choice:T(H,C.season_select)||null,active:T(H,C.season_active)||null,options:n2(H,C.season_select),outdoor3:b(H,C.outdoor_3day),outside:b(H,C.outside)},mode:{key:T(H,C.mode)||null,options:n2(H,C.mode)},meter:{value:b(H,C.meter),manual:b(H,C.manual),lastRead:N,stale:Y(H,C.stale)},efficiency:{cop:b(H,C.cop),cost:b(H,C.heat_cost),costUnit:O(H,C.heat_cost)?.attributes?.unit_of_measurement||null,inefficient:O(H,C.inefficient)?Y(H,C.inefficient):null},flags:{automation:O(H,C.automation)?Y(H,C.automation):null,automationEntity:C.automation,boiler:O(H,C.boiler)?Y(H,C.boiler):null,ervLock:O(H,C.erv_lock)?Y(H,C.erv_lock):null},away:(()=>{let s1=T(H,C.season_active)==="hutes",K1=s1?C.away_cool:C.away_heat,W2=O(H,K1),C3=M2(H,C.return_at);return{available:!!(W2||O(H,C.return_at)),targetEntity:K1,target:b(H,K1),min:Number(W2?.attributes?.min??(s1?24:10)),max:Number(W2?.attributes?.max??(s1?32:22)),step:Number(W2?.attributes?.step??.5),returnEntity:O(H,C.return_at)?C.return_at:null,returnAt:C3&&C3.getTime()>Date.now()?C3:null,start:M2(H,C.return_start),auto:O(H,C.away_auto)?Y(H,C.away_auto):!1,cooling:s1}})()}}function hC(H=new Date){let e=H.getMonth()+1,C=H.getDate(),t=e>D5.month||e===D5.month&&C>=D5.day,V=e<I5.month||e===I5.month&&C<=I5.day;return!(t&&V)}function W5(H,e){let C=r1(e),t=b(H,C.outside),V=T(H,C.season_active)||null,r=R2(e).map(L=>{let i=L.entities,o=T(H,i.window),n=sC[o]||null,M=O(H,i.window)?.last_changed?new Date(O(H,i.window).last_changed):null,s=T(H,i.active),l=nC[s]||null,p=T(H,i.suggestion),A=MC[p]||null,u=L.parts.map(E=>({key:E.key,name:E.name,value:b(H,E.entity),humidity:b(H,E.humidity),excluded:Y(H,E.excluded),comfort:mC(H,e,E.comfortKey)})),c=i.climate?O(H,i.climate):null,g=c?.attributes?.temperature,m=c?.attributes?.current_temperature,Z=L.readonly?null:g!=null?Number(g):b(H,i.target_number)??b(H,i.target),y=b(H,i.temperature)??m??null,w=T(H,i.learning),_=w&&!Q(w)&&w.trim()!==""?yV(w):null,k={};for(let E of z5)k[E]=b(H,L.learnedIds?.[E]);return{key:L.key,name:L.name,readonly:L.readonly,temperature:y,target:Z,climate:c?{entity:i.climate,mode:c.state,modes:c.attributes?.hvac_modes||[],step:c.attributes?.target_temp_step||X,min:c.attributes?.min_temp??w1,max:c.attributes?.max_temp??k1,action:c.attributes?.hvac_action||null}:null,mode:{value:T(H,i.mode),options:n2(H,i.mode),entity:i.mode},learning:_,learned:k,valveOffset:b(H,i.offset),swing:EV(H,i.ac),rateNow:b(H,i.rate_now),rateNowSource:O(H,i.rate_now)?.attributes?.forras||null,loss:b(H,i.loss),regression:$V(H,i.regression),delta:t===null||y===null?null:V==="hutes"?t-y:y-t,efficiency:{cop:b(H,i.cop),cost:b(H,i.heat_cost),costUnit:O(H,i.heat_cost)?.attributes?.unit_of_measurement||null,inefficient:O(H,i.inefficient)?Y(H,i.inefficient):null},trend:SV(b(H,i.trend),y,Z,k.aeno!==null?Z0.aeno:Z0.default),humidity:b(H,i.humidity),lagging:Y(H,i.lagging),historyEntity:[i.history,i.temperature,i.climate].find(E=>E&&O(H,E))||null,targetEntity:[i.target_number,i.target].find(E=>E&&O(H,E))||null,boost:L.boost,schedule:bV(H,e,L.scheduleEntity),comfort:mC(H,e,L.comfortKey),active:l?{key:s,...l}:null,suggestion:A?{key:p,...A,reason:T(H,i.suggestion_reason)}:null,window:n?{state:o,icon:n.icon,warn:n.warn,minutes:AC(M)}:null,paused:Y(H,i.paused),override:{value:b(H,i.override),until:M2(H,i.override_until),untilEntity:i.override_until,untilExists:!!H?.states?.[i.override_until],entity:i.override},source:{value:T(H,i.source),options:n2(H,i.source),entity:i.source},preheat:M2(H,i.preheat),preheatDirection:O(H,i.preheat)?.attributes?.irany||null,frost:Y(H,i.frost),parts:u,leading:T(H,i.leading)||null,aggregation:{value:T(H,i.aggregation),options:n2(H,i.aggregation),entity:i.aggregation},overshoot:Y(H,i.overshoot),unavailable:Q(T(H,i.temperature)),entities:i}});return{ok:r.length>0,reason:r.length?null:"no_rooms",rooms:r}}function bV(H,e,C){let t=r1(e);if(!C){let n=P2(H,e);if(n.ok&&n.active)return{entity:n.entities.active,own:!1,zone:n.active.id,label:n.active.nev,segment:!0,nextEvent:n.next?.time||null}}let V=C||e?.schedule_entity||t.schedule,r=O(H,V);if(!r)return null;let L=e?.zone_on||C1[0],i=e?.zone_off||C1[1],o=r.attributes?.next_event?new Date(r.attributes.next_event):null;return{entity:V,own:!!C,zone:r.state==="on"?L:i,nextEvent:o&&Number.isFinite(o.getTime())?o:null}}var wV=Object.fromEntries(W1.map(H=>[H.key,H.colour]));function O0(H){return String(H||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,24)}function kV(H){let e={};for(let C of String(H||"").split(",")){let[t,V]=C.split(":"),r=Number(V);t&&Number.isFinite(r)&&r>0&&(e[t.trim()]=new Date(r*1e3))}return e}function fC(H){return Object.entries(H).map(([e,C])=>`${e}:${Math.floor((C instanceof Date?C.getTime():Number(C))/1e3)}`).join(",")}function OV(H,e){let C=e&&typeof e=="object"?e:{},t=F5.includes(C.tip)?C.tip:"ido";return{id:H,nev:String(C.nev||H),s:Number.isFinite(Number(C.s))?Number(C.s):99,tip:t,ido:C.ido||null,elo:!!C.elo,sz:Array.isArray(C.sz)?C.sz.map(String):[],tol:C.tol||null,tart:C.tart||null,korr:C.korr===0?0:1}}function N2(H){let e={nev:H.nev,s:H.s,tip:H.tip};return H.tip==="ido"?(e.ido=H.ido||"06:00",H.elo&&(e.elo=1)):(e.sz=H.sz||[],e.tol=H.tol||"00:00",e.tart=H.tart||"23:59"),H.korr===0&&(e.korr=0),JSON.stringify(e)}function E0(H){return Object.values(H?.states||{}).filter(e=>e.entity_id.startsWith("person.")).map(e=>({id:e.entity_id.slice(7),name:e.attributes?.friendly_name||e.entity_id.slice(7),home:e.state==="home"})).sort((e,C)=>e.name.localeCompare(C.name,"hu"))}var uC=new WeakMap;function P2(H,e){if(!H)return vC(H,e);let C=r1(e),t=[C.segment_active,C.segment_log,C.segment_prefix,C.segment_next,C.segment_next_zone,C.sleep_focus].join("|"),V=uC.get(H);return V||(V=new Map,uC.set(H,V)),V.has(t)||V.set(t,vC(H,e)),V.get(t)}function vC(H,e){let C=r1(e),t={active:C.segment_active,log:C.segment_log,prefix:C.segment_prefix,next:C.segment_next,nextZone:C.segment_next_zone,sleepFocus:C.sleep_focus},V=O(H,t.active);if(!V||!t.prefix)return{ok:!1,entities:t,list:[]};let r=[];for(let A of Object.values(H?.states||{})){if(!A.entity_id.startsWith(t.prefix))continue;let u=String(A.state||"").trim();if(!u.startsWith("{"))continue;let c=null;try{c=JSON.parse(u)}catch{continue}let g=OV(A.entity_id.slice(t.prefix.length),c);g.entity=A.entity_id,r.push(g)}r.sort((A,u)=>A.s-u.s||A.nev.localeCompare(u.nev,"hu"));let L=0;for(let A of r)A.colour=wV[A.id]||S0[L++%S0.length];let i=kV(T(H,t.log)),o=Q(V.state)?null:V.state,n=r.find(A=>A.id===o)||null;n&&(n.since=i[n.id]||null);let M=T(H,t.next),s=!Q(M)&&M?new Date(M):null,l=T(H,t.nextZone),p=r.find(A=>A.id===l)||null;return{ok:r.length>0,entities:t,list:r,log:i,active:n,next:s&&Number.isFinite(s.getTime())&&p?{time:s,segment:p}:null,sleepFocus:String(T(H,t.sleepFocus)||"").split(",").map(A=>A.trim()).filter(Boolean)}}function U5(H,e,C,t,V){let r={};for(let L of V){r[L.id]={};for(let i of t){let o=O1(e,C,L.id,i.key);r[L.id][i.key]={entity:o,value:b(H,o)}}}return r}function EV(H,e){let C=e?O(H,e):null;if(!C)return null;let t=(C.attributes?.swing_modes||[]).filter(r=>p5.includes(String(r).toLowerCase()));if(t.length<2)return null;let V=C.attributes?.swing_mode||null;return{entity:e,modes:t,current:V,swinging:!!V&&String(V).toLowerCase()!=="off",moving:t.find(r=>String(r).toLowerCase()!=="off")||"Vertical",parked:t.find(r=>String(r).toLowerCase()==="off")||"Off",on:C.state!=="off"&&!Q(C.state)}}function $V(H,e){let C=T(H,e);if(!C||Q(C)||!C.trim().startsWith("{"))return null;try{let t=JSON.parse(C),V={};for(let[r,L]of Object.entries(t)){if(!Array.isArray(L)||L.length<6)continue;let i=Number(L[5]),o=Number(L[0]);!Number.isFinite(i)||i===-1||(V[r]={slope:i,count:Number.isFinite(o)?o:null})}return Object.keys(V).length?V:null}catch{return null}}function gC(H,e){return H.filter(C=>C.window?.warn&&(C.window.minutes??0)>=e)}var xC=H=>String(H).padStart(2,"0");function B2(H){let e=(Math.round(H)%1440+1440)%1440;return`${xC(Math.floor(e/60))}:${xC(e%60)}`}var L1={mon:"monday",tue:"tuesday",wed:"wednesday",thu:"thursday",fri:"friday",sat:"saturday",sun:"sunday"};function M1(H){let[e,C]=String(H).split(":"),t=Number(e)*60+Number(C||0);return Number.isFinite(t)?t:null}function TV(H,e,C){let t=(H||[]).map(L=>({start:M1(L.from),end:M1(L.to)})).filter(L=>L.start!==null&&L.end!==null&&L.end>L.start).sort((L,i)=>L.start-i.start),V=[],r=0;return t.forEach((L,i)=>{L.start>r&&V.push({start:r,end:L.start,zone:C,index:null}),V.push({start:L.start,end:L.end,zone:e,index:i}),r=L.end}),r<1440&&V.push({start:r,end:1440,zone:C,index:null}),V}function _C(H,e,C,t){let V=r1(e),r=t||e?.schedule_entity||V.schedule,L=O(H,r),i=e?.zone_on||C1[0],o=e?.zone_off||C1[1],n={};for(let l of U1)n[l]=TV(C?.[L1[l]],i,o);let M=L?.attributes?.next_event,s=M?new Date(M):null;return{ok:!!L&&!!C,reason:L?C?null:"loading":"no_schedule",entityId:r,zoneOn:i,zoneOff:o,zones:e?.zones||C1,zoneNow:L?L.state==="on"?i:o:null,nextEvent:s&&Number.isFinite(s.getTime())?s:null,days:n,blocks:C||null}}function G5(H){let e=r1(H),C=H?.schedule_entity||e.schedule,t=new Map;for(let V of R2(H)){if(V.readonly)continue;let r=V.scheduleEntity||C;t.has(r)||t.set(r,{entity:r,id:V.scheduleId||null,rooms:[]});let L=t.get(r);L.rooms.push(V),V.scheduleId&&(L.id=V.scheduleId)}return t.size||t.set(C,{entity:C,id:null,rooms:[]}),[...t.values()].sort((V,r)=>r.rooms.length-V.rooms.length).map(V=>({...V,label:V.rooms.length&&V.rooms.length<=2?V.rooms.map(r=>r.name).join(", "):null}))}function z2(H,e,C,t){let V={};for(let r of e?.zones||C1){V[r]={};for(let L of t){let i=O1(e,C,r,L.key);V[r][L.key]={entity:i,value:b(H,i)}}}return V}var G1=(H,e)=>H==null?"\u2013":`${h(H,e,1)} \xB0C`;function RV(H,{t:e}){let C=[];if(H.paused?C.push(`<span class="tag warn">${d("window_open")}${a(e("ui.paused_window"))}</span>`):H.active&&C.push(`<span class="tag${H.active.key==="nincs"?" idle":""}">${d(H.active.icon)}${a(e(`active.${H.active.key}`))}</span>`),H.window?.warn){let t=H.window.minutes===null?"":` \xB7 ${H.window.minutes} ${e("ui.minute_short")}`;C.push(`<span class="tag warn">${d(H.window.icon)}${a(e(`window.${H.window.state}`))}${a(t)}</span>`)}return H.efficiency?.inefficient&&C.push(`<span class="tag warn">${d("ac")}${a(e("ui.inefficient_short"))}</span>`),C.push(PV(H,{t:e})),C.filter(Boolean).join("")}function NV(H,{t:e,hass:C}){let t=H.comfort;if(!t||!t.text&&t.felt===null)return"";let V=t.felt===null?"":` title="${a(S(e("ui.felt"),{value:h(t.felt,C,1)}))}"`;return`<span class="tag comfort${t.level?` comfort-${t.level}`:""}"${V}>${d("target")}${a(t.text||"")}</span>`}function PV(H,{t:e}){if(!H.learning)return"";let C=S(e("ui.learning_detail"),{source:e(`source.${H.learning.source}`,H.learning.source||""),from:H.learning.from,target:H.learning.target});return`<span class="tag idle" title="${a(C)}">${d("timer")}${a(e("ui.learning"))}</span>`}function ZC(H,{t:e,hass:C}){if(H.rateNow===null||H.rateNow===void 0)return"";let t=H.rateNowSource||H.active?.key||H.suggestion?.key||null,V=t?` (${e(`source.${t}`,e(`active.${t}`,t))})`:"",r=H.delta===null?S(e("ui.rate_now_plain"),{value:h(H.rateNow,C,2)}):S(e("ui.rate_now"),{delta:h(H.delta,C,0),value:h(H.rateNow,C,2)}),L=t?H.regression?.[t]:null,i=L?`<div class="note">${a(S(e("ui.rate_dependence"),{value:h(L.slope,C,3),count:L.count??""}))}</div>`:"";return`<div class="note">${d("trend_up")} ${a(r+V)}</div>${i}`}function SC(H,{t:e,hass:C}){return H.loss===null||H.loss===void 0?"":`<div class="note">${a(S(e("ui.loss"),{value:h(H.loss,C,3)}))}</div>`}function yC(H,{t:e,hass:C}){let t=H.efficiency;if(!t)return"";let V=[t.cop===null||t.cop===void 0?null:S(e("ui.cop"),{value:h(t.cop,C,1)}),t.cost===null||t.cost===void 0?null:`${h(t.cost,C,1)} ${t.costUnit||e("ui.cost_unit")}`].filter(Boolean);return V.length?`<div class="note">${d("gauge")} ${a(V.join(" \xB7 "))}</div>`:""}function bC(H,{t:e,hass:C,season:t}){let V=Object.entries(H.learned||{}).filter(([,o])=>o!=null).map(([o,n])=>S(e("ui.learned_rate"),{source:e(`source.${o}`,o),value:h(n,C,2)})),r=H.valveOffset===null||H.valveOffset===void 0?"":`<div class="note">${a(S(e("ui.valve_offset"),{value:`${H.valveOffset>0?"+":""}${h(H.valveOffset,C,1)}`}))}</div>`;if(!V.length)return r;let L=t==="hutes"?y0.hutes:y0.futes,i=S(e("ui.learned_title_at"),{delta:L});return`<div class="note">${a(i)}: ${a(V.join(" \xB7 "))}</div>${r}`}function BV(H,{t:e,hass:C}){return H.humidity===null||H.humidity===void 0?"":`<span class="tag idle" title="${a(e("ui.humidity"))}">${d("water_percent")}${a(h(H.humidity,C,0))}%</span>`}function zV(H,{t:e}){return H.lagging?`<span class="tag warn">${d("alert")}${a(e("ui.lagging"))}</span>`:""}function FV(H,{t:e,hass:C}){if(!H?.points?.length)return"";let{points:t,targets:V=[]}=H,r=[...t.map(m=>m.v),...V.map(m=>m.v)],L=Math.min(...r),i=Math.max(...r),o=Math.max(.5,i-L),n=t[0].t,M=t[t.length-1].t,s=Math.max(1,M-n),l=(m,Z,y)=>Math.min(y,Math.max(Z,m)),p=m=>l((m-n)/s*100,0,100),A=m=>l(28-(m-L)/o*24,2,28),u=t.map((m,Z)=>`${Z?"L":"M"}${p(m.t).toFixed(2)},${A(m.v).toFixed(2)}`).join(""),c=V.map((m,Z)=>{let y=p(m.t).toFixed(2),w=A(m.v).toFixed(2);return Z===0?`M${y},${w}`:`L${y},${A(V[Z-1].v).toFixed(2)}L${y},${w}`}).join(""),g=V.length?`L100,${A(V[V.length-1].v).toFixed(2)}`:"";return`
    <div class="spark" title="${a(e("ui.history_hint"))}">
      <svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
        ${c?`<path class="target" d="${c}${g}"></path>`:""}
        <path class="measured" d="${u}"></path>
      </svg>
      <div class="scale"><span>${a(h(i,C,1))}</span><span>${a(h(L,C,1))}</span></div>
    </div>`}function DV(H,{t:e,hass:C,zones:t=[],season:V}){let r=t.filter(L=>L.entity);return r.length?`
    <div class="zoneset">
      <div class="section-title">${a(e("ui.zones_title"))} \xB7 ${a(e(V==="hutes"?"ui.cooling_tab":"ui.heating_tab"))}</div>
      ${r.map(L=>`
        <div class="zonerow">
          <i class="zdot" style="background:${L.colour}"></i>
          <span class="zname">${a(L.label||e(`zone.${L.key}`,L.key))}</span>
          <div class="spacer"></div>
          <button class="step-btn" type="button" data-action="zone-step" data-entity="${a(L.entity)}" data-dir="-1">\u2212</button>
          <span class="zval">${a(L.value===null?"\u2013":`${h(L.value,C,1)} \xB0C`)}</span>
          <button class="step-btn" type="button" data-action="zone-step" data-entity="${a(L.entity)}" data-dir="1">+</button>
        </div>`).join("")}
    </div>`:""}function wC(H,{t:e,hass:C}){let t=H.schedule;if(!t)return"";let V=t.label||e(`zone.${t.zone}`,t.zone);return t.nextEvent?S(e("ui.band_until"),{zone:V,time:R(t.nextEvent,C)}):V}function IV(H,e){let C=wC(H,e);return C?`<span class="tag idle">${d("calendar")}${a(C)}</span>`:""}function kC(H,{t:e,hass:C,season:t}){let V=H.trend;if(!V)return"";let r=V.direction==="up"?"trend_up":V.direction==="down"?"trend_down":"trend_stable",L=S(e("ui.predicted"),{minutes:V.minutes,value:h(V.predicted,C,1)}),i=t==="hutes",o=V.verdict==="start"?e(i?"ui.verdict_cool_start":"ui.verdict_start"):V.verdict==="stop"?e(i?"ui.verdict_cool_stop":"ui.verdict_stop"):"",n=S(e("ui.trend_rate"),{value:h(V.rate,C,2)});return`<div class="note trend" title="${a(n)}">${d(r)} ${a(L)}${o?` \xB7 ${a(o)}`:""}</div>`}var WV={radiator:"gaz",klima_futes:"klima",klima_hutes:"hutes",aeno:"aeno",nincs:"ki"};function OC(H,{t:e,withReason:C=!0}){if(!H.suggestion)return"";if(H.active&&WV[H.active.key]===H.suggestion.key)return H.suggestion.reason&&C?`<div class="note">${a(H.suggestion.reason)}</div>`:"";let V=e(`suggestion.${H.suggestion.key}`,H.suggestion.key),r=C&&H.suggestion.reason?`<div class="note">${a(H.suggestion.reason)}</div>`:"";return`
    <div class="suggest accent-${H.suggestion.accent}">
      <span class="tag">${d(H.suggestion.icon)}${a(V)}</span>
    </div>${r}`}function EC(H,{t:e,hass:C}){return H.parts.length?`<div class="parts">${H.parts.map(t=>{let V=[];t.key===H.leading&&V.push("lead"),t.excluded&&V.push("out");let r=t.excluded?` (${e("ui.kitchen_excluded")})`:t.key===H.leading?` (${e("ui.leading")})`:"",L=t.humidity===null||t.humidity===void 0?"":` ${h(t.humidity,C,0)}%`;return`<span class="${V.join(" ")}">${a(t.name)} <b>${a(G1(t.value,C))}</b>${a(L)}${a(r)}</span>`}).join("")}</div>`:""}function $C(H,{t:e,hass:C,season:t,showControls:V}){let r=[];if(H.overshoot&&r.push(e("ui.overshoot")),!(H.override.untilExists&&V!==!1)&&H.override.until&&H.override.until.getTime()>Date.now()&&r.push(S(e("ui.override_until"),{when:R(H.override.until,C)})),H.preheat){let i=H.preheatDirection==="hutes"||t==="hutes";r.push(S(e(i?"ui.precool":"ui.preheat"),{when:R(H.preheat,C)}))}return r.length?`<div class="note">${a(r.join(" \xB7 "))}</div>`:""}function TC(H,{t:e}){let C=H.climate||H.override.entity?"":"disabled";return`
    <button class="step-btn" type="button" data-action="step" data-room="${a(H.key)}" data-dir="-1"
      aria-label="${a(e("ui.target"))} \u2212" ${C}>\u2212</button>
    <button class="step-btn" type="button" data-action="step" data-room="${a(H.key)}" data-dir="1"
      aria-label="${a(e("ui.target"))} +" ${C}>+</button>`}function UV(H,{t:e}){let C=H.climate?.modes||[];return C.length?`
    <div class="seg small">
      ${C.map(t=>`<button type="button" data-action="hvac" data-room="${a(H.key)}" data-value="${a(t)}"
              aria-pressed="${t===H.climate.mode}">${a(e(`hvac.${t}`,t))}</button>`).join("")}
    </div>`:""}function GV(H,{t:e}){if(!H.swing)return"";let C=H.swing.swinging?H.swing.parked:H.swing.moving;return`<button class="chip" type="button" data-action="swing" data-room="${a(H.key)}"
      data-value="${a(C)}" aria-pressed="${H.swing.swinging}"
      ${H.swing.on?"":"disabled"}>${d("swing")}<span>${a(e("ui.swing"))}</span></button>`}function RC(H,e){let{t:C,showBoost:t=!0}=e,V=(o,n,M,s)=>n.length?`<select data-action="${o}" data-room="${a(H.key)}" title="${a(s)}">
          ${n.map(l=>`<option value="${a(l)}" ${l===M?"selected":""}>${a(C(`${o==="source"?"source":"aggregation"}.${l}`,l))}</option>`).join("")}
        </select>`:"",L=(H.boost===void 0?t:!!H.boost)?`<button class="chip" type="button" data-action="boost" data-room="${a(H.key)}">
        ${d("boost")}<span>${a(C("ui.boost"))}</span></button>`:"",i=H.climate?UV(H,e):V("source",H.source.options,H.source.value,C("ui.source_title"));return`
    <div class="controls">
      ${TC(H,e)}
      ${i}
      ${H.parts.length?V("aggregation",H.aggregation.options,H.aggregation.value,C("ui.aggregation_title")):""}
      ${GV(H,e)}
      ${L}
    </div>
    ${jV(H,e)}`}function jV(H,{t:e,hass:C}){if(!H.override.untilExists)return"";let t=a(H.key),V=H.override.until,r=!!(V&&V.getTime()>Date.now()),L=[1,2,4].map(o=>`<button class="chip" type="button" data-action="override" data-room="${t}" data-hours="${o}">
        ${a(S(e("ui.hold_hours"),{n:o}))}</button>`).join(""),i=r?`<button class="chip" type="button" aria-pressed="true" data-action="override-cancel" data-room="${t}"
        title="${a(e("ui.hold_cancel"))}">${d("timer")}<span>${a(S(e("ui.override_until"),{when:R(V,C)}))} \u2715</span></button>`:"";return`
    <div class="controls hold">
      <span class="hold-label">${a(e("ui.hold"))}</span>
      ${L}
      <label class="chip hold-until"><input type="time" data-action="override-until" data-room="${t}"
        aria-label="${a(e("ui.hold_until"))}" value=""><span>${a(e("ui.hold_until_suffix"))}</span></label>
      ${i}
    </div>`}function KV(H,{t:e,hass:C}){let t=H.frost?`<span class="tag bad">${d("frost")}${a(e("ui.frost_risk"))}</span>`:"";return`
    <div class="room readonly" data-room="${a(H.key)}">
      <div class="line">
        <div class="name">${a(H.name)}</div>
        <div class="spacer"></div>
        ${t}
        <div><div class="temp">${a(G1(H.temperature,C))}</div></div>
      </div>
      <div class="note">${a(e("ui.readonly"))}</div>
    </div>`}function NC(H,e){let{t:C,hass:t,showControls:V=!0,showParts:r=!0}=e;if(H.readonly)return KV(H,e);let L=H.target===null?"":`<div class="goal">${a(C("ui.target"))} ${a(G1(H.target,t))}</div>`;return`
    <div class="room" data-room="${a(H.key)}">
      <div class="line">
        <div class="name">${a(H.name)}</div>
        <div class="spacer"></div>
        ${NV(H,e)}
        ${BV(H,e)}
        ${zV(H,e)}
        ${IV(H,e)}
        ${RV(H,e)}
        <div>
          <div class="temp">${a(G1(H.temperature,t))}</div>
          ${L}
        </div>
      </div>
      ${OC(H,e)}
      ${r?EC(H,e):""}
      ${kC(H,e)}
      ${e.series?FV(e.series,e):""}
      ${$C(H,e)}
      ${ZC(H,e)}
      ${yC(H,e)}
      ${bC(H,e)}
      ${SC(H,e)}
      ${V?RC(H,e):""}
      ${e.zones?DV(H,e):""}
    </div>`}function PC(H,e){let{t:C,hass:t,expanded:V}=e;if(H.readonly){let L=H.frost?`<span class="tag bad">${d("frost")}</span>`:"";return`
      <div class="room readonly" data-room="${a(H.key)}">
        <div class="line">
          <div class="name">${a(H.name)}</div>
          <div class="spacer"></div>
          ${L}
          <div class="temp">${a(G1(H.temperature,t))}</div>
        </div>
      </div>`}let r=[];return H.suggestion&&r.push(`<span class="mark accent-${H.suggestion.accent}" title="${a(C(`suggestion.${H.suggestion.key}`,H.suggestion.key))}">${d(H.suggestion.icon)}</span>`),H.window?.warn&&r.push(`<span class="mark warn" title="${a(C(`window.${H.window.state}`))}">${d(H.window.icon)}</span>`),H.learning&&r.push(`<span class="mark" title="${a(C("ui.learning"))}">${d("timer")}</span>`),H.lagging&&r.push(`<span class="mark warn" title="${a(C("ui.lagging"))}">${d("alert")}</span>`),H.schedule?.own&&r.push(`<span class="mark" title="${a(wC(H,{t:C,hass:t}))}">${d("calendar")}</span>`),H.comfort?.level&&r.push(`<span class="mark comfort-${H.comfort.level}" title="${a(H.comfort.text||"")}">${d("target")}</span>`),`
    <div class="room compact${V?" open":""}" data-room="${a(H.key)}">
      <div class="line" data-action="toggle-room" data-room="${a(H.key)}">
        <div class="name">${a(H.name)}</div>
        <div class="spacer"></div>
        <div class="marks">${r.join("")}</div>
        <div class="nums">
          <span class="temp">${a(G1(H.temperature,t))}</span>
          <span class="goal">${a(H.target===null?"":G1(H.target,t))}</span>
        </div>
        <span class="quick">${TC(H,e)}</span>
        ${d(V?"chevron_up":"chevron")}
      </div>
      ${V?`${OC(H,e)}${EC(H,e)}${kC(H,e)}${$C(H,e)}${ZC(H,e)}${yC(H,e)}${bC(H,e)}${SC(H,e)}${RC(H,e)}`:""}
    </div>`}function F2({hass:H,config:e,room:C,action:t,target:V}){let r=(L,i,o)=>H?.callService?.(L,i,o);if(t==="step"){let L=Number(V.dataset.dir);if(C.climate){let n=C.target??C.temperature;if(n==null)return!1;let M=C.climate.step||X,s=Math.min(C.climate.max??k1,Math.max(C.climate.min??w1,n+L*M));return s===n?!1:(r("climate","set_temperature",{entity_id:C.climate.entity,temperature:s}),!0)}let i=C.override.value??C.target??C.temperature;if(i==null||!C.override.entity)return!1;let o=Math.min(k1,Math.max(w1,i+L*X));return o===i?!1:(r("input_number","set_value",{entity_id:C.override.entity,value:o}),!0)}if(t==="swing")return C?.swing?(r("climate","set_swing_mode",{entity_id:C.swing.entity,swing_mode:V.dataset.value}),!0):!1;if(t==="hvac")return C.climate?(r("climate","set_hvac_mode",{entity_id:C.climate.entity,hvac_mode:V.dataset.value}),!0):!1;if(t==="source")return r("input_select","select_option",{entity_id:C.source.entity,option:V.value}),!0;if(t==="aggregation")return r("input_select","select_option",{entity_id:C.aggregation.entity,option:V.value}),!0;if(t==="zone-step"){let L=V.dataset.entity,i=Number(H?.states?.[L]?.state);if(!L||!Number.isFinite(i))return!1;let o=Number(H.states[L].attributes?.step)||X,n=Math.min(Number(H.states[L].attributes?.max??k1),Math.max(Number(H.states[L].attributes?.min??w1),i+Number(V.dataset.dir)*o));return n===i?!1:(r("input_number","set_value",{entity_id:L,value:n}),!0)}if(t==="override"||t==="override-until"||t==="override-cancel"){let L=e?.override_script||"script.futes_felulbiralas",[,i]=L.split(".");if(!i)return!1;let o={szoba:C.key};if(t==="override"){let n=Number(V.dataset.hours);if(!Number.isFinite(n)||n<=0)return!1;o.orak=n}else if(t==="override-until"){let n=V.value;if(!n||V.dataset.sent===n)return!1;V.dataset.sent=n,o.meddig=n}else o.vege=!0;return r("script",i,o),!0}if(t==="boost"){let L=e?.boost_script||"script.futes_boost",[,i]=L.split(".");return i?(r("script",i,{szoba:C.key}),!0):!1}return!1}var QV=`
:host {
  --ht-gas: #e8710a;
  --ht-ac: #1a73e8;
  --ht-cool: #00acc1;
  --ht-hybrid: #8e44ad;
  --ht-frost: #7fc6e8;
  --ht-idle: var(--ap-muted);
  --ht-ok: var(--success-color, #43a047);
  --ht-warn: var(--warning-color, #fb8c00);
  --ht-bad: var(--error-color, #db4437);
}
.wrap.accent-gas { --ap-accent: var(--ht-gas); }
.wrap.accent-ac { --ap-accent: var(--ht-ac); }
.wrap.accent-cool { --ap-accent: var(--ht-cool); }
.wrap.accent-hybrid { --ap-accent: var(--ht-hybrid); }
.wrap.accent-frost { --ap-accent: var(--ht-frost); }
.wrap.accent-idle { --ap-accent: var(--ht-idle); }

/* An inline mdi path has no intrinsic size, so an icon dropped into a plain
   text line - the night note under the bands - would render enormous. Every
   context rule below is more specific, so this only catches the gaps. */
.icon { width: 16px; height: 16px; }

/* the header's status group travels together and drops to its own line on a
   narrow card rather than forcing the card wider than its column */
.header { flex-wrap: wrap; }
.header .meta { display: flex; align-items: center; gap: 8px; margin-left: auto; }
.header > div:first-child { min-width: 0; }

/* ---------- tags ---------- */
.tag {
  display: inline-flex; align-items: center; gap: 5px; padding: 3px 8px; border-radius: 999px;
  font-size: .72rem; font-weight: 600; white-space: nowrap;
  background: color-mix(in srgb, var(--ap-accent) 14%, transparent); color: var(--ap-accent);
}
.tag .icon { width: 13px; height: 13px; }
.tag.warn { background: color-mix(in srgb, var(--ht-warn) 18%, transparent); color: var(--ht-warn); }
.tag.bad { background: color-mix(in srgb, var(--ht-bad) 18%, transparent); color: var(--ht-bad); }
.tag.idle { background: color-mix(in srgb, var(--ap-text) 8%, transparent); color: var(--ap-muted); }

/* ---------- gas budget bar ---------- */
.gasbar { position: relative; height: 22px; border-radius: 999px; background: var(--ap-line); overflow: hidden; }
.gasbar .fill { position: absolute; inset: 0 auto 0 0; border-radius: 999px; transition: width .6s ease; }
.gasbar.level-ok .fill { background: linear-gradient(90deg, color-mix(in srgb, var(--ht-ok) 55%, transparent), var(--ht-ok)); }
.gasbar.level-warn .fill { background: linear-gradient(90deg, color-mix(in srgb, var(--ht-warn) 55%, transparent), var(--ht-warn)); }
.gasbar.level-bad .fill { background: linear-gradient(90deg, color-mix(in srgb, var(--ht-bad) 55%, transparent), var(--ht-bad)); }
/* the reserve is not spendable, so it is drawn as a wall at the far end */
.gasbar .reserve {
  position: absolute; top: 0; bottom: 0; right: 0;
  background: repeating-linear-gradient(135deg,
    color-mix(in srgb, var(--ap-text) 22%, transparent) 0 6px, transparent 6px 12px);
}
/* where the house is allowed to be today - the pace marker */
.gasbar .pace { position: absolute; top: -3px; bottom: -3px; width: 3px; border-radius: 2px; background: var(--ap-text); }
.gasbar .pace::after {
  content: ''; position: absolute; left: 50%; top: -3px; width: 7px; height: 7px;
  transform: translateX(-50%) rotate(45deg); background: var(--ap-text);
}
.barline { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.barline .big { font-size: 1.25rem; font-weight: 700; color: var(--ap-text); font-variant-numeric: tabular-nums; }
.barline .mj { font-size: .76rem; color: var(--ap-muted); }
.legend { display: flex; flex-wrap: wrap; gap: 10px 16px; font-size: .74rem; color: var(--ap-muted); }
.legend .dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; margin-right: 5px; vertical-align: baseline; }
.legend .dot.pace { border-radius: 2px; background: var(--ap-text); }
.legend .dot.reserve { background: color-mix(in srgb, var(--ap-text) 30%, transparent); }

.wrap.cooling [data-section="gas"],
.wrap.cooling [data-section="pace"] { opacity: .55; }

/* ---------- pace ---------- */
.pacegrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(132px, 1fr)); gap: 10px; }
.pacebox { padding: 10px 12px; border-radius: 12px; background: color-mix(in srgb, var(--ap-text) 5%, transparent); display: grid; gap: 2px; }
.pacebox .k { font-size: .7rem; text-transform: uppercase; letter-spacing: .05em; color: var(--ap-muted); }
.pacebox .v { font-size: 1.05rem; font-weight: 700; color: var(--ap-text); font-variant-numeric: tabular-nums; }
.pacebox .u { font-size: .72rem; color: var(--ap-muted); }
.pacebox.over .v { color: var(--ht-bad); }

/* ---------- source hero ---------- */
.sourcebox { display: flex; align-items: center; gap: 14px; }
.sourcebox .ring {
  width: 56px; height: 56px; border-radius: 50%; flex: 0 0 auto;
  display: grid; place-items: center;
  background: color-mix(in srgb, var(--ap-accent) 16%, transparent);
  color: var(--ap-accent);
}
.sourcebox .ring .icon { width: 30px; height: 30px; }
.sourcebox .label { font-size: 1.3rem; font-weight: 700; color: var(--ap-accent); line-height: 1.15; }
.sourcebox .why { font-size: .84rem; color: var(--ap-muted); line-height: 1.35; }

/* ---------- segmented controls ---------- */
.seg { display: flex; flex-wrap: wrap; gap: 6px; }
.seg button {
  flex: 1 1 auto; min-width: 84px;
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 8px 10px; border-radius: 12px; cursor: pointer;
  border: 1px solid var(--ap-line); background: transparent; color: var(--ap-text);
  font: inherit; font-size: .8rem; font-weight: 600;
}
.seg button .icon { width: 16px; height: 16px; color: var(--ap-muted); }
.seg button[aria-pressed="true"] {
  background: color-mix(in srgb, var(--ap-accent) 16%, transparent);
  border-color: color-mix(in srgb, var(--ap-accent) 45%, transparent);
  color: var(--ap-accent);
}
.seg button[aria-pressed="true"] .icon { color: var(--ap-accent); }
.seg button:active:not([disabled]) { transform: scale(.98); }
.seg button[disabled] { opacity: .4; cursor: not-allowed; }

/* ---------- meter ---------- */
.away { display: grid; gap: 8px; margin: 4px 0 10px; padding: 10px 12px; border-radius: 12px; background: var(--ap-tile, rgba(127,127,127,.08)); }
.away-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.away-label { font-size: .85rem; color: var(--ap-muted); }
.away-step { display: inline-flex; align-items: center; gap: 8px; }
.away-step b { min-width: 4.5em; text-align: center; }
.away input[type="datetime-local"] { font: inherit; color: inherit; background: transparent; border: 1px solid var(--ap-line, rgba(127,127,127,.3)); border-radius: 8px; padding: 4px 6px; }
.meter { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 10px; }
.meter .field { display: grid; gap: 4px; flex: 1 1 150px; }
.meter .field span { font-size: .7rem; text-transform: uppercase; letter-spacing: .05em; color: var(--ap-muted); }
.meter input {
  font: inherit; font-size: 1rem; font-weight: 600; padding: 9px 10px; border-radius: 10px;
  border: 1px solid var(--ap-line); background: var(--card-background-color, #fff);
  color: var(--ap-text); width: 100%; box-sizing: border-box;
}

/* ---------- confirm ---------- */
.confirm {
  display: grid; gap: 10px; padding: 12px; border-radius: 14px;
  background: color-mix(in srgb, var(--ht-warn) 16%, transparent);
}
.confirm .q { font-size: .9rem; font-weight: 600; color: var(--ap-text); }
.confirm .hint { font-size: .78rem; color: var(--ap-muted); }
.confirm .row { display: flex; gap: 8px; flex-wrap: wrap; }

/* ---------- room rows ---------- */
.rooms { display: grid; gap: 8px; }
.room {
  display: grid; gap: 8px; padding: 10px 12px; border-radius: 14px;
  background: color-mix(in srgb, var(--ap-text) 5%, transparent);
}
.room.readonly { background: transparent; border: 1px dashed var(--ap-line); }
/* a room row has to be able to give way: the name wraps and the tags drop to
   their own line rather than making the whole card too wide for a phone */
.room .line { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.room .line .name { min-width: 0; }
.room .line > div:last-child { margin-left: auto; text-align: right; }
.room .name { font-size: .92rem; font-weight: 600; color: var(--ap-text); }
.room .spacer { flex: 1; }
.room .temp { font-size: 1.25rem; font-weight: 700; color: var(--ap-text); font-variant-numeric: tabular-nums; }
.room .goal { font-size: .82rem; color: var(--ap-muted); font-variant-numeric: tabular-nums; }
.room .parts { display: flex; flex-wrap: wrap; gap: 4px 12px; font-size: .74rem; color: var(--ap-muted); }
.room .parts b { font-weight: 700; color: var(--ap-text); }
.room .parts .lead { color: var(--ap-accent); }
.room .parts .out { text-decoration: line-through; opacity: .7; }
.room .note { font-size: .74rem; color: var(--ap-muted); }
.room .note.trend { display: flex; align-items: center; gap: 5px; }
.note.bad { display: flex; align-items: center; gap: 6px; color: var(--ht-bad); }
.note.bad .icon { width: 15px; height: 15px; }
.room .note.trend .icon { width: 14px; height: 14px; }
.room .controls { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.step-btn {
  width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center;
  border: 1px solid var(--ap-line); background: transparent; color: var(--ap-text);
  font: inherit; font-size: 1.1rem; font-weight: 700; cursor: pointer; padding: 0;
}
.step-btn:active:not([disabled]) { transform: scale(.95); }
.controls select {
  font: inherit; font-size: .82rem; padding: 7px 9px; border-radius: 10px;
  border: 1px solid var(--ap-line); background: var(--card-background-color, #fff); color: var(--ap-text);
}
.step-btn[disabled] { opacity: .35; cursor: not-allowed; }

/* ---------- compact room row (house card list) ---------- */
.room.compact { padding: 8px 10px; gap: 6px; }
/* the whole line opens the room; the setpoint buttons inside it still act as
   buttons, because the nearest [data-action] wins */
.room.compact .line { cursor: pointer; gap: 8px; }
.room.compact .line > .icon { width: 18px; height: 18px; color: var(--ap-muted); flex: 0 0 auto; }
.room.compact .nums { display: flex; align-items: baseline; gap: 6px; white-space: nowrap; }
.room.compact .nums .temp { font-size: 1.05rem; }
.room.compact .nums .goal { font-size: .78rem; }
.room.compact .marks { display: flex; gap: 4px; flex: 0 0 auto; }
.room.compact .quick { display: inline-flex; gap: 6px; flex: 0 0 auto; }
.room.compact .step-btn { width: 30px; height: 30px; font-size: 1rem; }
.mark { display: inline-grid; place-items: center; width: 26px; height: 26px; border-radius: 8px;
  background: color-mix(in srgb, var(--ap-accent) 14%, transparent); color: var(--ap-accent); }
.mark .icon { width: 15px; height: 15px; }
.mark.warn { background: color-mix(in srgb, var(--ht-warn) 18%, transparent); color: var(--ht-warn); }
/* a room can be heated differently from the house, so its own row carries
   its own accent rather than borrowing the card's */
.accent-gas { --ap-accent: var(--ht-gas); }
.accent-ac { --ap-accent: var(--ht-ac); }
.accent-cool { --ap-accent: var(--ht-cool); }
.accent-hybrid { --ap-accent: var(--ht-hybrid); }
.accent-frost { --ap-accent: var(--ht-frost); }
.accent-idle { --ap-accent: var(--ht-idle); }
.suggest { display: flex; align-items: center; gap: 8px; }

/* ---------- comfort colours ---------- */
.tag.comfort-cold, .mark.comfort-cold { background: color-mix(in srgb, #3f6fd8 18%, transparent); color: #3f6fd8; }
.tag.comfort-good, .mark.comfort-good { background: color-mix(in srgb, var(--ht-ok) 18%, transparent); color: var(--ht-ok); }
.tag.comfort-warm, .mark.comfort-warm { background: color-mix(in srgb, var(--ht-warn) 18%, transparent); color: var(--ht-warn); }
.tag.comfort-hot, .mark.comfort-hot { background: color-mix(in srgb, var(--ht-bad) 18%, transparent); color: var(--ht-bad); }

/* the thermostat's mode buttons sit in a room row, so they are smaller than
   the house-wide ones */
.seg.small button { min-width: 62px; padding: 6px 8px; font-size: .78rem; }

/* ---------- 24 hour sparkline ---------- */
.spark { display: flex; align-items: stretch; gap: 6px; }
.spark svg { flex: 1 1 auto; height: 46px; width: 100%; overflow: visible; }
.spark path { fill: none; vector-effect: non-scaling-stroke; }
.spark path.measured { stroke: var(--ap-accent); stroke-width: 1.8; stroke-linejoin: round; stroke-linecap: round; }
.spark path.target { stroke: var(--ap-muted); stroke-width: 1.2; stroke-dasharray: 3 3; opacity: .8; }
.spark .scale { display: flex; flex-direction: column; justify-content: space-between;
  font-size: .64rem; color: var(--ap-muted); font-variant-numeric: tabular-nums; }

/* ---------- per-room zone setpoints ---------- */
.zoneset { display: grid; gap: 6px; margin-top: 4px; }
.zonerow { display: flex; align-items: center; gap: 8px; }
.zonerow .zname { font-size: .82rem; color: var(--ap-text); }
.zonerow .zval { font-size: .9rem; font-weight: 700; color: var(--ap-text);
  font-variant-numeric: tabular-nums; min-width: 62px; text-align: center; }

/* ---------- schedule ---------- */
.days { display: flex; gap: 6px; flex-wrap: wrap; }
.days button {
  flex: 1 1 auto; min-width: 38px; padding: 7px 0; border-radius: 10px;
  border: 1px solid var(--ap-line); background: transparent; color: var(--ap-text);
  font: inherit; font-size: .8rem; font-weight: 600; cursor: pointer;
}
.days button[aria-pressed="true"] { background: var(--ap-accent); border-color: transparent; color: var(--text-primary-color, #fff); }
.days button.today { box-shadow: inset 0 -3px 0 color-mix(in srgb, var(--ap-accent) 60%, transparent); }

.timeline { display: flex; height: 30px; border-radius: 10px; overflow: hidden; background: var(--ap-line); }
.timeline .seg-block { position: relative; min-width: 2px; }
.timeline .seg-block[data-selected="true"] { outline: 2px solid var(--ap-text); outline-offset: -2px; }
.hours { display: flex; justify-content: space-between; font-size: .66rem; color: var(--ap-muted); }

.slots { display: grid; gap: 6px; }
.slot { display: flex; align-items: center; gap: 8px; padding: 7px 10px; border-radius: 12px;
  background: color-mix(in srgb, var(--ap-text) 5%, transparent); flex-wrap: wrap; }
/* the setpoint summary is the first thing to move to a line of its own */
.slot .temps { flex: 1 1 100%; order: 10; }
.slot .swatch { width: 12px; height: 12px; border-radius: 4px; flex: 0 0 auto; }
.slot .time { font-size: .86rem; font-weight: 700; color: var(--ap-text); font-variant-numeric: tabular-nums; }
.slot .zone { font-size: .82rem; color: var(--ap-text); }
.slot .temps { font-size: .72rem; color: var(--ap-muted); }
.slot .spacer { flex: 1; }
.slot select, .slot input[type="time"] {
  font: inherit; font-size: .82rem; padding: 5px 7px; border-radius: 9px; min-width: 0;
  border: 1px solid var(--ap-line); background: var(--card-background-color, #fff); color: var(--ap-text);
}

.ztable { width: 100%; border-collapse: collapse; font-size: .8rem; }
.ztable th, .ztable td { padding: 5px 4px; text-align: center; }
.ztable th { font-size: .68rem; text-transform: uppercase; letter-spacing: .04em; color: var(--ap-muted); font-weight: 600; }
.ztable th.rowhead, .ztable td.rowhead { text-align: left; white-space: nowrap; }
.ztable td .cell { display: inline-flex; align-items: center; gap: 4px; }
.ztable td .val { min-width: 42px; font-weight: 700; color: var(--ap-text); font-variant-numeric: tabular-nums; }
/* the editable cells had no background of their own, so a dark theme left
   the card's light text on the browser's white default */
.ztable td input.val { font-family: inherit; font-size: inherit; padding: 4px 6px; border-radius: 8px;
  border: 1px solid var(--ap-line); background: var(--card-background-color, #fff); }
.ztable .zdot { width: 9px; height: 9px; border-radius: 3px; display: inline-block; margin-right: 6px; }
/* a wide table scrolls inside the card instead of widening it */
.tablewrap { overflow-x: auto; min-width: 0; }
.section { min-width: 0; }
.controls { min-width: 0; }
.controls.hold { margin-top: 6px; }
.controls.hold .chip { padding: 5px 10px; font-size: .8rem; }
.hold-label { font-size: .8rem; color: var(--ap-muted); }
.hold-until { gap: 4px; }
.hold-until input[type="time"] {
  font: inherit; font-size: .8rem; border: none; background: transparent; color: var(--ap-text);
  padding: 0; width: auto; min-width: 5.5em;
}
.controls select { max-width: 100%; }

.tabs { display: flex; gap: 6px; }
.tabs button {
  padding: 6px 14px; border-radius: 999px; border: 1px solid var(--ap-line);
  background: transparent; color: var(--ap-text); font: inherit; font-size: .8rem; font-weight: 600; cursor: pointer;
}
.tabs button[aria-pressed="true"] { background: color-mix(in srgb, var(--ap-accent) 16%, transparent); border-color: color-mix(in srgb, var(--ap-accent) 45%, transparent); color: var(--ap-accent); }

.muted { font-size: .76rem; color: var(--ap-muted); }
.empty { display: grid; gap: 8px; justify-items: center; padding: 22px 8px; color: var(--ap-muted); text-align: center; }
.empty .icon { width: 42px; height: 42px; opacity: .5; }

/* segments: the day as the household's own phases */
.seg-strip { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: .8rem; }
.seg-step { display: inline-flex; align-items: center; padding: 4px 10px; border-radius: 999px;
  background: color-mix(in srgb, var(--ap-text) 6%, transparent); color: var(--ap-text); }
.seg-step.on { background: color-mix(in srgb, var(--ap-accent) 18%, transparent); color: var(--ap-accent); font-weight: 700; }
.seg-arrow { color: var(--ap-muted); }
.seg-row.active { box-shadow: inset 3px 0 0 var(--ap-accent); }
.seg-row .seg-name { font-weight: 700; }
.seg-row .step-btn[aria-pressed="true"] { border-color: var(--ap-accent); color: var(--ap-accent); }
.seg-edit { display: grid; gap: 10px; padding: 12px; border-radius: 14px;
  border: 1px solid var(--ap-line); background: color-mix(in srgb, var(--ap-text) 3%, transparent); }
.seg-field { display: grid; gap: 4px; font-size: .76rem; color: var(--ap-muted); }
.seg-field input { font: inherit; font-size: .9rem; padding: 7px 9px; border-radius: 10px; min-width: 0;
  border: 1px solid var(--ap-line); background: var(--card-background-color, #fff); color: var(--ap-text); }
.seg-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.seg-check { display: flex; align-items: center; gap: 8px; font-size: .82rem; color: var(--ap-text); }
.seg-label { font-size: .76rem; color: var(--ap-muted); }
.seg-error { font-size: .8rem; color: var(--ht-bad); }
.seg-edit .ztable input.val { width: 4.2em; }
.ztable tr.on td.rowhead { font-weight: 700; }
.btn.danger { color: var(--ht-bad); border-color: color-mix(in srgb, var(--ht-bad) 40%, transparent); }
`,l2=z+QV;function BC(H,e,C){let{forecast:t,gas:V}=H,r=t.outlook;if(!r)return"";if(r.kind==="expected"){let o={until:V.daysLeft===null?e("ui.period_end"):YV(V.daysLeft,C),amount:h(r.amount,C,0),reserve:h(t.reserve||0,C,0),left:h(r.budgetLeft,C,0)};return S(e(`ui.expected_${r.state}`),o)}let L={balance:h(r.amount,C,1),reserve:h(t.reserve||0,C,0),left:h(r.budgetLeft,C,1)},i=r.state==="ok"?"ui.forecast_ok":r.state==="reserve"?"ui.forecast_reserve":"ui.forecast_bad";return S(e(i),L)}function YV(H,e){let C=new Date;return C.setDate(C.getDate()+Math.max(Math.round(H)-1,0)),C.toLocaleDateString(e?.locale?.language||e?.language||void 0,{month:"long",day:"numeric"})}var T0={language:"auto",compact:!1,animate:!0,show_gas:!0,show_pace:!0,show_forecast:!0,show_source:!0,show_mode:!0,show_meter:!0,show_rooms:!0,show_switches:!0,show_power_note:!1},qV=["header","alerts","gas","pace","source","mode","rooms","meter"],$0=class extends HTMLElement{static getConfigElement(){return document.createElement(N5)}static getStubConfig(){return{type:`custom:${S1}`}}constructor(){super(),this.attachShadow({mode:"open"}),this._sections={},this._signatures={},this._built=!1,this._pendingSeason=null,this._open=new Set}setConfig(e){this._config={...T0,...e||{}},this._signatures={},this._hass&&this._render()}set hass(e){this._hass=e,this._render()}get hass(){return this._hass}connectedCallback(){this._timer=window.setInterval(()=>this._render(),6e4)}disconnectedCallback(){this._timer&&window.clearInterval(this._timer),this._timer=void 0}getCardSize(){return 7}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_build(){let e=document.createElement("style");e.textContent=l2;let C=document.createElement("ha-card"),t=document.createElement("div");t.className="wrap",t.addEventListener("click",V=>this._onClick(V)),t.addEventListener("change",V=>this._onChange(V));for(let V of qV){let r=document.createElement("div");r.dataset.section=V,this._sections[V]=r,t.appendChild(r)}C.appendChild(t),this.shadowRoot.replaceChildren(e,C),this._wrap=t,this._built=!0}_render(){if(!this._hass||!this._config)return;this._built||this._build();let e=V1(H1(this._config,this._hass)),C=s2(this._hass,this._config),t=W5(this._hass,this._config).rooms;this._model=C,this._rooms=t;let V=["wrap",`accent-${C.source.accent}`];C.season.active==="hutes"&&V.push("cooling"),this._config.compact&&V.push("compact"),this._config.animate||V.push("no-animation");let r=V.join(" ");this._wrap.className!==r&&(this._wrap.className=r),this._section("header",this._headerHtml(C,e)),this._section("alerts",this._alertsHtml(C,t,e)),this._section("gas",this._config.show_gas?this._gasHtml(C,e):""),this._section("pace",this._config.show_pace?this._paceHtml(C,e):""),this._section("source",this._config.show_source?this._sourceHtml(C,e):""),this._section("mode",this._config.show_mode?this._modeHtml(C,e):""),this._section("rooms",this._config.show_rooms?this._roomsHtml(t,e):""),this._section("meter",this._config.show_meter?this._meterHtml(C,e):"")}_section(e,C){this._signatures[e]!==C&&(this._signatures[e]=C,this._sections[e].innerHTML=C,this._sections[e].hidden=!C,e==="meter"&&this._restoreMeterInput())}_headerHtml(e,C){let t=a(this._config.name||C("house_card_name")),V=e.season.active?`<div class="pill">${d(e.season.active==="hutes"?"snowflake":"heat")}${a(C(`season.${e.season.active}`))}</div>`:"",r=this._config.show_power_note?`<span class="tag bad" title="${a(C("ui.power_budget"))}">${d("alert")}${a(C("ui.power_budget"))}</span>`:"";return`
      <div class="header">
        <div>
          <div class="title" data-action="more-info">${t}</div>
        </div>
        <div class="spacer"></div>
        <div class="meta">${r}${V}</div>
      </div>`}_alertsHtml(e,C,t){let V=[];if(e.meter.stale&&V.push(`<div class="alert error">${d("alert")}<span>${a(t("ui.stale"))}</span></div>`),e.forecast.outlook?.state==="over"&&V.push(`<div class="alert">${d("heat")}<span>${a(BC(e,t,this._hass))}</span></div>`),e.season.active!=="atmeneti"){let r=b(this._hass,e.entities.outside);for(let L of gC(C,pC)){let i={room:L.name,minutes:L.window.minutes,state:t(`window.${L.window.state}`).toLowerCase(),temp:r===null?"":h(r,this._hass,0)},o=r===null?S(t("ui.window_warn"),i):S(t("ui.window_warn_cold"),i);V.push(`<div class="alert">${d("window_open")}<span>${a(o)}</span></div>`)}}return e.efficiency.inefficient&&V.push(`<div class="alert">${d("ac")}<span>${a(t("ui.inefficient"))}</span></div>`),e.flags.boiler===!1&&["gaz","hibrid"].includes(e.source.key)&&V.push(`<div class="alert">${d("info")}<span>${a(t("ui.boiler_off"))}</span></div>`),e.flags.ervLock&&V.push(`<div class="alert info">${d("info")}<span>${a(t("ui.erv_lock"))}</span></div>`),V.length?`<div class="alerts">${V.join("")}</div>`:""}_gasHtml(e,C){let{gas:t}=e;if(!t.ratios)return`<div class="section"><div class="section-title">${a(C("ui.budget"))}</div>
        <div class="muted">${a(C("ui.not_configured"))}</div></div>`;let V=n=>`${(n*100).toFixed(2)}%`,r=t.ratios.allowed===null?"":`<i class="pace" style="left:${V(t.ratios.allowed)}"></i>`,L=t.ratios.reserve?`<i class="reserve" style="width:${V(t.ratios.reserve)}"></i>`:"",i=t.usedMj===null||t.budgetMj===null?"":`<div class="mj">${a(S(C("ui.megajoule"),{value:h(t.usedMj,this._hass,0)}))} / ${a(S(C("ui.megajoule"),{value:h(t.budgetMj,this._hass,0)}))}</div>`,o=t.daysLeft===null?"":`<span>${a(S(C("ui.days_left"),{days:h(t.daysLeft,this._hass,0)}))}</span>`;return`
      <div class="section">
        <div class="section-title">${a(C("ui.budget"))}</div>
        <div class="barline">
          <div>
            <div class="big">${a(S(C("ui.used_of"),{used:h(t.used,this._hass,1),total:h(t.budget,this._hass,1)}))}</div>
            ${i}
          </div>
          <div class="muted">${a(C("ui.left"))}: <b>${a(h(t.left,this._hass,1))} m\xB3</b></div>
        </div>
        <div class="gasbar level-${t.level}">
          <i class="fill" style="width:${V(t.ratios.used)}"></i>
          ${L}${r}
        </div>
        <div class="legend">
          <span><i class="dot pace"></i>${a(C("ui.pace_marker"))}: ${a(h(t.allowed,this._hass,0))} m\xB3</span>
          <span><i class="dot reserve"></i>${a(C("ui.reserve"))}: ${a(h(t.reserve,this._hass,0))} m\xB3</span>
          ${o}
        </div>
      </div>`}_paceHtml(e,C){let{pace:t,forecast:V,gas:r}=e;if(t.actual===null&&!t.unknown&&t.heatingDaily===null)return"";let L=t.heatingDaily===null?null:t.heatingDaily+(t.hotWater||0),{seasonal:i}=V,n=[`<div class="pacebox${(i?V.outlook?.state==="over":L!==null&&t.actual!==null&&t.actual>L)?" over":""}">
        <div class="k">${a(C("ui.pace_actual"))}</div>
        <div class="v">${a(t.unknown?"\u2013":h(t.actual,this._hass,1))}</div>
        <div class="u">${a(t.unknown?C("ui.pace_unknown"):C("ui.per_day"))}</div>
      </div>`,L===null?"":`<div class="pacebox">
            <div class="k">${a(C(i?"ui.pace_average":"ui.pace_allowed"))}</div>
            <div class="v">${a(h(L,this._hass,1))}</div>
            <div class="u">${a(C("ui.per_day"))}</div>
          </div>`].join(""),M=t.lastsDays===null||i?"":r.daysLeft!==null&&t.lastsDays<r.daysLeft?`<div class="muted">${a(C("ui.lasts_short"))}</div>`:`<div class="muted">${a(S(C("ui.lasts"),{days:t.lastsDays}))}</div>`,s=t.hotWater===null?"":`<div class="muted">${a(S(C("ui.hot_water"),{value:h(t.hotWater,this._hass,1)}))}</div>`,l=!this._config.show_forecast||!V.outlook?"":`<div class="muted">${a(BC(e,C,this._hass))}</div>`;return`
      <div class="section">
        <div class="section-title">${a(C("ui.pace_title"))}</div>
        <div class="pacegrid">${n}</div>
        ${M}${s}${l}
      </div>`}_sourceHtml(e,C){if(!e.source.key)return"";let t=C(`source.${e.source.key}`,C("source.unknown")),V=e.source.reason?`<div class="why">${a(e.source.reason)}</div>`:"",{cop:r,cost:L,costUnit:i}=e.efficiency,o=[r===null?null:S(C("ui.cop"),{value:h(r,this._hass,1)}),L===null?null:`${h(L,this._hass,1)} ${i||C("ui.cost_unit")}`].filter(Boolean);return`
      <div class="section">
        <div class="section-title">${a(this._sourceTitle(e,C))}</div>
        <div class="sourcebox">
          <div class="ring">${d(e.source.icon)}</div>
          <div>
            <div class="label">${a(t)}</div>
            ${V}
            ${o.length?`<div class="why">${d("gauge")} ${a(o.join(" \xB7 "))}</div>`:""}
          </div>
        </div>
      </div>`}_sourceTitle(e,C){return e.source.cooling?C("ui.source_cooling"):e.source.key==="ki"?C("ui.source_idle"):C("ui.source_title")}_modeHtml(e,C){let t=this._segment(LC.filter(s=>!e.mode.options.length||e.mode.options.includes(s.key)),e.mode.key,"mode",C),V=this._segment(aC.filter(s=>!e.season.options.length||e.season.options.includes(s.key)),e.season.choice,"season",C),r=e.mode.key==="csak_gaz"&&["klima","hibrid"].includes(e.source.key)?`<div class="muted">${d("info")} ${a(C("ui.overridden"))}</div>`:"",L=e.season.outdoor3===null?"":`<div class="muted">${a(S(C("ui.outdoor_3day"),{value:h(e.season.outdoor3,this._hass,1)}))}</div>`,i=this._pendingSeason?`<div class="confirm">
          <div class="q">${a(C("ui.cool_confirm"))}</div>
          <div class="hint">${a(C("ui.cool_confirm_hint"))}</div>
          <div class="row">
            <button class="btn primary" type="button" data-action="season-confirm">${a(C("ui.yes"))}</button>
            <button class="btn" type="button" data-action="season-cancel">${a(C("ui.cancel"))}</button>
          </div>
        </div>`:"",o=(s,l,p,A)=>s===null?"":`<button class="chip" type="button" data-action="toggle-flag" data-entity="${a(l)}"
            aria-pressed="${s}">${d(p)}<span>${a(C(A))}</span></button>`,M=[o(e.flags.automation,e.entities.automation,"auto","ui.automation"),this._config.show_switches===!1?"":o(e.flags.boiler,e.entities.boiler,"heat","ui.boiler"),this._config.show_switches===!1?"":o(e.flags.ervLock,e.entities.erv_lock,"exhaust","ui.erv_lock_switch")].filter(Boolean).join("");return`
      <div class="section">
        ${M?`<div class="chips">${M}</div>`:""}
        <div class="section-title">${a(C("ui.mode_title"))}</div>
        <div class="seg" data-group="mode">${t}</div>
        ${this._awayHtml(e,C)}
        <div class="section-title">${a(C("ui.season_title"))}</div>
        <div class="seg" data-group="season">${V}</div>
        ${L}${r}${i}
      </div>`}_awayHtml(e,C){let t=e.away;if(!t?.available||!iC.includes(e.mode.key))return"";let V=l=>h(l,this._hass,1),r=t.target===null||e.mode.key==="fagyvedelem"?"":`<div class="away-row">
            <span class="away-label">${a(C(t.cooling?"ui.away_target_cool":"ui.away_target"))}</span>
            <span class="away-step">
              <button class="step-btn" type="button" data-action="away-step" data-value="-1"
                ${t.target<=t.min?"disabled":""} aria-label="-">&minus;</button>
              <b>${a(V(t.target))} &deg;C</b>
              <button class="step-btn" type="button" data-action="away-step" data-value="1"
                ${t.target>=t.max?"disabled":""} aria-label="+">+</button>
            </span>
          </div>`,L=l=>String(l).padStart(2,"0"),i=l=>`${l.getFullYear()}-${L(l.getMonth()+1)}-${L(l.getDate())}T${L(l.getHours())}:${L(l.getMinutes())}`,o=t.returnAt?`<button class="step-btn" type="button" data-action="away-return-clear"
          aria-label="${a(C("ui.away_return_clear"))}">&#10005;</button>`:"",n=new Date;n.setHours(0,0,0,0);let M=t.returnEntity?`<div class="away-row">
          <span class="away-label">${a(C("ui.away_return"))}</span>
          <span class="away-step">
            <input type="datetime-local" data-action="away-return" min="${i(n)}"
              value="${t.returnAt?i(t.returnAt):""}">
            ${o}
          </span>
        </div>`:"",s=[];return t.auto&&s.push(C("ui.away_auto")),t.returnAt&&t.start?s.push(S(C(t.cooling?"ui.away_start_cool":"ui.away_start"),{time:this._when(t.start),back:this._when(t.returnAt)})):t.returnAt||s.push(C("ui.away_no_return")),`
      <div class="away">
        ${r}${M}
        ${s.map(l=>`<div class="muted">${a(l)}</div>`).join("")}
      </div>`}_roomsHtml(e,C){if(!e.length)return"";let t={t:C,hass:this._hass,season:this._model.season.active,showBoost:!0};return`
      <div class="section">
        <div class="section-title">${a(C("rooms_card_name"))}</div>
        <div class="rooms">${e.map(V=>PC(V,{...t,expanded:this._open.has(V.key)})).join("")}</div>
      </div>`}_segment(e,C,t,V){return e.map(r=>`<button type="button" data-action="${t}" data-value="${a(r.key)}"
          aria-pressed="${r.key===C}">${d(r.icon)}<span>${a(V(`${t}.${r.key}`))}</span></button>`).join("")}_meterHtml(e,C){let{meter:t}=e,V=t.lastRead?`<div class="muted">${a(S(C("ui.meter_last"),{when:this._when(t.lastRead)}))}</div>`:"",r=t.value===null?"":`<div class="muted">${a(C("ui.meter_value"))}: <b>${a(h(t.value,this._hass,2))} m\xB3</b></div>`;return`
      <div class="section">
        <div class="section-title">${a(C("ui.meter_title"))}</div>
        ${r}
        <div class="meter">
          <label class="field">
            <span>${a(C("ui.meter_manual"))}</span>
            <!-- A number input is wrong here: on a Hungarian keyboard the
                 decimal key types a comma, which makes the field invalid, and
                 an invalid number input reads back as an empty string - so the
                 reading silently never arrived. A text field keeps what was
                 typed and the card does the parsing. -->
            <input type="text" inputmode="decimal" pattern="[0-9]*[.,]?[0-9]*"
              data-action="meter-input" autocomplete="off"
              placeholder="${a(h(t.manual??t.value,this._hass,2))}">
          </label>
          <button class="btn primary" type="button" data-action="meter-save">${d("check")}<span>${a(C("ui.meter_save"))}</span></button>
        </div>
        ${this._meterError?`<div class="note bad">${d("alert")} ${a(C("ui.meter_invalid"))}</div>`:""}
        ${V}
      </div>`}_when(e){let C=new Date,t=e.toDateString()===C.toDateString(),V=R(e,this._hass);if(t)return V;let r=this._hass?.locale?.language||"hu";try{return`${new Intl.DateTimeFormat(r,{month:"short",day:"numeric"}).format(e)} ${V}`}catch{return V}}_restoreMeterInput(){let e=this._sections.meter?.querySelector('[data-action="meter-input"]');e&&this._meterDraft!==void 0&&(e.value=this._meterDraft),e&&!e.dataset.bound&&(e.dataset.bound="1",e.addEventListener("input",()=>{this._meterDraft=e.value,this._meterError&&(this._meterError=!1,this._render())}))}_onClick(e){let C=e.target.closest("[data-action]");if(!C||C.hasAttribute("disabled"))return;let{action:t,value:V}=C.dataset,r=this._model;if(r)switch(t){case"more-info":this._moreInfo(r.entities.source);break;case"mode":this._select(r.entities.mode,V);break;case"season":this._chooseSeason(V);break;case"season-confirm":{let L=this._pendingSeason;this._pendingSeason=null,this._select(r.entities.season_select,L);break}case"season-cancel":this._pendingSeason=null,this._render();break;case"meter-save":this._saveMeter();break;case"away-step":{let L=r.away;if(!L?.targetEntity||L.target===null)break;let i=Math.min(L.max,Math.max(L.min,L.target+Number(V)*L.step));this._haptic("light"),this._call("input_number","set_value",{entity_id:L.targetEntity,value:Math.round(i*10)/10});break}case"away-return-clear":r.away?.returnEntity&&(this._haptic("light"),this._call("input_datetime","set_datetime",{entity_id:r.away.returnEntity,timestamp:Math.floor(Date.now()/1e3)-60}));break;case"toggle-flag":this._haptic("medium"),this._call("input_boolean","toggle",{entity_id:C.dataset.entity});break;case"toggle-room":this._open.has(C.dataset.room)?this._open.delete(C.dataset.room):this._open.add(C.dataset.room),this._render();break;case"step":case"boost":case"override":case"override-cancel":case"hvac":case"swing":this._roomAction(C);break;default:break}}_onChange(e){let C=e.target.closest("[data-action]");C&&["source","aggregation","override-until"].includes(C.dataset.action)&&this._roomAction(C),C?.dataset.action==="away-return"&&this._saveReturn(C.value)}_saveReturn(e){let C=this._model?.away?.returnEntity;if(!C||!e)return;let t=new Date(e);!Number.isFinite(t.getTime())||t.getTime()<=Date.now()||(this._haptic("light"),this._call("input_datetime","set_datetime",{entity_id:C,datetime:`${e.replace("T"," ")}:00`.slice(0,19)}))}_roomAction(e){let C=this._rooms?.find(V=>V.key===e.dataset.room);if(!C)return;F2({hass:this._hass,config:this._config,room:C,action:e.dataset.action,target:e})&&this._haptic(e.dataset.action==="boost"?"medium":"light")}_chooseSeason(e){if(e==="hutes"&&hC()){this._pendingSeason=e,this._render();return}this._pendingSeason=null,this._select(this._model.entities.season_select,e)}_saveMeter(){let C=this._sections.meter?.querySelector('[data-action="meter-input"]')?.value??"",t=String(C).trim().replace(/\s|\u00a0/g,"").replace(",","."),V=Number(t);if(t===""||!Number.isFinite(V)){this._meterError=!0,this._render();return}this._meterError=!1,this._meterDraft="",this._haptic("medium"),this._call("input_number","set_value",{entity_id:this._model.entities.manual,value:Math.round(V*1e3)/1e3}),this._render();let r=this._sections.meter?.querySelector('[data-action="meter-input"]');r&&(r.value="")}_select(e,C){!e||!C||(this._haptic("light"),this._call("input_select","select_option",{entity_id:e,option:C}))}_call(e,C,t){this._hass?.callService?.(e,C,t)}_haptic(e){this.dispatchEvent(new CustomEvent("haptic",{bubbles:!0,composed:!0,detail:e}))}_moreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}};function zC(){customElements.get(S1)||(customElements.define(S1,$0),window.customCards=window.customCards||[],window.customCards.push({type:S1,name:"F\u0171t\xE9s \xE9s g\xE1zkeret",description:"A g\xE1zkeret \xE1ll\xE1sa \xFCtemjel\xF6l\u0151vel, a napi \xFCtem, az akt\xEDv f\u0171t\xE9si forr\xE1s az indokl\xE1s\xE1val, \xFCzemm\xF3d- \xE9s \xE9vszakv\xE1lt\xF3, \xE9s a g\xE1z\xF3ra k\xE9zi leolvas\xE1sa.",preview:!0,documentationURL:"https://github.com/gabor-io/ha-appliance-custom-card"}),console.info(`%c ${S1} %c ${o2} `,"color:#fff;background:#e8710a;font-weight:700;border-radius:3px 0 0 3px","color:#e8710a;background:#fff3e0;font-weight:700;border-radius:0 3px 3px 0"))}var N0={language:"auto",compact:!1,animate:!0,show_controls:!0,show_parts:!0,show_boost:!0,show_history:null,show_zones:null},XV=Object.fromEntries(W1.map(H=>[H.key,H])),R0=class extends HTMLElement{static getConfigElement(){return document.createElement(P5)}static getStubConfig(){return{type:`custom:${y1}`,rooms:[]}}constructor(){super(),this.attachShadow({mode:"open"}),this._sections={},this._signatures={},this._built=!1,this._history={},this._historyAt=0}setConfig(e){this._config={...N0,...e||{}},this._signatures={},this._history={},this._historyAt=0,this._hass&&this._render()}set hass(e){this._hass=e,this._render(),this._loadHistory()}get hass(){return this._hass}connectedCallback(){this._timer=window.setInterval(()=>this._render(),6e4)}disconnectedCallback(){this._timer&&window.clearInterval(this._timer),this._timer=void 0}get _wantsHistory(){return this._config.show_history===null?!!this._only:!!this._config.show_history}get _wantsZones(){return this._config.show_zones===null?!!this._only:!!this._config.show_zones}async _loadHistory(){if(!this._wantsHistory||!this._hass?.callWS||this._historyLoading||Date.now()-this._historyAt<15*6e4)return;let e=this._rooms||[],C=[];for(let t of e)t.readonly||(t.historyEntity&&C.push(t.historyEntity),t.targetEntity&&C.push(t.targetEntity));if(C.length){this._historyLoading=!0;try{let t=new Date(Date.now()-dC*3600*1e3).toISOString(),V=C.filter(n=>!n.startsWith("climate.")),r=C.filter(n=>n.startsWith("climate.")),L=(n,M)=>n.length?this._hass.callWS({type:"history/history_during_period",start_time:t,entity_ids:n,minimal_response:!M,no_attributes:!M,significant_changes_only:!1}):Promise.resolve({}),[i,o]=await Promise.all([L(V,!1),L(r,!0)]);this._history={...i||{},...o||{}},this._historyAt=Date.now(),this._signatures={},this._render()}catch{this._historyAt=Date.now()}finally{this._historyLoading=!1}}}_series(e){if(!this._wantsHistory)return null;let C=(V,r)=>{let L=this._history?.[V];if(!Array.isArray(L))return[];let i=null;return L.map(o=>{r&&o.a?.current_temperature!==void 0&&(i=Number(o.a.current_temperature));let n=r?i:Number(o.s),M=Number(o.lu??o.lc);return Number.isFinite(n)&&Number.isFinite(M)?{t:M,v:n}:null}).filter(Boolean)},t=C(e.historyEntity,String(e.historyEntity).startsWith("climate."));return t.length<2?null:{points:t,targets:C(e.targetEntity,!1)}}_zones(e){if(!this._wantsZones)return null;let C=this._season==="hutes"?"hutes":"futes",t=!e.schedule?.own&&!this._config.zones?P2(this._hass,this._config):null;if(t?.ok){let L=U5(this._hass,this._config,C,[e],t.list);return t.list.map(i=>({key:i.id,label:i.nev,colour:i.colour,entity:L[i.id]?.[e.key]?.entity,value:L[i.id]?.[e.key]?.value??null})).filter(i=>i.entity&&this._hass.states[i.entity])}let V=this._config.zones||C1,r=z2(this._hass,this._config,C,[e]);return V.map(L=>({key:L,colour:XV[L]?.colour||"var(--ap-line)",entity:r[L]?.[e.key]?.entity,value:r[L]?.[e.key]?.value??null})).filter(L=>L.entity&&this._hass.states[L.entity])}getCardSize(){return 2+(this._rooms?.length||1)*2}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}get _only(){return this._config?.room||this._config?.szoba||null}_build(){let e=document.createElement("style");e.textContent=l2;let C=document.createElement("ha-card"),t=document.createElement("div");t.className="wrap",t.addEventListener("click",V=>this._onClick(V)),t.addEventListener("change",V=>this._onChange(V));for(let V of["header","rooms"]){let r=document.createElement("div");r.dataset.section=V,this._sections[V]=r,t.appendChild(r)}C.appendChild(t),this.shadowRoot.replaceChildren(e,C),this._wrap=t,this._built=!0}_render(){if(!this._hass||!this._config)return;this._built||this._build();let e=V1(H1(this._config,this._hass)),C=W5(this._hass,this._config),t=s2(this._hass,this._config),V=this._only,r=V?C.rooms.filter(n=>n.key===V):C.rooms;this._model=C,this._rooms=r,this._season=t.season.active;let i=["wrap",`accent-${V&&r[0]?.suggestion?.accent||t.source.accent}`];this._config.compact&&i.push("compact"),this._config.animate||i.push("no-animation");let o=i.join(" ");this._wrap.className!==o&&(this._wrap.className=o),this._section("header",this._headerHtml(r,e)),this._section("rooms",this._roomsHtml(r,e))}_section(e,C){this._signatures[e]!==C&&(this._signatures[e]=C,this._sections[e].innerHTML=C,this._sections[e].hidden=!C)}_headerHtml(e,C){let t=this._only,V=t?e[0]?.name||t:C("rooms_card_name");return`<div class="header"><div><div class="title">${a(this._config.name||V)}</div></div></div>`}_roomsHtml(e,C){if(!e.length)return`<div class="empty">${d("radiator")}<div>${a(C("ui.no_rooms"))}</div></div>`;let t={t:C,hass:this._hass,season:this._season,showControls:this._config.show_controls,showParts:this._config.show_parts,showBoost:this._config.show_boost};return`<div class="rooms">${e.map(V=>NC(V,{...t,series:this._series(V),zones:this._zones(V)})).join("")}</div>`}_room(e){return this._rooms?.find(C=>C.key===e)||null}_act(e){let C=e.target.closest("[data-action]");if(!C||C.hasAttribute("disabled"))return;if(C.dataset.action==="zone-step"){F2({hass:this._hass,config:this._config,room:null,action:"zone-step",target:C})&&this._haptic("light");return}let t=this._room(C.dataset.room);if(!t)return;F2({hass:this._hass,config:this._config,room:t,action:C.dataset.action,target:C})&&this._haptic(C.dataset.action==="boost"?"medium":"light")}_onClick(e){this._act(e)}_onChange(e){this._act(e)}_haptic(e){this.dispatchEvent(new CustomEvent("haptic",{bubbles:!0,composed:!0,detail:e}))}};function FC(){customElements.get(y1)||(customElements.define(y1,R0),window.customCards=window.customCards||[],window.customCards.push({type:y1,name:"F\u0171t\xE9s \u2013 szob\xE1k",description:"Szob\xE1nk\xE9nti m\xE9rt \xE9s c\xE9lh\u0151m\xE9rs\xE9klet, k\xE9zi fel\xFCl\xEDr\xE1s, forr\xE1sjavaslat az indokl\xE1s\xE1val, ablak\xE1llapot \xE9s boost \u2013 mindig helper entit\xE1sokon kereszt\xFCl. Egy szob\xE1ra sz\u0171k\xEDthet\u0151.",preview:!0,documentationURL:"https://github.com/gabor-io/ha-appliance-custom-card"}),console.info(`%c ${y1} %c ${o2} `,"color:#fff;background:#1a73e8;font-weight:700;border-radius:3px 0 0 3px","color:#1a73e8;background:#fff3e0;font-weight:700;border-radius:0 3px 3px 0"))}var B0={language:"auto",compact:!1,animate:!0,show_timeline:!0,show_zones:!0},j5=Object.fromEntries(W1.map(H=>[H.key,H])),DC=Object.fromEntries(Object.values(L1).map(H=>[H,[]])),IC=H=>String(H).length===5?`${H}:00`:String(H),P0=class extends HTMLElement{static getConfigElement(){return document.createElement(B5)}static getStubConfig(){return{type:`custom:${b1}`,rooms:[]}}constructor(){super(),this.attachShadow({mode:"open"}),this._sections={},this._signatures={},this._built=!1,this._day=U1[(new Date().getDay()+6)%7],this._tab=null,this._copyOpen=!1,this._blocksByEntity={},this._idByEntity={},this._group=0,this._loading=!1,this._error=null,this._segEdit=null,this._segBusy=!1,this._segError=null}setConfig(e){this._config={...B0,...e||{}},this._signatures={},this._blocksByEntity={},this._idByEntity={},this._group=0,this._hass&&this._render()}set hass(e){let C=this._hass;this._hass=e,(this._config?G5(this._config):[]).some(r=>!this._blocksByEntity[r.entity]||C?.states?.[r.entity]!==e?.states?.[r.entity])&&this._loadBlocks(),this._render()}get hass(){return this._hass}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:8,rows:"auto"}}get _groups(){return G5(this._config)}get _entity(){let e=this._groups;return(e[this._group]||e[0])?.entity}get _season(){return this._tab?this._tab:this._houseSeason==="hutes"?"hutes":"futes"}async _resolveScheduleId(e,C){if(this._config.schedule_id)return this._config.schedule_id;try{let r=await this._hass.callWS({type:"config/entity_registry/get",entity_id:C});if(r?.unique_id&&e.some(L=>L.id===r.unique_id))return r.unique_id}catch{}if(e.length===1)return e[0].id;let t=C.split(".")[1];return e.find(r=>String(r.name||"").toLowerCase().replace(/[^a-z0-9]+/g,"_")===t)?.id||null}async _loadBlocks(){if(this._loading||!this._hass?.callWS)return;let e=G5(this._config);if(e.some(C=>O(this._hass,C.entity))){this._loading=!0;try{let C=await this._hass.callWS({type:"schedule/list"}),t={},V={};for(let r of e){if(!O(this._hass,r.entity))continue;let L=r.id||await this._resolveScheduleId(C||[],r.entity),i=(C||[]).find(o=>o.id===L);V[r.entity]=L,t[r.entity]=i?Object.fromEntries(Object.values(L1).map(o=>[o,i[o]||[]])):{...DC},i?.name&&(this._names={...this._names,[r.entity]:i.name})}this._blocksByEntity=t,this._idByEntity=V,this._error=null}catch(C){this._error=String(C?.message||C)}finally{this._loading=!1,this._signatures={},this._render()}}}async _save(e){let C=this._entity,t=this._idByEntity[C];if(!(!t||!this._hass?.callWS)){this._blocksByEntity={...this._blocksByEntity,[C]:e},this._signatures={},this._render();try{await this._hass.callWS({type:"schedule/update",schedule_id:t,name:this._names?.[C]||this._config.name||"F\u0171t\xE9s",...e})}catch(V){this._error=String(V?.message||V),this._loadBlocks()}}}_build(){let e=document.createElement("style");e.textContent=l2;let C=document.createElement("ha-card"),t=document.createElement("div");t.className="wrap",t.addEventListener("click",V=>this._onClick(V)),t.addEventListener("change",V=>this._onChange(V)),t.addEventListener("input",V=>this._onInput(V));for(let V of["header","tabs","days","timeline","slots","copy","zones"]){let r=document.createElement("div");r.dataset.section=V,this._sections[V]=r,t.appendChild(r)}C.appendChild(t),this.shadowRoot.replaceChildren(e,C),this._wrap=t,this._built=!0}_render(){if(!this._hass||!this._config)return;this._built||this._build();let e=V1(H1(this._config,this._hass)),C=s2(this._hass,this._config);this._houseSeason=C.season.active;let t=this._groups,V=t[this._group]||t[0],r=_C(this._hass,this._config,this._blocksByEntity[V.entity],V.entity),L=V.rooms.length?V.rooms:R2(this._config).filter(M=>!M.readonly);this._model=r,this._rooms=L;let i=["wrap",`accent-${this._season==="hutes"?"cool":"gas"}`];this._config.compact&&i.push("compact"),this._config.animate||i.push("no-animation");let o=i.join(" ");this._wrap.className!==o&&(this._wrap.className=o);let n=this._segmentsFor(V);if(this._segments=n,n){this._section("header",this._segHeaderHtml(n,e)),this._section("tabs",`${this._plansHtml(t,e)}${this._tabsHtml(e)}`),this._section("days",""),this._section("timeline",this._segStripHtml(n,e)),this._section("slots",this._segListHtml(n,L,e)),this._section("copy",""),this._section("zones",this._config.show_zones?this._segTableHtml(n,L,e):"");return}this._section("header",this._headerHtml(r,e)),this._section("tabs",`${this._plansHtml(t,e)}${this._tabsHtml(e)}`),this._section("days",r.ok?this._daysHtml(e):""),this._section("timeline",r.ok&&this._config.show_timeline?this._timelineHtml(r,e):""),this._section("slots",r.ok?this._bandsHtml(r,L,e):this._emptyHtml(r,e)),this._section("copy",this._copyHtml(e)),this._section("zones",this._config.show_zones?this._zonesHtml(r,L,e):"")}_segmentsFor(e){if(this._config.segments===!1)return null;let C=r1(this._config),t=this._config.schedule_entity||C.schedule;if(e.entity!==t||e.rooms.some(r=>r.scheduleEntity))return null;let V=P2(this._hass,this._config);return V.ok?V:null}_personNames(e){let C=Object.fromEntries(E0(this._hass).map(t=>[t.id,t.name]));return e.map(t=>C[t]||t)}_joinNames(e,C){return e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} ${C("seg.and")} ${e[e.length-1]}`}_segRule(e,C){if(e.tip==="ido"){let r=S(C("seg.rule_time"),{time:e.ido||"\u2013"});return e.elo?`${r} \xB7 ${C("seg.rule_preheat")}`:r}let t=this._joinNames(this._personNames(e.sz),C)||C("seg.nobody"),V=e.tip==="alszik"?"seg.rule_sleep":"seg.rule_wake";return`${S(C(V),{names:t})} \xB7 ${S(C("seg.rule_window"),{from:e.tol||"\u2013",to:e.tart||"\u2013"})}`}_segHeaderHtml(e,C){let t=a(this._config.name||C("schedule_card_name")),V=e.active,r=V?`<div class="pill">${d(V.tip==="alszik"?"night":"calendar")}${a(S(C("ui.current_zone"),{zone:V.nev}))}</div>`:"",L=[];V?.since&&L.push(S(C("seg.since"),{time:R(V.since,this._hass)})),e.next&&L.push(S(C("seg.next_preheat"),{zone:e.next.segment.nev,time:R(e.next.time,this._hass)}));let i=L.length?`<div class="sub">${a(L.join(" \xB7 "))}</div>`:"";return`
      <div class="header">
        <div>
          <div class="title">${t}</div>
          ${i}
        </div>
        <div class="spacer"></div>
        <div class="meta">${r}</div>
      </div>`}_segStripHtml(e,C){let t=e.list.map(V=>`<span class="seg-step${V.id===e.active?.id?" on":""}">
          <i class="zdot" style="background:${V.colour}"></i>${a(V.nev)}</span>`).join('<span class="seg-arrow">\u2192</span>');return`
      <div class="section">
        <div class="section-title">${a(C("seg.order_title"))}</div>
        <div class="seg-strip">${t}<span class="seg-arrow">\u21BA</span></div>
      </div>`}_segListHtml(e,C,t){let V=e.list.map((L,i)=>{let o=L.id===e.active?.id,n=this._segEdit&&this._segEdit.id===L.id;return`
          <div class="slot seg-row${o?" active":""}" data-seg="${a(L.id)}">
            <i class="swatch" style="background:${L.colour}"></i>
            <span class="zone seg-name">${a(L.nev)}</span>
            ${o?`<span class="tag">${a(t("seg.now"))}</span>`:""}
            <div class="spacer"></div>
            <button class="step-btn" type="button" data-action="seg-up" ${i===0?"disabled":""}
              title="${a(t("seg.move_up"))}">\u2191</button>
            <button class="step-btn" type="button" data-action="seg-down" ${i===e.list.length-1?"disabled":""}
              title="${a(t("seg.move_down"))}">\u2193</button>
            <button class="step-btn" type="button" data-action="seg-edit" aria-pressed="${!!n}"
              title="${a(t("seg.edit"))}">\u270E</button>
            <div class="temps">${a(this._segRule(L,t))}</div>
          </div>
          ${n?this._segEditHtml(e,C,t):""}`}).join(""),r=this._segEdit&&this._segEdit.id==="";return`
      <div class="section">
        <div class="section-title">${a(t("seg.list_title"))}</div>
        <div class="slots">${V}</div>
        ${r?this._segEditHtml(e,C,t):""}
        <div class="controls">
          ${r?"":`<button class="chip" type="button" data-action="seg-new">${d("clock")}<span>${a(t("seg.add"))}</span></button>`}
        </div>
        <div class="muted">${a(S(t("seg.hint"),{names:e.sleepFocus.join(", ")||"\u2013"}))}</div>
      </div>`}_segEditHtml(e,C,t){let V=this._segEdit,r=V.draft,L=V.id==="",i=!L&&V.id===e.active?.id,o=F5.map(l=>`<button class="chip" type="button" data-action="seg-type" data-value="${l}" aria-pressed="${r.tip===l}">
          ${d(l==="ido"?"clock":l==="alszik"?"night":"heat")}<span>${a(t(`seg.type_${l}`))}</span></button>`).join(""),n="";if(r.tip==="ido")n=`
        <label class="seg-field"><span>${a(t("seg.field_time"))}</span>
          <input type="time" data-seg-field="ido" value="${a(r.ido||"")}"></label>
        <label class="seg-check"><input type="checkbox" data-seg-field="elo" ${r.elo?"checked":""}>
          <span>${a(t("seg.field_preheat"))}</span></label>`;else{let l=E0(this._hass).map(p=>`<label class="chip"><input type="checkbox" data-seg-person="${a(p.id)}"
            ${r.sz.includes(p.id)?"checked":""}> <span>${a(p.name)}</span></label>`).join("");n=`
        <div class="seg-label">${a(t(r.tip==="alszik"?"seg.field_people_sleep":"seg.field_people_wake"))}</div>
        <div class="chips">${l}</div>
        <div class="seg-pair">
          <label class="seg-field"><span>${a(t("seg.field_from"))}</span>
            <input type="time" data-seg-field="tol" value="${a(r.tol||"")}"></label>
          <label class="seg-field"><span>${a(t("seg.field_until"))}</span>
            <input type="time" data-seg-field="tart" value="${a(r.tart||"")}"></label>
        </div>
        <div class="muted">${a(t("seg.field_window_hint"))}</div>`}let M=L?`<div class="seg-label">${a(t("seg.field_temps"))}</div>
        <div class="tablewrap"><table class="ztable">
          <thead><tr><th class="rowhead"></th>${C.map(l=>`<th>${a(l.name)}</th>`).join("")}</tr></thead>
          <tbody>${["futes","hutes"].map(l=>`<tr><td class="rowhead">${a(t(l==="hutes"?"ui.cooling_tab":"ui.heating_tab"))}</td>${C.map(p=>`<td><input class="val" type="number" step="${X}"
                    min="${T2[l].min}" max="${T2[l].max}"
                    value="${r.temps?.[l]?.[p.key]??""}"
                    data-seg-temp="${l}" data-room="${a(p.key)}"></td>`).join("")}</tr>`).join("")}</tbody>
        </table></div>`:"",s=this._segError?`<div class="seg-error">${a(this._segError)}</div>`:"";return`
      <div class="seg-edit">
        <label class="seg-field wide"><span>${a(t("seg.field_name"))}</span>
          <input type="text" maxlength="40" data-seg-field="nev" value="${a(r.nev||"")}"></label>
        <div class="seg-label">${a(t("seg.field_type"))}</div>
        <div class="chips">${o}</div>
        ${n}
        <label class="seg-check"><input type="checkbox" data-seg-field="korr" ${r.korr!==0?"checked":""}>
          <span>${a(t("seg.field_korr"))}</span></label>
        ${M}
        ${s}
        <div class="controls">
          <button class="btn primary" type="button" data-action="seg-save" ${this._segBusy?"disabled":""}>${a(this._segBusy?t("ui.saving"):t("ui.save"))}</button>
          <button class="btn" type="button" data-action="seg-cancel">${a(t("ui.cancel"))}</button>
          ${L||i?"":`<button class="btn" type="button" data-action="seg-switch">${a(t("seg.switch_now"))}</button>`}
          ${L||i||e.list.length<=2?"":`<button class="btn danger" type="button" data-action="seg-delete">${a(t("seg.delete"))}</button>`}
        </div>
      </div>`}_segTableHtml(e,C,t){if(!C.length)return`<div class="muted">${a(t("ui.no_rooms"))}</div>`;let V=U5(this._hass,this._config,this._season,C,e.list),r=C.map(i=>`<th>${a(i.name)}</th>`).join(""),L=e.list.map(i=>{let o=C.map(n=>{let M=V[i.id]?.[n.key],s=M?O(this._hass,M.entity):null;if(!s)return'<td class="muted">\u2013</td>';let l=T2[this._season==="hutes"?"hutes":"futes"],p=(A,u)=>{let c=Number(s.attributes?.[A]);return Number.isFinite(c)?c:u};return`<td><input class="val" type="number" step="${p("step",X)}"
              min="${p("min",l.min)}" max="${p("max",l.max)}"
              value="${M.value===null?"":M.value}"
              data-action="zone-temp" data-entity="${a(M.entity)}"></td>`}).join("");return`<tr${i.id===e.active?.id?' class="on"':""}>
          <td class="rowhead"><i class="zdot" style="background:${i.colour}"></i>${a(i.nev)}</td>
          ${o}
        </tr>`}).join("");return`
      <div class="section">
        <div class="section-title">${a(t("seg.temps_title"))} \xB7 ${a(this._season==="hutes"?t("ui.cooling_tab"):t("ui.heating_tab"))}</div>
        <div class="tablewrap">
          <table class="ztable">
            <thead><tr><th class="rowhead"></th>${r}</tr></thead>
            <tbody>${L}</tbody>
          </table>
        </div>
      </div>`}_segOpen(e){let C=this._segments;if(C){if(this._segError=null,e===""){let t=C.list.find(r=>r.id==="komfort")||C.list[0],V={futes:{},hutes:{}};for(let r of["futes","hutes"])for(let L of this._rooms){let i=t?O1(this._config,r,t.id,L.key):null,o=i?Number(this._hass.states[i]?.state):NaN;V[r][L.key]=Number.isFinite(o)?o:r==="hutes"?25.5:21}this._segEdit={id:"",draft:{nev:"",tip:"ido",ido:"12:00",elo:!1,sz:[],tol:"",tart:"",korr:1,temps:V}}}else{let t=C.list.find(V=>V.id===e);if(!t)return;this._segEdit={id:e,draft:{...t,sz:[...t.sz]}}}this._render()}}_segValidate(e,C,t){if(!String(e.nev||"").trim())return"seg.err_name";if(t){let V=O0(e.nev);if(!V)return"seg.err_name";if(C.list.some(r=>r.id===V))return"seg.err_exists"}if(e.tip==="ido"&&!/^\d{2}:\d{2}$/.test(e.ido||""))return"seg.err_time";if(e.tip!=="ido"){if(!e.sz.length)return"seg.err_people";if(!/^\d{2}:\d{2}$/.test(e.tol||"")||!/^\d{2}:\d{2}$/.test(e.tart||""))return"seg.err_window"}return null}async _segSave(){let e=this._segments,C=this._segEdit;if(!e||!C||this._segBusy)return;let t=V1(H1(this._config,this._hass)),V=C.id==="",r={...C.draft,nev:String(C.draft.nev||"").trim()},L=this._segValidate(r,e,V);if(L){this._segError=t(L),this._render();return}this._segBusy=!0,this._segError=null,this._render();try{if(V){let i=O0(r.nev),o=Math.max(0,...e.list.map(n=>n.s))+1;await this._segCreate(i,{...r,s:o},e)}else{let i=e.list.find(n=>n.id===C.id),o=N2({...i,...r});if(o.length>255)throw new Error(t("seg.err_long"));await this._hass.callService("input_text","set_value",{entity_id:i.entity,value:o})}this._segEdit=null}catch(i){this._segError=String(i?.message||i)}finally{this._segBusy=!1,this._signatures={},this._render()}}async _segCreate(e,C,t){let V=N2(C);if(V.length>255)throw new Error("255");let r=`${t.entities.prefix}${e}`;if(!this._hass.states[r]){let L=r.split(".")[1],i=await this._hass.callWS({type:"input_text/create",name:L,min:0,max:255,mode:"text",icon:"mdi:timeline-clock-outline"});i?.id&&await this._hass.callWS({type:"input_text/update",input_text_id:i.id,name:`F\u0171t\xE9s szakasz def ${C.nev}`,min:0,max:255,mode:"text",icon:"mdi:timeline-clock-outline"}).catch(()=>null)}for(let L of["futes","hutes"])for(let i of this._rooms){let o=O1(this._config,L,e,i.key),n=O1(this._config,L,"komfort",i.key);if(L==="hutes"&&!this._hass.states[n])continue;let M=T2[L],s=Number(C.temps?.[L]?.[i.key]);if(!this._hass.states[o]){let l=await this._hass.callWS({type:"input_number/create",name:o.split(".")[1],min:M.min,max:M.max,step:X,mode:"box",unit_of_measurement:"\xB0C",icon:L==="hutes"?"mdi:snowflake-thermometer":"mdi:thermometer"});l?.id&&await this._hass.callWS({type:"input_number/update",input_number_id:l.id,name:`${L==="hutes"?"H\u0171t\xE9s":"F\u0171t\xE9s"} z\xF3na ${C.nev} ${i.key}`,min:M.min,max:M.max,step:X,mode:"box",unit_of_measurement:"\xB0C",icon:L==="hutes"?"mdi:snowflake-thermometer":"mdi:thermometer"}).catch(()=>null)}if(Number.isFinite(s)){let l=Math.min(M.max,Math.max(M.min,s));await this._hass.callService("input_number","set_value",{entity_id:o,value:l})}}await this._hass.callService("input_text","set_value",{entity_id:r,value:V})}async _segDelete(){let e=this._segments,C=this._segEdit;if(!e||!C||C.id===""||C.id===e.active?.id)return;let t=V1(H1(this._config,this._hass));if(!window.confirm(S(t("seg.confirm_delete"),{name:C.draft.nev})))return;let V=e.list.find(L=>L.id===C.id);if(!V)return;this._segBusy=!0,this._render();let r=async(L,i)=>{if(!this._hass.states[L])return!0;try{let o=await this._hass.callWS({type:"config/entity_registry/get",entity_id:L});return o?.unique_id?(await this._hass.callWS({type:`${i}/delete`,[`${i}_id`]:o.unique_id}),!0):!1}catch{return!1}};try{if(!await r(V.entity,"input_text"))await this._hass.callService("input_text","set_value",{entity_id:V.entity,value:""});else for(let i of["futes","hutes"])for(let o of this._rooms)await r(O1(this._config,i,V.id,o.key),"input_number");this._segEdit=null}catch(L){this._segError=String(L?.message||L)}finally{this._segBusy=!1,this._signatures={},this._render()}}async _segMove(e,C){let t=this._segments?.list||[],V=t.findIndex(n=>n.id===e),r=t[V+C];if(V<0||!r)return;let L=t[V],i={...L,s:r.s===L.s?L.s+C:r.s},o={...r,s:L.s};await this._hass.callService("input_text","set_value",{entity_id:L.entity,value:N2(i)}),await this._hass.callService("input_text","set_value",{entity_id:r.entity,value:N2(o)})}async _segSwitch(e){let C=this._segments;if(!C)return;let t={...C.log,[e]:new Date};O(this._hass,C.entities.log)&&await this._hass.callService("input_text","set_value",{entity_id:C.entities.log,value:fC(t)}),await this._hass.callService("input_text","set_value",{entity_id:C.entities.active,value:e}),this._segEdit=null,this._render()}_onInput(e){let C=this._segEdit;if(!C)return;let t=e.target.dataset?.segField;if(t==="nev"||t==="ido"||t==="tol"||t==="tart")C.draft[t]=e.target.value;else if(e.target.dataset?.segTemp){let V=e.target.dataset.segTemp,r=e.target.dataset.room,L=e.target.value===""?NaN:Number(e.target.value);C.draft.temps=C.draft.temps||{futes:{},hutes:{}},C.draft.temps[V]=C.draft.temps[V]||{},Number.isFinite(L)?C.draft.temps[V][r]=L:delete C.draft.temps[V][r]}}_section(e,C){this._signatures[e]!==C&&(this._signatures[e]=C,this._sections[e].innerHTML=C,this._sections[e].hidden=!C)}_emptyHtml(e,C){let t=this._error?this._error:e.reason==="loading"?C("ui.loading"):C("ui.no_schedule");return`<div class="empty">${d("calendar")}<div>${a(t)}</div></div>`}_headerHtml(e,C){let t=a(this._config.name||C("schedule_card_name")),V=e.zoneNow?`<div class="pill">${d(j5[e.zoneNow]?.icon||"calendar")}${a(S(C("ui.current_zone"),{zone:C(`zone.${e.zoneNow}`,e.zoneNow)}))}</div>`:"",r=e.nextEvent?`<div class="sub">${a(S(C("ui.next_change"),{zone:C(`zone.${e.zoneNow===e.zoneOn?e.zoneOff:e.zoneOn}`),time:R(e.nextEvent,this._hass)}))}</div>`:"";return`
      <div class="header">
        <div>
          <div class="title">${t}</div>
          ${r}
        </div>
        <div class="spacer"></div>
        <div class="meta">${V}</div>
      </div>`}_plansHtml(e,C){return e.length<2?"":`
      <div class="tabs plans">
        ${e.map((t,V)=>`<button type="button" data-action="plan" data-value="${V}" aria-pressed="${V===this._group}">
                ${a(t.label||C("ui.plan_rooms"))}</button>`).join("")}
      </div>`}_tabsHtml(e){let C=this._season;return`
      <div class="tabs">
        <button type="button" data-action="tab" data-value="futes" aria-pressed="${C==="futes"}">${a(e("ui.heating_tab"))}</button>
        <button type="button" data-action="tab" data-value="hutes" aria-pressed="${C==="hutes"}">${a(e("ui.cooling_tab"))}</button>
      </div>`}_daysHtml(e){let C=U1[(new Date().getDay()+6)%7];return`
      <div class="days">
        ${U1.map(t=>`<button type="button" class="${t===C?"today":""}" data-action="day" data-value="${t}"
              aria-pressed="${t===this._day}" title="${a(e(`day_long.${t}`))}">${a(e(`day.${t}`))}</button>`).join("")}
      </div>`}_timelineHtml(e,C){let V=(e.days[this._day]||[]).map(r=>{let L=j5[r.zone]?.colour||"var(--ap-line)",i=(r.end-r.start)/1440*100,o=`${B2(r.start)}\u2013${B2(r.end)} ${C(`zone.${r.zone}`,r.zone)}`;return`<i class="seg-block" style="flex:0 0 ${i.toFixed(3)}%;background:${L}" title="${a(o)}"></i>`}).join("");return`
      <div class="section">
        <div class="section-title">${a(C("ui.timeline_title"))}</div>
        <div class="timeline">${V}</div>
        <div class="hours"><span>0</span><span>6</span><span>12</span><span>18</span><span>24</span></div>
      </div>`}_bandsHtml(e,C,t){let V=L1[this._day],r=e.blocks?.[V]||[],L=z2(this._hass,this._config,this._season,C),i=M=>C.map(s=>{let l=L[M]?.[s.key];return l&&l.value!==null?`${s.name} ${h(l.value,this._hass,1)}`:null}).filter(Boolean).join(" \xB7 "),o=r.map((M,s)=>{let l=j5[e.zoneOn];return`
          <div class="slot" data-index="${s}">
            <i class="swatch" style="background:${l?.colour||"var(--ap-line)"}"></i>
            <span class="zone">${a(t(`zone.${e.zoneOn}`,e.zoneOn))}</span>
            <input type="time" value="${a(String(M.from).slice(0,5))}" data-action="band-from">
            <span class="zone">\u2013</span>
            <input type="time" value="${a(String(M.to).slice(0,5))}" data-action="band-to">
            <div class="spacer"></div>
            <button class="step-btn" type="button" data-action="band-remove" title="${a(t("ui.remove_slot"))}">\u2212</button>
            <div class="temps">${a(i(e.zoneOn))}</div>
          </div>`}).join(""),n=`<div class="muted">${d("night")} ${a(S(t("ui.outside_bands"),{zone:t(`zone.${e.zoneOff}`,e.zoneOff)}))}${i(e.zoneOff)?` \xB7 ${a(i(e.zoneOff))}`:""}</div>`;return`
      <div class="section">
        <div class="section-title">${a(t("ui.slots_title"))}</div>
        <div class="slots">${o||`<div class="muted">${a(t("ui.no_bands"))}</div>`}</div>
        ${n}
        <div class="controls">
          <button class="chip" type="button" data-action="band-add">${d("clock")}<span>${a(t("ui.add_slot"))}</span></button>
          <button class="chip" type="button" data-action="copy-open">${d("calendar")}<span>${a(t("ui.copy_day"))}</span></button>
        </div>
        <div class="muted">${a(t("ui.schedule_hint"))}</div>
      </div>`}_copyHtml(e){if(!this._copyOpen)return"";let C=U1.filter(t=>t!==this._day).map(t=>`<label class="chip"><input type="checkbox" data-copy="${t}"> <span>${a(e(`day_long.${t}`))}</span></label>`).join("");return`
      <div class="section">
        <div class="section-title">${a(e("ui.copy_to"))}</div>
        <div class="chips">${C}</div>
        <div class="controls">
          <button class="btn primary" type="button" data-action="copy-apply">${a(e("ui.save"))}</button>
          <button class="btn" type="button" data-action="copy-cancel">${a(e("ui.cancel"))}</button>
        </div>
      </div>`}_zonesHtml(e,C,t){if(!C.length)return`<div class="muted">${a(t("ui.no_rooms"))}</div>`;let V=this._config.zones||e.zones||C1,r=z2(this._hass,this._config,this._season,C),L=C.map(o=>`<th>${a(o.name)}</th>`).join(""),i=V.map(o=>{let n=j5[o],M=C.map(s=>{let l=r[o]?.[s.key];return!l||!O(this._hass,l.entity)?'<td class="muted">\u2013</td>':`<td><input class="val" type="number" step="${X}" min="${w1}" max="${k1}"
              value="${l.value===null?"":l.value}"
              data-action="zone-temp" data-entity="${a(l.entity)}"></td>`}).join("");return`<tr>
          <td class="rowhead"><i class="zdot" style="background:${n?.colour||"var(--ap-line)"}"></i>${a(t(`zone.${o}`,o))}</td>
          ${M}
        </tr>`}).join("");return`
      <div class="section">
        <div class="section-title">${a(t("ui.zones_title"))} \xB7 ${a(this._season==="hutes"?t("ui.cooling_tab"):t("ui.heating_tab"))}</div>
        <div class="tablewrap">
          <table class="ztable">
            <thead><tr><th class="rowhead"></th>${L}</tr></thead>
            <tbody>${i}</tbody>
          </table>
        </div>
      </div>`}_onClick(e){let C=e.target.closest("[data-action]");if(!C||C.hasAttribute("disabled"))return;let{action:t,value:V}=C.dataset;switch(t){case"plan":this._group=Number(V),this._signatures={},this._render();break;case"tab":this._tab=V,this._signatures={},this._render();break;case"day":this._day=V,this._render();break;case"band-add":this._addBand();break;case"band-remove":this._removeBand(Number(C.closest(".slot").dataset.index));break;case"copy-open":this._copyOpen=!0,this._render();break;case"copy-cancel":this._copyOpen=!1,this._render();break;case"copy-apply":this._applyCopy();break;case"seg-new":this._segOpen("");break;case"seg-edit":{let r=C.closest("[data-seg]").dataset.seg;this._segEdit?.id===r?(this._segEdit=null,this._render()):this._segOpen(r);break}case"seg-cancel":this._segEdit=null,this._segError=null,this._render();break;case"seg-type":this._segEdit&&(this._segEdit.draft.tip=V,this._render());break;case"seg-save":this._segSave();break;case"seg-delete":this._segDelete();break;case"seg-switch":this._segEdit&&this._segSwitch(this._segEdit.id);break;case"seg-up":case"seg-down":this._segMove(C.closest("[data-seg]").dataset.seg,t==="seg-up"?-1:1);break;default:break}}_onChange(e){let C=this._segEdit;if(C&&e.target.dataset?.segPerson){let r=e.target.dataset.segPerson;C.draft.sz=e.target.checked?[...new Set([...C.draft.sz,r])]:C.draft.sz.filter(L=>L!==r);return}if(C&&(e.target.dataset?.segField==="elo"||e.target.dataset?.segField==="korr")){C.draft[e.target.dataset.segField]=e.target.dataset.segField==="korr"?e.target.checked?1:0:e.target.checked;return}if(C&&(e.target.dataset?.segField||e.target.dataset?.segTemp)){this._onInput(e);return}let t=e.target.closest("[data-action]");if(!t)return;let{action:V}=t.dataset;if(V==="zone-temp"){let r=Number(t.value);if(!t.dataset.entity||!Number.isFinite(r))return;this._hass.callService("input_number","set_value",{entity_id:t.dataset.entity,value:r});return}if(V==="band-from"||V==="band-to"){let r=Number(t.closest(".slot").dataset.index);this._editBand(r,V==="band-from"?{from:IC(t.value)}:{to:IC(t.value)})}}_week(){return{...DC,...this._blocksByEntity[this._entity]||{}}}_normalise(e){return[...e].filter(C=>M1(C.to)>M1(C.from)).sort((C,t)=>M1(C.from)-M1(t.from)).filter((C,t,V)=>t===0||M1(V[t-1].to)<=M1(C.from))}_writeDay(e,C){let t=this._week();t[e]=this._normalise(C),this._save(t)}_editBand(e,C){let t=L1[this._day],V=(this._week()[t]||[]).map((r,L)=>L===e?{...r,...C}:r);this._writeDay(t,V)}_removeBand(e){let C=L1[this._day];this._writeDay(C,(this._week()[C]||[]).filter((t,V)=>V!==e))}_addBand(){let e=L1[this._day],C=this._week()[e]||[],t=(this._model.days[this._day]||[]).filter(o=>o.zone===this._model.zoneOff);if(!t.length)return;let V=t.reduce((o,n)=>n.end-n.start>o.end-o.start?n:o),r=V.end-V.start,L=V.start+Math.max(0,Math.round(r/3/15)*15),i=Math.min(1440,L+Math.max(60,Math.round(r/3/15)*15));i<=L||this._writeDay(e,[...C,{from:`${B2(L)}:00`,to:i===1440?"24:00:00":`${B2(i)}:00`}])}_applyCopy(){let C=[...this._sections.copy.querySelectorAll("[data-copy]")].filter(r=>r.checked).map(r=>r.dataset.copy);if(this._copyOpen=!1,!C.length){this._render();return}let t=this._week(),V=t[L1[this._day]]||[];for(let r of C)t[L1[r]]=V.map(L=>({...L}));this._save(t)}};function WC(){customElements.get(b1)||(customElements.define(b1,P0),window.customCards=window.customCards||[],window.customCards.push({type:b1,name:"F\u0171t\xE9s \u2013 \xFCtemterv",description:"Heti \xFCtemterv sz\xEDnes id\u0151vonallal a Home Assistant be\xE9p\xEDtett schedule helpere f\xF6l\xF6tt, komfort s\xE1vok szerkeszt\xE9s\xE9vel \xE9s z\xF3n\xE1nk\xE9nti h\u0151m\xE9rs\xE9klet-t\xE1bl\xE1zattal, f\u0171t\xE9sre \xE9s h\u0171t\xE9sre.",preview:!0,documentationURL:"https://github.com/gabor-io/ha-appliance-custom-card"}),console.info(`%c ${b1} %c ${o2} `,"color:#fff;background:#3d9970;font-weight:700;border-radius:3px 0 0 3px","color:#3d9970;background:#fff3e0;font-weight:700;border-radius:0 3px 3px 0"))}var JV=`
:host { display: block; }
.form { display: grid; gap: 14px; padding: 4px 0; }
label { display: grid; gap: 4px; font-size: .85rem; color: var(--secondary-text-color, #70757a); }
input[type="text"], select {
  font: inherit; padding: 9px 10px; border-radius: 10px;
  border: 1px solid var(--divider-color, rgba(127,127,127,.35));
  background: var(--card-background-color, #fff); color: var(--primary-text-color, #212121);
}
.title { font-size: .72rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
  color: var(--secondary-text-color, #70757a); margin-top: 4px; }
.toggles { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 8px; }
.toggle { display: flex; align-items: center; gap: 8px; font-size: .85rem;
  color: var(--primary-text-color, #212121); cursor: pointer; }
.hint { font-size: .78rem; color: var(--secondary-text-color, #70757a); }
`;function z0({cardName:H,toggles:e,defaults:C}){return class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}setConfig(V){this._config={...V},this._render()}set hass(V){let r=!this._hass;this._hass=V,r&&this._render()}_render(){if(!this._config||!this._hass)return;let V=V1(H1(this._config,this._hass)),r=[`<option value="auto">${a(V("editor.language_auto"))}</option>`,...b0.map(i=>`<option value="${i}" ${this._config.language===i?"selected":""}>${i.toUpperCase()}</option>`)].join(""),L=e.map(i=>{let o=this._config[i]??C[i]??!1;return`<label class="toggle"><input type="checkbox" data-key="${i}" ${o?"checked":""}>
            <span>${a(V(`editor.${i}`))}</span></label>`}).join("");this.shadowRoot.innerHTML=`
        <style>${JV}</style>
        <div class="form">
          <label>${a(V("editor.name"))}
            <input type="text" data-key="name" value="${a(this._config.name||"")}">
          </label>
          <label>${a(V("editor.language"))}
            <select data-key="language">${r}</select>
          </label>
          <label>${a(V("editor.prefix"))}
            <input type="text" data-key="prefix" value="${a(this._config.prefix||"")}" placeholder="futes">
          </label>
          <div class="title">${a(V("editor.sections"))}</div>
          <div class="toggles">${L}</div>
        </div>`,this.shadowRoot.querySelectorAll("[data-key]").forEach(i=>i.addEventListener("change",o=>this._onChange(o)))}_onChange(V){let r=V.target,L=r.dataset.key,i={...this._config,type:this._config.type||`custom:${H}`};r.type==="checkbox"?i[L]=r.checked:r.value===""?delete i[L]:i[L]=r.value,this._config=i,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}}}var er=z0({cardName:S1,toggles:["show_gas","show_pace","show_forecast","show_source","show_mode","show_meter","show_rooms","show_switches","show_power_note","compact","animate"],defaults:T0}),Cr=z0({cardName:y1,toggles:["show_controls","show_parts","show_boost","show_history","show_zones","compact","animate"],defaults:N0}),tr=z0({cardName:b1,toggles:["show_timeline","show_zones","compact","animate"],defaults:B0});function UC(){let H=[[N5,er],[P5,Cr],[B5,tr]];for(let[e,C]of H)customElements.get(e)||customElements.define(e,C)}UC();zC();FC();WC();var E1="media-room-card",D2="media-room-card-editor",GC="1.36.1",F0="media_player",Hr=["unknown","unavailable","off","idle","on","paused","buffering","playing"],K5=Object.fromEntries(Hr.map((H,e)=>[H,e])),jC=K5.idle,KC=K5.on,U={PAUSE:1,SEEK:2,VOLUME_SET:4,VOLUME_MUTE:8,PREVIOUS_TRACK:16,NEXT_TRACK:32,TURN_ON:128,TURN_OFF:256,PLAY_MEDIA:512,VOLUME_STEP:1024,SELECT_SOURCE:2048,STOP:4096,PLAY:16384,SHUFFLE_SET:32768,SELECT_SOUND_MODE:65536,BROWSE_MEDIA:131072,REPEAT_SET:262144},QC={tvshow:"tv",episode:"tv",movie:"movie",video:"movie",music:"music",playlist:"music",podcast:"podcast",game:"game",app:"apps",channel:"tv",url:"cast"},YC=["channel","app"],Q5={apple:{up:"up",down:"down",left:"left",right:"right",select:"select",back:"menu",home:"home",menu:"top_menu",rewind:"skip_backward",forward:"skip_forward"},samsung:{up:"KEY_UP",down:"KEY_DOWN",left:"KEY_LEFT",right:"KEY_RIGHT",select:"KEY_ENTER",back:"KEY_RETURN",home:"KEY_HOME",menu:"KEY_MENU",rewind:"KEY_REWIND",forward:"KEY_FF"}},Y5={apple_tv:"apple",samsungtv:"samsung",samsungtv_smart:"samsung"},qC=[[null,"up",null],["left","select","right"],[null,"down",null]],XC=["back","home","menu","rewind","forward"],JC={up:"chevron_up",down:"chevron",left:"chevron_left",right:"chevron_right",select:"dot",back:"back",home:"home",menu:"menu",rewind:"rewind",forward:"forward"},et=/^(.+?)\*(\d+)$/,D0=120,Ct=1e3;var Vr={card_name:"M\xE9diaszoba",state:{playing:"Megy",paused:"Meg\xE1ll\xEDtva",buffering:"T\xF6lt\u0151dik",idle:"K\xE9szenl\xE9tben",on:"Bekapcsolva",off:"Kikapcsolva",unavailable:"Nem v\xE1laszol",unknown:"Ismeretlen"},ui:{nothing:"Most semmi nem megy",nothing_sub:"Mindk\xE9t lej\xE1tsz\xF3 n\xE9ma \u2013 ami elindul, az jelenik meg itt.",nothing_sub_one:"A lej\xE1tsz\xF3 n\xE9ma \u2013 ami elindul, az jelenik meg itt.",no_entities:"Nincs megadva lej\xE1tsz\xF3. \xCDrd be az `entities:` al\xE1 azokat a media_player entit\xE1sokat, amik ugyanazt a k\xE9perny\u0151t hajtj\xE1k.",missing_entities:"A megadott lej\xE1tsz\xF3k egyike sem l\xE9tezik ebben a Home Assistantban.",players:"Lej\xE1tsz\xF3k",pinned:"r\xF6gz\xEDtve",pin_hint:"Koppints egy lej\xE1tsz\xF3ra, hogy azt mutassa a k\xE1rtya",volume:"Hanger\u0151",muted:"N\xE9m\xEDtva",volume_of:"hanger\u0151: {name}",source:"Forr\xE1s",sound_mode:"Hangz\xE1s",remote:"T\xE1vir\xE1ny\xEDt\xF3",sending:"megy\u2026",macro_mismatch:"Ez a makr\xF3 {dialect} parancsokat k\xFCldene, de a(z) {entity} nem ilyet \xE9rt. Add meg a helyes t\xE1vir\xE1ny\xEDt\xF3t az `entity:` mez\u0151ben.",left:"m\xE9g {time}",of:"{elapsed} / {duration}",power:"Be/ki",prev:"El\u0151z\u0151",next:"K\xF6vetkez\u0151",play:"Lej\xE1tsz\xE1s",pause:"Sz\xFCnet",stop:"Le\xE1ll\xEDt\xE1s",mute:"N\xE9m\xEDt\xE1s",unmute:"N\xE9m\xEDt\xE1s vissza",unavailable_player:"nem v\xE1laszol",missing_player:"nincs ilyen entit\xE1s"},key:{up:"Fel",down:"Le",left:"Balra",right:"Jobbra",select:"OK",back:"Vissza",home:"F\u0151men\xFC",menu:"Men\xFC",rewind:"Vissza egy kicsit",forward:"El\u0151re egy kicsit"},editor:{entities:"Lej\xE1tsz\xF3k",volume_entity:"A hanger\u0151 ez\xE9",volume_entity_hint:"Ha a hang nem abb\xF3l j\xF6n, ami j\xE1tszik \u2013 p\xE9ld\xE1ul a box k\xE9pet ad, a TV hangot \u2013, itt add meg a TV-t.",volume_entity_auto:"Ami \xE9pp megy",entities_hint:"Amelyik elindul, az jelenik meg. Egyenl\u0151 \xE1llapotn\xE1l a lista sorrendje d\xF6nt.",name:"N\xE9v",language:"Nyelv",language_auto:"Automatikus",sections:"Mit mutasson",show_artwork:"Bor\xEDt\xF3k\xE9p",show_progress:"J\xE1t\xE9kid\u0151",show_volume:"Hanger\u0151",show_players:"Lej\xE1tsz\xF3k sora",show_sources:"Forr\xE1s \xE9s hangz\xE1s",show_remote:"T\xE1vir\xE1ny\xEDt\xF3 gomb",show_macros:"Makr\xF3gombok",compact:"T\xF6m\xF6r"}},rr={card_name:"Media room",state:{playing:"Playing",paused:"Paused",buffering:"Buffering",idle:"Idle",on:"On",off:"Off",unavailable:"Not answering",unknown:"Unknown"},ui:{nothing:"Nothing playing",nothing_sub:"Both players are quiet - whichever starts will show up here.",nothing_sub_one:"The player is quiet - whatever starts will show up here.",no_entities:"No players configured. List the media_player entities that drive the same screen under `entities:`.",missing_entities:"None of the configured players exist in this Home Assistant.",players:"Players",pinned:"pinned",pin_hint:"Tap a player to make the card show that one",volume:"Volume",muted:"Muted",volume_of:"volume: {name}",source:"Source",sound_mode:"Sound mode",remote:"Remote",sending:"sending\u2026",macro_mismatch:"This macro sends {dialect} commands, but {entity} does not speak that. Name the right remote in `entity:`.",left:"{time} left",of:"{elapsed} / {duration}",power:"Power",prev:"Previous",next:"Next",play:"Play",pause:"Pause",stop:"Stop",mute:"Mute",unmute:"Unmute",unavailable_player:"not answering",missing_player:"no such entity"},key:{up:"Up",down:"Down",left:"Left",right:"Right",select:"OK",back:"Back",home:"Home",menu:"Menu",rewind:"Skip back",forward:"Skip forward"},editor:{entities:"Players",volume_entity:"Volume belongs to",volume_entity_hint:"When the sound comes from something other than the player - a box for the picture, the TV for the sound - name the TV here.",volume_entity_auto:"Whatever is playing",entities_hint:"Whichever starts is shown. On equal states the list order decides.",name:"Name",language:"Language",language_auto:"Automatic",sections:"What to show",show_artwork:"Artwork",show_progress:"Progress",show_volume:"Volume",show_players:"Player row",show_sources:"Source and sound mode",show_remote:"Remote button",show_macros:"Macro buttons",compact:"Compact"}},tt={hu:Vr,en:rr},I0=Object.keys(tt);function q5(H,e){return P(H,e,I0)}function X5(H){return B(tt,H,"hu")}function d2(H,e){return String(H).replace(/\{(\w+)\}/g,(C,t)=>e[t]===void 0?C:String(e[t]))}function Lr(H){return Object.values(H?.entities||{})}function I2(H){let e=new Set(Lr(H).map(C=>C.entity_id).filter(C=>C.startsWith(`${F0}.`)));for(let C of Object.keys(H?.states||{}))C.startsWith(`${F0}.`)&&e.add(C);return[...e].map(C=>({id:C,name:J5(H,C)})).sort((C,t)=>C.name.localeCompare(t.name))}function J5(H,e){return H?.states?.[e]?.attributes?.friendly_name||H?.entities?.[e]?.name||e.split(".").slice(1).join(".")}function e3(H){let e=H?.entities??H?.entity??[],C=Array.isArray(e)?e:[e],t=new Set,V=[];for(let r of C){let L=typeof r=="string"?r:r?.entity;typeof L!="string"||!L.includes(".")||t.has(L)||(t.add(L),V.push({entityId:L,name:typeof r=="object"&&r?.name||null}))}return V}function W0(H,e){let C=H?.entities?.[e];if(!C?.device_id)return null;let t=Object.values(H.entities).find(V=>V.device_id===C.device_id&&V.entity_id.startsWith("remote."));return!t||!H.states?.[t.entity_id]?null:{entityId:t.entity_id,keys:Y5[t.platform]||null,platform:t.platform||null}}var ir=H=>K5[H]??0;function G(H,e){return!!((Number(H?.attributes?.supported_features)||0)&e)}function ar(H,e=Date.now()){let C=H?.attributes||{},t=Number(C.media_duration),V=Number(C.media_position);if(!Number.isFinite(t)||t<=0||!Number.isFinite(V))return null;let r=V;if(H.state==="playing"&&C.media_position_updated_at){let L=(e-Date.parse(C.media_position_updated_at))/1e3;Number.isFinite(L)&&L>0&&(r+=L)}return r=Math.max(0,Math.min(t,r)),{elapsed:r,duration:t,remaining:t-r,percent:r/t*100}}function or(H){let e=Number(H?.media_season),C=Number(H?.media_episode),t=V=>String(V).padStart(2,"0");return Number.isFinite(e)&&Number.isFinite(C)?`S${t(e)}E${t(C)}`:Number.isFinite(C)?`E${t(C)}`:H?.media_episode?String(H.media_episode):null}function nr(H,e){let C=H?.attributes||{},t=C.media_title||C.media_channel||null,V=or(C),r=[];return C.media_series_title&&C.media_series_title!==t&&r.push(C.media_series_title),V&&r.push(V),C.media_artist&&C.media_artist!==t&&r.push(C.media_artist),C.media_album_name&&C.media_album_name!==t&&r.push(C.media_album_name),{title:t||e(`state.${H?.state}`,e("state.unknown")),sub:r.join(" \xB7 ")||null,hasMedia:!!t}}function Mr(H,e,C){let t=e?.volume_entity,V=t&&H?.states?.[t]||C?.stateObj||null;if(!V)return null;let r=V.entity_id||C?.entityId,L=Number(V.attributes?.volume_level);return{entityId:r,name:J5(H,r),other:!!(t&&H?.states?.[t]&&r!==C?.entityId),level:Number.isFinite(L)?L:null,muted:!!V.attributes?.is_volume_muted,modes:Ht(V,"sound_mode_list","sound_mode",U.SELECT_SOUND_MODE),can:{set:G(V,U.VOLUME_SET),mute:G(V,U.VOLUME_MUTE),step:G(V,U.VOLUME_STEP)}}}function Ht(H,e,C,t){if(!G(H,t))return null;let V=H?.attributes?.[e];if(!Array.isArray(V)||V.length<2)return null;let r=[...new Set(V.filter(L=>typeof L=="string"))];return r.length<2?null:{options:r,current:H.attributes?.[C]??null}}function sr(H,e,C){if(e?.show_remote===!1)return null;let t=e?.remote_entity,V=t?{entityId:t,keys:null,platform:H?.entities?.[t]?.platform||null}:W0(H,C?.entityId);if(!V||!H?.states?.[V.entityId])return null;let r=e?.remote_keys&&e.remote_keys!=="auto"?e.remote_keys:null,L=typeof r=="object"&&r||Q5[r]||Q5[V.keys]||Q5[{apple_tv:"apple",samsungtv:"samsung",samsungtv_smart:"samsung"}[V.platform]]||null;return L?{entityId:V.entityId,keys:L}:null}function lr(H,e){let C=[];for(let t of Array.isArray(H)?H:[]){let V=String(t).trim();if(!V)continue;let r=et.exec(V),L=r?r[1]:V,i=r?Math.min(Number(r[2]),D0):1;for(let o=0;o<i;o+=1)if(e&&C.length&&C.push(String(e)),C.push(L),C.length>=D0)return C}return C}function dr(H){let e=!1,C=!1;for(let t of H)/^\d+$/.test(t)||(/^KEY_[A-Z0-9_]+$/.test(t)?e=!0:/^[a-z][a-z_]*$/.test(t)&&(C=!0));return e&&!C?"samsung":C&&!e?"apple":null}function pr(H,e,C){if(!C)return null;for(let t of e){let V=W0(H,t.entityId);if(V?.keys===C)return V.entityId}return null}function cr(H,e,C,t){return(Array.isArray(e?.macros)?e.macros:[]).map((r,L)=>{let i=lr(r?.keys,r?.delay_ms),o=dr(i),n=r?.entity||pr(H,t,o)||C?.entityId||null;if(!i.length||!n||!H?.states?.[n])return null;let M=Y5[H?.entities?.[n]?.platform]||null,s=!!(o&&M&&o!==M),l=r?.sets?.entity?r.sets:null,p=l?H?.states?.[l.entity]?.state:null;return{index:L,name:String(r?.name||`#${L+1}`),icon:r?.icon||"remote",entityId:n,keys:i,sets:l,mismatch:s,dialect:o,speaks:M,active:l?p===String(l.state??"on"):null}}).filter(Boolean)}function Ar(H){let e=String(H?.attributes?.media_content_type||"").toLowerCase();return QC[e]||(H?.attributes?.media_title?"cast_on":"tv")}function U0(H,e,C,t=null){let V=e3(e);if(!V.length)return{ok:!1,reason:"no_entities"};let r=V.map(u=>{let c=H?.states?.[u.entityId]||null,g=c?.state||"unavailable";return{entityId:u.entityId,name:u.name||J5(H,u.entityId),stateObj:c,state:g,rank:ir(g),missing:!c,app:c?.attributes?.app_name||null}});if(r.every(u=>u.missing))return{ok:!1,reason:"missing_entities"};let L=r.filter(u=>u.rank>=jC),i=L.find(u=>u.entityId===t)||null,o=L.reduce((u,c)=>!u||c.rank>u.rank?c:u,null),n=i||o;if(!n)return{ok:!0,idle:!0,players:r,active:null,name:e?.name||null};let M=n.stateObj,s=sr(H,e,n),l=nr(M,C),p=String(M.attributes?.media_content_type||"").toLowerCase(),A=n.app||M.attributes?.source||null;return{ok:!0,idle:!1,players:r,active:n,pinned:!!i,name:e?.name||n.name,state:n.state,playing:n.state==="playing",buffering:n.state==="buffering",live:n.rank>=KC,title:l.title,sub:l.sub,hasMedia:l.hasMedia,app:A&&A!==l.title?A:null,artwork:M.attributes?.entity_picture||null,logo:YC.includes(p),icon:Ar(M),progress:ar(M),sound:Mr(H,e,n),sources:Ht(M,"source_list","source",U.SELECT_SOURCE),pad:s,macros:cr(H,e,s,r),can:{power:G(M,U.TURN_ON)||G(M,U.TURN_OFF),turnOn:G(M,U.TURN_ON),turnOff:G(M,U.TURN_OFF),play:G(M,U.PLAY),pause:G(M,U.PAUSE),stop:G(M,U.STOP),prev:G(M,U.PREVIOUS_TRACK),next:G(M,U.NEXT_TRACK),seek:G(M,U.SEEK)}}}function j1(H){if(!Number.isFinite(H)||H<0)return"0:00";let e=Math.floor(H),C=e%60,t=Math.floor(e/60)%60,V=Math.floor(e/3600),r=L=>String(L).padStart(2,"0");return V>0?`${V}:${r(t)}:${r(C)}`:`${t}:${r(C)}`}var Vt=`
${z}

:host { --mr-bg: var(--ha-card-background, var(--card-background-color, #fff)); }

/* the artwork runs to the card's own edges, so the padding belongs to each
   strip rather than to one box around all of them */
.wrap { display: block; padding: 0; gap: 0; }

/* ---------- the hero: artwork behind, everything else in front ---------- */
.hero {
  position: relative; isolation: isolate; overflow: hidden;
  padding: 16px; display: grid; grid-template-columns: minmax(0, 1fr);
  min-height: 172px;
}
/* the single row has to fill the hero, or the column inside it has no spare
   height to push the buttons down into */
.hero > .fg { align-self: stretch; }
.compact .hero { padding: 12px; min-height: 128px; gap: 10px; }

.bg { position: absolute; inset: 0; z-index: -1; overflow: hidden; }
/* blurred and oversized, so the blur has pixels to work with past the edges
   instead of fading into nothing at the border */
.bg .blur {
  position: absolute; inset: -30px; width: calc(100% + 60px); height: calc(100% + 60px);
  object-fit: cover; filter: blur(28px) saturate(1.25); opacity: .65;
}
/* the sharp copy would otherwise start with a visible vertical seam against
   the blurred one behind it; the mask dissolves its left edge instead */
.bg .shot {
  position: absolute; top: 0; right: 0; height: 100%; width: 40%;
  object-fit: cover; cursor: pointer;
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 26%);
  mask-image: linear-gradient(to right, transparent 0%, #000 26%);
}
/* logo mode: contained, padded, no blurred copy and no veil over it */
.bg.logo { display: grid; }
.bg.logo .shot {
  position: absolute; top: 0; right: 0; height: 100%; width: 34%;
  object-fit: contain; padding: 14px 16px 14px 0; box-sizing: border-box;
  -webkit-mask-image: none; mask-image: none;
}
.bg .mark { position: absolute; top: 0; right: 0; height: 100%; width: 40%;
  display: grid; place-items: center; }
.bg .mark .icon { width: 56px; height: 56px; color: var(--ap-muted); opacity: .35; }
/* opaque enough on the left to read a title over, gone by the right edge so
   the picture is a picture there; never fully opaque, or the blurred copy
   under it could not tint anything */
.bg .veil {
  position: absolute; inset: 0;
  background: linear-gradient(to right,
    color-mix(in srgb, var(--mr-bg) 96%, transparent) 0%,
    color-mix(in srgb, var(--mr-bg) 93%, transparent) 38%,
    color-mix(in srgb, var(--mr-bg) 55%, transparent) 58%,
    transparent 74%);
}
.wrap.noart .hero { min-height: 0; }
.wrap.logo .hero { min-height: 140px; }

.fg { display: grid; gap: 12px; align-content: space-between; min-width: 0; }
/* The artwork is on the right, so the title and the buttons stop before it.
   This is a padding rather than a max-width on the children, because a
   percentage width inside an auto-sized grid track resolves against a width
   that is itself being derived from the children - the column collapses to
   a sliver. The header is deliberately outside it: its right-hand badge
   belongs over the picture, the way the stock card puts the runtime there. */
.body { display: grid; gap: 12px; min-width: 0; padding-right: 42%; }
.wrap.noart .body { padding-right: 0; }
@container (max-width: 400px) { .body { padding-right: 34%; } }
@container (max-width: 320px) { .body { padding-right: 24%; } }

/* ---------- header ---------- */
.head { display: flex; align-items: flex-start; gap: 10px; min-width: 0; }
.head .who { min-width: 0; }
.head .room { font-size: .98rem; font-weight: 600; color: var(--ap-text); line-height: 1.2;
  cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.head .src { font-size: .76rem; color: var(--ap-muted); display: flex; align-items: center; gap: 5px;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.head .src .icon { width: 13px; height: 13px; flex: none; }
.head .spacer { flex: 1; }
/* this badge sits over the picture, where the card's own accent-on-tint
   colours have nothing to hold on to - it gets its own scrim instead, the
   way the stock card writes the runtime over the artwork */
.head .pill { flex: none; background: rgba(0, 0, 0, .42); color: #fff; backdrop-filter: blur(2px); }
.wrap.noart .head .pill, .wrap.logo .head .pill {
  background: color-mix(in srgb, var(--ap-accent) 16%, transparent);
  color: var(--ap-accent); backdrop-filter: none;
}

/* ---------- what is playing ---------- */
.said { min-width: 0; display: grid; gap: 3px; }
.said .title {
  font-size: 1.3rem; font-weight: 700; line-height: 1.22; color: var(--ap-text);
  overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
}
.compact .said .title { font-size: 1.08rem; -webkit-line-clamp: 1; }
.said .sub { font-size: .85rem; color: var(--ap-muted); overflow: hidden;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }

/* ---------- controls ---------- */
/* flat icons rather than filled circles: over a picture a row of solid discs
   reads as a second card sitting on the first */
.controls { display: flex; align-items: center; gap: 2px; flex-wrap: wrap; margin-left: -8px; }
.ctl {
  width: 38px; height: 38px; border-radius: 50%; border: none; cursor: pointer;
  display: grid; place-items: center; padding: 0; background: none; color: var(--ap-text);
}
.ctl .icon { width: 23px; height: 23px; }
.ctl.main .icon { width: 32px; height: 32px; color: var(--ap-accent); }
.ctl:hover { background: color-mix(in srgb, var(--ap-text) 12%, transparent); }
.ctl[disabled] { opacity: .35; cursor: default; }
.compact .ctl { width: 36px; height: 36px; }

/* ---------- progress, as the strip under the artwork ---------- */
.prog { display: grid; gap: 4px; padding: 10px 16px 12px; }
.compact .prog { padding: 8px 12px 10px; }
.prog .bar { height: 4px; }
.prog .bar > i { transition: width .95s linear; }
.paused .prog .bar > i { transition: none; }
.prog .times { display: flex; justify-content: space-between; font-size: .73rem;
  color: var(--ap-muted); font-variant-numeric: tabular-nums; }

/* ---------- volume ---------- */
.vol { display: flex; align-items: center; gap: 10px; padding: 0 16px 12px; }
.compact .vol { padding: 0 12px 10px; }
.vol input[type="range"] { flex: 1; accent-color: var(--ap-accent); min-width: 80px; }
.vol .icon { width: 18px; height: 18px; color: var(--ap-muted); }
.vol .mute { cursor: pointer; background: none; border: none; padding: 0; display: grid; place-items: center; }
.vol .mute.on .icon { color: var(--error-color, #db4437); }
.vol .only { font-size: .8rem; color: var(--ap-muted); }
.vol .val { font-size: .76rem; color: var(--ap-muted); font-variant-numeric: tabular-nums;
  min-width: 34px; text-align: right; }
.vol .whose { font-size: .73rem; color: var(--ap-muted); opacity: .8; white-space: nowrap;
  overflow: hidden; text-overflow: ellipsis; max-width: 42%; }

/* ---------- a seekable bar has to look touchable ---------- */
.prog .bar.seek { cursor: pointer; height: 6px; margin: -3px 0; }
.prog .bar.seek:hover > i { filter: brightness(1.1); }

/* ---------- source, sound mode, remote toggle ---------- */
.picks { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 0 16px 12px; }
.compact .picks { padding: 0 12px 10px; }
.pick { display: inline-flex; align-items: center; gap: 6px; min-width: 0; flex: 1 1 150px; }
.pick .icon { width: 16px; height: 16px; color: var(--ap-muted); flex: none; }
.pick select {
  font: inherit; font-size: .8rem; min-width: 0; width: 100%;
  padding: 6px 8px; border-radius: 9px;
  border: 1px solid var(--ap-line); background: transparent; color: var(--ap-text);
}
.ctl.pad-toggle { width: 34px; height: 34px; flex: none; border: 1px solid var(--ap-line); }
.ctl.pad-toggle.on { background: color-mix(in srgb, var(--ap-accent) 18%, transparent);
  color: var(--ap-accent); border-color: var(--ap-accent-soft); }
.ctl.small { width: 30px; height: 30px; border: 1px solid var(--ap-line); flex: none; }
.ctl.small .icon { width: 16px; height: 16px; }

/* ---------- macro buttons ---------- */
.macros { display: flex; gap: 8px; flex-wrap: wrap; padding: 0 16px 12px; }
.compact .macros { padding: 0 12px 10px; }
.macros .chip.macro { gap: 6px; }
.macros .chip.macro .icon { width: 15px; height: 15px; flex: none; }
.macros .chip.macro .what { font-size: .72rem; opacity: .8; }
.macros .chip.macro.busy { color: var(--ap-accent); border-color: var(--ap-accent-soft); }
.macros .chip.macro[disabled] { cursor: default; }
.macros .chip.macro[disabled]:not(.busy) { opacity: .45; }

/* ---------- the direction pad ---------- */
.pad { display: grid; gap: 10px; justify-items: center; padding: 0 16px 14px; }
.dpad { display: grid; grid-template-columns: repeat(3, 44px); gap: 6px; }
.padkey {
  width: 44px; height: 44px; border-radius: 12px; border: 1px solid var(--ap-line);
  background: transparent; color: var(--ap-text); cursor: pointer;
  display: grid; place-items: center; padding: 0;
}
.padkey .icon { width: 22px; height: 22px; }
.padkey:hover { background: color-mix(in srgb, var(--ap-text) 10%, transparent); }
.padkey:active { background: color-mix(in srgb, var(--ap-accent) 22%, transparent); }
.padkey.mid { border-radius: 50%; border-color: var(--ap-accent-soft); color: var(--ap-accent); }
.extras { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; }
.extras .padkey { width: 40px; height: 36px; border-radius: 10px; }

/* ---------- the player row ---------- */
.players { display: flex; gap: 8px; flex-wrap: wrap; padding: 0 16px 14px; }
.compact .players { padding: 0 12px 12px; }
.chip {
  display: inline-flex; align-items: center; gap: 7px; min-width: 0;
  padding: 6px 11px; border-radius: 999px; cursor: pointer;
  border: 1px solid var(--ap-line); background: transparent;
  color: var(--ap-muted); font: inherit; font-size: .78rem;
}
.chip .dot { width: 8px; height: 8px; border-radius: 50%; background: currentColor; flex: none; opacity: .45; }
.chip .label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.chip .what { opacity: .75; }
.chip.live { color: var(--ap-accent); border-color: var(--ap-accent-soft); }
.chip.live .dot { opacity: 1; }
.chip.shown { background: color-mix(in srgb, var(--ap-accent) 14%, transparent); font-weight: 600; }
.chip.dead { opacity: .55; }
.chip.gone { color: var(--error-color, #db4437); border-style: dashed; }

/* ---------- nothing playing ---------- */
.quiet { display: flex; align-items: center; gap: 12px; padding: 16px; }
.quiet .icon { width: 30px; height: 30px; color: var(--ap-muted); flex: none; }
.quiet .lines { min-width: 0; }
.quiet .big { font-size: 1.02rem; font-weight: 600; color: var(--ap-text); }
.quiet .small { font-size: .8rem; color: var(--ap-muted); }

.empty { display: flex; align-items: center; gap: 12px; color: var(--ap-muted); font-size: .9rem; padding: 16px; }
.empty .icon { width: 26px; height: 26px; flex: none; }
`;var j0={language:"auto",compact:!1,show_artwork:!0,show_progress:!0,show_volume:!0,show_players:!0,show_sources:!0,show_remote:!0,show_macros:!0},G0=class extends HTMLElement{static getConfigElement(){return document.createElement(D2)}static getStubConfig(e){return{type:`custom:${E1}`,entities:I2(e).slice(0,2).map(C=>C.id)}}constructor(){super(),this.attachShadow({mode:"open"}),this._sections={},this._signatures={},this._built=!1,this._pinned=null,this._macroBusy=null}setConfig(e){this._config={...j0,...e||{}},this._signatures={},this._pinned=null,this._hass&&this._render()}set hass(e){this._hass=e,this._render()}get hass(){return this._hass}connectedCallback(){this._timer=window.setInterval(()=>this._tick(),Ct)}disconnectedCallback(){this._timer&&window.clearInterval(this._timer),this._timer=void 0}getCardSize(){return this._config?.compact?4:6}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_build(){let e=document.createElement("style");e.textContent=Vt;let C=document.createElement("ha-card"),t=document.createElement("div");t.className="wrap",t.addEventListener("click",V=>this._onClick(V)),t.addEventListener("input",V=>this._onInput(V)),t.addEventListener("change",V=>this._onChange(V));for(let V of["hero","foot","vol","sources","macros","pad","players"]){let r=document.createElement("div");r.dataset.section=V,this._sections[V]=r,t.appendChild(r)}C.appendChild(t),this.shadowRoot.replaceChildren(e,C),this._wrap=t,this._built=!0}_render(){if(!this._hass||!this._config)return;this._built||this._build();let e=X5(q5(this._config,this._hass)),C=U0(this._hass,this._config,e,this._pinned);if(this._model=C,this._t=e,!C.ok){this._renderEmpty(C,e);return}if(this._emptyShown=null,this._applyWrapClasses(C),C.idle){this._section("hero",this._quietHtml(C,e)),this._section("foot",""),this._section("vol",""),this._section("sources",""),this._section("macros",""),this._section("pad",""),this._section("players",this._config.show_players?this._playersHtml(C,e):"");return}this._section("hero",this._heroHtml(C,e)),this._section("foot",this._config.show_progress?this._progHtml(C,e):""),this._section("vol",this._config.show_volume?this._volHtml(C,e):""),this._section("sources",this._config.show_sources?this._sourcesHtml(C,e):""),this._section("macros",this._config.show_macros?this._macrosHtml(C,e):""),this._section("pad",this._padOpen?this._padHtml(C,e):""),this._section("players",this._config.show_players?this._playersHtml(C,e):"")}_renderEmpty(e,C){if(this._emptyShown!==e.reason){this._emptyShown=e.reason,this._signatures={};for(let[t,V]of Object.entries(this._sections))V.innerHTML="",V.hidden=t!=="hero";this._sections.hero.innerHTML=`
      <div class="empty">${d("cast")}<div>${a(C(`ui.${e.reason}`))}</div></div>`}}_section(e,C){this._signatures[e]!==C&&(this._signatures[e]=C,this._sections[e].innerHTML=C,this._sections[e].hidden=!C)}_applyWrapClasses(e){let C=["wrap"];this._config.compact&&C.push("compact"),e.state==="paused"&&C.push("paused"),(!this._config.show_artwork||!e.artwork&&!e.hasMedia)&&C.push("noart"),e.logo&&C.push("logo"),this._hass.themes?.darkMode&&C.push("dark");let t=C.join(" ");this._wrap.className!==t&&(this._wrap.className=t)}_heroHtml(e,C){let t=[e.app,e.active.name].filter(Boolean),V=this._controlsHtml(e,C);return`
      <div class="hero">
        ${this._config.show_artwork?this._bgHtml(e):""}
        <div class="fg">
          <div class="head">
            <div class="who">
              <div class="room" data-action="more-info">${a(e.name)}</div>
              <div class="src">${d("cast_on")}<span>${a(t.join(" \xB7 "))}</span></div>
            </div>
            <div class="spacer"></div>
            <div class="pill">${a(C(`state.${e.state}`,e.state))}</div>
          </div>
          <div class="body">
            <div class="said">
              <div class="title">${a(e.title)}</div>
              ${e.sub?`<div class="sub">${a(e.sub)}</div>`:""}
              ${e.hasMedia?"":`<div class="sub">${a(C("ui.nothing_sub_one"))}</div>`}
            </div>
            ${V}
          </div>
        </div>
      </div>`}_bgHtml(e){if(!e.artwork)return e.hasMedia?`<div class="bg"><div class="mark">${d(e.icon)}</div><div class="veil"></div></div>`:"";let C=a(e.artwork);return e.logo?`
        <div class="bg logo">
          <img class="shot" src="${C}" alt="" data-action="more-info">
        </div>`:`
      <div class="bg">
        <img class="blur" src="${C}" alt="" aria-hidden="true">
        <img class="shot" src="${C}" alt="" data-action="more-info">
        <div class="veil"></div>
      </div>`}_progHtml(e,C){if(!e.progress)return"";let{elapsed:t,duration:V,remaining:r,percent:L}=e.progress;return`
      <div class="prog">
        <div class="bar${e.can.seek?" seek":""}"${e.can.seek?` data-action="seek" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="${Math.round(V)}" aria-valuenow="${Math.round(t)}"`:""}><i style="width:${L.toFixed(2)}%"></i></div>
        <div class="times">
          <span data-role="elapsed">${a(d2(C("ui.of"),{elapsed:j1(t),duration:j1(V)}))}</span>
          <span data-role="left">${a(d2(C("ui.left"),{time:j1(r)}))}</span>
        </div>
      </div>`}_controlsHtml(e,C){let t=(L,i,o,{on:n=!0,main:M=!1,cls:s=""}={})=>`<button class="ctl${M?" main":""}${s?` ${s}`:""}" data-action="${L}"
        title="${a(o)}" aria-label="${a(o)}" ${n?"":"disabled"}>
        ${d(i)}
      </button>`,V=[];if(e.can.power&&V.push(t("power","power",C("ui.power"))),e.can.prev&&V.push(t("prev","skip_prev",C("ui.prev"))),e.can.pause||e.can.play){let L=e.playing||e.buffering;V.push(t("playpause",L?"pause":"play",C(L?"ui.pause":"ui.play"),{main:!0,on:L?e.can.pause:e.can.play}))}return e.can.next&&V.push(t("next","skip_next",C("ui.next"))),e.can.stop&&e.live&&V.push(t("stop","stop",C("ui.stop"))),V.length?`<div class="controls">${V.join("")}</div>`:""}_volHtml(e,C){let t=e.sound;if(!t||!t.can.set&&!t.can.mute)return"";let V=t.level===null?null:Math.round(t.level*100),r=t.can.mute?`<button class="mute${t.muted?" on":""}" data-action="mute"
          title="${a(t.muted?C("ui.unmute"):C("ui.mute"))}"
          aria-label="${a(t.muted?C("ui.unmute"):C("ui.mute"))}">
          ${d(t.muted?"volume_off":"volume")}
        </button>`:d("volume"),L=t.can.set&&V!==null?`<input type="range" min="0" max="100" step="1" value="${V}"
             data-action="volume" aria-label="${a(C("ui.volume"))}">
           <span class="val">${t.muted?a(C("ui.muted")):`${V}%`}</span>`:`<span class="only">${a(t.muted?C("ui.muted"):C("ui.mute"))}</span>`,i=!t.can.set&&t.can.step?`<button class="ctl small" data-action="vol-down" title="-" aria-label="-">${d("chevron")}</button>
           <button class="ctl small" data-action="vol-up" title="+" aria-label="+">${d("chevron_up")}</button>`:"",o=t.other?`<span class="whose">${a(t.name)}</span>`:"";return`<div class="vol">${r}${L}${i}${o}</div>`}_sourcesHtml(e,C){let t=[];return e.sources&&t.push(this._pickerHtml("source",d("apps"),C("ui.source"),e.sources)),e.sound?.modes&&t.push(this._pickerHtml("sound-mode",d("volume"),C("ui.sound_mode"),e.sound.modes)),e.pad&&t.push(`<button class="ctl pad-toggle${this._padOpen?" on":""}" data-action="pad"
           title="${a(C("ui.remote"))}" aria-label="${a(C("ui.remote"))}"
           aria-pressed="${this._padOpen?"true":"false"}">${d("remote")}</button>`),t.length?`<div class="picks">${t.join("")}</div>`:""}_pickerHtml(e,C,t,V){let r=V.options.map(i=>`<option value="${a(i)}" ${i===V.current?"selected":""}>${a(i)}</option>`).join(""),L=V.current&&!V.options.includes(V.current)?`<option value="" selected disabled>${a(V.current)}</option>`:"";return`<label class="pick" title="${a(t)}">${C}
      <select data-action="${e}" aria-label="${a(t)}">${L}${r}</select>
    </label>`}_macrosHtml(e,C){if(!e.macros?.length)return"";let t=this._macroBusy;return`<div class="macros">${e.macros.map(r=>{let L=["chip","macro"];r.active===!0&&L.push("shown"),r.active===!1&&L.push("dead"),t===r.index&&L.push("busy"),r.mismatch&&L.push("gone");let i=r.mismatch?d2(C("ui.macro_mismatch"),{entity:r.entityId,dialect:r.dialect}):r.name;return`<button class="${L.join(" ")}" data-action="macro" data-macro="${r.index}"
            ${r.mismatch||t!=null?"disabled":""}
            title="${a(i)}">
            ${d(r.mismatch?"alert":r.icon)}<span class="label">${a(r.name)}</span>
            ${t===r.index?`<span class="what">${a(C("ui.sending"))}</span>`:""}
          </button>`}).join("")}</div>`}_padHtml(e,C){if(!e.pad)return"";let t=e.pad.keys,V=i=>t[i]?`<button class="padkey${i==="select"?" mid":""}" data-action="key" data-key="${a(i)}"
             title="${a(C(`key.${i}`,i))}" aria-label="${a(C(`key.${i}`,i))}">
             ${d(JC[i])}</button>`:"<span></span>",r=qC.map(i=>i.map(o=>o?V(o):"<span></span>").join("")).join(""),L=XC.filter(i=>t[i]).map(V).join("");return`<div class="pad"><div class="dpad">${r}</div><div class="extras">${L}</div></div>`}_playersHtml(e,C){return e.players.length<2&&!e.players.some(V=>V.missing)?"":`<div class="players">${e.players.map(V=>{let r=e.active?.entityId===V.entityId,L=V.rank>=4,i=["chip"];L&&i.push("live"),r&&i.push("shown"),V.missing?i.push("gone"):L||i.push("dead");let o=V.missing?C("ui.missing_player"):C(`state.${V.state}`,V.state);return`<button class="${i.join(" ")}" data-action="pin"
            data-entity="${a(V.entityId)}" title="${a(V.name)}">
            <span class="dot"></span>
            <span class="label">${a(V.name)}</span>
            <span class="what">\xB7 ${a(o)}</span>
          </button>`}).join("")}</div>`}_quietHtml(e,C){let t=e.players.length>1;return`
      <div class="quiet">
        ${d("cast")}
        <div class="lines">
          <div class="big">${a(e.name||C("ui.nothing"))}</div>
          <div class="small">${a(C(t?"ui.nothing_sub":"ui.nothing_sub_one"))}</div>
        </div>
      </div>`}_tick(){let e=this._model;if(!e?.ok||e.idle||!e.playing||!this._config?.show_progress||!e.progress)return;let C=U0(this._hass,this._config,this._t,this._pinned);if(!C.ok||!C.progress)return;this._model=C;let t=this._sections.foot.querySelector(".bar > i"),V=this._sections.foot.querySelector('[data-role="elapsed"]'),r=this._sections.foot.querySelector('[data-role="left"]');t&&(t.style.width=`${C.progress.percent.toFixed(2)}%`),V&&(V.textContent=d2(this._t("ui.of"),{elapsed:j1(C.progress.elapsed),duration:j1(C.progress.duration)})),r&&(r.textContent=d2(this._t("ui.left"),{time:j1(C.progress.remaining)})),this._signatures.foot=null}_onChange(e){let C=e.target.closest("select[data-action]");if(!C||!C.value)return;let{action:t}=C.dataset;this._haptic("light"),t==="source"&&this._call("select_source",{source:C.value}),t==="sound-mode"&&this._callOn(this._model?.sound?.entityId,"select_sound_mode",{sound_mode:C.value})}_onInput(e){let C=e.target.closest('[data-action="volume"]');if(!C)return;let t=Number(C.value),V=C.parentElement.querySelector(".val");V&&(V.textContent=`${t}%`),clearTimeout(this._volTimer),this._volTimer=setTimeout(()=>{this._haptic("light"),this._callOn(this._model?.sound?.entityId,"volume_set",{volume_level:t/100})},200)}_onClick(e){let C=e.target.closest("[data-action]");if(!C||C.hasAttribute("disabled"))return;let{action:t,entity:V,key:r}=C.dataset,L=this._model;if(L?.ok)switch(t){case"more-info":this._moreInfo(V||L.active?.entityId);break;case"pin":{this._pinned=this._pinned===V?null:V,this._haptic("light"),this._render();break}case"power":{let i=!L.live;(i?!L.can.turnOn:!L.can.turnOff)?this._call("toggle",{}):this._call(i?"turn_on":"turn_off",{}),this._haptic(i?"light":"medium");break}case"playpause":this._haptic("light"),this._call("media_play_pause",{});break;case"prev":this._haptic("light"),this._call("media_previous_track",{});break;case"next":this._haptic("light"),this._call("media_next_track",{});break;case"stop":this._haptic("medium"),this._call("media_stop",{});break;case"seek":{let i=C.getBoundingClientRect(),o=L.progress?.duration;if(!o||!i.width)break;let n=Math.min(1,Math.max(0,(e.clientX-i.left)/i.width));this._haptic("light"),this._call("media_seek",{seek_position:Math.round(n*o)});break}case"pad":this._padOpen=!this._padOpen,this._haptic("light"),this._render();break;case"key":if(!L.pad?.keys?.[r])break;this._haptic("light"),this._hass.callService("remote","send_command",{entity_id:L.pad.entityId,command:L.pad.keys[r]});break;case"macro":this._runMacro(L,Number(C.dataset.macro));break;case"vol-up":case"vol-down":this._haptic("light"),this._callOn(L.sound?.entityId,t==="vol-up"?"volume_up":"volume_down",{});break;case"mute":this._haptic("light"),this._callOn(L.sound?.entityId,"volume_mute",{is_volume_muted:!L.sound?.muted});break;default:break}}async _runMacro(e,C){if(this._macroBusy!==null&&this._macroBusy!==void 0)return;let t=e.macros?.find(V=>V.index===C);if(!(!t||t.mismatch)){this._macroBusy=C,this._render(),this._haptic("medium");try{if(await this._hass.callService("remote","send_command",{entity_id:t.entityId,command:t.keys}),t.sets?.entity){let V=t.sets.entity.split(".")[0],r=String(t.sets.state??"on")==="on";V==="input_boolean"||V==="switch"?await this._hass.callService(V,r?"turn_on":"turn_off",{entity_id:t.sets.entity}):(V==="input_text"||V==="input_select")&&await this._hass.callService(V,V==="input_text"?"set_value":"select_option",V==="input_text"?{entity_id:t.sets.entity,value:String(t.sets.state)}:{entity_id:t.sets.entity,option:String(t.sets.state)})}}finally{this._macroBusy=null,this._render()}}}_call(e,C){return this._callOn(this._model?.active?.entityId,e,C)}_callOn(e,C,t){return e?this._hass.callService("media_player",C,{entity_id:e,...t}):Promise.resolve()}_moreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_haptic(e){this.dispatchEvent(new CustomEvent("haptic",{detail:e,bubbles:!0,composed:!0}))}};function rt(){customElements.get(E1)||(customElements.define(E1,G0),window.customCards=window.customCards||[],window.customCards.push({type:E1,name:"Media Room Card",description:"One card for a screen with several players: it shows whichever of them is actually playing, with artwork, progress, transport controls and volume.",preview:!0,documentationURL:"https://github.com/gabor-io/ha-appliance-custom-card"}),console.info(`%c ${E1} %c ${GC} `,"color:#fff;background:#00897b;font-weight:700;border-radius:3px 0 0 3px","color:#00897b;background:#e0f2f1;font-weight:700;border-radius:0 3px 3px 0"))}var mr=`
:host { display: block; }
.form { display: grid; gap: 14px; padding: 4px 0; }
label { display: grid; gap: 4px; font-size: .85rem; color: var(--secondary-text-color, #70757a); }
input[type="text"], select {
  font: inherit; padding: 9px 10px; border-radius: 10px;
  border: 1px solid var(--divider-color, rgba(127,127,127,.35));
  background: var(--card-background-color, #fff); color: var(--primary-text-color, #212121);
}
.title { font-size: .72rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
  color: var(--secondary-text-color, #70757a); margin-top: 4px; }
.hint { font-size: .78rem; color: var(--secondary-text-color, #70757a); }
.chosen { display: grid; gap: 6px; }
.row {
  display: flex; align-items: center; gap: 8px; padding: 7px 10px;
  border: 1px solid var(--divider-color, rgba(127,127,127,.35)); border-radius: 10px;
  color: var(--primary-text-color, #212121); font-size: .85rem;
}
.row .grow { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.row .id { font-size: .72rem; color: var(--secondary-text-color, #70757a); }
.row button {
  font: inherit; cursor: pointer; border: none; background: none; padding: 2px 6px;
  color: var(--secondary-text-color, #70757a); border-radius: 6px;
}
.row button:hover { background: var(--divider-color, rgba(127,127,127,.2)); }
.row button[disabled] { opacity: .3; cursor: default; }
.toggles { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 8px; }
.toggle { display: flex; align-items: center; gap: 8px; font-size: .85rem;
  color: var(--primary-text-color, #212121); cursor: pointer; }
`,ur=["show_artwork","show_progress","show_volume","show_sources","show_remote","show_macros","show_players","compact"],K0=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}setConfig(e){this._config={...e},this._render()}set hass(e){let C=!this._hass;if(this._hass=e,C){this._render();return}this.shadowRoot.activeElement||this._playerSignature()!==this._players&&this._render()}_playerSignature(){return this._hass?I2(this._hass).map(e=>`${e.id}:${e.name}`).join("|"):""}_chosen(){return e3(this._config).map(e=>e.entityId)}_render(){if(!this._config||!this._hass)return;this._players=this._playerSignature();let e=X5(q5(this._config,this._hass)),C=I2(this._hass),t=new Map(C.map(s=>[s.id,s.name])),V=this._chosen(),r=V.map((s,l)=>`
        <div class="row">
          <span class="grow">${a(t.get(s)||s)}
            <span class="id">${a(s)}</span></span>
          <button data-move="${l}" data-dir="-1" ${l===0?"disabled":""}
            title="fel" aria-label="fel">&#9650;</button>
          <button data-move="${l}" data-dir="1" ${l===V.length-1?"disabled":""}
            title="le" aria-label="le">&#9660;</button>
          <button data-remove="${l}" title="t\xF6rl\xE9s" aria-label="t\xF6rl\xE9s">&#10005;</button>
        </div>`).join(""),i=['<option value="" selected>+</option>',...C.filter(s=>!V.includes(s.id)).map(s=>`<option value="${a(s.id)}">${a(s.name)} (${a(s.id)})</option>`)].join(""),o=[`<option value="">${a(e("editor.volume_entity_auto"))}</option>`,...C.map(s=>`<option value="${a(s.id)}" ${s.id===this._config.volume_entity?"selected":""}>${a(s.name)}</option>`)].join(""),n=[`<option value="auto">${a(e("editor.language_auto"))}</option>`,...I0.map(s=>`<option value="${s}" ${this._config.language===s?"selected":""}>${s.toUpperCase()}</option>`)].join(""),M=ur.map(s=>{let l=this._config[s]??j0[s]??!1;return`<label class="toggle"><input type="checkbox" data-key="${s}" ${l?"checked":""}>
        <span>${a(e(`editor.${s}`))}</span></label>`}).join("");this.shadowRoot.innerHTML=`
      <style>${mr}</style>
      <div class="form">
        <div class="title">${a(e("editor.entities"))}</div>
        <div class="hint">${a(e("editor.entities_hint"))}</div>
        <div class="chosen">${r}</div>
        <label><select data-add>${i}</select></label>
        <label>${a(e("editor.volume_entity"))}
          <select data-key="volume_entity">${o}</select>
        </label>
        <div class="hint">${a(e("editor.volume_entity_hint"))}</div>
        <label>${a(e("editor.name"))}
          <input type="text" data-key="name" value="${a(this._config.name||"")}">
        </label>
        <label>${a(e("editor.language"))}
          <select data-key="language">${n}</select>
        </label>
        <div class="title">${a(e("editor.sections"))}</div>
        <div class="toggles">${M}</div>
      </div>`,this.shadowRoot.querySelectorAll("[data-key]").forEach(s=>s.addEventListener("change",l=>this._onChange(l))),this.shadowRoot.querySelector("[data-add]")?.addEventListener("change",s=>this._onAdd(s)),this.shadowRoot.querySelectorAll("[data-move], [data-remove]").forEach(s=>s.addEventListener("click",l=>this._onOrder(l)))}_emit(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0})),this._render()}_base(){return{...this._config,type:this._config.type||`custom:${E1}`}}_onAdd(e){let C=e.target.value;C&&this._emit({...this._base(),entity:void 0,entities:[...this._chosen(),C]})}_onOrder(e){let C=e.currentTarget,t=this._chosen();if(C.dataset.remove!==void 0)t.splice(Number(C.dataset.remove),1);else{let V=Number(C.dataset.move),r=V+Number(C.dataset.dir);if(r<0||r>=t.length)return;[t[V],t[r]]=[t[r],t[V]]}this._emit({...this._base(),entity:void 0,entities:t})}_onChange(e){let C=e.target,t=C.dataset.key,V=this._base();C.type==="checkbox"?V[t]=C.checked:C.value===""?delete V[t]:V[t]=C.value,this._emit(V)}};function Lt(){customElements.get(D2)||customElements.define(D2,K0)}Lt();rt();
