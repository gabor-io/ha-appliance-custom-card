/*! ha-appliance-cards v1.36.0 - https://github.com/gabor-io/ha-appliance-custom-card - MIT licence */
var z="house-heating-card",o1="house-heating-card-editor",$="heating-rooms-card",A1="heating-rooms-card-editor",N="heating-schedule-card",d1="heating-schedule-card-editor",K="1.36.0",K1={meter:"sensor.gazora_allas",manual:"input_number.gazora_kezi_allas",manual_time:"input_datetime.gazora_kezi_idopont",stale:"binary_sensor.gazadat_elavult",budget:"sensor.gazkeret_m3",used:"sensor.gazkeret_felhasznalt",left:"sensor.gazkeret_maradek",allowed:"sensor.gazkeret_megengedett_eddig",reserve:"input_number.gazkeret_tartalek",days_left:"sensor.gazkeret_hatralevo_nap",pace:"sensor.gaz_napi_utem",heating_daily:"sensor.gaz_futesi_keret_napi",hot_water_daily:"input_number.gaz_melegviz_napi",forecast:"sensor.gaz_elorejelzes_csak_gaz",balance:"sensor.gaz_elorejelzes_egyenleg",mode:"input_select.futes_mod",season_select:"input_select.klima_evszak",season_active:"sensor.klima_evszak_aktiv",source:"sensor.futes_forras",reason:"sensor.futes_forras_indoklas",boiler:"input_boolean.kazan_uzemkesz",automation:"input_boolean.futes_automatika",erv_lock:"input_boolean.szellozteto_gaz_retesz",away_heat:"input_number.futes_tavollet_cel",away_cool:"input_number.hutes_tavollet_cel",return_at:"input_datetime.futes_visszaerkezes",return_start:"sensor.futes_hazaerkezes_inditas",away_auto:"input_boolean.futes_automatikus_tavollet",schedule:"schedule.futes_komfort",segment_active:"input_text.futes_szakasz_aktiv",segment_log:"input_text.futes_szakasz_naplo",segment_prefix:"input_text.futes_szakasz_def_",segment_next:"sensor.futes_kovetkezo_elofutes",segment_next_zone:"sensor.futes_kovetkezo_elofutes_szakasz",sleep_focus:"input_text.futes_alvas_fokuszok",zone_select:"input_select.futes_zona",outside:null,outdoor_3day:null,cop:null,heat_cost:null,inefficient:null},q1={temperature:["sensor","homerseklet"],target:["sensor","cel"],override:["input_number","felulir"],override_until:["input_datetime","felulir_vege"],source:["input_select","forras"],active:["sensor","aktiv"],window:["sensor","ablak"],paused:["binary_sensor","szunetel"],preheat:["sensor",null],frost:["binary_sensor","fagyveszely"],target_number:["input_number","cel"],mode:["input_select","uzemmod"],lagging:["binary_sensor","elmarad"],suggestion:["sensor","forras_javaslat"],suggestion_reason:["sensor","forras_indoklas"],leading:["sensor","mertado"],aggregation:["input_select","aggregalas"],overshoot:["binary_sensor","tulloves_korlat"]},Y1=[{key:"auto",icon:"auto"},{key:"csak_gaz",icon:"heat"},{key:"csak_klima",icon:"ac"},{key:"tavol",icon:"away"},{key:"fagyvedelem",icon:"frost_guard"},{key:"ki",icon:"power"}],X1=["tavol","fagyvedelem"],J1=[{key:"auto",icon:"auto"},{key:"futes",icon:"heat"},{key:"hutes",icon:"snowflake"}];var C2={gaz:{icon:"heat",accent:"gas"},hibrid:{icon:"manual",accent:"hybrid"},klima:{icon:"ac",accent:"ac"},hutes:{icon:"snowflake",accent:"cool"},fagyvedelem:{icon:"frost_guard",accent:"frost"},ki:{icon:"power",accent:"idle"}},H2={radiator:{icon:"radiator",accent:"gas"},klima_futes:{icon:"ac",accent:"ac"},klima_hutes:{icon:"snowflake",accent:"cool"},aeno:{icon:"reheat",accent:"gas"},nincs:{icon:"power",accent:"idle"}},V2={gaz:{icon:"heat",accent:"gas"},klima:{icon:"ac",accent:"ac"},hutes:{icon:"snowflake",accent:"cool"},aeno:{icon:"reheat",accent:"gas"},szunetel:{icon:"window_open",accent:"idle"},ki:{icon:"power",accent:"idle"}},L2={zarva:{icon:"window_closed",warn:!1},buko:{icon:"window_open",warn:!0},nyitva:{icon:"window_open",warn:!0}},M2={hideg:"cold",huvos:"cold",h\u0171v\u00F6s:"cold",kellemes:"good",meleg:"warm","tul meleg":"hot","t\xFAl meleg":"hot"},n1=["klima","gaz","hutes","aeno","hibrid"],S1=.5,h1=1.5,g1={default:{start:-.05,stop:.15,hardStop:null},aeno:{start:-.1,stop:.1,hardStop:.3}},B=["komfort","ejszaka"],U=[{key:"komfort",icon:"heat",colour:"#f5b301"},{key:"komfort_plusz",icon:"heat",colour:"#f07a1a"},{key:"ejszaka",icon:"night",colour:"#3f6fd8"},{key:"eco",icon:"leaf",colour:"#3d9970"},{key:"tavol",icon:"away",colour:"#9aa0a6"},{key:"fagyvedelem",icon:"frost_guard",colour:"#7fc6e8"}],I0=U.map(L=>L.key),f1=["#9b59b6","#16a085","#e74c3c","#2c82c9","#c0a000","#8e6e53"],p1=["ido","alszik","ebred"],H1={futes:{min:7,max:30},hutes:{min:16,max:32}},Q=["mon","tue","wed","thu","fri","sat","sun"],y=.5,W=5,I=30,m1={month:5,day:1},l1={month:9,day:30},O1={futes:15,hutes:8},e2=24,r2=30;function t2(L,C,H){let V=L?.language&&L.language!=="auto"?L.language:null,M=(C?.locale?.language||C?.language||"en").slice(0,2).toLowerCase(),e=V||M;return H.includes(e)?e:"en"}function i2(L,C,H="en"){let V=L[C]||L[H],M=L[H],e=(r,i)=>i.split(".").reduce((a,o)=>a?a[o]:void 0,r);return(r,i="")=>{let a=e(V,r);if(a!==void 0)return a;let o=e(M,r);return o!==void 0?o:i}}var a0={house_card_name:"F\u0171t\xE9s \xE9s g\xE1zkeret",rooms_card_name:"Szob\xE1k",schedule_card_name:"F\u0171t\xE9si \xFCtemterv",mode:{auto:"Automata",csak_gaz:"Csak g\xE1z",csak_klima:"Csak kl\xEDma",tavol:"T\xE1vol",fagyvedelem:"Fagyv\xE9delem",ki:"Ki"},season:{auto:"Automata",futes:"F\u0171t\xE9s",hutes:"H\u0171t\xE9s",atmeneti:"\xC1tmeneti"},source:{auto:"Automata",gaz:"G\xE1z",hibrid:"Hibrid",klima:"Kl\xEDma",hutes:"H\u0171t\xE9s",aeno:"Infrapanel",fagyvedelem:"Fagyv\xE9delem",ki:"Ki",unknown:"Ismeretlen"},hvac:{heat:"F\u0171t\xE9s",cool:"H\u0171t\xE9s",off:"Ki",auto:"Automata",heat_cool:"F\u0171t\xE9s/h\u0171t\xE9s"},suggestion:{gaz:"G\xE1z f\u0171t",klima:"Kl\xEDma f\u0171t",hutes:"Kl\xEDma h\u0171t",aeno:"Infrapanel",szunetel:"Sz\xFCnetel",ki:"Nem f\u0171t"},active:{radiator:"Radi\xE1tor",klima_futes:"Kl\xEDma f\u0171t",klima_hutes:"Kl\xEDma h\u0171t",aeno:"Infrapanel",nincs:"Nem f\u0171t"},window:{zarva:"Z\xE1rva",buko:"Buk\xF3ban",nyitva:"Nyitva"},zone:{komfort:"Komfort",ejszaka:"\xC9jszaka",eco:"Eco",tavol:"T\xE1vol",fagyvedelem:"Fagyv\xE9delem",komfort_plusz:"Komfort plusz"},day:{mon:"H",tue:"K",wed:"Sze",thu:"Cs",fri:"P",sat:"Szo",sun:"V"},day_long:{mon:"h\xE9tf\u0151",tue:"kedd",wed:"szerda",thu:"cs\xFCt\xF6rt\xF6k",fri:"p\xE9ntek",sat:"szombat",sun:"vas\xE1rnap"},aggregation:{auto:"Automata",atlag:"\xC1tlag",auto_heat:"a leghidegebb pont",auto_cool:"a legmelegebb pont",average:"a h\xE1rom m\xE9r\u0151 \xE1tlaga"},ui:{budget:"G\xE1zkeret",used_of:"{used} / {total} m\xB3",megajoule:"{value} MJ",pace_marker:"Eddig elhaszn\xE1lhat\xF3",reserve:"Tartal\xE9k",left:"Marad\xE9k",days_left:"H\xE1tral\xE9v\u0151 nap: {days}",pace_title:"\xDCtem",pace_actual:"Mostani",pace_allowed:"F\u0171t\xE9sre engedett",per_day:"m\xB3/nap",pace_unknown:"m\xE9g nincs el\xE9g leolvas\xE1s",lasts:"Ezzel az \xFCtemmel a keret ~{days} napig tart",lasts_short:"Ezzel az \xFCtemmel a keret nem tart ki az id\u0151szak v\xE9g\xE9ig",forecast_title:"El\u0151rejelz\xE9s",forecast_ok:"Csak g\xE1zzal is belef\xE9rne, a tartal\xE9kon fel\xFCl {balance} m\xB3 maradna",forecast_reserve:"Csak g\xE1zzal a {reserve} m\xB3-es tartal\xE9kb\xF3l {balance} m\xB3 fogyna, a keretb\u0151l {left} m\xB3 maradna",forecast_bad:"Csak g\xE1zzal {balance} m\xB3-rel l\xE9pn\xE9 t\xFAl a keretet",hot_water:"Melegv\xEDz \xE9s f\u0151z\xE9s: {value} m\xB3/nap",source_title:"Most f\u0171t",source_cooling:"Most h\u0171t",source_idle:"F\u0171t\xE9si forr\xE1s",cop:"Kl\xEDma COP {value}",cost_unit:"Ft/kWh",inefficient:"A kl\xEDm\xE1s f\u0171t\xE9s m\xE1r nem hat\xE9kony, \xE9rdemes g\xE1zzal f\u0171teni",inefficient_short:"Kl\xEDma nem hat\xE9kony",season_title:"\xC9vszak",outdoor_3day:"3 napos kinti \xE1tlag: {value} \xB0C",mode_title:"\xDCzemm\xF3d",away_target:"H\u0151m\xE9rs\xE9klet minden szob\xE1ban",away_target_cool:"H\u0171t\xE9s minden szob\xE1ban",away_return:"Vissza\xE9rkez\xE9s",away_return_clear:"Vissza\xE9rkez\xE9s t\xF6rl\xE9se",away_start:"A f\u0171t\xE9s {time}-kor \xE1ll vissza a norm\xE1l \xFCtemez\xE9sre, hogy {back}-ra minden szoba meleg legyen",away_start_cool:"A h\u0171t\xE9s {time}-kor \xE1ll vissza a norm\xE1l \xFCtemez\xE9sre, hogy {back}-ra minden szoba h\u0171v\xF6s legyen",away_no_return:"Nincs megadva vissza\xE9rkez\xE9s: a h\xE1z addig marad \xEDgy, am\xEDg valaki haza nem \xE9r",away_auto:"Automatikusan: 12 \xF3r\xE1ja senki sincs itthon, \xE9s mindenki 20 km-n\xE9l messzebb van",overridden:"A rendszer fel\xFClb\xEDr\xE1lta a v\xE1laszt\xE1st",boiler_off:"A kaz\xE1n nincs \xFCzemk\xE9sz \xE1llapotban",erv_lock:"A szell\u0151ztet\u0151 g\xE1zreteszt kapott",window_warn:"{room} ablaka {minutes} perce {state}",window_warn_cold:"{room} ablaka {minutes} perce {state}, kint {temp} \xB0C",meter_title:"G\xE1z\xF3ra",meter_value:"\xD3ra\xE1ll\xE1s",meter_manual:"K\xE9zi leolvas\xE1s",meter_save:"R\xF6gz\xEDt",meter_invalid:"Sz\xE1mot \xEDrj be, pl. 24781,42",meter_last:"Utols\xF3 leolvas\xE1s: {when}",stale:"Az \xF3ra\xE1ll\xE1s 24 \xF3r\xE1n\xE1l r\xE9gebbi \u2013 olvasd le a g\xE1z\xF3r\xE1t",power_budget:"\xC1ramkeret: elfogyott",cool_confirm:"F\u0171t\xE9si id\xE9nyben k\xE9zi h\u0171t\xE9s \u2013 biztos?",cool_confirm_hint:"Okt\xF3ber \xE9s \xE1prilis k\xF6z\xF6tt a rendszer mag\xE1t\xF3l soha nem h\u0171t.",yes:"Igen, h\u0171ts\xF6n",cancel:"M\xE9gsem",now:"Most",target:"C\xE9l",boost:"Boost 1 \xF3ra",paused_window:"Sz\xFCnetel \u2013 ablak nyitva",override_until:"Fel\xFCl\xEDrva {when}-ig",hold:"Tart\xE1s:",hold_hours:"{n} \xF3ra",hold_until:"Tart\xE1s eddig",hold_until_suffix:"-ig",hold_cancel:"Vissza az \xFCtemez\xE9sre",preheat:"El\u0151f\u0171t\xE9s indul {when}",precool:"El\u0151h\u0171t\xE9s indul {when}",readonly:"Csak m\xE9r\xE9s",frost_risk:"Fagyvesz\xE9ly",leading:"m\xE9rvad\xF3",kitchen_excluded:"a f\u0151z\xE9s miatt kihagyva",overshoot:"Egy pont t\xFAll\xF6v\xE9s miatt korl\xE1toz",no_rooms:"Add meg a szob\xE1kat a k\xE1rtya be\xE1ll\xEDt\xE1saiban",aggregation_title:"Z\xF3na\xE9rt\xE9k",learning:"tanul\u2026",learning_detail:"{source} \xB7 {from} \xB0C-r\xF3l {target} \xB0C-ra",learned_title:"Tanult sebess\xE9g",learned_title_at:"Tanult sebess\xE9g ({delta} K-on)",rate_now:"Most, \u0394T {delta} K mellett: {value} \xB0C/\xF3ra",rate_now_plain:"Most: {value} \xB0C/\xF3ra",loss:"H\u0151vesztes\xE9g {value} \xB0C/\xF3ra/K",rate_dependence:"\u0394T-f\xFCgg\xE9s: {value} \xB0C/\xF3ra/K, {count} m\xE9r\xE9s",swing:"Lamella",valve_offset:"Szelep-eltol\xE1s {value} \xB0C",predicted:"{minutes} perc m\xFAlva \u2248 {value} \xB0C",trend_rate:"Trend: {value} \xB0C/\xF3ra",verdict_start:"f\u0171t\xE9st k\xE9r",verdict_stop:"nem k\xE9r f\u0171t\xE9st",verdict_cool_start:"h\u0171t\xE9st k\xE9r",verdict_cool_stop:"nem k\xE9r h\u0171t\xE9st",learned_rate:"{source} {value} \xB0C/\xF3ra",felt:"H\u0151\xE9rzet {value} \xB0C",humidity:"P\xE1ratartalom",lagging:"A kl\xEDma nem b\xEDrja",history_hint:"Az elm\xFAlt 24 \xF3ra \u2013 a vonal a m\xE9rt h\u0151m\xE9rs\xE9klet, a l\xE9pcs\u0151 a c\xE9l",thermostat_off:"Kikapcsolva",automation:"F\u0171t\xE9sautomatika",boiler:"Kaz\xE1n \xFCzemk\xE9sz",erv_lock_switch:"Szell\u0151ztet\u0151 g\xE1zretesz",zones_title:"Z\xF3nah\u0151m\xE9rs\xE9kletek",timeline_title:"Napi menetrend",slots_title:"Szakaszok",plan_rooms:"Szob\xE1k",band_until:"{zone} {time}-ig",copy_day:"Nap m\xE1sol\xE1sa",copy_to:"M\xE1sol\xE1s ezekre a napokra",add_slot:"Szakasz hozz\xE1ad\xE1sa",remove_slot:"Szakasz t\xF6rl\xE9se",heating_tab:"F\u0171t\xE9s",cooling_tab:"H\u0171t\xE9s",current_zone:"Most: {zone}",next_change:"{zone} {time}-kor",no_schedule:"Nincs be\xE1ll\xEDtva heti \xFCtemterv",no_bands:"Ezen a napon nincs komfort s\xE1v",outside_bands:"A s\xE1vokon k\xEDv\xFCl: {zone}",loading:"\xDCtemterv bet\xF6lt\xE9se\u2026",schedule_hint:"A s\xE1vok a Home Assistant heti \xFCtemez\u0151j\xE9t \xEDrj\xE1k",save:"Ment\xE9s",saving:"Ment\xE9s\u2026",minute_short:"p",hour_short:"\xF3",unavailable:"Nem el\xE9rhet\u0151",not_configured:"Nincs be\xE1ll\xEDtva"},seg:{list_title:"Szakaszok",order_title:"Napi sorrend",temps_title:"Szakaszok h\u0151m\xE9rs\xE9klete",now:"most",and:"\xE9s",nobody:"senki",since:"{time} \xF3ta",next_preheat:"el\u0151f\u0171t\xE9s: {zone} {time}-ra",rule_time:"{time}-kor indul",rule_preheat:"el\u0151f\u0171t, hogy addigra el\xE9rje a c\xE9lt",rule_sleep:"Amikor {names} alv\xE1sf\xF3kuszba v\xE1lt",rule_wake:"Amikor {names} fel\xE9bred",rule_window:"{from}\u2013{to} k\xF6z\xF6tt, legk\xE9s\u0151bb {to}-kor",add:"\xDAj szakasz",edit:"Szerkeszt\xE9s",move_up:"El\u0151r\xE9bb",move_down:"H\xE1tr\xE9bb",switch_now:"V\xE1lt\xE1s most",delete:"T\xF6rl\xE9s",confirm_delete:"T\xF6rl\xF6d a(z) \u201E{name}\u201D szakaszt \xE9s a h\u0151m\xE9rs\xE9kleteit?",type_ido:"Id\u0151pontban",type_alszik:"Elalv\xE1skor",type_ebred:"\xC9bred\xE9skor",field_name:"N\xE9v",field_type:"Mikor indul",field_time:"Id\u0151pont",field_preheat:"El\u0151f\u0171t\xE9s: addigra \xE9rje el a c\xE9lt",field_people_sleep:"Mindenki alszik, aki otthon van ezek k\xF6z\xFCl",field_people_wake:"Valaki fel\xE9bred ezek k\xF6z\xFCl",field_from:"Figyel\xE9s kezdete",field_until:"Legk\xE9s\u0151bb",field_window_hint:"A telefon alv\xE1sf\xF3kusz\xE1t csak a k\xE9t id\u0151pont k\xF6z\xF6tt figyeli; ha addig nem v\xE1lt, a m\xE1sodik id\u0151pontban mindenk\xE9pp indul. Csak az otthon l\xE9v\u0151k sz\xE1m\xEDtanak.",field_korr:"H\u0151\xE9rzet-korrekci\xF3 kl\xEDm\xE1s f\u0171t\xE9sn\xE9l",field_temps:"H\u0151m\xE9rs\xE9kletek szob\xE1nk\xE9nt",hint:"A szakaszokat a h\xE1z logik\xE1ja v\xE1ltja, a sorrendben csak el\u0151re (az utols\xF3b\xF3l k\xF6rbe). Alv\xE1sf\xF3kusz: {names}.",err_name:"Adj nevet a szakasznak",err_exists:"Ilyen nev\u0171 szakasz m\xE1r van",err_time:"Adj meg id\u0151pontot",err_people:"V\xE1lassz legal\xE1bb egy szem\xE9lyt",err_window:"Add meg a figyel\xE9s kezdet\xE9t \xE9s a legk\xE9s\u0151bbi id\u0151pontot",err_long:"A szakasz le\xEDr\xE1sa t\xFAl hossz\xFA"},editor:{language:"Nyelv",language_auto:"Automatikus",name:"N\xE9v",sections:"Megjelen\u0151 r\xE9szek",custom:"Egyedi (YAML-ben)",prefix:"Entit\xE1s-el\u0151tag",show_gas:"G\xE1zkeret",show_pace:"\xDCtem",show_forecast:"El\u0151rejelz\xE9s",show_source:"Akt\xEDv forr\xE1s",show_mode:"\xDCzemm\xF3d \xE9s \xE9vszak",show_meter:"G\xE1z\xF3ra",show_rooms:"Szobalista",show_history:"24 \xF3r\xE1s g\xF6rbe",show_zones:"Z\xF3n\xE1k",show_switches:"Kaz\xE1n \xE9s retesz kapcsol\xF3",show_power_note:"\xC1ramkeret jelz\xE9s",show_timeline:"Id\u0151vonal",compact:"T\xF6m\xF6r elrendez\xE9s",animate:"Anim\xE1ci\xF3k"}},o0={house_card_name:"Heating and gas budget",rooms_card_name:"Rooms",schedule_card_name:"Heating schedule",mode:{auto:"Automatic",csak_gaz:"Gas only",csak_klima:"Heat pump only",tavol:"Away",fagyvedelem:"Frost guard",ki:"Off"},season:{auto:"Automatic",futes:"Heating",hutes:"Cooling",atmeneti:"Shoulder season"},source:{auto:"Automatic",gaz:"Gas",hibrid:"Hybrid",klima:"Heat pump",hutes:"Cooling",aeno:"Infrared panel",fagyvedelem:"Frost guard",ki:"Off",unknown:"Unknown"},hvac:{heat:"Heat",cool:"Cool",off:"Off",auto:"Auto",heat_cool:"Heat/cool"},suggestion:{gaz:"Gas",klima:"Heat pump",hutes:"Cooling",aeno:"Infrared panel",szunetel:"Paused",ki:"Not heating"},active:{radiator:"Radiator",klima_futes:"Heat pump heating",klima_hutes:"Heat pump cooling",aeno:"Infrared panel",nincs:"Not heating"},window:{zarva:"Closed",buko:"On the latch",nyitva:"Open"},zone:{komfort:"Comfort",komfort_plusz:"Comfort plus",ejszaka:"Night",eco:"Eco",tavol:"Away",fagyvedelem:"Frost guard"},day:{mon:"Mo",tue:"Tu",wed:"We",thu:"Th",fri:"Fr",sat:"Sa",sun:"Su"},day_long:{mon:"Monday",tue:"Tuesday",wed:"Wednesday",thu:"Thursday",fri:"Friday",sat:"Saturday",sun:"Sunday"},aggregation:{auto:"Automatic",atlag:"Average",auto_heat:"the coldest point",auto_cool:"the warmest point",average:"the average of the three sensors"},ui:{budget:"Gas budget",used_of:"{used} / {total} m\xB3",megajoule:"{value} MJ",pace_marker:"Allowed so far",reserve:"Reserve",left:"Left",days_left:"Days left: {days}",pace_title:"Pace",pace_actual:"Current",pace_allowed:"Allowed for heating",per_day:"m\xB3/day",pace_unknown:"not enough readings yet",lasts:"At this pace the budget lasts ~{days} days",lasts_short:"At this pace the budget will not last to the end of the period",forecast_title:"Forecast",forecast_ok:"Gas alone would fit, with {balance} m\xB3 to spare above the reserve",forecast_reserve:"Gas alone would use {balance} m\xB3 of the {reserve} m\xB3 reserve, leaving {left} m\xB3 of the budget",forecast_bad:"Gas alone would overshoot the budget by {balance} m\xB3",hot_water:"Hot water and cooking: {value} m\xB3/day",source_title:"Heating now",source_cooling:"Cooling now",source_idle:"Heat source",cop:"Heat pump COP {value}",cost_unit:"/kWh",inefficient:"The heat pump is no longer efficient - gas is the better bet",inefficient_short:"Heat pump inefficient",season_title:"Season",outdoor_3day:"Three-day outdoor average: {value} \xB0C",mode_title:"Mode",away_target:"Temperature in every room",away_target_cool:"Cooling in every room",away_return:"Back home",away_return_clear:"Clear return time",away_start:"Heating returns to the schedule at {time} so every room is warm by {back}",away_start_cool:"Cooling returns to the schedule at {time} so every room is cool by {back}",away_no_return:"No return time set: the house stays like this until someone gets home",away_auto:"Automatic: nobody has been home for 12 hours and everyone is more than 20 km away",overridden:"The system overrode this choice",boiler_off:"The boiler is not ready to heat",erv_lock:"The ventilator holds a gas interlock",window_warn:"{room}: window {state} for {minutes} minutes",window_warn_cold:"{room}: window {state} for {minutes} minutes, {temp} \xB0C outside",meter_title:"Gas meter",meter_value:"Reading",meter_manual:"Manual reading",meter_save:"Save",meter_invalid:"Enter a number, e.g. 24781.42",meter_last:"Last reading: {when}",stale:"The meter reading is over 24 hours old - please read the meter",power_budget:"Electricity budget: used up",cool_confirm:"Manual cooling during the heating season - are you sure?",cool_confirm_hint:"Between October and April the system never cools on its own.",yes:"Yes, cool",cancel:"Cancel",now:"Now",target:"Target",boost:"Boost 1 hour",paused_window:"Paused - window open",override_until:"Overridden until {when}",hold:"Hold:",hold_hours:"{n} h",hold_until:"Hold until",hold_until_suffix:"",hold_cancel:"Back to schedule",preheat:"Pre-heating starts at {when}",precool:"Pre-cooling starts at {when}",readonly:"Measurement only",frost_risk:"Frost risk",leading:"leading",kitchen_excluded:"left out while cooking",overshoot:"One point is capping the room",no_rooms:"Add the rooms in the card settings",aggregation_title:"Zone value",learning:"learning...",learning_detail:"{source} \xB7 from {from} \xB0C to {target} \xB0C",learned_title:"Learned rate",learned_title_at:"Learned rate (at {delta} K)",rate_now:"Now, at \u0394T {delta} K: {value} \xB0C/h",rate_now_plain:"Now: {value} \xB0C/h",loss:"Heat loss {value} \xB0C/h/K",rate_dependence:"\u0394T dependence: {value} \xB0C/h/K, {count} measurements",swing:"Swing",valve_offset:"Valve offset {value} \xB0C",predicted:"in {minutes} minutes \u2248 {value} \xB0C",trend_rate:"Trend: {value} \xB0C/h",verdict_start:"calls for heat",verdict_stop:"no heat needed",verdict_cool_start:"calls for cooling",verdict_cool_stop:"no cooling needed",learned_rate:"{source} {value} \xB0C/h",felt:"Feels like {value} \xB0C",humidity:"Humidity",lagging:"The heat pump cannot keep up",history_hint:"The last 24 hours - the line is measured, the step is the target",thermostat_off:"Off",automation:"Heating automation",boiler:"Boiler ready",erv_lock_switch:"Ventilator gas interlock",zones_title:"Zone temperatures",timeline_title:"Daily plan",slots_title:"Segments",plan_rooms:"Rooms",band_until:"{zone} until {time}",copy_day:"Copy day",copy_to:"Copy to these days",add_slot:"Add segment",remove_slot:"Remove segment",heating_tab:"Heating",cooling_tab:"Cooling",current_zone:"Now: {zone}",next_change:"{zone} at {time}",no_schedule:"No weekly schedule is configured",no_bands:"No comfort band on this day",outside_bands:"Outside the bands: {zone}",loading:"Loading the schedule...",schedule_hint:"The bands are stored in Home Assistant's own weekly schedule",save:"Save",saving:"Saving...",minute_short:"min",hour_short:"h",unavailable:"Unavailable",not_configured:"Not configured"},seg:{list_title:"Segments",order_title:"Order of the day",temps_title:"Segment temperatures",now:"now",and:"and",nobody:"nobody",since:"since {time}",next_preheat:"preheating for {zone} at {time}",rule_time:"Starts at {time}",rule_preheat:"preheats to be on target by then",rule_sleep:"When {names} switch to sleep focus",rule_wake:"When {names} wakes up",rule_window:"between {from} and {to}, at {to} at the latest",add:"New segment",edit:"Edit",move_up:"Earlier",move_down:"Later",switch_now:"Switch now",delete:"Delete",confirm_delete:'Delete the segment "{name}" and its temperatures?',type_ido:"At a time",type_alszik:"On falling asleep",type_ebred:"On waking",field_name:"Name",field_type:"When it starts",field_time:"Time",field_preheat:"Preheat: be on target by then",field_people_sleep:"Everyone at home among these is asleep",field_people_wake:"Someone among these wakes up",field_from:"Watch from",field_until:"At the latest",field_window_hint:"The sleep focus is only watched between the two times; if nothing happens, the segment starts at the second one anyway. Only people at home count.",field_korr:"Felt-temperature correction when the heat pump heats",field_temps:"Temperatures per room",hint:"The house logic switches the segments, only forward in this order (from the last back to the first). Sleep focus: {names}.",err_name:"Give the segment a name",err_exists:"A segment with this name already exists",err_time:"Set a time",err_people:"Pick at least one person",err_window:"Set both the watch start and the latest time",err_long:"The segment definition is too long"},editor:{language:"Language",language_auto:"Automatic",name:"Name",sections:"Sections",custom:"Custom (in YAML)",prefix:"Entity prefix",show_gas:"Gas budget",show_pace:"Pace",show_forecast:"Forecast",show_source:"Active source",show_mode:"Mode and season",show_meter:"Gas meter",show_rooms:"Room list",show_history:"24 hour chart",show_zones:"Zones",show_switches:"Boiler and interlock switches",show_power_note:"Electricity budget note",show_timeline:"Timeline",compact:"Compact layout",animate:"Animations"}},a2={hu:a0,en:o0},k1=Object.keys(a2);function P(L,C){return t2(L,C,k1)}function F(L){return i2(a2,L)}function m(L,C){return String(L).replace(/\{(\w+)\}/g,(H,V)=>C[V]===void 0||C[V]===null?H:String(C[V]))}var A0=[{key:"off",icon:"power",colour:"var(--ap-off)"},{key:"heat_cool",icon:"auto",colour:"var(--ap-auto)"},{key:"heat",icon:"heat",colour:"var(--ap-heat)"},{key:"cool",icon:"snowflake",colour:"var(--ap-cool)"},{key:"dry",icon:"water",colour:"var(--ap-dry)"},{key:"fan_only",icon:"fan",colour:"var(--ap-fan)"}],K0=A0.map(L=>L.key),o2=["off","vertical"];var d0="futes";function R(L){return{...K1,...L?.entities||{}}}function b1(L,C,H,V){return`${L}.${C}_${H}_${V}`}function V1(L){let C=L?.prefix||d0;return(L?.rooms||[]).filter(H=>H&&(H.key||H.entity)).map(H=>{let V=H.key||H.name||"",M={};for(let[a,[o,d]]of Object.entries(q1))d&&(M[a]=b1(o,C,V,d));M.preheat=`sensor.${C}_elofutes_${V}`,M.learning=`input_text.${C}_tanulas_${V}`,M.trend=`sensor.${C}_trend_${V}`,M.offset=`input_number.${C}_szelep_eltolas_${V}`,M.rate_now=`sensor.${C}_sebesseg_${V}`,M.loss=`input_number.${C}_hoveszteseg_${V}`,M.regression=`input_text.${C}_felfutes_regr_${V}`,H.ac&&(M.ac=H.ac),H.humidity&&(M.humidity=H.humidity),H.history&&(M.history=H.history),H.climate&&(M.climate=H.climate);let e=(H.parts||[]).map(a=>({key:a.key,name:a.name||a.key,comfortKey:a.comfort_key||a.key,humidity:a.humidity||null,entity:a.entity||b1("sensor",C,V,a.key),excluded:a.excluded||b1("binary_sensor",C,V,`${a.key}_kizarva`)})),r={};for(let a of n1)r[a]=H.learned?.[a]||`input_number.${C}_tanult_${V}_${a}`;let i=H.comfort_key||V;return{key:V,name:H.name||V,comfortKey:i,learnedIds:r,readonly:!!H.readonly,scheduleEntity:H.schedule_entity||null,scheduleId:H.schedule_id||null,boost:H.boost,parts:e,entities:{...M,...H.entities||{}}}})}function G(L,C,H,V){return`${C==="hutes"?L?.cool_prefix||"input_number.hutes_zona":L?.heat_prefix||"input_number.futes_zona"}_${H}_${V}`}function x(L,C){return C?L?.states?.[C]:void 0}function Z(L,C){return x(L,C)?.state}function k(L){return L==null||L==="unavailable"||L==="unknown"}function v(L,C){let H=Z(L,C);if(k(H))return null;let V=Number(H);return Number.isFinite(V)?V:null}function b(L,C){return Z(L,C)==="on"}function q(L,C){let H=x(L,C)?.attributes;return Array.isArray(H?.options)?H.options:[]}function Y(L,C){let H=x(L,C);if(!H||k(H.state))return null;let V=H.attributes?.timestamp?H.attributes.timestamp*1e3:Date.parse(H.state),M=new Date(V);return Number.isFinite(M.getTime())?M:null}function A2(L){return L?Math.max(0,Math.round((Date.now()-L.getTime())/6e4)):null}var n0=34.92,w1=L=>Math.min(1,Math.max(0,L));function p0(L,C,H,V){if(L==null||C===null||C===void 0)return null;let M=Math.min(h1,Math.max(-h1,L)),e=C+M*S1,r=null;return H!=null&&(e<H+V.start?r="start":(e>H+V.stop||V.hardStop!==null&&C>=H+V.hardStop)&&(r="stop")),{rate:L,clamped:M,clipped:M!==L,predicted:e,minutes:Math.round(S1*60),direction:L>.05?"up":L<-.05?"down":"flat",verdict:r}}function m0(L){let[C,H,V,M,e]=String(L).split("|"),r=Number(C);return{raw:L,startedAt:Number.isFinite(r)?new Date(r*1e3):null,from:Number(H),source:V||null,target:Number(M),up:e!=="le"}}function d2(L,C,H){if(!H)return null;let V=`${C?.felt_prefix||"sensor.hoerzet"}_${H}`,M=`${C?.comfort_prefix||"sensor.komfort"}_${H}`,e=v(L,V),r=Z(L,M);if(e===null&&(!r||k(r)))return null;let i=String(r||"").split("\xB7")[0].trim().toLowerCase();return{felt:e,text:k(r)?null:r,level:M2[i]||null}}function X(L,C){let H=R(C),V=Number(C?.heating_value)||n0,M=v(L,H.used),e=v(L,H.budget),r=v(L,H.left),i=v(L,H.allowed),a=v(L,H.reserve),o=v(L,H.days_left),d=M!==null||e!==null,p=e&&e>0?{used:w1((M||0)/e),allowed:i===null?null:w1(i/e),reserve:a===null?0:w1(a/e)}:null,A="ok";M!==null&&i!==null&&M>i&&(A="warn"),M!==null&&e!==null&&a!==null&&M>e-a&&(A="bad");let u=v(L,H.pace),s=u===null&&k(Z(L,H.pace)),O=v(L,H.heating_daily),S=v(L,H.hot_water_daily),_=r===null?null:r-(a||0),h=u&&u>0&&_!==null?Math.floor(_/u):null,g=v(L,H.balance),f=null;if(g!==null){let c=a||0;g>=0?f={state:"ok",amount:g,budgetLeft:g+c}:g+c>=0?f={state:"reserve",amount:-g,budgetLeft:g+c}:f={state:"over",amount:-(g+c),budgetLeft:0}}let w=Z(L,H.source),i1=C2[w]||null,C1=Y(L,H.manual_time);return{ok:d,reason:d?null:"not_configured",entities:H,gas:{used:M,budget:e,left:r,allowed:i,reserve:a,daysLeft:o,ratios:p,level:A,usedMj:M===null?null:Math.round(M*V),budgetMj:Number(C?.budget_mj)||(e===null?null:Math.round(e*V))},pace:{actual:u,unknown:s,heatingDaily:O,hotWater:S,lastsDays:h},forecast:{gasOnly:v(L,H.forecast),balance:g,reserve:a,outlook:f},source:{key:k(w)?null:w,icon:i1?.icon||"info",accent:i1?.accent||"idle",reason:Z(L,H.reason),cooling:w==="hutes"},season:{choice:Z(L,H.season_select)||null,active:Z(L,H.season_active)||null,options:q(L,H.season_select),outdoor3:v(L,H.outdoor_3day),outside:v(L,H.outside)},mode:{key:Z(L,H.mode)||null,options:q(L,H.mode)},meter:{value:v(L,H.meter),manual:v(L,H.manual),lastRead:C1,stale:b(L,H.stale)},efficiency:{cop:v(L,H.cop),cost:v(L,H.heat_cost),costUnit:x(L,H.heat_cost)?.attributes?.unit_of_measurement||null,inefficient:x(L,H.inefficient)?b(L,H.inefficient):null},flags:{automation:x(L,H.automation)?b(L,H.automation):null,automationEntity:H.automation,boiler:x(L,H.boiler)?b(L,H.boiler):null,ervLock:x(L,H.erv_lock)?b(L,H.erv_lock):null},away:(()=>{let c=Z(L,H.season_active)==="hutes",Z1=c?H.away_cool:H.away_heat,a1=x(L,Z1),c1=Y(L,H.return_at);return{available:!!(a1||x(L,H.return_at)),targetEntity:Z1,target:v(L,Z1),min:Number(a1?.attributes?.min??(c?24:10)),max:Number(a1?.attributes?.max??(c?32:22)),step:Number(a1?.attributes?.step??.5),returnEntity:x(L,H.return_at)?H.return_at:null,returnAt:c1&&c1.getTime()>Date.now()?c1:null,start:Y(L,H.return_start),auto:x(L,H.away_auto)?b(L,H.away_auto):!1,cooling:c}})()}}function l2(L=new Date){let C=L.getMonth()+1,H=L.getDate(),V=C>m1.month||C===m1.month&&H>=m1.day,M=C<l1.month||C===l1.month&&H<=l1.day;return!(V&&M)}function v1(L,C){let H=R(C),V=v(L,H.outside),M=Z(L,H.season_active)||null,e=V1(C).map(r=>{let i=r.entities,a=Z(L,i.window),o=L2[a]||null,d=x(L,i.window)?.last_changed?new Date(x(L,i.window).last_changed):null,p=Z(L,i.active),A=H2[p]||null,u=Z(L,i.suggestion),s=V2[u]||null,O=r.parts.map(c=>({key:c.key,name:c.name,value:v(L,c.entity),humidity:v(L,c.humidity),excluded:b(L,c.excluded),comfort:d2(L,C,c.comfortKey)})),S=i.climate?x(L,i.climate):null,_=S?.attributes?.temperature,h=S?.attributes?.current_temperature,g=r.readonly?null:_!=null?Number(_):v(L,i.target_number)??v(L,i.target),f=v(L,i.temperature)??h??null,w=Z(L,i.learning),i1=w&&!k(w)&&w.trim()!==""?m0(w):null,C1={};for(let c of n1)C1[c]=v(L,r.learnedIds?.[c]);return{key:r.key,name:r.name,readonly:r.readonly,temperature:f,target:g,climate:S?{entity:i.climate,mode:S.state,modes:S.attributes?.hvac_modes||[],step:S.attributes?.target_temp_step||y,min:S.attributes?.min_temp??W,max:S.attributes?.max_temp??I,action:S.attributes?.hvac_action||null}:null,mode:{value:Z(L,i.mode),options:q(L,i.mode),entity:i.mode},learning:i1,learned:C1,valveOffset:v(L,i.offset),swing:u0(L,i.ac),rateNow:v(L,i.rate_now),rateNowSource:x(L,i.rate_now)?.attributes?.forras||null,loss:v(L,i.loss),regression:Z0(L,i.regression),delta:V===null||f===null?null:M==="hutes"?V-f:f-V,efficiency:{cop:v(L,i.cop),cost:v(L,i.heat_cost),costUnit:x(L,i.heat_cost)?.attributes?.unit_of_measurement||null,inefficient:x(L,i.inefficient)?b(L,i.inefficient):null},trend:p0(v(L,i.trend),f,g,C1.aeno!==null?g1.aeno:g1.default),humidity:v(L,i.humidity),lagging:b(L,i.lagging),historyEntity:[i.history,i.temperature,i.climate].find(c=>c&&x(L,c))||null,targetEntity:[i.target_number,i.target].find(c=>c&&x(L,c))||null,boost:r.boost,schedule:l0(L,C,r.scheduleEntity),comfort:d2(L,C,r.comfortKey),active:A?{key:p,...A}:null,suggestion:s?{key:u,...s,reason:Z(L,i.suggestion_reason)}:null,window:o?{state:a,icon:o.icon,warn:o.warn,minutes:A2(d)}:null,paused:b(L,i.paused),override:{value:v(L,i.override),until:Y(L,i.override_until),untilEntity:i.override_until,untilExists:!!L?.states?.[i.override_until],entity:i.override},source:{value:Z(L,i.source),options:q(L,i.source),entity:i.source},preheat:Y(L,i.preheat),preheatDirection:x(L,i.preheat)?.attributes?.irany||null,frost:b(L,i.frost),parts:O,leading:Z(L,i.leading)||null,aggregation:{value:Z(L,i.aggregation),options:q(L,i.aggregation),entity:i.aggregation},overshoot:b(L,i.overshoot),unavailable:k(Z(L,i.temperature)),entities:i}});return{ok:e.length>0,reason:e.length?null:"no_rooms",rooms:e}}function l0(L,C,H){let V=R(C);if(!H){let o=M1(L,C);if(o.ok&&o.active)return{entity:o.entities.active,own:!1,zone:o.active.id,label:o.active.nev,segment:!0,nextEvent:o.next?.time||null}}let M=H||C?.schedule_entity||V.schedule,e=x(L,M);if(!e)return null;let r=C?.zone_on||B[0],i=C?.zone_off||B[1],a=e.attributes?.next_event?new Date(e.attributes.next_event):null;return{entity:M,own:!!H,zone:e.state==="on"?r:i,nextEvent:a&&Number.isFinite(a.getTime())?a:null}}var v0=Object.fromEntries(U.map(L=>[L.key,L.colour]));function y1(L){return String(L||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,24)}function x0(L){let C={};for(let H of String(L||"").split(",")){let[V,M]=H.split(":"),e=Number(M);V&&Number.isFinite(e)&&e>0&&(C[V.trim()]=new Date(e*1e3))}return C}function v2(L){return Object.entries(L).map(([C,H])=>`${C}:${Math.floor((H instanceof Date?H.getTime():Number(H))/1e3)}`).join(",")}function s0(L,C){let H=C&&typeof C=="object"?C:{},V=p1.includes(H.tip)?H.tip:"ido";return{id:L,nev:String(H.nev||L),s:Number.isFinite(Number(H.s))?Number(H.s):99,tip:V,ido:H.ido||null,elo:!!H.elo,sz:Array.isArray(H.sz)?H.sz.map(String):[],tol:H.tol||null,tart:H.tart||null,korr:H.korr===0?0:1}}function L1(L){let C={nev:L.nev,s:L.s,tip:L.tip};return L.tip==="ido"?(C.ido=L.ido||"06:00",L.elo&&(C.elo=1)):(C.sz=L.sz||[],C.tol=L.tol||"00:00",C.tart=L.tart||"23:59"),L.korr===0&&(C.korr=0),JSON.stringify(C)}function _1(L){return Object.values(L?.states||{}).filter(C=>C.entity_id.startsWith("person.")).map(C=>({id:C.entity_id.slice(7),name:C.attributes?.friendly_name||C.entity_id.slice(7),home:C.state==="home"})).sort((C,H)=>C.name.localeCompare(H.name,"hu"))}var n2=new WeakMap;function M1(L,C){if(!L)return p2(L,C);let H=R(C),V=[H.segment_active,H.segment_log,H.segment_prefix,H.segment_next,H.segment_next_zone,H.sleep_focus].join("|"),M=n2.get(L);return M||(M=new Map,n2.set(L,M)),M.has(V)||M.set(V,p2(L,C)),M.get(V)}function p2(L,C){let H=R(C),V={active:H.segment_active,log:H.segment_log,prefix:H.segment_prefix,next:H.segment_next,nextZone:H.segment_next_zone,sleepFocus:H.sleep_focus},M=x(L,V.active);if(!M||!V.prefix)return{ok:!1,entities:V,list:[]};let e=[];for(let s of Object.values(L?.states||{})){if(!s.entity_id.startsWith(V.prefix))continue;let O=String(s.state||"").trim();if(!O.startsWith("{"))continue;let S=null;try{S=JSON.parse(O)}catch{continue}let _=s0(s.entity_id.slice(V.prefix.length),S);_.entity=s.entity_id,e.push(_)}e.sort((s,O)=>s.s-O.s||s.nev.localeCompare(O.nev,"hu"));let r=0;for(let s of e)s.colour=v0[s.id]||f1[r++%f1.length];let i=x0(Z(L,V.log)),a=k(M.state)?null:M.state,o=e.find(s=>s.id===a)||null;o&&(o.since=i[o.id]||null);let d=Z(L,V.next),p=!k(d)&&d?new Date(d):null,A=Z(L,V.nextZone),u=e.find(s=>s.id===A)||null;return{ok:e.length>0,entities:V,list:e,log:i,active:o,next:p&&Number.isFinite(p.getTime())&&u?{time:p,segment:u}:null,sleepFocus:String(Z(L,V.sleepFocus)||"").split(",").map(s=>s.trim()).filter(Boolean)}}function x1(L,C,H,V,M){let e={};for(let r of M){e[r.id]={};for(let i of V){let a=G(C,H,r.id,i.key);e[r.id][i.key]={entity:a,value:v(L,a)}}}return e}function u0(L,C){let H=C?x(L,C):null;if(!H)return null;let V=(H.attributes?.swing_modes||[]).filter(e=>o2.includes(String(e).toLowerCase()));if(V.length<2)return null;let M=H.attributes?.swing_mode||null;return{entity:C,modes:V,current:M,swinging:!!M&&String(M).toLowerCase()!=="off",moving:V.find(e=>String(e).toLowerCase()!=="off")||"Vertical",parked:V.find(e=>String(e).toLowerCase()==="off")||"Off",on:H.state!=="off"&&!k(H.state)}}function Z0(L,C){let H=Z(L,C);if(!H||k(H)||!H.trim().startsWith("{"))return null;try{let V=JSON.parse(H),M={};for(let[e,r]of Object.entries(V)){if(!Array.isArray(r)||r.length<6)continue;let i=Number(r[5]),a=Number(r[0]);!Number.isFinite(i)||i===-1||(M[e]={slope:i,count:Number.isFinite(a)?a:null})}return Object.keys(M).length?M:null}catch{return null}}function x2(L,C){return L.filter(H=>H.window?.warn&&(H.window.minutes??0)>=C)}var m2=L=>String(L).padStart(2,"0");function e1(L){let C=(Math.round(L)%1440+1440)%1440;return`${m2(Math.floor(C/60))}:${m2(C%60)}`}var E={mon:"monday",tue:"tuesday",wed:"wednesday",thu:"thursday",fri:"friday",sat:"saturday",sun:"sunday"};function D(L){let[C,H]=String(L).split(":"),V=Number(C)*60+Number(H||0);return Number.isFinite(V)?V:null}function c0(L,C,H){let V=(L||[]).map(r=>({start:D(r.from),end:D(r.to)})).filter(r=>r.start!==null&&r.end!==null&&r.end>r.start).sort((r,i)=>r.start-i.start),M=[],e=0;return V.forEach((r,i)=>{r.start>e&&M.push({start:e,end:r.start,zone:H,index:null}),M.push({start:r.start,end:r.end,zone:C,index:i}),e=r.end}),e<1440&&M.push({start:e,end:1440,zone:H,index:null}),M}function s2(L,C,H,V){let M=R(C),e=V||C?.schedule_entity||M.schedule,r=x(L,e),i=C?.zone_on||B[0],a=C?.zone_off||B[1],o={};for(let A of Q)o[A]=c0(H?.[E[A]],i,a);let d=r?.attributes?.next_event,p=d?new Date(d):null;return{ok:!!r&&!!H,reason:r?H?null:"loading":"no_schedule",entityId:e,zoneOn:i,zoneOff:a,zones:C?.zones||B,zoneNow:r?r.state==="on"?i:a:null,nextEvent:p&&Number.isFinite(p.getTime())?p:null,days:o,blocks:H||null}}function s1(L){let C=R(L),H=L?.schedule_entity||C.schedule,V=new Map;for(let M of V1(L)){if(M.readonly)continue;let e=M.scheduleEntity||H;V.has(e)||V.set(e,{entity:e,id:M.scheduleId||null,rooms:[]});let r=V.get(e);r.rooms.push(M),M.scheduleId&&(r.id=M.scheduleId)}return V.size||V.set(H,{entity:H,id:null,rooms:[]}),[...V.values()].sort((M,e)=>e.rooms.length-M.rooms.length).map(M=>({...M,label:M.rooms.length&&M.rooms.length<=2?M.rooms.map(e=>e.name).join(", "):null}))}function r1(L,C,H,V){let M={};for(let e of C?.zones||B){M[e]={};for(let r of V){let i=G(C,H,e,r.key);M[e][r.key]={entity:i,value:v(L,i)}}}return M}var u2="M6.59,0.66C8.93,-1.15 11.47,1.06 12.04,4.5C12.47,4.5 12.89,4.62 13.27,4.84C13.79,4.24 14.25,3.42 14.07,2.5C13.65,0.35 16.06,-1.39 18.35,1.58C20.16,3.92 17.95,6.46 14.5,7.03C14.5,7.46 14.39,7.89 14.16,8.27C14.76,8.78 15.58,9.24 16.5,9.06C18.63,8.64 20.38,11.04 17.41,13.34C15.07,15.15 12.53,12.94 11.96,9.5C11.53,9.5 11.11,9.37 10.74,9.15C10.22,9.75 9.75,10.58 9.93,11.5C10.35,13.64 7.94,15.39 5.65,12.42C3.83,10.07 6.05,7.53 9.5,6.97C9.5,6.54 9.63,6.12 9.85,5.74C9.25,5.23 8.43,4.76 7.5,4.94C5.37,5.36 3.62,2.96 6.59,0.66M5,16H7A2,2 0 0,1 9,18V24H7V22H5V24H3V18A2,2 0 0,1 5,16M5,18V20H7V18H5M12.93,16H15L12.07,24H10L12.93,16M18,16H21V18H18V22H21V24H18A2,2 0 0,1 16,22V18A2,2 0 0,1 18,16Z",B1="M19,18.31V20A2,2 0 0,1 17,22H7A2,2 0 0,1 5,20V16.3C4.54,16.12 3.95,16 3,16A1,1 0 0,1 2,15A1,1 0 0,1 3,14C3.82,14 4.47,14.08 5,14.21V12.3C4.54,12.12 3.95,12 3,12A1,1 0 0,1 2,11A1,1 0 0,1 3,10C3.82,10 4.47,10.08 5,10.21V8.3C4.54,8.12 3.95,8 3,8A1,1 0 0,1 2,7A1,1 0 0,1 3,6C3.82,6 4.47,6.08 5,6.21V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V6.16C20.78,6.47 21.54,7.13 21.71,7.29C22.1,7.68 22.1,8.32 21.71,8.71C21.32,9.1 20.8,9.09 20.29,8.71V8.71C20.29,8.71 19.25,8 17,8C15.74,8 14.91,8.41 13.95,8.9C12.91,9.41 11.74,10 10,10C9.64,10 9.31,10 9,9.96V7.95C9.3,8 9.63,8 10,8C11.26,8 12.09,7.59 13.05,7.11C14.09,6.59 15.27,6 17,6V4H7V20H17V18C18.5,18 18.97,18.29 19,18.31M17,10C15.27,10 14.09,10.59 13.05,11.11C12.09,11.59 11.26,12 10,12C9.63,12 9.3,12 9,11.95V13.96C9.31,14 9.64,14 10,14C11.74,14 12.91,13.41 13.95,12.9C14.91,12.42 15.74,12 17,12C19.25,12 20.29,12.71 20.29,12.71V12.71C20.8,13.1 21.32,13.1 21.71,12.71C22.1,12.32 22.1,11.69 21.71,11.29C21.5,11.08 20.25,10 17,10M17,14C15.27,14 14.09,14.59 13.05,15.11C12.09,15.59 11.26,16 10,16C9.63,16 9.3,16 9,15.95V17.96C9.31,18 9.64,18 10,18C11.74,18 12.91,17.41 13.95,16.9C14.91,16.42 15.74,16 17,16C19.25,16 20.29,16.71 20.29,16.71V16.71C20.8,17.1 21.32,17.1 21.71,16.71C22.1,16.32 22.1,15.69 21.71,15.29C21.5,15.08 20.25,14 17,14Z";var Z2="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";var c2="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16";var S2="M16,20H20V16H16M16,14H20V10H16M10,8H14V4H10M16,8H20V4H16M10,14H14V10H10M4,14H8V10H4M4,20H8V16H4M10,20H14V16H10M4,8H8V4H4V8Z";var h2="M13,9V15H16L12,19L8,15H11V9H8L12,5L16,9H13M4,2H20V4H4V2M4,20H20V22H4V20Z";var g2="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var f2="M6 14H9L5 18L1 14H4C4 11.3 5.7 6.6 11 6.1V8.1C7.6 8.6 6 11.9 6 14M20 14C20 11.3 18.3 6.6 13 6.1V8.1C16.4 8.7 18 11.9 18 14H15L19 18L23 14H20Z";var O2="M12,6V9L16,5L12,1V4A8,8 0 0,0 4,12C4,13.57 4.46,15.03 5.24,16.26L6.7,14.8C6.25,13.97 6,13 6,12A6,6 0 0,1 12,6M18.76,7.74L17.3,9.2C17.74,10.04 18,11 18,12A6,6 0 0,1 12,18V15L8,19L12,23V20A8,8 0 0,0 20,12C20,10.43 19.54,8.97 18.76,7.74Z";var k2="M9.5 18V9H8V18M12.75 18V9H11.25V18M16 18V9H14.5V18M17.03 6C18.11 6 19 6.88 19 8V19C19 20.13 18.11 21 17.03 21C17.03 21.58 16.56 22 16 22C15.5 22 15 21.58 15 21H9C9 21.58 8.5 22 8 22C7.44 22 6.97 21.58 6.97 21C5.89 21 5 20.13 5 19V8C5 6.88 5.89 6 6.97 6H9V3C9 2.42 9.46 2 10 2H14C14.54 2 15 2.42 15 3V6M10.5 3.5V6H13.5V3.5M17.03 19V8H6.97V19";var b2="M16,20H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var w2="M10,21H14A2,2 0 0,1 12,23A2,2 0 0,1 10,21M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M17,11A5,5 0 0,0 12,6A5,5 0 0,0 7,11V18H17V11M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z";var y2="M12,18V6A6,6 0 0,1 18,12A6,6 0 0,1 12,18M20,15.31L23.31,12L20,8.69V4H15.31L12,0.69L8.69,4H4V8.69L0.69,12L4,15.31V20H8.69L12,23.31L15.31,20H20V15.31Z";var _2="M19.36,2.72L20.78,4.14L15.06,9.85C16.13,11.39 16.28,13.24 15.38,14.44L9.06,8.12C10.26,7.22 12.11,7.37 13.65,8.44L19.36,2.72M5.93,17.57C3.92,15.56 2.69,13.16 2.35,10.92L7.23,8.83L14.67,16.27L12.58,21.15C10.34,20.81 7.94,19.58 5.93,17.57Z";var B2="M7 11H9V13H7V11M21 5V19C21 20.11 20.11 21 19 21H5C3.89 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H6V1H8V3H16V1H18V3H19C20.11 3 21 3.9 21 5M5 7H19V5H5V7M19 19V9H5V19H19M15 13V11H17V13H15M11 13V11H13V13H11M7 15H9V17H7V15M15 17V15H17V17H15M11 17V15H13V17H11Z";var T2="M6,11L7,7H17L18,11M18.92,6C18.71,5.4 18.14,5 17.5,5H6.5C5.86,5 5.29,5.4 5.08,6L3,12V20A1,1 0 0,0 4,21H5A1,1 0 0,0 6,20V18H18V20A1,1 0 0,0 19,21H20A1,1 0 0,0 21,20V12L18.92,6M7,16H5V14H7V16M19,16H17V14H19V16M14,16H10V14H14V16Z",P2="M4,3V6H1V20H23V6H20V3H14V6H10V3H4M3,8H21V18H3V8M15,10V12H13V14H15V16H17V14H19V12H17V10H15M5,12V14H11V12H5Z";var F2="M12,3C7,3 3,7 3,12C3,17 7,21 12,21C17,21 21,17 21,12C21,7 17,3 12,3M12,19C8.1,19 5,15.9 5,12C5,8.1 8.1,5 12,5C15.9,5 19,8.1 19,12C19,15.9 15.9,19 12,19M20.5,20.5C22.7,18.3 24,15.3 24,12C24,8.7 22.7,5.7 20.5,3.5L19.4,4.6C21.3,6.5 22.5,9.1 22.5,12C22.5,14.9 21.3,17.5 19.4,19.4L20.5,20.5M4.6,19.4C2.7,17.5 1.5,14.9 1.5,12C1.5,9.1 2.7,6.5 4.6,4.6L3.5,3.5C1.3,5.7 0,8.7 0,12C0,15.3 1.3,18.3 3.5,20.5L4.6,19.4M9.5,7V17H11.5V13H13.5A2,2 0 0,0 15.5,11V9A2,2 0 0,0 13.5,7H9.5M11.5,9H13.5V11H11.5V9Z";var R2="M23 8C23 4.13 19.87 1 16 1C12.47 1 9.57 3.61 9.08 7H4.5C3.84 7 3.28 7.42 3.08 8L1 14V22C1 22.55 1.45 23 2 23H3C3.55 23 4 22.55 4 22V21H16V22C16 22.55 16.45 23 17 23H18C18.55 23 19 22.55 19 22V14.32C21.36 13.19 23 10.79 23 8M4.5 8.5H9.03C9.15 10.26 9.92 11.84 11.11 13H3L4.5 8.5M4.5 18C3.67 18 3 17.33 3 16.5S3.67 15 4.5 15 6 15.67 6 16.5 5.33 18 4.5 18M15.5 18C14.67 18 14 17.33 14 16.5S14.67 15 15.5 15 17 15.67 17 16.5 16.33 18 15.5 18M16 13C14.61 13 13.44 12.5 12.47 11.53C11.5 10.56 11 9.39 11 8C11 6.64 11.5 5.46 12.47 4.5C13.44 3.5 14.61 3 16 3C17.36 3 18.54 3.5 19.5 4.5C20.5 5.46 21 6.64 21 8C21 9.39 20.5 10.56 19.5 11.53C18.54 12.5 17.36 13 16 13M16.5 8.25L19.36 9.94L18.61 11.16L15 9V4H16.5V8.25Z";var E2="M6.5 5C5.84 5 5.28 5.42 5.08 6L3 12V20A1 1 0 0 0 4 21H5A1 1 0 0 0 6 20V19H11.3A7 7 0 0 1 11 17A7 7 0 0 1 14.41 11H5L6.5 6.5H17.5L18.68 10.03A7 7 0 0 1 20.47 10.46L18.92 6C18.72 5.42 18.16 5 17.5 5H6.5M17 12C16.87 12 16.76 12.09 16.74 12.21L16.55 13.53C16.25 13.66 15.96 13.82 15.7 14L14.46 13.5C14.35 13.5 14.22 13.5 14.15 13.63L13.15 15.36C13.09 15.47 13.11 15.6 13.21 15.68L14.27 16.5C14.25 16.67 14.24 16.83 14.24 17C14.24 17.17 14.25 17.33 14.27 17.5L13.21 18.32C13.12 18.4 13.09 18.53 13.15 18.64L14.15 20.37C14.21 20.5 14.34 20.5 14.46 20.5L15.7 20C15.96 20.18 16.24 20.35 16.55 20.47L16.74 21.79C16.76 21.91 16.86 22 17 22H19C19.11 22 19.22 21.91 19.24 21.79L19.43 20.47C19.73 20.34 20 20.18 20.27 20L21.5 20.5C21.63 20.5 21.76 20.5 21.83 20.37L22.83 18.64C22.89 18.53 22.86 18.4 22.77 18.32L21.7 17.5C21.72 17.33 21.74 17.17 21.74 17C21.74 16.83 21.73 16.67 21.7 16.5L22.76 15.68C22.85 15.6 22.88 15.47 22.82 15.36L21.82 13.63C21.76 13.5 21.63 13.5 21.5 13.5L20.27 14C20 13.82 19.73 13.65 19.42 13.53L19.23 12.21C19.22 12.09 19.11 12 19 12H17M6.5 13A1.5 1.5 0 0 1 8 14.5A1.5 1.5 0 0 1 6.5 16A1.5 1.5 0 0 1 5 14.5A1.5 1.5 0 0 1 6.5 13M18 15.5C18.83 15.5 19.5 16.17 19.5 17C19.5 17.83 18.83 18.5 18 18.5C17.16 18.5 16.5 17.83 16.5 17C16.5 16.17 17.17 15.5 18 15.5Z",D2="M5,14H19L17.5,9.5H6.5L5,14M17.5,19A1.5,1.5 0 0,0 19,17.5A1.5,1.5 0 0,0 17.5,16A1.5,1.5 0 0,0 16,17.5A1.5,1.5 0 0,0 17.5,19M6.5,19A1.5,1.5 0 0,0 8,17.5A1.5,1.5 0 0,0 6.5,16A1.5,1.5 0 0,0 5,17.5A1.5,1.5 0 0,0 6.5,19M18.92,9L21,15V23A1,1 0 0,1 20,24H19A1,1 0 0,1 18,23V22H6V23A1,1 0 0,1 5,24H4A1,1 0 0,1 3,23V15L5.08,9C5.28,8.42 5.85,8 6.5,8H17.5C18.15,8 18.72,8.42 18.92,9M12,0C14.12,0 16.15,0.86 17.65,2.35L16.23,3.77C15.11,2.65 13.58,2 12,2C10.42,2 8.89,2.65 7.77,3.77L6.36,2.35C7.85,0.86 9.88,0 12,0M12,4C13.06,4 14.07,4.44 14.82,5.18L13.4,6.6C13.03,6.23 12.53,6 12,6C11.5,6 10.97,6.23 10.6,6.6L9.18,5.18C9.93,4.44 10.94,4 12,4Z",z2="M16,6L15,6.75L17.5,10H13.5V8.5H12V10H3C1.89,10 1,10.89 1,12V15H3A3,3 0 0,0 6,18A3,3 0 0,0 9,15H15A3,3 0 0,0 18,18A3,3 0 0,0 21,15H23V12C23,10.89 22.11,10 21,10H19L16,6M6,13.5A1.5,1.5 0 0,1 7.5,15A1.5,1.5 0 0,1 6,16.5A1.5,1.5 0 0,1 4.5,15A1.5,1.5 0 0,1 6,13.5M18,13.5A1.5,1.5 0 0,1 19.5,15A1.5,1.5 0 0,1 18,16.5A1.5,1.5 0 0,1 16.5,15A1.5,1.5 0 0,1 18,13.5Z";var $2="M19,14H16V16H19V14M22,21H3V11L11,3H21A1,1 0 0,1 22,4V21M11.83,5L5.83,11H20V5H11.83Z";var N2="M3,6H16L19,10H21C22.11,10 23,10.89 23,12V15H21A3,3 0 0,1 18,18A3,3 0 0,1 15,15H9A3,3 0 0,1 6,18A3,3 0 0,1 3,15H1V8C1,6.89 1.89,6 3,6M2.5,7.5V10H10.5V7.5H2.5M12,7.5V10H17.14L15.25,7.5H12M6,13.5A1.5,1.5 0 0,0 4.5,15A1.5,1.5 0 0,0 6,16.5A1.5,1.5 0 0,0 7.5,15A1.5,1.5 0 0,0 6,13.5M18,13.5A1.5,1.5 0 0,0 16.5,15A1.5,1.5 0 0,0 18,16.5A1.5,1.5 0 0,0 19.5,15A1.5,1.5 0 0,0 18,13.5Z";var W2="M13,4.8C9,4.8 9,19.2 13,19.2C17,19.2 22,16.5 22,12C22,7.5 17,4.8 13,4.8M13.1,17.2C12.7,16.8 12,15 12,12C12,9 12.7,7.2 13.1,6.8C16,6.9 20,8.7 20,12C20,15.3 16,17.1 13.1,17.2M2,5H9.5C9.3,5.4 9,5.8 8.9,6.4C8.8,6.6 8.8,6.8 8.7,7H2V5M8,11H2V9H8.2C8.1,9.6 8.1,10.3 8,11M8.7,17C8.9,17.8 9.2,18.4 9.6,19H2.1V17H8.7M8.2,15H2V13H8C8.1,13.7 8.1,14.4 8.2,15Z";var I2="M18 15C18 17.6 16.8 19.9 14.9 21.3L14.4 20.8L12.3 18.7L13.7 17.3L14.9 18.5C15.4 17.8 15.8 16.9 15.9 16H14V14H15.9C15.7 13.1 15.4 12.3 14.9 11.5L13.7 12.7L12.3 11.3L13.5 10.1C12.8 9.6 11.9 9.2 11 9.1V11H9V9.1C8.1 9.3 7.3 9.6 6.5 10.1L9.5 13.1C9.7 13.1 9.8 13 10 13C11.11 13 12 13.9 12 15S11.11 17 10 17 8 16.11 8 15C8 14.8 8 14.7 8.1 14.5L5.1 11.5C4.6 12.2 4.2 13.1 4.1 14H6V16H4.1C4.3 16.9 4.6 17.7 5.1 18.5L6.3 17.3L7.7 18.7L5.1 21.3C3.2 19.9 2 17.6 2 15C2 10.58 5.58 7 10 7S18 10.58 18 15M23 5C23 3.34 21.66 2 20 2S17 3.34 17 5C17 6.3 17.84 7.4 19 7.82V11H21V7.82C22.16 7.4 23 6.3 23 5M20 6C19.45 6 19 5.55 19 5S19.45 4 20 4 21 4.45 21 5 20.55 6 20 6Z";var G2="M16,10L15.8,11H13.5A0.5,0.5 0 0,0 13,11.5A0.5,0.5 0 0,0 13.5,12H15.6L14.6,17H12.5A0.5,0.5 0 0,0 12,17.5A0.5,0.5 0 0,0 12.5,18H14.4L14,20A2,2 0 0,1 12,22A2,2 0 0,1 10,20L9,15H10.5A0.5,0.5 0 0,0 11,14.5A0.5,0.5 0 0,0 10.5,14H8.8L8,10C8,8.8 8.93,7.77 10.29,7.29L8.9,5.28C8.59,4.82 8.7,4.2 9.16,3.89C9.61,3.57 10.23,3.69 10.55,4.14L11,4.8V3A1,1 0 0,1 12,2A1,1 0 0,1 13,3V5.28L14.5,3.54C14.83,3.12 15.47,3.07 15.89,3.43C16.31,3.78 16.36,4.41 16,4.84L13.87,7.35C15.14,7.85 16,8.85 16,10Z";var U2="M1,10V12A9,9 0 0,1 10,21H12C12,14.92 7.07,10 1,10M1,14V16A5,5 0 0,1 6,21H8A7,7 0 0,0 1,14M1,18V21H4A3,3 0 0,0 1,18M21,3H3C1.89,3 1,3.89 1,5V8H3V5H21V19H14V21H21A2,2 0 0,0 23,19V5C23,3.89 22.1,3 21,3Z";var Q2="M21,3H3C1.89,3 1,3.89 1,5V8H3V5H21V19H14V21H21A2,2 0 0,0 23,19V5C23,3.89 22.1,3 21,3M1,10V12A9,9 0 0,1 10,21H12C12,14.92 7.07,10 1,10M19,7H5V8.63C8.96,9.91 12.09,13.04 13.37,17H19M1,14V16A5,5 0 0,1 6,21H8A7,7 0 0,0 1,14M1,18V21H4A3,3 0 0,0 1,18Z";var j2="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z";var K2="M12.5,1.5C10.73,1.5 9.17,2.67 8.67,4.37C8.14,4.13 7.58,4 7,4A4,4 0 0,0 3,8C3,9.82 4.24,11.41 6,11.87V19H19V11.87C20.76,11.41 22,9.82 22,8A4,4 0 0,0 18,4C17.42,4 16.86,4.13 16.33,4.37C15.83,2.67 14.27,1.5 12.5,1.5M12,10.5H13V17.5H12V10.5M9,12.5H10V17.5H9V12.5M15,12.5H16V17.5H15V12.5M6,20V21A1,1 0 0,0 7,22H18A1,1 0 0,0 19,21V20H6Z";var q2="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";var Y2="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var X2="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var J2="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z";var C5="M12,8A4,4 0 0,0 8,12A4,4 0 0,0 12,16A4,4 0 0,0 16,12A4,4 0 0,0 12,8Z";var H5="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var V5="M6,7H18A5,5 0 0,1 23,12A5,5 0 0,1 18,17C16.36,17 14.91,16.21 14,15H10C9.09,16.21 7.64,17 6,17A5,5 0 0,1 1,12A5,5 0 0,1 6,7M19.75,9.5A1.25,1.25 0 0,0 18.5,10.75A1.25,1.25 0 0,0 19.75,12A1.25,1.25 0 0,0 21,10.75A1.25,1.25 0 0,0 19.75,9.5M17.25,12A1.25,1.25 0 0,0 16,13.25A1.25,1.25 0 0,0 17.25,14.5A1.25,1.25 0 0,0 18.5,13.25A1.25,1.25 0 0,0 17.25,12M5,9V11H3V13H5V15H7V13H9V11H7V9H5Z";var L5="M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z";var M5="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L6.04,7.5L12,10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z";var e5="M18.32,8H5.67L5.23,4H18.77M12,19A3,3 0 0,1 9,16C9,14 12,10.6 12,10.6C12,10.6 15,14 15,16A3,3 0 0,1 12,19M3,2L5,20.23C5.13,21.23 5.97,22 7,22H17C18,22 18.87,21.23 19,20.23L21,2H3Z";var r5="M12,1.5A2.5,2.5 0 0,1 14.5,4A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 9.5,4A2.5,2.5 0 0,1 12,1.5M15.87,5C18,5 20,7 20,9C22.7,9 22.7,13 20,13H4C1.3,13 1.3,9 4,9C4,7 6,5 8.13,5C8.57,6.73 10.14,8 12,8C13.86,8 15.43,6.73 15.87,5M5,15H8L9,22H7L5,15M10,15H14L13,22H11L10,15M16,15H19L17,22H15L16,15Z";var t5="M18,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V4A2,2 0 0,0 18,2M10,4A1,1 0 0,1 11,5A1,1 0 0,1 10,6A1,1 0 0,1 9,5A1,1 0 0,1 10,4M7,4A1,1 0 0,1 8,5A1,1 0 0,1 7,6A1,1 0 0,1 6,5A1,1 0 0,1 7,4M18,20H6V8H18V20M14.67,15.33C14.69,16.03 14.41,16.71 13.91,17.21C12.86,18.26 11.15,18.27 10.09,17.21C9.59,16.71 9.31,16.03 9.33,15.33C9.4,14.62 9.63,13.94 10,13.33C10.37,12.5 10.81,11.73 11.33,11L12,10C13.79,12.59 14.67,14.36 14.67,15.33";var i5="M16,11H18V13H16V11M12,3H19C20.11,3 21,3.89 21,5V19H22V21H2V19H10V5C10,3.89 10.89,3 12,3M12,5V19H19V5H12Z";var a5="M12,3C10.89,3 10,3.89 10,5H3V19H2V21H22V19H21V5C21,3.89 20.11,3 19,3H12M12,5H19V19H12V5M5,11H7V13H5V11Z";var o5="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var A5="M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7.03 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14A2,2 0 0,0 15,12H14V5A2,2 0 0,0 12,3H6A2,2 0 0,0 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M8,18V13.5H6L10,6V11H12L8,18Z";var d5="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var n5="M13,6V18L21.5,12M4,18L12.5,12L4,6V18Z";var p5="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var m5="M12,20L12.76,17C9.5,16.79 6.59,15.4 5.75,13.58C5.66,14.06 5.53,14.5 5.33,14.83C4.67,16 3.33,16 2,16C3.1,16 3.5,14.43 3.5,12.5C3.5,10.57 3.1,9 2,9C3.33,9 4.67,9 5.33,10.17C5.53,10.5 5.66,10.94 5.75,11.42C6.4,10 8.32,8.85 10.66,8.32L9,5C11,5 13,5 14.33,5.67C15.46,6.23 16.11,7.27 16.69,8.38C19.61,9.08 22,10.66 22,12.5C22,14.38 19.5,16 16.5,16.66C15.67,17.76 14.86,18.78 14.17,19.33C13.33,20 12.67,20 12,20M17,11A1,1 0 0,0 16,12A1,1 0 0,0 17,13A1,1 0 0,0 18,12A1,1 0 0,0 17,11Z";var l5="M7,2V13H10V22L17,10H13L17,2H7Z";var v5="M15 21H17V19H15M19 9H21V7H19M3 5V19C3 20.1 3.9 21 5 21H9V19H5V5H9V3H5C3.9 3 3 3.9 3 5M19 3V5H21C21 3.9 20.1 3 19 3M11 23H13V1H11M19 17H21V15H19M15 5H17V3H15M19 13H21V11H19M19 21C20.1 21 21 20.1 21 19H19Z";var x5="M20.16 12.73C22.93 9.96 22.57 5.26 19.09 3C17.08 1.67 14.39 1.66 12.36 2.97C10.6 4.1 9.63 5.86 9.46 7.68C9.33 9 8.83 10.23 7.91 11.15L7.88 11.18C6.72 12.34 6.72 14.11 7.81 15.19L8.8 16.18C9.89 17.27 11.66 17.27 12.75 16.18C13.72 15.21 15 14.68 16.39 14.53C17.76 14.38 19.1 13.78 20.16 12.73M6.26 19.86C6.53 20.42 6.44 21.1 5.97 21.56C5.39 22.15 4.44 22.15 3.85 21.56C3.58 21.29 3.44 20.94 3.42 20.58C3.06 20.56 2.71 20.42 2.44 20.15C1.85 19.56 1.85 18.61 2.44 18.03C2.9 17.57 3.59 17.47 4.14 17.74L6.62 15.31C6.76 15.5 6.92 15.72 7.1 15.9L8.09 16.89C8.3 17.09 8.5 17.26 8.76 17.41L6.26 19.86Z";var s5="M11.9 2C8 2 4.9 5.4 5 9.3C5.1 11.9 6.6 14.1 8.7 15.2C10.1 15.9 11 17.3 11 18.8V19C11 20.7 12.3 22 14 22C18 22 19 17 19 9C19 9 19 2 11.9 2M14 20C13.4 20 13 19.6 13 19V18.8C13 16.6 11.7 14.5 9.7 13.4C8.1 12.6 7.1 11 7 9.2C7 7.9 7.5 6.5 8.4 5.5C9.3 4.5 10.6 4 11.8 4C16.7 4 17 8.2 17 9C17 18.9 15.3 20 14 20M15.8 7.6L8.3 10.3C8.1 10 8 9.6 8 9.1C8 8.4 8.2 7.8 8.5 7.1L13.7 5.2C14.9 5.8 15.5 6.7 15.8 7.6M12.9 15.1L15.7 14.1C15.6 15.6 15.3 16.7 15.1 17.4L13.8 17.9C13.8 16.9 13.5 16 12.9 15.1M16 9.2C16 10.4 16 11.5 15.9 12.4L11.9 13.9C11.4 13.4 10.8 12.9 10.1 12.6C9.7 12.4 9.3 12.1 9 11.8L16 9.2Z";var u5="M22,18A4,4 0 0,1 18,22H15A4,4 0 0,1 11,18V16H17.79L20.55,11.23L22.11,12.13L19.87,16H22V18M9,22H2C2,19 2,16 2.33,12.83C2.6,10.3 3.08,7.66 3.6,5H3V3H4L7,3H8V5H7.4C7.92,7.66 8.4,10.3 8.67,12.83C9,16 9,19 9,22Z";var Z5="M18 11V6H15V4H12V2H8V5H6V11H5L7 22H17L19 11H18M15.86 11C15.7 11.61 15.4 12.16 15 12.62V8.62L17 9.62V11H15.86M17 7V8.5L15 7.5V7H17M12 5H14V8.5L12 9.5V5M12 10.62L14 9.62V13.45C13.41 13.8 12.73 14 12 14V10.62M11 13.86C10.21 13.65 9.5 13.22 9 12.62V9.62L11 8.62V13.86M9 3H11V7.5L10 8V5H9V3M7 6H9V8.5L8 9V11H7V6Z";var c5="M9,21V22H7V21A2,2 0 0,1 5,19V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V19A2,2 0 0,1 17,21V22H15V21H9M7,4V9H17V4H7M7,19H17V11H7V19M8,12H10V15H8V12M8,6H10V8H8V6Z";var S5="M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M12,10H6V5H12M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14C17,12.89 16.1,12 15,12H14V5C14,3.89 13.1,3 12,3H6C4.89,3 4,3.89 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23Z";var h5="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12C20,14.4 19,16.5 17.3,18C15.9,16.7 14,16 12,16C10,16 8.2,16.7 6.7,18C5,16.5 4,14.4 4,12A8,8 0 0,1 12,4M14,5.89C13.62,5.9 13.26,6.15 13.1,6.54L11.81,9.77L11.71,10C11,10.13 10.41,10.6 10.14,11.26C9.73,12.29 10.23,13.45 11.26,13.86C12.29,14.27 13.45,13.77 13.86,12.74C14.12,12.08 14,11.32 13.57,10.76L13.67,10.5L14.96,7.29L14.97,7.26C15.17,6.75 14.92,6.17 14.41,5.96C14.28,5.91 14.15,5.89 14,5.89M10,6A1,1 0 0,0 9,7A1,1 0 0,0 10,8A1,1 0 0,0 11,7A1,1 0 0,0 10,6M7,9A1,1 0 0,0 6,10A1,1 0 0,0 7,11A1,1 0 0,0 8,10A1,1 0 0,0 7,9M17,9A1,1 0 0,0 16,10A1,1 0 0,0 17,11A1,1 0 0,0 18,10A1,1 0 0,0 17,9Z";var T1="M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M11,5A4,4 0 0,1 15,9C15,10.5 14.2,11.77 13,12.46V11.24C13.61,10.69 14,9.89 14,9A3,3 0 0,0 11,6A3,3 0 0,0 8,9C8,9.89 8.39,10.69 9,11.24V12.46C7.8,11.77 7,10.5 7,9A4,4 0 0,1 11,5Z";var g5="M15.5,21.27L14.66,21.18C13.9,21.11 13.25,20.6 13,19.87C12.47,17.91 12.47,15.83 13,13.87C15.32,13.4 17,11.37 17,9C17,7 15,2 15,2H9C9,2 7,7 7,9C7,11.38 8.67,13.42 11,13.9C11.53,15.86 11.53,17.94 11,19.9C10.76,20.62 10.12,21.13 9.37,21.21L8.5,21.3C8.5,21.3 8,21.28 8,22H16C16,21.28 15.5,21.27 15.5,21.27M9.44,7L10.44,4H13.56L14.56,7H9.44Z";var f5="M10,12A2,2 0 0,0 8,14A2,2 0 0,0 10,16A2,2 0 0,0 12,14A2,2 0 0,0 10,12M6,8A2,2 0 0,0 4,10A2,2 0 0,0 6,12A2,2 0 0,0 8,10A2,2 0 0,0 6,8M6,16A2,2 0 0,0 4,18A2,2 0 0,0 6,20A2,2 0 0,0 8,18A2,2 0 0,0 6,16M18,8A2,2 0 0,0 20,6A2,2 0 0,0 18,4A2,2 0 0,0 16,6A2,2 0 0,0 18,8M14,16A2,2 0 0,0 12,18A2,2 0 0,0 14,20A2,2 0 0,0 16,18A2,2 0 0,0 14,16M18,12A2,2 0 0,0 16,14A2,2 0 0,0 18,16A2,2 0 0,0 20,14A2,2 0 0,0 18,12M14,8A2,2 0 0,0 12,10A2,2 0 0,0 14,12A2,2 0 0,0 16,10A2,2 0 0,0 14,8M10,4A2,2 0 0,0 8,6A2,2 0 0,0 10,8A2,2 0 0,0 12,6A2,2 0 0,0 10,4Z";var O5="M8.06,2C7.88,3.17 8.17,4.16 8.95,4.97C9.45,5.47 9.61,6.14 9.42,7H10.41C10.53,6.45 10.55,6 10.45,5.55C10.36,5.13 10.05,4.63 9.5,4.03C9.05,3.47 8.89,2.8 9.05,2H8.06M10.55,2C10.36,3.17 10.66,4.16 11.44,4.97C11.94,5.47 12.09,6.14 11.91,7H12.89C13,6.45 13.03,6 12.94,5.55C12.84,5.13 12.53,4.63 12,4.03C11.53,3.47 11.38,2.8 11.53,2H10.55M13.08,2C12.89,3.17 13.19,4.16 13.97,4.97C14.47,5.47 14.61,6.14 14.39,7H15.42C15.55,6.45 15.56,6 15.47,5.55C15.38,5.13 15.06,4.63 14.53,4.03C14.06,3.47 13.91,2.8 14.06,2H13.08M5,8C5,9.42 5.39,10.7 6.14,11.84C6.87,12.96 7.91,13.85 9.14,14.39L5.16,20.44C5.06,20.56 5,20.75 5,21C5,21.41 5.16,21.69 5.44,21.84C5.56,21.94 5.75,22 6,22C6.41,22 6.69,21.84 6.84,21.56L7.83,19.97H14.2C14.41,20.55 14.79,21.05 15.28,21.42C15.78,21.8 16.36,22 17,22C17.83,22 18.53,21.69 19.13,21.09C19.72,20.5 20,19.8 20,19C20,18.17 19.72,17.47 19.13,16.88C18.53,16.28 17.83,16 17,16C16.36,16 15.78,16.17 15.28,16.55C14.78,16.92 14.42,17.41 14.2,18H9.14L11.11,14.95C11.27,15 11.56,15 12,15C12.44,15 12.73,15 12.89,14.95L13.88,16.5C14.29,15.96 14.84,15.54 15.47,15.28L14.91,14.39C16.03,13.89 17,13 17.79,11.77C18.59,10.5 19,9.27 19,8H5M17,18C17.3,18 17.53,18.09 17.72,18.28C17.91,18.47 18,18.72 18,19C18,19.27 17.91,19.5 17.72,19.71C17.54,19.91 17.28,20 17,20C16.74,20 16.5,19.91 16.29,19.71C16.09,19.5 16,19.26 16,19C16,18.7 16.09,18.47 16.29,18.28C16.5,18.09 16.73,18 17,18Z";var P1="M8.5 4.5L5.4 9.5L8.5 14.7L5.2 20.5L3.4 19.6L6.1 14.7L3 9.5L6.7 3.6L8.5 4.5M14.7 4.4L11.6 9.5L14.7 14.5L11.4 20.3L9.6 19.4L12.3 14.5L9.2 9.5L12.9 3.5L14.7 4.4M21 4.4L17.9 9.5L21 14.5L17.7 20.3L15.9 19.4L18.6 14.5L15.5 9.5L19.2 3.5L21 4.4";var k5="M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3";var b5="M24 13L20 17V14H11V12H20V9L24 13M4 20V12H1L11 3L18 9.3V10H15.79L11 5.69L6 10.19V18H16V16H18V20H4Z";var w5="M15 13L11 17V14H2V12H11V9L15 13M5 20V16H7V18H17V10.19L12 5.69L7.21 10H4.22L12 3L22 12H19V20H5Z";var y5="M12 5.69L17 10.19V18H15V12H9V18H7V10.19L12 5.69M12 3L2 12H5V20H11V14H13V20H19V12H22";var _5="M19 8C20.11 8 21 8.9 21 10V16.76C21.61 17.31 22 18.11 22 19C22 20.66 20.66 22 19 22C17.34 22 16 20.66 16 19C16 18.11 16.39 17.31 17 16.76V10C17 8.9 17.9 8 19 8M19 9C18.45 9 18 9.45 18 10V11H20V10C20 9.45 19.55 9 19 9M12 5.69L7 10.19V18H14.1L14 19L14.1 20H5V12H2L12 3L16.4 6.96C15.89 7.4 15.5 7.97 15.25 8.61L12 5.69Z";var B5="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";var T5="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z";var P5="M20.84 22.73L15.14 17.03C13.26 18.79 10.92 20 8 20C7.64 20 7.14 19.87 6.66 19.7L5.71 22L3.82 21.34C5.15 18.03 6.5 14.32 9.66 11.55L8.77 10.66C6.76 12.03 4.86 14.1 3.75 17.25C3.75 17.25 2 15.5 2 13.5C2 12 3.12 9.32 5.72 7.61L1.11 3L2.39 1.73C2.39 1.73 16.39 15.74 16.39 15.74L22.11 21.46L20.84 22.73M17 8C15.35 8.37 13.93 8.88 12.7 9.5L17.5 14.29C20.87 9.35 22 3 22 3C21.03 4.95 14.35 5.24 9.38 6.18L12.15 8.95C14.81 8 17 8 17 8Z";var F5="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z";var F1="M11 15H6L13 1V9H18L11 23V15Z";var R5="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z";var E5="M18 1C15.24 1 13 3.24 13 6V8H4C2.9 8 2 8.89 2 10V20C2 21.11 2.9 22 4 22H16C17.11 22 18 21.11 18 20V10C18 8.9 17.11 8 16 8H15V6C15 4.34 16.34 3 18 3C19.66 3 21 4.34 21 6V8H23V6C23 3.24 20.76 1 18 1M10 13C11.1 13 12 13.89 12 15C12 16.11 11.11 17 10 17C8.9 17 8 16.11 8 15C8 13.9 8.9 13 10 13Z";var D5="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z";var z5="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var $5="M5,7A2,2 0 0,0 3,9V15A2,2 0 0,0 5,17H8V15H5V9H8V7H5M11,7A2,2 0 0,0 9,9V15A2,2 0 0,0 11,17H13A2,2 0 0,0 15,15V9A2,2 0 0,0 13,7H11M11,9H13V15H11V9M16,10.5V12H19V13.5H17.5A1.5,1.5 0 0,0 16,15V18H20.5V16.5H17.5V15H19A1.5,1.5 0 0,0 20.5,13.5V12A1.5,1.5 0 0,0 19,10.5H16Z";var N5="M20.84 2.18L16.91 2.96L19.65 6.5L21.62 6.1L20.84 2.18M13.97 3.54L12 3.93L14.75 7.46L16.71 7.07L13.97 3.54M9.07 4.5L7.1 4.91L9.85 8.44L11.81 8.05L9.07 4.5M4.16 5.5L3.18 5.69C2.1 5.9 1.39 6.96 1.61 8.04L2 10L6.9 9.03L4.16 5.5M20 12V20H4V12H20M22 10H2V20C2 21.11 2.9 22 4 22H20C21.11 22 22 21.11 22 20V10Z";var W5="M21,3V15.5A3.5,3.5 0 0,1 17.5,19A3.5,3.5 0 0,1 14,15.5A3.5,3.5 0 0,1 17.5,12C18.04,12 18.55,12.12 19,12.34V6.47L9,8.6V17.5A3.5,3.5 0 0,1 5.5,21A3.5,3.5 0 0,1 2,17.5A3.5,3.5 0 0,1 5.5,14C6.04,14 6.55,14.12 7,14.34V6L21,3Z";var I5="M8 18C6.67 18 5.79 18.79 5.29 19.29S4.67 20 4 20 3.21 19.79 2.71 19.29C2.35 18.93 1.79 18.42 1 18.16V20.41C1.09 20.5 1.18 20.59 1.29 20.71C1.79 21.21 2.67 22 4 22S6.21 21.21 6.71 20.71 7.33 20 8 20 8.79 20.21 9.29 20.71C9.73 21.14 10.44 21.8 11.5 21.96C11.66 22 11.83 22 12 22C13.33 22 14.21 21.21 14.71 20.71S15.33 20 16 20 16.79 20.21 17.29 20.71 18.67 22 20 22 22.21 21.21 22.71 20.71C22.82 20.59 22.91 20.5 23 20.41V18.16C22.21 18.42 21.65 18.93 21.29 19.29C20.79 19.79 20.67 20 20 20S19.21 19.79 18.71 19.29 17.33 18 16 18 13.79 18.79 13.29 19.29 12.67 20 12 20C11.78 20 11.63 19.97 11.5 19.92C11.22 19.82 11.05 19.63 10.71 19.29C10.21 18.79 9.33 18 8 18M22 10.5C22 10.5 24 12.67 24 14C24 15.1 23.1 16 22 16S20 15.1 20 14C20 12.67 22 10.5 22 10.5M22.5 7.13L19.24 5.24L12.73 9C12.39 8.4 11.74 8 11 8H9V6H10C10.55 6 11 5.55 11 5S10.55 4 10 4H6C5.45 4 5 4.45 5 5S5.45 6 6 6H7V8H5C3.9 8 3 8.9 3 10V13C3 14.1 3.9 15 5 15H14C14.75 15 15.41 14.58 15.75 13.97L19.4 7.65L21.5 8.86C22 9.14 22.59 8.97 22.87 8.5C23.14 8 23 7.4 22.5 7.13M14 13H5V10H11.69L12.6 11.43L16.06 9.43L14 13M3.5 6.92L1.79 8.62A1 1 0 0 1 .38 7.21L2.09 5.5A1 1 0 0 1 3.5 5.5C3.89 5.89 3.89 6.5 3.5 6.92Z";var G5="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z";var U5="M14.53 1.45L13.45 2.53L15.05 4.13C15.27 4.38 15.38 4.67 15.38 5S15.27 5.64 15.05 5.86L11.5 9.47L12.5 10.55L16.13 6.94C16.66 6.35 16.92 5.7 16.92 5C16.92 4.3 16.66 3.64 16.13 3.05L14.53 1.45M10.55 3.47L9.47 4.55L10.08 5.11C10.3 5.33 10.41 5.63 10.41 6S10.3 6.67 10.08 6.89L9.47 7.45L10.55 8.53L11.11 7.92C11.64 7.33 11.91 6.69 11.91 6C11.91 5.28 11.64 4.63 11.11 4.03L10.55 3.47M21 5.06C20.31 5.06 19.67 5.33 19.08 5.86L13.45 11.5L14.53 12.5L20.11 6.94C20.36 6.69 20.66 6.56 21 6.56S21.64 6.69 21.89 6.94L22.5 7.55L23.53 6.47L22.97 5.86C22.38 5.33 21.72 5.06 21 5.06M7 8L2 22L16 17L7 8M19 11.06C18.3 11.06 17.66 11.33 17.06 11.86L15.47 13.45L16.55 14.53L18.14 12.94C18.39 12.69 18.67 12.56 19 12.56C19.33 12.56 19.63 12.69 19.88 12.94L21.5 14.53L22.55 13.5L20.95 11.86C20.36 11.33 19.7 11.06 19 11.06Z";var Q5="M14,19H18V5H14M6,19H10V5H6V19Z";var j5="M8,5.14V19.14L19,12.14L8,5.14Z";var K5="M17,18.25V21.5H7V18.25C7,16.87 9.24,15.75 12,15.75C14.76,15.75 17,16.87 17,18.25M12,5.5A6.5,6.5 0 0,1 18.5,12C18.5,13.25 18.15,14.42 17.54,15.41L16,14.04C16.32,13.43 16.5,12.73 16.5,12C16.5,9.5 14.5,7.5 12,7.5C9.5,7.5 7.5,9.5 7.5,12C7.5,12.73 7.68,13.43 8,14.04L6.46,15.41C5.85,14.42 5.5,13.25 5.5,12A6.5,6.5 0 0,1 12,5.5M12,1.5A10.5,10.5 0 0,1 22.5,12C22.5,14.28 21.77,16.39 20.54,18.11L19.04,16.76C19.96,15.4 20.5,13.76 20.5,12A8.5,8.5 0 0,0 12,3.5A8.5,8.5 0 0,0 3.5,12C3.5,13.76 4.04,15.4 4.96,16.76L3.46,18.11C2.23,16.39 1.5,14.28 1.5,12A10.5,10.5 0 0,1 12,1.5M12,9.5A2.5,2.5 0 0,1 14.5,12A2.5,2.5 0 0,1 12,14.5A2.5,2.5 0 0,1 9.5,12A2.5,2.5 0 0,1 12,9.5Z";var q5="M14.6 9L18 3.1L19.7 4.1L16.9 9H14.6M14 10H3V12H5V19C5 20.1 5.9 21 7 21H17C18.1 21 19 20.1 19 19V12H21V10H14Z";var Y5="M19 19C19 20.11 18.11 21 17 21H7C5.9 21 5 20.11 5 19V12H3V10H21V12H19M8 1.5C6.15 1.5 4.65 3 4.65 4.85C4.65 6.7 6.15 8.2 8 8.2H9.53C9.92 8.2 10.29 8.3 10.61 8.5H12.63C12.05 7.45 10.86 6.75 9.53 6.75H8C7 6.75 6.15 5.77 6.15 4.75C6.15 3.73 7 3 8 3M12.85 2C12.85 3 12 3.85 11 3.85V5.35C12.92 5.35 14.5 6.7 14.89 8.5H16.42C16.12 6.67 14.96 5.15 13.35 4.38C13.97 3.77 14.35 2.93 14.35 2Z";var X5="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var J5="M18.73,18C15.4,21.69 9.71,22 6,18.64C2.33,15.31 2.04,9.62 5.37,5.93C6.9,4.25 9,3.2 11.27,3C7.96,6.7 8.27,12.39 12,15.71C13.63,17.19 15.78,18 18,18C18.25,18 18.5,18 18.73,18Z";var C3="M16,6C14.87,6 13.77,6.35 12.84,7H4C2.89,7 2,7.89 2,9V15C2,16.11 2.89,17 4,17H5V18A1,1 0 0,0 6,19H8A1,1 0 0,0 9,18V17H15V18A1,1 0 0,0 16,19H18A1,1 0 0,0 19,18V17H20C21.11,17 22,16.11 22,15V9C22,7.89 21.11,7 20,7H19.15C18.23,6.35 17.13,6 16,6M16,7.5A3.5,3.5 0 0,1 19.5,11A3.5,3.5 0 0,1 16,14.5A3.5,3.5 0 0,1 12.5,11A3.5,3.5 0 0,1 16,7.5M4,9H8V10H4V9M16,9A2,2 0 0,0 14,11A2,2 0 0,0 16,13A2,2 0 0,0 18,11A2,2 0 0,0 16,9M4,11H8V12H4V11M4,13H8V14H4V13Z";var H3="M7.95,3L6.53,5.19L7.95,7.4H7.94L5.95,10.5L4.22,9.6L5.64,7.39L4.22,5.19L6.22,2.09L7.95,3M13.95,2.89L12.53,5.1L13.95,7.3L13.94,7.31L11.95,10.4L10.22,9.5L11.64,7.3L10.22,5.1L12.22,2L13.95,2.89M20,2.89L18.56,5.1L20,7.3V7.31L18,10.4L16.25,9.5L17.67,7.3L16.25,5.1L18.25,2L20,2.89M2,22V14A2,2 0 0,1 4,12H20A2,2 0 0,1 22,14V22H20V20H4V22H2M6,14A1,1 0 0,0 5,15V17A1,1 0 0,0 6,18A1,1 0 0,0 7,17V15A1,1 0 0,0 6,14M10,14A1,1 0 0,0 9,15V17A1,1 0 0,0 10,18A1,1 0 0,0 11,17V15A1,1 0 0,0 10,14M14,14A1,1 0 0,0 13,15V17A1,1 0 0,0 14,18A1,1 0 0,0 15,17V15A1,1 0 0,0 14,14M18,14A1,1 0 0,0 17,15V17A1,1 0 0,0 18,18A1,1 0 0,0 19,17V15A1,1 0 0,0 18,14Z";var V3="M12,0C8.96,0 6.21,1.23 4.22,3.22L5.63,4.63C7.26,3 9.5,2 12,2C14.5,2 16.74,3 18.36,4.64L19.77,3.23C17.79,1.23 15.04,0 12,0M7.05,6.05L8.46,7.46C9.37,6.56 10.62,6 12,6C13.38,6 14.63,6.56 15.54,7.46L16.95,6.05C15.68,4.78 13.93,4 12,4C10.07,4 8.32,4.78 7.05,6.05M12,15A2,2 0 0,1 10,13A2,2 0 0,1 12,11A2,2 0 0,1 14,13A2,2 0 0,1 12,15M15,9H9A1,1 0 0,0 8,10V22A1,1 0 0,0 9,23H15A1,1 0 0,0 16,22V10A1,1 0 0,0 15,9Z";var L3="M12,4C14.1,4 16.1,4.8 17.6,6.3C20.7,9.4 20.7,14.5 17.6,17.6C15.8,19.5 13.3,20.2 10.9,19.9L11.4,17.9C13.1,18.1 14.9,17.5 16.2,16.2C18.5,13.9 18.5,10.1 16.2,7.7C15.1,6.6 13.5,6 12,6V10.6L7,5.6L12,0.6V4M6.3,17.6C3.7,15 3.3,11 5.1,7.9L6.6,9.4C5.5,11.6 5.9,14.4 7.8,16.2C8.3,16.7 8.9,17.1 9.6,17.4L9,19.4C8,19 7.1,18.4 6.3,17.6Z";var M3="M11.5,12L20,18V6M11,18V6L2.5,12L11,18Z";var e3="M18.1,4.8C18,4.3 17.6,4 17.1,4H13L13.2,7H10.8L11,4H6.8C6.3,4 5.9,4.4 5.8,4.8L3.1,18.8C3,19.4 3.5,20 4.1,20H10L10.3,15H13.7L14,20H19.8C20.4,20 20.9,19.4 20.8,18.8L18.1,4.8M10.4,13L10.6,9H13.2L13.4,13H10.4Z";var r3="M16.88 4L16.88 4L19.03 6.1L13.5 10.5L12.5 9.5L16.87 4L16.88 4M16.88 2C16.3 2 15.73 2.24 15.33 2.72L9.8 9.65L13.34 13.19L20.28 7.67C21.18 6.91 21.25 5.54 20.41 4.7L18.3 2.59C17.9 2.19 17.39 2 16.88 2M9.1 10.36L8.39 11.07C8 11.46 8 12.09 8.39 12.5L10.5 14.6C10.71 14.8 10.96 14.89 11.22 14.89S11.73 14.8 11.93 14.6L12.63 13.9L9.1 10.36M6 15C5.45 15 5 15.45 5 16C5 16.55 5.45 17 6 17C6.55 17 7 16.55 7 16C7 15.45 6.55 15 6 15M9 16C8.45 16 8 16.45 8 17S8.45 18 9 18C9.55 18 10 17.55 10 17S9.55 16 9 16M4 18C3.45 18 3 18.45 3 19S3.45 20 4 20C4.55 20 5 19.55 5 19S4.55 18 4 18M7 19C6.45 19 6 19.45 6 20S6.45 21 7 21C7.55 21 8 20.55 8 20S7.55 19 7 19Z";var R1="M10.6 9.6L9 15L7.4 9.6L2 8L7.4 6.4L9 1L10.6 6.4L16 8L10.6 9.6M17 14.2L21 12L18.8 16L21 20L17 17.8L13 20L15.2 16L13 12L17 14.2M10 16L8.3 19L10 22L7 20.3L4 22L5.7 19L4 16L7 17.7L10 16";var t3="M16,18H18V6H16M6,18L14.5,12L6,6V18Z";var i3="M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z";var a3="M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z",o3="M16.46,9.41L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L16.46,14.61M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44M19,13V7H21V13H19M19,17V15H21V17H19Z";var A3="M8 17.85C8 19.04 7.11 20 6 20S4 19.04 4 17.85C4 16.42 6 14 6 14S8 16.42 8 17.85M16.46 12V10.56L18.46 9.43L20.79 10.05L21.31 8.12L19.54 7.65L20 5.88L18.07 5.36L17.45 7.69L15.45 8.82L13 7.38V5.12L14.71 3.41L13.29 2L12 3.29L10.71 2L9.29 3.41L11 5.12V7.38L8.5 8.82L6.5 7.69L5.92 5.36L4 5.88L4.47 7.65L2.7 8.12L3.22 10.05L5.55 9.43L7.55 10.56V12H2V13H22V12H16.46M9.5 12V10.56L12 9.11L14.5 10.56V12H9.5M20 17.85C20 19.04 19.11 20 18 20S16 19.04 16 17.85C16 16.42 18 14 18 14S20 16.42 20 17.85M14 20.85C14 22.04 13.11 23 12 23S10 22.04 10 20.85C10 19.42 12 17 12 17S14 19.42 14 20.85Z";var d3="M14.25,12L16.27,11H23L22,9H18.03L20.42,5.83L19.43,3.83L15.37,9.2L13.35,10.21L13.75,8L17.83,2.62L15.64,2.22L12,7L8.4,2.2L6.2,2.6L10.26,8L10.66,10.21L8.82,9.29L8.66,9.21L4.6,3.8L3.6,5.8L6,9H2L1,11H7.77L9.75,12L7.73,13H1L2,15H5.97L3.58,18.17L4.57,20.17L8.63,14.8L10.65,13.79L10.25,16L6.17,21.38L8.36,21.79L12,17L15.6,21.8L17.8,21.4L13.74,16L13.34,13.79L15.34,14.79L19.4,20.2L20.4,18.2L18,15H22L23,13H16.23";var n3="M12,16A3,3 0 0,1 9,13C9,11.88 9.61,10.9 10.5,10.39L20.21,4.77L14.68,14.35C14.18,15.33 13.17,16 12,16M12,3C13.81,3 15.5,3.5 16.97,4.32L14.87,5.53C14,5.19 13,5 12,5A8,8 0 0,0 4,13C4,15.21 4.89,17.21 6.34,18.65H6.35C6.74,19.04 6.74,19.67 6.35,20.06C5.96,20.45 5.32,20.45 4.93,20.07V20.07C3.12,18.26 2,15.76 2,13A10,10 0 0,1 12,3M22,13C22,15.76 20.88,18.26 19.07,20.07V20.07C18.68,20.45 18.05,20.45 17.66,20.06C17.27,19.67 17.27,19.04 17.66,18.65V18.65C19.11,17.2 20,15.21 20,13C20,12 19.81,11 19.46,10.1L20.67,8C21.5,9.5 22,11.18 22,13Z";var p3="M16.72 10.43C14.68 8.39 14.5 4.66 14.5 4H13V6H9V4H7C7 2.9 7.9 2 9 2H16V3C16 3.08 16.04 7.63 17.78 9.37L16.72 10.43M17 2V4H18V2H17M15 12C13 10 13 7 13 7H9V9C9 10 9 10 8 11S7 13 7 13V20C7 21.1 7.9 22 9 22H13C14.1 22 15 21.1 15 20V12Z";var m3="M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z";var l3="M13,19.92C14.8,19.7 16.35,18.95 17.65,17.65C18.95,16.35 19.7,14.8 19.92,13H16.92C16.7,14 16.24,14.84 15.54,15.54C14.84,16.24 14,16.7 13,16.92V19.92M10,8H14L17,11H19.92C19.67,9.05 18.79,7.38 17.27,6C15.76,4.66 14,4 12,4C10,4 8.24,4.66 6.73,6C5.21,7.38 4.33,9.05 4.08,11H7L10,8M11,19.92V16.92C10,16.7 9.16,16.24 8.46,15.54C7.76,14.84 7.3,14 7.08,13H4.08C4.3,14.77 5.05,16.3 6.35,17.6C7.65,18.9 9.2,19.67 11,19.92M12,2C14.75,2 17.1,3 19.05,4.95C21,6.9 22,9.25 22,12C22,14.75 21,17.1 19.05,19.05C17.1,21 14.75,22 12,22C9.25,22 6.9,21 4.95,19.05C3,17.1 2,14.75 2,12C2,9.25 3,6.9 4.95,4.95C6.9,3 9.25,2 12,2Z";var v3="M18,18H6V6H18V18Z";var x3="M10 2L7.6 5.4C8.4 5.2 9.2 5 10 5S11.6 5.2 12.4 5.4L10 2M21 13.8V7C21 5.9 20.1 5 19 5S17 5.9 17 7V13.8C16.4 14.4 16 15.2 16 16C16 17.7 17.3 19 19 19S22 17.7 22 16C22 15.1 21.6 14.3 21 13.8M20 8H18V7C18 6.4 18.4 6 19 6S20 6.4 20 7V8M5.5 6.7L1.3 7L3.1 10.8C3.2 10 3.5 9.2 3.9 8.5C4.4 7.8 4.9 7.2 5.5 6.7M10 7C7.2 7 5 9.2 5 12S7.2 17 10 17 15 14.8 15 12 12.8 7 10 7M10 15C8.3 15 7 13.7 7 12S8.3 9 10 9 13 10.3 13 12 11.7 15 10 15M3.2 13.2L1.4 17L5.5 17.4C5 16.9 4.4 16.2 4 15.5C3.5 14.8 3.3 14 3.2 13.2M7.6 18.6L10 22L12.4 18.6C11.6 18.8 10.8 19 10 19C9.1 19 8.3 18.8 7.6 18.6Z";var s3="M22.08,11.04H20.08V4H13.05V2H11.04V4H4V11.04H2V13.05H4V20.08H11.04V22.08H13.05V20.08H20.08V13.05H22.08V11.04M18.07,18.07H13.05V16.06H11.04V18.07H6V13.05H8.03V11.04H6V6H11.04V8.03H13.05V6H18.07V11.04H16.06V13.05H18.07V18.07M13.05,12.05A1,1 0 0,1 12.05,13.05C11.5,13.05 11.04,12.6 11.04,12.05C11.04,11.5 11.5,11.04 12.05,11.04C12.6,11.04 13.05,11.5 13.05,12.05Z";var u3="M8.16,3L6.75,4.41L9.34,7H4C2.89,7 2,7.89 2,9V19C2,20.11 2.89,21 4,21H20C21.11,21 22,20.11 22,19V9C22,7.89 21.11,7 20,7H14.66L17.25,4.41L15.84,3L12,6.84L8.16,3M4,9H17V19H4V9M19.5,9A1,1 0 0,1 20.5,10A1,1 0 0,1 19.5,11A1,1 0 0,1 18.5,10A1,1 0 0,1 19.5,9M19.5,12A1,1 0 0,1 20.5,13A1,1 0 0,1 19.5,14A1,1 0 0,1 18.5,13A1,1 0 0,1 19.5,12Z";var Z3="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";var c3="M19.47 3.47L13.47 9.47L10.53 10C10.22 10.03 9.94 10.18 9.72 10.4L2.81 17.31C1.74 18.38 1.74 20.12 2.81 21.2C3.88 22.27 5.62 22.27 6.7 21.2L13.61 14.29C13.83 14.07 14 13.79 14.03 13.5L14.54 10.54L20.54 4.54L22 2L19.47 3.47M11 14.38C10.24 14.38 9.62 13.76 9.62 13S10.24 11.62 11 11.62 12.38 12.24 12.38 13C12.37 13.76 11.76 14.38 11 14.38Z";var S3="M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M19.03,7.39L20.45,5.97C20,5.46 19.55,5 19.04,4.56L17.62,6C16.07,4.74 14.12,4 12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22C17,22 21,17.97 21,13C21,10.88 20.26,8.93 19.03,7.39M11,14H13V8H11M15,1H9V3H15V1Z";var h3="M6,2H18V8H18V8L14,12L18,16V16H18V22H6V16H6V16L10,12L6,8V8H6V2M16,16.5L12,12.5L8,16.5V20H16V16.5M12,11.5L16,7.5V4H8V7.5L12,11.5M10,6H14V6.75L12,8.75L10,6.75V6Z";var g3="M4,5A2,2 0 0,0 2,7V17A2,2 0 0,0 4,19H20A2,2 0 0,0 22,17V7A2,2 0 0,0 20,5H4M4,7H16V17H4V7M19,7A1,1 0 0,1 20,8A1,1 0 0,1 19,9A1,1 0 0,1 18,8A1,1 0 0,1 19,7M6,9V11H14V9H6M19,11A1,1 0 0,1 20,12A1,1 0 0,1 19,13A1,1 0 0,1 18,12A1,1 0 0,1 19,11Z";var f3="M2 12H4V17H20V12H22V17C22 18.11 21.11 19 20 19H4C2.9 19 2 18.11 2 17V12M12 15L17.55 9.54L16.13 8.13L13 11.25V2H11V11.25L7.88 8.13L6.46 9.55L12 15Z";var O3="M16,18L18.29,15.71L13.41,10.83L9.41,14.83L2,7.41L3.41,6L9.41,12L13.41,8L19.71,14.29L22,12V18H16Z",k3="M22,12L18,8V11H3V13H18V16L22,12Z",b3="M16,6L18.29,8.29L13.41,13.17L9.41,9.17L2,16.59L3.41,18L9.41,12L13.41,16L19.71,9.71L22,12V6H16Z";var w3="M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z";var y3="M21,10.12H14.22L16.96,7.3C14.23,4.6 9.81,4.5 7.08,7.2C4.35,9.91 4.35,14.28 7.08,17C9.81,19.7 14.23,19.7 16.96,17C18.32,15.65 19,14.08 19,12.1H21C21,14.08 20.12,16.65 18.36,18.39C14.85,21.87 9.15,21.87 5.64,18.39C2.14,14.92 2.11,9.28 5.62,5.81C9.13,2.34 14.76,2.34 18.27,5.81L21,3V10.12M12.5,8V12.25L16,14.33L15.28,15.54L11,13V8H12.5Z";var E1="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var D1="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z";var _3="M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z";var z1="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var B3="M3,15H13A1,1 0 0,1 14,16A1,1 0 0,1 13,17H3A1,1 0 0,1 2,16A1,1 0 0,1 3,15M16,15H21A1,1 0 0,1 22,16A1,1 0 0,1 21,17H16A1,1 0 0,1 15,16A1,1 0 0,1 16,15M1,12A5,5 0 0,1 6,7C7,4.65 9.3,3 12,3C15.43,3 18.24,5.66 18.5,9.03L19,9C21.19,9 22.97,10.76 23,13H21A2,2 0 0,0 19,11H17V10A5,5 0 0,0 12,5C9.5,5 7.45,6.82 7.06,9.19C6.73,9.07 6.37,9 6,9A3,3 0 0,0 3,12C3,12.35 3.06,12.69 3.17,13H1.1L1,12M3,19H5A1,1 0 0,1 6,20A1,1 0 0,1 5,21H3A1,1 0 0,1 2,20A1,1 0 0,1 3,19M8,19H21A1,1 0 0,1 22,20A1,1 0 0,1 21,21H8A1,1 0 0,1 7,20A1,1 0 0,1 8,19Z";var T3="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z";var P3="M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z";var F3="M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z";var $1="M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z";var R3="M21 20V2H3V20H1V23H23V20M19 4V11H13V4M5 4H11V11H5M5 20V13H11V20M13 20V13H19V20Z";var E3="M21 20V2H3V20H1V23H23V20M19 4V11H17V4M5 4H7V11H5M5 20V13H7V20M9 20V4H15V20M17 20V13H19V20Z";var D3="M10 6.2C10 4.3 8.8 2.6 7 2V5.7H4V2C2.2 2.6 1 4.3 1 6.2C1 8.1 2.2 9.8 4 10.4V21.4C4 21.8 4.2 22 4.5 22H6.5C6.8 22 7 21.8 7 21.5V10.5C8.8 9.9 10 8.2 10 6.2M16 8C16 8 15.9 8 16 8C12.1 8.1 9 11.2 9 15C9 18.9 12.1 22 16 22S23 18.9 23 15 19.9 8 16 8M16 20C13.2 20 11 17.8 11 15S13.2 10 16 10 21 12.2 21 15 18.8 20 16 20M15 11V16L18.6 18.2L19.4 17L16.5 15.3V11H15Z";var z3="M22.61,19L13.53,9.91C14.46,7.57 14,4.81 12.09,2.91C9.79,0.61 6.21,0.4 3.66,2.26L7.5,6.11L6.08,7.5L2.25,3.69C0.39,6.23 0.6,9.82 2.9,12.11C4.76,13.97 7.47,14.46 9.79,13.59L18.9,22.7C19.29,23.09 19.92,23.09 20.31,22.7L22.61,20.4C23,20 23,19.39 22.61,19M19.61,20.59L10.15,11.13C9.54,11.58 8.86,11.85 8.15,11.95C6.79,12.15 5.36,11.74 4.32,10.7C3.37,9.76 2.93,8.5 3,7.26L6.09,10.35L10.33,6.11L7.24,3C8.5,2.95 9.73,3.39 10.68,4.33C11.76,5.41 12.17,6.9 11.92,8.29C11.8,9 11.5,9.66 11.04,10.25L20.5,19.7L19.61,20.59Z";var $3={alert:c2,check:j2,chevron:q2,chevron_up:J2,clock:H5,counter:L5,dots:o5,error:Z2,info:B5,pause:Q5,play:j5,power:X5,remote:V3,stop:v3,timer:h3,water:_3,wifi:F3,wifi_off:$1,auto:O2,care:z3,brightness:y2,dishwasher:t5,door:a5,door_closed:i5,dry:B1,end_sound:w2,energy:F1,floor_light:C3,glass:g5,leaf:T5,key_tone:T1,quick:l5,rack:h2,rinse:e5,sanitize:R1,silent:D1,spray:p3,water_percent:z1,zone:z1,bake:r5,chicken:x5,clean:_2,defrost:A3,drawer:f3,fan:d5,fish:m5,flip:v5,fries:Z5,fryer:g3,heat:p5,manual:w3,meat:s5,probe:c3,recipe:K2,reheat:P1,roast:O5,shake:r3,slow:q5,snack:u5,star:m3,steam:Y5,temperature:Z3,vegetable:G2,warm:P1,ac:u2,adblue:I5,battery_car:P2,bonnet:E2,car:N2,car_door:$2,charger:A5,fuel:S5,gauge:h5,history:k5,lights:W2,lock:R5,lock_open:E5,marker:D5,motion:I2,odometer:n3,online:D2,parking:F2,range:e3,service:D3,snowflake:a3,software:y3,steering:l3,travel_time:S3,trip:R2,trunk:T2,sunroof:z2,window_closed:R3,window_open:E3,bulb:F5,fridge:c5,frost:d3,ice:M5,mist:B3,night:T3,party:U5,target:s3,co2:$5,exhaust:b5,filter:B1,pm25:f5,reset:L3,sleep:J5,supply:w5,wind:P3,away:k2,indoor:_5,outdoor:x3,swing:f2,battery:b2,boost:F1,calendar:B2,frost_guard:o3,radiator:H3,palette:G5,touch:T1,sparkle:R1,noise:E1,offline:$1,trend_up:b3,trend_down:O3,trend_stable:k3,apps:S2,cast:U2,cast_on:Q2,game:V5,movie:N5,music:W5,podcast:K5,skip_next:t3,skip_prev:i3,tv:u3,volume:E1,volume_off:D1,back:g2,chevron_left:Y2,chevron_right:X2,dot:C5,forward:n5,home:y5,menu:z5,rewind:M3,leaf_off:P5};function n(L,C="icon"){let H=$3[L]||$3.info;return`<svg class="${C}" viewBox="0 0 24 24" aria-hidden="true"><path d="${H}"></path></svg>`}function T(L,C){if(!L)return"";let H=C?.locale?.language||C?.language||"hu",V=C?.locale?.time_format,M={hour:"2-digit",minute:"2-digit"};V==="12"&&(M.hour12=!0),V==="24"&&(M.hour12=!1);try{return new Intl.DateTimeFormat(H,M).format(L)}catch{return L.toTimeString().slice(0,5)}}function l(L,C,H=1){if(L==null||!Number.isFinite(Number(L)))return"\u2013";let V=C?.locale?.language||C?.language||"en";try{return new Intl.NumberFormat(V,{maximumFractionDigits:H,minimumFractionDigits:0}).format(Number(L))}catch{return S0(Number(L),H)}}function S0(L,C=1){return L==null||!Number.isFinite(L)?"\u2013":L.toFixed(C).replace(/\.0$/,"")}function t(L){return String(L??"").replace(/[&<>"']/g,C=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[C])}var j=(L,C)=>L==null?"\u2013":`${l(L,C,1)} \xB0C`;function h0(L,{t:C}){let H=[];if(L.paused?H.push(`<span class="tag warn">${n("window_open")}${t(C("ui.paused_window"))}</span>`):L.active&&H.push(`<span class="tag${L.active.key==="nincs"?" idle":""}">${n(L.active.icon)}${t(C(`active.${L.active.key}`))}</span>`),L.window?.warn){let V=L.window.minutes===null?"":` \xB7 ${L.window.minutes} ${C("ui.minute_short")}`;H.push(`<span class="tag warn">${n(L.window.icon)}${t(C(`window.${L.window.state}`))}${t(V)}</span>`)}return L.efficiency?.inefficient&&H.push(`<span class="tag warn">${n("ac")}${t(C("ui.inefficient_short"))}</span>`),H.push(f0(L,{t:C})),H.filter(Boolean).join("")}function g0(L,{t:C,hass:H}){let V=L.comfort;if(!V||!V.text&&V.felt===null)return"";let M=V.felt===null?"":` title="${t(m(C("ui.felt"),{value:l(V.felt,H,1)}))}"`;return`<span class="tag comfort${V.level?` comfort-${V.level}`:""}"${M}>${n("target")}${t(V.text||"")}</span>`}function f0(L,{t:C}){if(!L.learning)return"";let H=m(C("ui.learning_detail"),{source:C(`source.${L.learning.source}`,L.learning.source||""),from:L.learning.from,target:L.learning.target});return`<span class="tag idle" title="${t(H)}">${n("timer")}${t(C("ui.learning"))}</span>`}function N3(L,{t:C,hass:H}){if(L.rateNow===null||L.rateNow===void 0)return"";let V=L.rateNowSource||L.active?.key||L.suggestion?.key||null,M=V?` (${C(`source.${V}`,C(`active.${V}`,V))})`:"",e=L.delta===null?m(C("ui.rate_now_plain"),{value:l(L.rateNow,H,2)}):m(C("ui.rate_now"),{delta:l(L.delta,H,0),value:l(L.rateNow,H,2)}),r=V?L.regression?.[V]:null,i=r?`<div class="note">${t(m(C("ui.rate_dependence"),{value:l(r.slope,H,3),count:r.count??""}))}</div>`:"";return`<div class="note">${n("trend_up")} ${t(e+M)}</div>${i}`}function W3(L,{t:C,hass:H}){return L.loss===null||L.loss===void 0?"":`<div class="note">${t(m(C("ui.loss"),{value:l(L.loss,H,3)}))}</div>`}function I3(L,{t:C,hass:H}){let V=L.efficiency;if(!V)return"";let M=[V.cop===null||V.cop===void 0?null:m(C("ui.cop"),{value:l(V.cop,H,1)}),V.cost===null||V.cost===void 0?null:`${l(V.cost,H,1)} ${V.costUnit||C("ui.cost_unit")}`].filter(Boolean);return M.length?`<div class="note">${n("gauge")} ${t(M.join(" \xB7 "))}</div>`:""}function G3(L,{t:C,hass:H,season:V}){let M=Object.entries(L.learned||{}).filter(([,a])=>a!=null).map(([a,o])=>m(C("ui.learned_rate"),{source:C(`source.${a}`,a),value:l(o,H,2)})),e=L.valveOffset===null||L.valveOffset===void 0?"":`<div class="note">${t(m(C("ui.valve_offset"),{value:`${L.valveOffset>0?"+":""}${l(L.valveOffset,H,1)}`}))}</div>`;if(!M.length)return e;let r=V==="hutes"?O1.hutes:O1.futes,i=m(C("ui.learned_title_at"),{delta:r});return`<div class="note">${t(i)}: ${t(M.join(" \xB7 "))}</div>${e}`}function O0(L,{t:C,hass:H}){return L.humidity===null||L.humidity===void 0?"":`<span class="tag idle" title="${t(C("ui.humidity"))}">${n("water_percent")}${t(l(L.humidity,H,0))}%</span>`}function k0(L,{t:C}){return L.lagging?`<span class="tag warn">${n("alert")}${t(C("ui.lagging"))}</span>`:""}function b0(L,{t:C,hass:H}){if(!L?.points?.length)return"";let{points:V,targets:M=[]}=L,e=[...V.map(h=>h.v),...M.map(h=>h.v)],r=Math.min(...e),i=Math.max(...e),a=Math.max(.5,i-r),o=V[0].t,d=V[V.length-1].t,p=Math.max(1,d-o),A=(h,g,f)=>Math.min(f,Math.max(g,h)),u=h=>A((h-o)/p*100,0,100),s=h=>A(28-(h-r)/a*24,2,28),O=V.map((h,g)=>`${g?"L":"M"}${u(h.t).toFixed(2)},${s(h.v).toFixed(2)}`).join(""),S=M.map((h,g)=>{let f=u(h.t).toFixed(2),w=s(h.v).toFixed(2);return g===0?`M${f},${w}`:`L${f},${s(M[g-1].v).toFixed(2)}L${f},${w}`}).join(""),_=M.length?`L100,${s(M[M.length-1].v).toFixed(2)}`:"";return`
    <div class="spark" title="${t(C("ui.history_hint"))}">
      <svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
        ${S?`<path class="target" d="${S}${_}"></path>`:""}
        <path class="measured" d="${O}"></path>
      </svg>
      <div class="scale"><span>${t(l(i,H,1))}</span><span>${t(l(r,H,1))}</span></div>
    </div>`}function w0(L,{t:C,hass:H,zones:V=[],season:M}){let e=V.filter(r=>r.entity);return e.length?`
    <div class="zoneset">
      <div class="section-title">${t(C("ui.zones_title"))} \xB7 ${t(C(M==="hutes"?"ui.cooling_tab":"ui.heating_tab"))}</div>
      ${e.map(r=>`
        <div class="zonerow">
          <i class="zdot" style="background:${r.colour}"></i>
          <span class="zname">${t(r.label||C(`zone.${r.key}`,r.key))}</span>
          <div class="spacer"></div>
          <button class="step-btn" type="button" data-action="zone-step" data-entity="${t(r.entity)}" data-dir="-1">\u2212</button>
          <span class="zval">${t(r.value===null?"\u2013":`${l(r.value,H,1)} \xB0C`)}</span>
          <button class="step-btn" type="button" data-action="zone-step" data-entity="${t(r.entity)}" data-dir="1">+</button>
        </div>`).join("")}
    </div>`:""}function U3(L,{t:C,hass:H}){let V=L.schedule;if(!V)return"";let M=V.label||C(`zone.${V.zone}`,V.zone);return V.nextEvent?m(C("ui.band_until"),{zone:M,time:T(V.nextEvent,H)}):M}function y0(L,C){let H=U3(L,C);return H?`<span class="tag idle">${n("calendar")}${t(H)}</span>`:""}function Q3(L,{t:C,hass:H,season:V}){let M=L.trend;if(!M)return"";let e=M.direction==="up"?"trend_up":M.direction==="down"?"trend_down":"trend_stable",r=m(C("ui.predicted"),{minutes:M.minutes,value:l(M.predicted,H,1)}),i=V==="hutes",a=M.verdict==="start"?C(i?"ui.verdict_cool_start":"ui.verdict_start"):M.verdict==="stop"?C(i?"ui.verdict_cool_stop":"ui.verdict_stop"):"",o=m(C("ui.trend_rate"),{value:l(M.rate,H,2)});return`<div class="note trend" title="${t(o)}">${n(e)} ${t(r)}${a?` \xB7 ${t(a)}`:""}</div>`}var _0={radiator:"gaz",klima_futes:"klima",klima_hutes:"hutes",aeno:"aeno",nincs:"ki"};function j3(L,{t:C,withReason:H=!0}){if(!L.suggestion)return"";if(L.active&&_0[L.active.key]===L.suggestion.key)return L.suggestion.reason&&H?`<div class="note">${t(L.suggestion.reason)}</div>`:"";let M=C(`suggestion.${L.suggestion.key}`,L.suggestion.key),e=H&&L.suggestion.reason?`<div class="note">${t(L.suggestion.reason)}</div>`:"";return`
    <div class="suggest accent-${L.suggestion.accent}">
      <span class="tag">${n(L.suggestion.icon)}${t(M)}</span>
    </div>${e}`}function K3(L,{t:C,hass:H}){return L.parts.length?`<div class="parts">${L.parts.map(V=>{let M=[];V.key===L.leading&&M.push("lead"),V.excluded&&M.push("out");let e=V.excluded?` (${C("ui.kitchen_excluded")})`:V.key===L.leading?` (${C("ui.leading")})`:"",r=V.humidity===null||V.humidity===void 0?"":` ${l(V.humidity,H,0)}%`;return`<span class="${M.join(" ")}">${t(V.name)} <b>${t(j(V.value,H))}</b>${t(r)}${t(e)}</span>`}).join("")}</div>`:""}function q3(L,{t:C,hass:H,season:V,showControls:M}){let e=[];if(L.overshoot&&e.push(C("ui.overshoot")),!(L.override.untilExists&&M!==!1)&&L.override.until&&L.override.until.getTime()>Date.now()&&e.push(m(C("ui.override_until"),{when:T(L.override.until,H)})),L.preheat){let i=L.preheatDirection==="hutes"||V==="hutes";e.push(m(C(i?"ui.precool":"ui.preheat"),{when:T(L.preheat,H)}))}return e.length?`<div class="note">${t(e.join(" \xB7 "))}</div>`:""}function Y3(L,{t:C}){let H=L.climate||L.override.entity?"":"disabled";return`
    <button class="step-btn" type="button" data-action="step" data-room="${t(L.key)}" data-dir="-1"
      aria-label="${t(C("ui.target"))} \u2212" ${H}>\u2212</button>
    <button class="step-btn" type="button" data-action="step" data-room="${t(L.key)}" data-dir="1"
      aria-label="${t(C("ui.target"))} +" ${H}>+</button>`}function B0(L,{t:C}){let H=L.climate?.modes||[];return H.length?`
    <div class="seg small">
      ${H.map(V=>`<button type="button" data-action="hvac" data-room="${t(L.key)}" data-value="${t(V)}"
              aria-pressed="${V===L.climate.mode}">${t(C(`hvac.${V}`,V))}</button>`).join("")}
    </div>`:""}function T0(L,{t:C}){if(!L.swing)return"";let H=L.swing.swinging?L.swing.parked:L.swing.moving;return`<button class="chip" type="button" data-action="swing" data-room="${t(L.key)}"
      data-value="${t(H)}" aria-pressed="${L.swing.swinging}"
      ${L.swing.on?"":"disabled"}>${n("swing")}<span>${t(C("ui.swing"))}</span></button>`}function X3(L,C){let{t:H,showBoost:V=!0}=C,M=(a,o,d,p)=>o.length?`<select data-action="${a}" data-room="${t(L.key)}" title="${t(p)}">
          ${o.map(A=>`<option value="${t(A)}" ${A===d?"selected":""}>${t(H(`${a==="source"?"source":"aggregation"}.${A}`,A))}</option>`).join("")}
        </select>`:"",r=(L.boost===void 0?V:!!L.boost)?`<button class="chip" type="button" data-action="boost" data-room="${t(L.key)}">
        ${n("boost")}<span>${t(H("ui.boost"))}</span></button>`:"",i=L.climate?B0(L,C):M("source",L.source.options,L.source.value,H("ui.source_title"));return`
    <div class="controls">
      ${Y3(L,C)}
      ${i}
      ${L.parts.length?M("aggregation",L.aggregation.options,L.aggregation.value,H("ui.aggregation_title")):""}
      ${T0(L,C)}
      ${r}
    </div>
    ${P0(L,C)}`}function P0(L,{t:C,hass:H}){if(!L.override.untilExists)return"";let V=t(L.key),M=L.override.until,e=!!(M&&M.getTime()>Date.now()),r=[1,2,4].map(a=>`<button class="chip" type="button" data-action="override" data-room="${V}" data-hours="${a}">
        ${t(m(C("ui.hold_hours"),{n:a}))}</button>`).join(""),i=e?`<button class="chip" type="button" aria-pressed="true" data-action="override-cancel" data-room="${V}"
        title="${t(C("ui.hold_cancel"))}">${n("timer")}<span>${t(m(C("ui.override_until"),{when:T(M,H)}))} \u2715</span></button>`:"";return`
    <div class="controls hold">
      <span class="hold-label">${t(C("ui.hold"))}</span>
      ${r}
      <label class="chip hold-until"><input type="time" data-action="override-until" data-room="${V}"
        aria-label="${t(C("ui.hold_until"))}" value=""><span>${t(C("ui.hold_until_suffix"))}</span></label>
      ${i}
    </div>`}function F0(L,{t:C,hass:H}){let V=L.frost?`<span class="tag bad">${n("frost")}${t(C("ui.frost_risk"))}</span>`:"";return`
    <div class="room readonly" data-room="${t(L.key)}">
      <div class="line">
        <div class="name">${t(L.name)}</div>
        <div class="spacer"></div>
        ${V}
        <div><div class="temp">${t(j(L.temperature,H))}</div></div>
      </div>
      <div class="note">${t(C("ui.readonly"))}</div>
    </div>`}function J3(L,C){let{t:H,hass:V,showControls:M=!0,showParts:e=!0}=C;if(L.readonly)return F0(L,C);let r=L.target===null?"":`<div class="goal">${t(H("ui.target"))} ${t(j(L.target,V))}</div>`;return`
    <div class="room" data-room="${t(L.key)}">
      <div class="line">
        <div class="name">${t(L.name)}</div>
        <div class="spacer"></div>
        ${g0(L,C)}
        ${O0(L,C)}
        ${k0(L,C)}
        ${y0(L,C)}
        ${h0(L,C)}
        <div>
          <div class="temp">${t(j(L.temperature,V))}</div>
          ${r}
        </div>
      </div>
      ${j3(L,C)}
      ${e?K3(L,C):""}
      ${Q3(L,C)}
      ${C.series?b0(C.series,C):""}
      ${q3(L,C)}
      ${N3(L,C)}
      ${I3(L,C)}
      ${G3(L,C)}
      ${W3(L,C)}
      ${M?X3(L,C):""}
      ${C.zones?w0(L,C):""}
    </div>`}function C0(L,C){let{t:H,hass:V,expanded:M}=C;if(L.readonly){let r=L.frost?`<span class="tag bad">${n("frost")}</span>`:"";return`
      <div class="room readonly" data-room="${t(L.key)}">
        <div class="line">
          <div class="name">${t(L.name)}</div>
          <div class="spacer"></div>
          ${r}
          <div class="temp">${t(j(L.temperature,V))}</div>
        </div>
      </div>`}let e=[];return L.suggestion&&e.push(`<span class="mark accent-${L.suggestion.accent}" title="${t(H(`suggestion.${L.suggestion.key}`,L.suggestion.key))}">${n(L.suggestion.icon)}</span>`),L.window?.warn&&e.push(`<span class="mark warn" title="${t(H(`window.${L.window.state}`))}">${n(L.window.icon)}</span>`),L.learning&&e.push(`<span class="mark" title="${t(H("ui.learning"))}">${n("timer")}</span>`),L.lagging&&e.push(`<span class="mark warn" title="${t(H("ui.lagging"))}">${n("alert")}</span>`),L.schedule?.own&&e.push(`<span class="mark" title="${t(U3(L,{t:H,hass:V}))}">${n("calendar")}</span>`),L.comfort?.level&&e.push(`<span class="mark comfort-${L.comfort.level}" title="${t(L.comfort.text||"")}">${n("target")}</span>`),`
    <div class="room compact${M?" open":""}" data-room="${t(L.key)}">
      <div class="line" data-action="toggle-room" data-room="${t(L.key)}">
        <div class="name">${t(L.name)}</div>
        <div class="spacer"></div>
        <div class="marks">${e.join("")}</div>
        <div class="nums">
          <span class="temp">${t(j(L.temperature,V))}</span>
          <span class="goal">${t(L.target===null?"":j(L.target,V))}</span>
        </div>
        <span class="quick">${Y3(L,C)}</span>
        ${n(M?"chevron_up":"chevron")}
      </div>
      ${M?`${j3(L,C)}${K3(L,C)}${Q3(L,C)}${q3(L,C)}${N3(L,C)}${I3(L,C)}${G3(L,C)}${W3(L,C)}${X3(L,C)}`:""}
    </div>`}function t1({hass:L,config:C,room:H,action:V,target:M}){let e=(r,i,a)=>L?.callService?.(r,i,a);if(V==="step"){let r=Number(M.dataset.dir);if(H.climate){let o=H.target??H.temperature;if(o==null)return!1;let d=H.climate.step||y,p=Math.min(H.climate.max??I,Math.max(H.climate.min??W,o+r*d));return p===o?!1:(e("climate","set_temperature",{entity_id:H.climate.entity,temperature:p}),!0)}let i=H.override.value??H.target??H.temperature;if(i==null||!H.override.entity)return!1;let a=Math.min(I,Math.max(W,i+r*y));return a===i?!1:(e("input_number","set_value",{entity_id:H.override.entity,value:a}),!0)}if(V==="swing")return H?.swing?(e("climate","set_swing_mode",{entity_id:H.swing.entity,swing_mode:M.dataset.value}),!0):!1;if(V==="hvac")return H.climate?(e("climate","set_hvac_mode",{entity_id:H.climate.entity,hvac_mode:M.dataset.value}),!0):!1;if(V==="source")return e("input_select","select_option",{entity_id:H.source.entity,option:M.value}),!0;if(V==="aggregation")return e("input_select","select_option",{entity_id:H.aggregation.entity,option:M.value}),!0;if(V==="zone-step"){let r=M.dataset.entity,i=Number(L?.states?.[r]?.state);if(!r||!Number.isFinite(i))return!1;let a=Number(L.states[r].attributes?.step)||y,o=Math.min(Number(L.states[r].attributes?.max??I),Math.max(Number(L.states[r].attributes?.min??W),i+Number(M.dataset.dir)*a));return o===i?!1:(e("input_number","set_value",{entity_id:r,value:o}),!0)}if(V==="override"||V==="override-until"||V==="override-cancel"){let r=C?.override_script||"script.futes_felulbiralas",[,i]=r.split(".");if(!i)return!1;let a={szoba:H.key};if(V==="override"){let o=Number(M.dataset.hours);if(!Number.isFinite(o)||o<=0)return!1;a.orak=o}else if(V==="override-until"){let o=M.value;if(!o||M.dataset.sent===o)return!1;M.dataset.sent=o,a.meddig=o}else a.vege=!0;return e("script",i,a),!0}if(V==="boost"){let r=C?.boost_script||"script.futes_boost",[,i]=r.split(".");return i?(e("script",i,{szoba:H.key}),!0):!1}return!1}var H0=`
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
`;var R0=`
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
`,J=H0+R0;function V0(L,C,H){let V=L.outlook;if(!V)return"";let M={balance:l(V.amount,H,1),reserve:l(L.reserve||0,H,0),left:l(V.budgetLeft,H,1)},e=V.state==="ok"?"ui.forecast_ok":V.state==="reserve"?"ui.forecast_reserve":"ui.forecast_bad";return m(C(e),M)}var W1={language:"auto",compact:!1,animate:!0,show_gas:!0,show_pace:!0,show_forecast:!0,show_source:!0,show_mode:!0,show_meter:!0,show_rooms:!0,show_switches:!0,show_power_note:!1},E0=["header","alerts","gas","pace","source","mode","rooms","meter"],N1=class extends HTMLElement{static getConfigElement(){return document.createElement(o1)}static getStubConfig(){return{type:`custom:${z}`}}constructor(){super(),this.attachShadow({mode:"open"}),this._sections={},this._signatures={},this._built=!1,this._pendingSeason=null,this._open=new Set}setConfig(C){this._config={...W1,...C||{}},this._signatures={},this._hass&&this._render()}set hass(C){this._hass=C,this._render()}get hass(){return this._hass}connectedCallback(){this._timer=window.setInterval(()=>this._render(),6e4)}disconnectedCallback(){this._timer&&window.clearInterval(this._timer),this._timer=void 0}getCardSize(){return 7}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_build(){let C=document.createElement("style");C.textContent=J;let H=document.createElement("ha-card"),V=document.createElement("div");V.className="wrap",V.addEventListener("click",M=>this._onClick(M)),V.addEventListener("change",M=>this._onChange(M));for(let M of E0){let e=document.createElement("div");e.dataset.section=M,this._sections[M]=e,V.appendChild(e)}H.appendChild(V),this.shadowRoot.replaceChildren(C,H),this._wrap=V,this._built=!0}_render(){if(!this._hass||!this._config)return;this._built||this._build();let C=F(P(this._config,this._hass)),H=X(this._hass,this._config),V=v1(this._hass,this._config).rooms;this._model=H,this._rooms=V;let M=["wrap",`accent-${H.source.accent}`];H.season.active==="hutes"&&M.push("cooling"),this._config.compact&&M.push("compact"),this._config.animate||M.push("no-animation");let e=M.join(" ");this._wrap.className!==e&&(this._wrap.className=e),this._section("header",this._headerHtml(H,C)),this._section("alerts",this._alertsHtml(H,V,C)),this._section("gas",this._config.show_gas?this._gasHtml(H,C):""),this._section("pace",this._config.show_pace?this._paceHtml(H,C):""),this._section("source",this._config.show_source?this._sourceHtml(H,C):""),this._section("mode",this._config.show_mode?this._modeHtml(H,C):""),this._section("rooms",this._config.show_rooms?this._roomsHtml(V,C):""),this._section("meter",this._config.show_meter?this._meterHtml(H,C):"")}_section(C,H){this._signatures[C]!==H&&(this._signatures[C]=H,this._sections[C].innerHTML=H,this._sections[C].hidden=!H,C==="meter"&&this._restoreMeterInput())}_headerHtml(C,H){let V=t(this._config.name||H("house_card_name")),M=C.season.active?`<div class="pill">${n(C.season.active==="hutes"?"snowflake":"heat")}${t(H(`season.${C.season.active}`))}</div>`:"",e=this._config.show_power_note?`<span class="tag bad" title="${t(H("ui.power_budget"))}">${n("alert")}${t(H("ui.power_budget"))}</span>`:"";return`
      <div class="header">
        <div>
          <div class="title" data-action="more-info">${V}</div>
        </div>
        <div class="spacer"></div>
        <div class="meta">${e}${M}</div>
      </div>`}_alertsHtml(C,H,V){let M=[];if(C.meter.stale&&M.push(`<div class="alert error">${n("alert")}<span>${t(V("ui.stale"))}</span></div>`),C.forecast.outlook?.state==="over"&&M.push(`<div class="alert">${n("heat")}<span>${t(V0(C.forecast,V,this._hass))}</span></div>`),C.season.active!=="atmeneti"){let e=v(this._hass,C.entities.outside);for(let r of x2(H,r2)){let i={room:r.name,minutes:r.window.minutes,state:V(`window.${r.window.state}`).toLowerCase(),temp:e===null?"":l(e,this._hass,0)},a=e===null?m(V("ui.window_warn"),i):m(V("ui.window_warn_cold"),i);M.push(`<div class="alert">${n("window_open")}<span>${t(a)}</span></div>`)}}return C.efficiency.inefficient&&M.push(`<div class="alert">${n("ac")}<span>${t(V("ui.inefficient"))}</span></div>`),C.flags.boiler===!1&&["gaz","hibrid"].includes(C.source.key)&&M.push(`<div class="alert">${n("info")}<span>${t(V("ui.boiler_off"))}</span></div>`),C.flags.ervLock&&M.push(`<div class="alert info">${n("info")}<span>${t(V("ui.erv_lock"))}</span></div>`),M.length?`<div class="alerts">${M.join("")}</div>`:""}_gasHtml(C,H){let{gas:V}=C;if(!V.ratios)return`<div class="section"><div class="section-title">${t(H("ui.budget"))}</div>
        <div class="muted">${t(H("ui.not_configured"))}</div></div>`;let M=o=>`${(o*100).toFixed(2)}%`,e=V.ratios.allowed===null?"":`<i class="pace" style="left:${M(V.ratios.allowed)}"></i>`,r=V.ratios.reserve?`<i class="reserve" style="width:${M(V.ratios.reserve)}"></i>`:"",i=V.usedMj===null||V.budgetMj===null?"":`<div class="mj">${t(m(H("ui.megajoule"),{value:l(V.usedMj,this._hass,0)}))} / ${t(m(H("ui.megajoule"),{value:l(V.budgetMj,this._hass,0)}))}</div>`,a=V.daysLeft===null?"":`<span>${t(m(H("ui.days_left"),{days:l(V.daysLeft,this._hass,0)}))}</span>`;return`
      <div class="section">
        <div class="section-title">${t(H("ui.budget"))}</div>
        <div class="barline">
          <div>
            <div class="big">${t(m(H("ui.used_of"),{used:l(V.used,this._hass,1),total:l(V.budget,this._hass,1)}))}</div>
            ${i}
          </div>
          <div class="muted">${t(H("ui.left"))}: <b>${t(l(V.left,this._hass,1))} m\xB3</b></div>
        </div>
        <div class="gasbar level-${V.level}">
          <i class="fill" style="width:${M(V.ratios.used)}"></i>
          ${r}${e}
        </div>
        <div class="legend">
          <span><i class="dot pace"></i>${t(H("ui.pace_marker"))}: ${t(l(V.allowed,this._hass,0))} m\xB3</span>
          <span><i class="dot reserve"></i>${t(H("ui.reserve"))}: ${t(l(V.reserve,this._hass,0))} m\xB3</span>
          ${a}
        </div>
      </div>`}_paceHtml(C,H){let{pace:V,forecast:M,gas:e}=C;if(V.actual===null&&!V.unknown&&V.heatingDaily===null)return"";let r=V.heatingDaily===null?null:V.heatingDaily+(V.hotWater||0),a=[`<div class="pacebox${r!==null&&V.actual!==null&&V.actual>r?" over":""}">
        <div class="k">${t(H("ui.pace_actual"))}</div>
        <div class="v">${t(V.unknown?"\u2013":l(V.actual,this._hass,1))}</div>
        <div class="u">${t(V.unknown?H("ui.pace_unknown"):H("ui.per_day"))}</div>
      </div>`,r===null?"":`<div class="pacebox">
            <div class="k">${t(H("ui.pace_allowed"))}</div>
            <div class="v">${t(l(r,this._hass,1))}</div>
            <div class="u">${t(H("ui.per_day"))}</div>
          </div>`].join(""),o=V.lastsDays===null?"":e.daysLeft!==null&&V.lastsDays<e.daysLeft?`<div class="muted">${t(H("ui.lasts_short"))}</div>`:`<div class="muted">${t(m(H("ui.lasts"),{days:V.lastsDays}))}</div>`,d=V.hotWater===null?"":`<div class="muted">${t(m(H("ui.hot_water"),{value:l(V.hotWater,this._hass,1)}))}</div>`,p=!this._config.show_forecast||!M.outlook?"":`<div class="muted">${t(V0(M,H,this._hass))}</div>`;return`
      <div class="section">
        <div class="section-title">${t(H("ui.pace_title"))}</div>
        <div class="pacegrid">${a}</div>
        ${o}${d}${p}
      </div>`}_sourceHtml(C,H){if(!C.source.key)return"";let V=H(`source.${C.source.key}`,H("source.unknown")),M=C.source.reason?`<div class="why">${t(C.source.reason)}</div>`:"",{cop:e,cost:r,costUnit:i}=C.efficiency,a=[e===null?null:m(H("ui.cop"),{value:l(e,this._hass,1)}),r===null?null:`${l(r,this._hass,1)} ${i||H("ui.cost_unit")}`].filter(Boolean);return`
      <div class="section">
        <div class="section-title">${t(this._sourceTitle(C,H))}</div>
        <div class="sourcebox">
          <div class="ring">${n(C.source.icon)}</div>
          <div>
            <div class="label">${t(V)}</div>
            ${M}
            ${a.length?`<div class="why">${n("gauge")} ${t(a.join(" \xB7 "))}</div>`:""}
          </div>
        </div>
      </div>`}_sourceTitle(C,H){return C.source.cooling?H("ui.source_cooling"):C.source.key==="ki"?H("ui.source_idle"):H("ui.source_title")}_modeHtml(C,H){let V=this._segment(Y1.filter(p=>!C.mode.options.length||C.mode.options.includes(p.key)),C.mode.key,"mode",H),M=this._segment(J1.filter(p=>!C.season.options.length||C.season.options.includes(p.key)),C.season.choice,"season",H),e=C.mode.key==="csak_gaz"&&["klima","hibrid"].includes(C.source.key)?`<div class="muted">${n("info")} ${t(H("ui.overridden"))}</div>`:"",r=C.season.outdoor3===null?"":`<div class="muted">${t(m(H("ui.outdoor_3day"),{value:l(C.season.outdoor3,this._hass,1)}))}</div>`,i=this._pendingSeason?`<div class="confirm">
          <div class="q">${t(H("ui.cool_confirm"))}</div>
          <div class="hint">${t(H("ui.cool_confirm_hint"))}</div>
          <div class="row">
            <button class="btn primary" type="button" data-action="season-confirm">${t(H("ui.yes"))}</button>
            <button class="btn" type="button" data-action="season-cancel">${t(H("ui.cancel"))}</button>
          </div>
        </div>`:"",a=(p,A,u,s)=>p===null?"":`<button class="chip" type="button" data-action="toggle-flag" data-entity="${t(A)}"
            aria-pressed="${p}">${n(u)}<span>${t(H(s))}</span></button>`,d=[a(C.flags.automation,C.entities.automation,"auto","ui.automation"),this._config.show_switches===!1?"":a(C.flags.boiler,C.entities.boiler,"heat","ui.boiler"),this._config.show_switches===!1?"":a(C.flags.ervLock,C.entities.erv_lock,"exhaust","ui.erv_lock_switch")].filter(Boolean).join("");return`
      <div class="section">
        ${d?`<div class="chips">${d}</div>`:""}
        <div class="section-title">${t(H("ui.mode_title"))}</div>
        <div class="seg" data-group="mode">${V}</div>
        ${this._awayHtml(C,H)}
        <div class="section-title">${t(H("ui.season_title"))}</div>
        <div class="seg" data-group="season">${M}</div>
        ${r}${e}${i}
      </div>`}_awayHtml(C,H){let V=C.away;if(!V?.available||!X1.includes(C.mode.key))return"";let M=A=>l(A,this._hass,1),e=V.target===null||C.mode.key==="fagyvedelem"?"":`<div class="away-row">
            <span class="away-label">${t(H(V.cooling?"ui.away_target_cool":"ui.away_target"))}</span>
            <span class="away-step">
              <button class="step-btn" type="button" data-action="away-step" data-value="-1"
                ${V.target<=V.min?"disabled":""} aria-label="-">&minus;</button>
              <b>${t(M(V.target))} &deg;C</b>
              <button class="step-btn" type="button" data-action="away-step" data-value="1"
                ${V.target>=V.max?"disabled":""} aria-label="+">+</button>
            </span>
          </div>`,r=A=>String(A).padStart(2,"0"),i=A=>`${A.getFullYear()}-${r(A.getMonth()+1)}-${r(A.getDate())}T${r(A.getHours())}:${r(A.getMinutes())}`,a=V.returnAt?`<button class="step-btn" type="button" data-action="away-return-clear"
          aria-label="${t(H("ui.away_return_clear"))}">&#10005;</button>`:"",o=new Date;o.setHours(0,0,0,0);let d=V.returnEntity?`<div class="away-row">
          <span class="away-label">${t(H("ui.away_return"))}</span>
          <span class="away-step">
            <input type="datetime-local" data-action="away-return" min="${i(o)}"
              value="${V.returnAt?i(V.returnAt):""}">
            ${a}
          </span>
        </div>`:"",p=[];return V.auto&&p.push(H("ui.away_auto")),V.returnAt&&V.start?p.push(m(H(V.cooling?"ui.away_start_cool":"ui.away_start"),{time:this._when(V.start),back:this._when(V.returnAt)})):V.returnAt||p.push(H("ui.away_no_return")),`
      <div class="away">
        ${e}${d}
        ${p.map(A=>`<div class="muted">${t(A)}</div>`).join("")}
      </div>`}_roomsHtml(C,H){if(!C.length)return"";let V={t:H,hass:this._hass,season:this._model.season.active,showBoost:!0};return`
      <div class="section">
        <div class="section-title">${t(H("rooms_card_name"))}</div>
        <div class="rooms">${C.map(M=>C0(M,{...V,expanded:this._open.has(M.key)})).join("")}</div>
      </div>`}_segment(C,H,V,M){return C.map(e=>`<button type="button" data-action="${V}" data-value="${t(e.key)}"
          aria-pressed="${e.key===H}">${n(e.icon)}<span>${t(M(`${V}.${e.key}`))}</span></button>`).join("")}_meterHtml(C,H){let{meter:V}=C,M=V.lastRead?`<div class="muted">${t(m(H("ui.meter_last"),{when:this._when(V.lastRead)}))}</div>`:"",e=V.value===null?"":`<div class="muted">${t(H("ui.meter_value"))}: <b>${t(l(V.value,this._hass,2))} m\xB3</b></div>`;return`
      <div class="section">
        <div class="section-title">${t(H("ui.meter_title"))}</div>
        ${e}
        <div class="meter">
          <label class="field">
            <span>${t(H("ui.meter_manual"))}</span>
            <!-- A number input is wrong here: on a Hungarian keyboard the
                 decimal key types a comma, which makes the field invalid, and
                 an invalid number input reads back as an empty string - so the
                 reading silently never arrived. A text field keeps what was
                 typed and the card does the parsing. -->
            <input type="text" inputmode="decimal" pattern="[0-9]*[.,]?[0-9]*"
              data-action="meter-input" autocomplete="off"
              placeholder="${t(l(V.manual??V.value,this._hass,2))}">
          </label>
          <button class="btn primary" type="button" data-action="meter-save">${n("check")}<span>${t(H("ui.meter_save"))}</span></button>
        </div>
        ${this._meterError?`<div class="note bad">${n("alert")} ${t(H("ui.meter_invalid"))}</div>`:""}
        ${M}
      </div>`}_when(C){let H=new Date,V=C.toDateString()===H.toDateString(),M=T(C,this._hass);if(V)return M;let e=this._hass?.locale?.language||"hu";try{return`${new Intl.DateTimeFormat(e,{month:"short",day:"numeric"}).format(C)} ${M}`}catch{return M}}_restoreMeterInput(){let C=this._sections.meter?.querySelector('[data-action="meter-input"]');C&&this._meterDraft!==void 0&&(C.value=this._meterDraft),C&&!C.dataset.bound&&(C.dataset.bound="1",C.addEventListener("input",()=>{this._meterDraft=C.value,this._meterError&&(this._meterError=!1,this._render())}))}_onClick(C){let H=C.target.closest("[data-action]");if(!H||H.hasAttribute("disabled"))return;let{action:V,value:M}=H.dataset,e=this._model;if(e)switch(V){case"more-info":this._moreInfo(e.entities.source);break;case"mode":this._select(e.entities.mode,M);break;case"season":this._chooseSeason(M);break;case"season-confirm":{let r=this._pendingSeason;this._pendingSeason=null,this._select(e.entities.season_select,r);break}case"season-cancel":this._pendingSeason=null,this._render();break;case"meter-save":this._saveMeter();break;case"away-step":{let r=e.away;if(!r?.targetEntity||r.target===null)break;let i=Math.min(r.max,Math.max(r.min,r.target+Number(M)*r.step));this._haptic("light"),this._call("input_number","set_value",{entity_id:r.targetEntity,value:Math.round(i*10)/10});break}case"away-return-clear":e.away?.returnEntity&&(this._haptic("light"),this._call("input_datetime","set_datetime",{entity_id:e.away.returnEntity,timestamp:Math.floor(Date.now()/1e3)-60}));break;case"toggle-flag":this._haptic("medium"),this._call("input_boolean","toggle",{entity_id:H.dataset.entity});break;case"toggle-room":this._open.has(H.dataset.room)?this._open.delete(H.dataset.room):this._open.add(H.dataset.room),this._render();break;case"step":case"boost":case"override":case"override-cancel":case"hvac":case"swing":this._roomAction(H);break;default:break}}_onChange(C){let H=C.target.closest("[data-action]");H&&["source","aggregation","override-until"].includes(H.dataset.action)&&this._roomAction(H),H?.dataset.action==="away-return"&&this._saveReturn(H.value)}_saveReturn(C){let H=this._model?.away?.returnEntity;if(!H||!C)return;let V=new Date(C);!Number.isFinite(V.getTime())||V.getTime()<=Date.now()||(this._haptic("light"),this._call("input_datetime","set_datetime",{entity_id:H,datetime:`${C.replace("T"," ")}:00`.slice(0,19)}))}_roomAction(C){let H=this._rooms?.find(M=>M.key===C.dataset.room);if(!H)return;t1({hass:this._hass,config:this._config,room:H,action:C.dataset.action,target:C})&&this._haptic(C.dataset.action==="boost"?"medium":"light")}_chooseSeason(C){if(C==="hutes"&&l2()){this._pendingSeason=C,this._render();return}this._pendingSeason=null,this._select(this._model.entities.season_select,C)}_saveMeter(){let H=this._sections.meter?.querySelector('[data-action="meter-input"]')?.value??"",V=String(H).trim().replace(/\s|\u00a0/g,"").replace(",","."),M=Number(V);if(V===""||!Number.isFinite(M)){this._meterError=!0,this._render();return}this._meterError=!1,this._meterDraft="",this._haptic("medium"),this._call("input_number","set_value",{entity_id:this._model.entities.manual,value:Math.round(M*1e3)/1e3}),this._render();let e=this._sections.meter?.querySelector('[data-action="meter-input"]');e&&(e.value="")}_select(C,H){!C||!H||(this._haptic("light"),this._call("input_select","select_option",{entity_id:C,option:H}))}_call(C,H,V){this._hass?.callService?.(C,H,V)}_haptic(C){this.dispatchEvent(new CustomEvent("haptic",{bubbles:!0,composed:!0,detail:C}))}_moreInfo(C){C&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:C},bubbles:!0,composed:!0}))}};function L0(){customElements.get(z)||(customElements.define(z,N1),window.customCards=window.customCards||[],window.customCards.push({type:z,name:"F\u0171t\xE9s \xE9s g\xE1zkeret",description:"A g\xE1zkeret \xE1ll\xE1sa \xFCtemjel\xF6l\u0151vel, a napi \xFCtem, az akt\xEDv f\u0171t\xE9si forr\xE1s az indokl\xE1s\xE1val, \xFCzemm\xF3d- \xE9s \xE9vszakv\xE1lt\xF3, \xE9s a g\xE1z\xF3ra k\xE9zi leolvas\xE1sa.",preview:!0,documentationURL:"https://github.com/gabor-io/ha-appliance-custom-card"}),console.info(`%c ${z} %c ${K} `,"color:#fff;background:#e8710a;font-weight:700;border-radius:3px 0 0 3px","color:#e8710a;background:#fff3e0;font-weight:700;border-radius:0 3px 3px 0"))}var G1={language:"auto",compact:!1,animate:!0,show_controls:!0,show_parts:!0,show_boost:!0,show_history:null,show_zones:null},D0=Object.fromEntries(U.map(L=>[L.key,L])),I1=class extends HTMLElement{static getConfigElement(){return document.createElement(A1)}static getStubConfig(){return{type:`custom:${$}`,rooms:[]}}constructor(){super(),this.attachShadow({mode:"open"}),this._sections={},this._signatures={},this._built=!1,this._history={},this._historyAt=0}setConfig(C){this._config={...G1,...C||{}},this._signatures={},this._history={},this._historyAt=0,this._hass&&this._render()}set hass(C){this._hass=C,this._render(),this._loadHistory()}get hass(){return this._hass}connectedCallback(){this._timer=window.setInterval(()=>this._render(),6e4)}disconnectedCallback(){this._timer&&window.clearInterval(this._timer),this._timer=void 0}get _wantsHistory(){return this._config.show_history===null?!!this._only:!!this._config.show_history}get _wantsZones(){return this._config.show_zones===null?!!this._only:!!this._config.show_zones}async _loadHistory(){if(!this._wantsHistory||!this._hass?.callWS||this._historyLoading||Date.now()-this._historyAt<15*6e4)return;let C=this._rooms||[],H=[];for(let V of C)V.readonly||(V.historyEntity&&H.push(V.historyEntity),V.targetEntity&&H.push(V.targetEntity));if(H.length){this._historyLoading=!0;try{let V=new Date(Date.now()-e2*3600*1e3).toISOString(),M=H.filter(o=>!o.startsWith("climate.")),e=H.filter(o=>o.startsWith("climate.")),r=(o,d)=>o.length?this._hass.callWS({type:"history/history_during_period",start_time:V,entity_ids:o,minimal_response:!d,no_attributes:!d,significant_changes_only:!1}):Promise.resolve({}),[i,a]=await Promise.all([r(M,!1),r(e,!0)]);this._history={...i||{},...a||{}},this._historyAt=Date.now(),this._signatures={},this._render()}catch{this._historyAt=Date.now()}finally{this._historyLoading=!1}}}_series(C){if(!this._wantsHistory)return null;let H=(M,e)=>{let r=this._history?.[M];if(!Array.isArray(r))return[];let i=null;return r.map(a=>{e&&a.a?.current_temperature!==void 0&&(i=Number(a.a.current_temperature));let o=e?i:Number(a.s),d=Number(a.lu??a.lc);return Number.isFinite(o)&&Number.isFinite(d)?{t:d,v:o}:null}).filter(Boolean)},V=H(C.historyEntity,String(C.historyEntity).startsWith("climate."));return V.length<2?null:{points:V,targets:H(C.targetEntity,!1)}}_zones(C){if(!this._wantsZones)return null;let H=this._season==="hutes"?"hutes":"futes",V=!C.schedule?.own&&!this._config.zones?M1(this._hass,this._config):null;if(V?.ok){let r=x1(this._hass,this._config,H,[C],V.list);return V.list.map(i=>({key:i.id,label:i.nev,colour:i.colour,entity:r[i.id]?.[C.key]?.entity,value:r[i.id]?.[C.key]?.value??null})).filter(i=>i.entity&&this._hass.states[i.entity])}let M=this._config.zones||B,e=r1(this._hass,this._config,H,[C]);return M.map(r=>({key:r,colour:D0[r]?.colour||"var(--ap-line)",entity:e[r]?.[C.key]?.entity,value:e[r]?.[C.key]?.value??null})).filter(r=>r.entity&&this._hass.states[r.entity])}getCardSize(){return 2+(this._rooms?.length||1)*2}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}get _only(){return this._config?.room||this._config?.szoba||null}_build(){let C=document.createElement("style");C.textContent=J;let H=document.createElement("ha-card"),V=document.createElement("div");V.className="wrap",V.addEventListener("click",M=>this._onClick(M)),V.addEventListener("change",M=>this._onChange(M));for(let M of["header","rooms"]){let e=document.createElement("div");e.dataset.section=M,this._sections[M]=e,V.appendChild(e)}H.appendChild(V),this.shadowRoot.replaceChildren(C,H),this._wrap=V,this._built=!0}_render(){if(!this._hass||!this._config)return;this._built||this._build();let C=F(P(this._config,this._hass)),H=v1(this._hass,this._config),V=X(this._hass,this._config),M=this._only,e=M?H.rooms.filter(o=>o.key===M):H.rooms;this._model=H,this._rooms=e,this._season=V.season.active;let i=["wrap",`accent-${M&&e[0]?.suggestion?.accent||V.source.accent}`];this._config.compact&&i.push("compact"),this._config.animate||i.push("no-animation");let a=i.join(" ");this._wrap.className!==a&&(this._wrap.className=a),this._section("header",this._headerHtml(e,C)),this._section("rooms",this._roomsHtml(e,C))}_section(C,H){this._signatures[C]!==H&&(this._signatures[C]=H,this._sections[C].innerHTML=H,this._sections[C].hidden=!H)}_headerHtml(C,H){let V=this._only,M=V?C[0]?.name||V:H("rooms_card_name");return`<div class="header"><div><div class="title">${t(this._config.name||M)}</div></div></div>`}_roomsHtml(C,H){if(!C.length)return`<div class="empty">${n("radiator")}<div>${t(H("ui.no_rooms"))}</div></div>`;let V={t:H,hass:this._hass,season:this._season,showControls:this._config.show_controls,showParts:this._config.show_parts,showBoost:this._config.show_boost};return`<div class="rooms">${C.map(M=>J3(M,{...V,series:this._series(M),zones:this._zones(M)})).join("")}</div>`}_room(C){return this._rooms?.find(H=>H.key===C)||null}_act(C){let H=C.target.closest("[data-action]");if(!H||H.hasAttribute("disabled"))return;if(H.dataset.action==="zone-step"){t1({hass:this._hass,config:this._config,room:null,action:"zone-step",target:H})&&this._haptic("light");return}let V=this._room(H.dataset.room);if(!V)return;t1({hass:this._hass,config:this._config,room:V,action:H.dataset.action,target:H})&&this._haptic(H.dataset.action==="boost"?"medium":"light")}_onClick(C){this._act(C)}_onChange(C){this._act(C)}_haptic(C){this.dispatchEvent(new CustomEvent("haptic",{bubbles:!0,composed:!0,detail:C}))}};function M0(){customElements.get($)||(customElements.define($,I1),window.customCards=window.customCards||[],window.customCards.push({type:$,name:"F\u0171t\xE9s \u2013 szob\xE1k",description:"Szob\xE1nk\xE9nti m\xE9rt \xE9s c\xE9lh\u0151m\xE9rs\xE9klet, k\xE9zi fel\xFCl\xEDr\xE1s, forr\xE1sjavaslat az indokl\xE1s\xE1val, ablak\xE1llapot \xE9s boost \u2013 mindig helper entit\xE1sokon kereszt\xFCl. Egy szob\xE1ra sz\u0171k\xEDthet\u0151.",preview:!0,documentationURL:"https://github.com/gabor-io/ha-appliance-custom-card"}),console.info(`%c ${$} %c ${K} `,"color:#fff;background:#1a73e8;font-weight:700;border-radius:3px 0 0 3px","color:#1a73e8;background:#fff3e0;font-weight:700;border-radius:0 3px 3px 0"))}var Q1={language:"auto",compact:!1,animate:!0,show_timeline:!0,show_zones:!0},u1=Object.fromEntries(U.map(L=>[L.key,L])),e0=Object.fromEntries(Object.values(E).map(L=>[L,[]])),r0=L=>String(L).length===5?`${L}:00`:String(L),U1=class extends HTMLElement{static getConfigElement(){return document.createElement(d1)}static getStubConfig(){return{type:`custom:${N}`,rooms:[]}}constructor(){super(),this.attachShadow({mode:"open"}),this._sections={},this._signatures={},this._built=!1,this._day=Q[(new Date().getDay()+6)%7],this._tab=null,this._copyOpen=!1,this._blocksByEntity={},this._idByEntity={},this._group=0,this._loading=!1,this._error=null,this._segEdit=null,this._segBusy=!1,this._segError=null}setConfig(C){this._config={...Q1,...C||{}},this._signatures={},this._blocksByEntity={},this._idByEntity={},this._group=0,this._hass&&this._render()}set hass(C){let H=this._hass;this._hass=C,(this._config?s1(this._config):[]).some(e=>!this._blocksByEntity[e.entity]||H?.states?.[e.entity]!==C?.states?.[e.entity])&&this._loadBlocks(),this._render()}get hass(){return this._hass}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:8,rows:"auto"}}get _groups(){return s1(this._config)}get _entity(){let C=this._groups;return(C[this._group]||C[0])?.entity}get _season(){return this._tab?this._tab:this._houseSeason==="hutes"?"hutes":"futes"}async _resolveScheduleId(C,H){if(this._config.schedule_id)return this._config.schedule_id;try{let e=await this._hass.callWS({type:"config/entity_registry/get",entity_id:H});if(e?.unique_id&&C.some(r=>r.id===e.unique_id))return e.unique_id}catch{}if(C.length===1)return C[0].id;let V=H.split(".")[1];return C.find(e=>String(e.name||"").toLowerCase().replace(/[^a-z0-9]+/g,"_")===V)?.id||null}async _loadBlocks(){if(this._loading||!this._hass?.callWS)return;let C=s1(this._config);if(C.some(H=>x(this._hass,H.entity))){this._loading=!0;try{let H=await this._hass.callWS({type:"schedule/list"}),V={},M={};for(let e of C){if(!x(this._hass,e.entity))continue;let r=e.id||await this._resolveScheduleId(H||[],e.entity),i=(H||[]).find(a=>a.id===r);M[e.entity]=r,V[e.entity]=i?Object.fromEntries(Object.values(E).map(a=>[a,i[a]||[]])):{...e0},i?.name&&(this._names={...this._names,[e.entity]:i.name})}this._blocksByEntity=V,this._idByEntity=M,this._error=null}catch(H){this._error=String(H?.message||H)}finally{this._loading=!1,this._signatures={},this._render()}}}async _save(C){let H=this._entity,V=this._idByEntity[H];if(!(!V||!this._hass?.callWS)){this._blocksByEntity={...this._blocksByEntity,[H]:C},this._signatures={},this._render();try{await this._hass.callWS({type:"schedule/update",schedule_id:V,name:this._names?.[H]||this._config.name||"F\u0171t\xE9s",...C})}catch(M){this._error=String(M?.message||M),this._loadBlocks()}}}_build(){let C=document.createElement("style");C.textContent=J;let H=document.createElement("ha-card"),V=document.createElement("div");V.className="wrap",V.addEventListener("click",M=>this._onClick(M)),V.addEventListener("change",M=>this._onChange(M)),V.addEventListener("input",M=>this._onInput(M));for(let M of["header","tabs","days","timeline","slots","copy","zones"]){let e=document.createElement("div");e.dataset.section=M,this._sections[M]=e,V.appendChild(e)}H.appendChild(V),this.shadowRoot.replaceChildren(C,H),this._wrap=V,this._built=!0}_render(){if(!this._hass||!this._config)return;this._built||this._build();let C=F(P(this._config,this._hass)),H=X(this._hass,this._config);this._houseSeason=H.season.active;let V=this._groups,M=V[this._group]||V[0],e=s2(this._hass,this._config,this._blocksByEntity[M.entity],M.entity),r=M.rooms.length?M.rooms:V1(this._config).filter(d=>!d.readonly);this._model=e,this._rooms=r;let i=["wrap",`accent-${this._season==="hutes"?"cool":"gas"}`];this._config.compact&&i.push("compact"),this._config.animate||i.push("no-animation");let a=i.join(" ");this._wrap.className!==a&&(this._wrap.className=a);let o=this._segmentsFor(M);if(this._segments=o,o){this._section("header",this._segHeaderHtml(o,C)),this._section("tabs",`${this._plansHtml(V,C)}${this._tabsHtml(C)}`),this._section("days",""),this._section("timeline",this._segStripHtml(o,C)),this._section("slots",this._segListHtml(o,r,C)),this._section("copy",""),this._section("zones",this._config.show_zones?this._segTableHtml(o,r,C):"");return}this._section("header",this._headerHtml(e,C)),this._section("tabs",`${this._plansHtml(V,C)}${this._tabsHtml(C)}`),this._section("days",e.ok?this._daysHtml(C):""),this._section("timeline",e.ok&&this._config.show_timeline?this._timelineHtml(e,C):""),this._section("slots",e.ok?this._bandsHtml(e,r,C):this._emptyHtml(e,C)),this._section("copy",this._copyHtml(C)),this._section("zones",this._config.show_zones?this._zonesHtml(e,r,C):"")}_segmentsFor(C){if(this._config.segments===!1)return null;let H=R(this._config),V=this._config.schedule_entity||H.schedule;if(C.entity!==V||C.rooms.some(e=>e.scheduleEntity))return null;let M=M1(this._hass,this._config);return M.ok?M:null}_personNames(C){let H=Object.fromEntries(_1(this._hass).map(V=>[V.id,V.name]));return C.map(V=>H[V]||V)}_joinNames(C,H){return C.length<2?C.join(""):`${C.slice(0,-1).join(", ")} ${H("seg.and")} ${C[C.length-1]}`}_segRule(C,H){if(C.tip==="ido"){let e=m(H("seg.rule_time"),{time:C.ido||"\u2013"});return C.elo?`${e} \xB7 ${H("seg.rule_preheat")}`:e}let V=this._joinNames(this._personNames(C.sz),H)||H("seg.nobody"),M=C.tip==="alszik"?"seg.rule_sleep":"seg.rule_wake";return`${m(H(M),{names:V})} \xB7 ${m(H("seg.rule_window"),{from:C.tol||"\u2013",to:C.tart||"\u2013"})}`}_segHeaderHtml(C,H){let V=t(this._config.name||H("schedule_card_name")),M=C.active,e=M?`<div class="pill">${n(M.tip==="alszik"?"night":"calendar")}${t(m(H("ui.current_zone"),{zone:M.nev}))}</div>`:"",r=[];M?.since&&r.push(m(H("seg.since"),{time:T(M.since,this._hass)})),C.next&&r.push(m(H("seg.next_preheat"),{zone:C.next.segment.nev,time:T(C.next.time,this._hass)}));let i=r.length?`<div class="sub">${t(r.join(" \xB7 "))}</div>`:"";return`
      <div class="header">
        <div>
          <div class="title">${V}</div>
          ${i}
        </div>
        <div class="spacer"></div>
        <div class="meta">${e}</div>
      </div>`}_segStripHtml(C,H){let V=C.list.map(M=>`<span class="seg-step${M.id===C.active?.id?" on":""}">
          <i class="zdot" style="background:${M.colour}"></i>${t(M.nev)}</span>`).join('<span class="seg-arrow">\u2192</span>');return`
      <div class="section">
        <div class="section-title">${t(H("seg.order_title"))}</div>
        <div class="seg-strip">${V}<span class="seg-arrow">\u21BA</span></div>
      </div>`}_segListHtml(C,H,V){let M=C.list.map((r,i)=>{let a=r.id===C.active?.id,o=this._segEdit&&this._segEdit.id===r.id;return`
          <div class="slot seg-row${a?" active":""}" data-seg="${t(r.id)}">
            <i class="swatch" style="background:${r.colour}"></i>
            <span class="zone seg-name">${t(r.nev)}</span>
            ${a?`<span class="tag">${t(V("seg.now"))}</span>`:""}
            <div class="spacer"></div>
            <button class="step-btn" type="button" data-action="seg-up" ${i===0?"disabled":""}
              title="${t(V("seg.move_up"))}">\u2191</button>
            <button class="step-btn" type="button" data-action="seg-down" ${i===C.list.length-1?"disabled":""}
              title="${t(V("seg.move_down"))}">\u2193</button>
            <button class="step-btn" type="button" data-action="seg-edit" aria-pressed="${!!o}"
              title="${t(V("seg.edit"))}">\u270E</button>
            <div class="temps">${t(this._segRule(r,V))}</div>
          </div>
          ${o?this._segEditHtml(C,H,V):""}`}).join(""),e=this._segEdit&&this._segEdit.id==="";return`
      <div class="section">
        <div class="section-title">${t(V("seg.list_title"))}</div>
        <div class="slots">${M}</div>
        ${e?this._segEditHtml(C,H,V):""}
        <div class="controls">
          ${e?"":`<button class="chip" type="button" data-action="seg-new">${n("clock")}<span>${t(V("seg.add"))}</span></button>`}
        </div>
        <div class="muted">${t(m(V("seg.hint"),{names:C.sleepFocus.join(", ")||"\u2013"}))}</div>
      </div>`}_segEditHtml(C,H,V){let M=this._segEdit,e=M.draft,r=M.id==="",i=!r&&M.id===C.active?.id,a=p1.map(A=>`<button class="chip" type="button" data-action="seg-type" data-value="${A}" aria-pressed="${e.tip===A}">
          ${n(A==="ido"?"clock":A==="alszik"?"night":"heat")}<span>${t(V(`seg.type_${A}`))}</span></button>`).join(""),o="";if(e.tip==="ido")o=`
        <label class="seg-field"><span>${t(V("seg.field_time"))}</span>
          <input type="time" data-seg-field="ido" value="${t(e.ido||"")}"></label>
        <label class="seg-check"><input type="checkbox" data-seg-field="elo" ${e.elo?"checked":""}>
          <span>${t(V("seg.field_preheat"))}</span></label>`;else{let A=_1(this._hass).map(u=>`<label class="chip"><input type="checkbox" data-seg-person="${t(u.id)}"
            ${e.sz.includes(u.id)?"checked":""}> <span>${t(u.name)}</span></label>`).join("");o=`
        <div class="seg-label">${t(V(e.tip==="alszik"?"seg.field_people_sleep":"seg.field_people_wake"))}</div>
        <div class="chips">${A}</div>
        <div class="seg-pair">
          <label class="seg-field"><span>${t(V("seg.field_from"))}</span>
            <input type="time" data-seg-field="tol" value="${t(e.tol||"")}"></label>
          <label class="seg-field"><span>${t(V("seg.field_until"))}</span>
            <input type="time" data-seg-field="tart" value="${t(e.tart||"")}"></label>
        </div>
        <div class="muted">${t(V("seg.field_window_hint"))}</div>`}let d=r?`<div class="seg-label">${t(V("seg.field_temps"))}</div>
        <div class="tablewrap"><table class="ztable">
          <thead><tr><th class="rowhead"></th>${H.map(A=>`<th>${t(A.name)}</th>`).join("")}</tr></thead>
          <tbody>${["futes","hutes"].map(A=>`<tr><td class="rowhead">${t(V(A==="hutes"?"ui.cooling_tab":"ui.heating_tab"))}</td>${H.map(u=>`<td><input class="val" type="number" step="${y}"
                    min="${H1[A].min}" max="${H1[A].max}"
                    value="${e.temps?.[A]?.[u.key]??""}"
                    data-seg-temp="${A}" data-room="${t(u.key)}"></td>`).join("")}</tr>`).join("")}</tbody>
        </table></div>`:"",p=this._segError?`<div class="seg-error">${t(this._segError)}</div>`:"";return`
      <div class="seg-edit">
        <label class="seg-field wide"><span>${t(V("seg.field_name"))}</span>
          <input type="text" maxlength="40" data-seg-field="nev" value="${t(e.nev||"")}"></label>
        <div class="seg-label">${t(V("seg.field_type"))}</div>
        <div class="chips">${a}</div>
        ${o}
        <label class="seg-check"><input type="checkbox" data-seg-field="korr" ${e.korr!==0?"checked":""}>
          <span>${t(V("seg.field_korr"))}</span></label>
        ${d}
        ${p}
        <div class="controls">
          <button class="btn primary" type="button" data-action="seg-save" ${this._segBusy?"disabled":""}>${t(this._segBusy?V("ui.saving"):V("ui.save"))}</button>
          <button class="btn" type="button" data-action="seg-cancel">${t(V("ui.cancel"))}</button>
          ${r||i?"":`<button class="btn" type="button" data-action="seg-switch">${t(V("seg.switch_now"))}</button>`}
          ${r||i||C.list.length<=2?"":`<button class="btn danger" type="button" data-action="seg-delete">${t(V("seg.delete"))}</button>`}
        </div>
      </div>`}_segTableHtml(C,H,V){if(!H.length)return`<div class="muted">${t(V("ui.no_rooms"))}</div>`;let M=x1(this._hass,this._config,this._season,H,C.list),e=H.map(i=>`<th>${t(i.name)}</th>`).join(""),r=C.list.map(i=>{let a=H.map(o=>{let d=M[i.id]?.[o.key],p=d?x(this._hass,d.entity):null;if(!p)return'<td class="muted">\u2013</td>';let A=H1[this._season==="hutes"?"hutes":"futes"],u=(s,O)=>{let S=Number(p.attributes?.[s]);return Number.isFinite(S)?S:O};return`<td><input class="val" type="number" step="${u("step",y)}"
              min="${u("min",A.min)}" max="${u("max",A.max)}"
              value="${d.value===null?"":d.value}"
              data-action="zone-temp" data-entity="${t(d.entity)}"></td>`}).join("");return`<tr${i.id===C.active?.id?' class="on"':""}>
          <td class="rowhead"><i class="zdot" style="background:${i.colour}"></i>${t(i.nev)}</td>
          ${a}
        </tr>`}).join("");return`
      <div class="section">
        <div class="section-title">${t(V("seg.temps_title"))} \xB7 ${t(this._season==="hutes"?V("ui.cooling_tab"):V("ui.heating_tab"))}</div>
        <div class="tablewrap">
          <table class="ztable">
            <thead><tr><th class="rowhead"></th>${e}</tr></thead>
            <tbody>${r}</tbody>
          </table>
        </div>
      </div>`}_segOpen(C){let H=this._segments;if(H){if(this._segError=null,C===""){let V=H.list.find(e=>e.id==="komfort")||H.list[0],M={futes:{},hutes:{}};for(let e of["futes","hutes"])for(let r of this._rooms){let i=V?G(this._config,e,V.id,r.key):null,a=i?Number(this._hass.states[i]?.state):NaN;M[e][r.key]=Number.isFinite(a)?a:e==="hutes"?25.5:21}this._segEdit={id:"",draft:{nev:"",tip:"ido",ido:"12:00",elo:!1,sz:[],tol:"",tart:"",korr:1,temps:M}}}else{let V=H.list.find(M=>M.id===C);if(!V)return;this._segEdit={id:C,draft:{...V,sz:[...V.sz]}}}this._render()}}_segValidate(C,H,V){if(!String(C.nev||"").trim())return"seg.err_name";if(V){let M=y1(C.nev);if(!M)return"seg.err_name";if(H.list.some(e=>e.id===M))return"seg.err_exists"}if(C.tip==="ido"&&!/^\d{2}:\d{2}$/.test(C.ido||""))return"seg.err_time";if(C.tip!=="ido"){if(!C.sz.length)return"seg.err_people";if(!/^\d{2}:\d{2}$/.test(C.tol||"")||!/^\d{2}:\d{2}$/.test(C.tart||""))return"seg.err_window"}return null}async _segSave(){let C=this._segments,H=this._segEdit;if(!C||!H||this._segBusy)return;let V=F(P(this._config,this._hass)),M=H.id==="",e={...H.draft,nev:String(H.draft.nev||"").trim()},r=this._segValidate(e,C,M);if(r){this._segError=V(r),this._render();return}this._segBusy=!0,this._segError=null,this._render();try{if(M){let i=y1(e.nev),a=Math.max(0,...C.list.map(o=>o.s))+1;await this._segCreate(i,{...e,s:a},C)}else{let i=C.list.find(o=>o.id===H.id),a=L1({...i,...e});if(a.length>255)throw new Error(V("seg.err_long"));await this._hass.callService("input_text","set_value",{entity_id:i.entity,value:a})}this._segEdit=null}catch(i){this._segError=String(i?.message||i)}finally{this._segBusy=!1,this._signatures={},this._render()}}async _segCreate(C,H,V){let M=L1(H);if(M.length>255)throw new Error("255");let e=`${V.entities.prefix}${C}`;if(!this._hass.states[e]){let r=e.split(".")[1],i=await this._hass.callWS({type:"input_text/create",name:r,min:0,max:255,mode:"text",icon:"mdi:timeline-clock-outline"});i?.id&&await this._hass.callWS({type:"input_text/update",input_text_id:i.id,name:`F\u0171t\xE9s szakasz def ${H.nev}`,min:0,max:255,mode:"text",icon:"mdi:timeline-clock-outline"}).catch(()=>null)}for(let r of["futes","hutes"])for(let i of this._rooms){let a=G(this._config,r,C,i.key),o=G(this._config,r,"komfort",i.key);if(r==="hutes"&&!this._hass.states[o])continue;let d=H1[r],p=Number(H.temps?.[r]?.[i.key]);if(!this._hass.states[a]){let A=await this._hass.callWS({type:"input_number/create",name:a.split(".")[1],min:d.min,max:d.max,step:y,mode:"box",unit_of_measurement:"\xB0C",icon:r==="hutes"?"mdi:snowflake-thermometer":"mdi:thermometer"});A?.id&&await this._hass.callWS({type:"input_number/update",input_number_id:A.id,name:`${r==="hutes"?"H\u0171t\xE9s":"F\u0171t\xE9s"} z\xF3na ${H.nev} ${i.key}`,min:d.min,max:d.max,step:y,mode:"box",unit_of_measurement:"\xB0C",icon:r==="hutes"?"mdi:snowflake-thermometer":"mdi:thermometer"}).catch(()=>null)}if(Number.isFinite(p)){let A=Math.min(d.max,Math.max(d.min,p));await this._hass.callService("input_number","set_value",{entity_id:a,value:A})}}await this._hass.callService("input_text","set_value",{entity_id:e,value:M})}async _segDelete(){let C=this._segments,H=this._segEdit;if(!C||!H||H.id===""||H.id===C.active?.id)return;let V=F(P(this._config,this._hass));if(!window.confirm(m(V("seg.confirm_delete"),{name:H.draft.nev})))return;let M=C.list.find(r=>r.id===H.id);if(!M)return;this._segBusy=!0,this._render();let e=async(r,i)=>{if(!this._hass.states[r])return!0;try{let a=await this._hass.callWS({type:"config/entity_registry/get",entity_id:r});return a?.unique_id?(await this._hass.callWS({type:`${i}/delete`,[`${i}_id`]:a.unique_id}),!0):!1}catch{return!1}};try{if(!await e(M.entity,"input_text"))await this._hass.callService("input_text","set_value",{entity_id:M.entity,value:""});else for(let i of["futes","hutes"])for(let a of this._rooms)await e(G(this._config,i,M.id,a.key),"input_number");this._segEdit=null}catch(r){this._segError=String(r?.message||r)}finally{this._segBusy=!1,this._signatures={},this._render()}}async _segMove(C,H){let V=this._segments?.list||[],M=V.findIndex(o=>o.id===C),e=V[M+H];if(M<0||!e)return;let r=V[M],i={...r,s:e.s===r.s?r.s+H:e.s},a={...e,s:r.s};await this._hass.callService("input_text","set_value",{entity_id:r.entity,value:L1(i)}),await this._hass.callService("input_text","set_value",{entity_id:e.entity,value:L1(a)})}async _segSwitch(C){let H=this._segments;if(!H)return;let V={...H.log,[C]:new Date};x(this._hass,H.entities.log)&&await this._hass.callService("input_text","set_value",{entity_id:H.entities.log,value:v2(V)}),await this._hass.callService("input_text","set_value",{entity_id:H.entities.active,value:C}),this._segEdit=null,this._render()}_onInput(C){let H=this._segEdit;if(!H)return;let V=C.target.dataset?.segField;if(V==="nev"||V==="ido"||V==="tol"||V==="tart")H.draft[V]=C.target.value;else if(C.target.dataset?.segTemp){let M=C.target.dataset.segTemp,e=C.target.dataset.room,r=C.target.value===""?NaN:Number(C.target.value);H.draft.temps=H.draft.temps||{futes:{},hutes:{}},H.draft.temps[M]=H.draft.temps[M]||{},Number.isFinite(r)?H.draft.temps[M][e]=r:delete H.draft.temps[M][e]}}_section(C,H){this._signatures[C]!==H&&(this._signatures[C]=H,this._sections[C].innerHTML=H,this._sections[C].hidden=!H)}_emptyHtml(C,H){let V=this._error?this._error:C.reason==="loading"?H("ui.loading"):H("ui.no_schedule");return`<div class="empty">${n("calendar")}<div>${t(V)}</div></div>`}_headerHtml(C,H){let V=t(this._config.name||H("schedule_card_name")),M=C.zoneNow?`<div class="pill">${n(u1[C.zoneNow]?.icon||"calendar")}${t(m(H("ui.current_zone"),{zone:H(`zone.${C.zoneNow}`,C.zoneNow)}))}</div>`:"",e=C.nextEvent?`<div class="sub">${t(m(H("ui.next_change"),{zone:H(`zone.${C.zoneNow===C.zoneOn?C.zoneOff:C.zoneOn}`),time:T(C.nextEvent,this._hass)}))}</div>`:"";return`
      <div class="header">
        <div>
          <div class="title">${V}</div>
          ${e}
        </div>
        <div class="spacer"></div>
        <div class="meta">${M}</div>
      </div>`}_plansHtml(C,H){return C.length<2?"":`
      <div class="tabs plans">
        ${C.map((V,M)=>`<button type="button" data-action="plan" data-value="${M}" aria-pressed="${M===this._group}">
                ${t(V.label||H("ui.plan_rooms"))}</button>`).join("")}
      </div>`}_tabsHtml(C){let H=this._season;return`
      <div class="tabs">
        <button type="button" data-action="tab" data-value="futes" aria-pressed="${H==="futes"}">${t(C("ui.heating_tab"))}</button>
        <button type="button" data-action="tab" data-value="hutes" aria-pressed="${H==="hutes"}">${t(C("ui.cooling_tab"))}</button>
      </div>`}_daysHtml(C){let H=Q[(new Date().getDay()+6)%7];return`
      <div class="days">
        ${Q.map(V=>`<button type="button" class="${V===H?"today":""}" data-action="day" data-value="${V}"
              aria-pressed="${V===this._day}" title="${t(C(`day_long.${V}`))}">${t(C(`day.${V}`))}</button>`).join("")}
      </div>`}_timelineHtml(C,H){let M=(C.days[this._day]||[]).map(e=>{let r=u1[e.zone]?.colour||"var(--ap-line)",i=(e.end-e.start)/1440*100,a=`${e1(e.start)}\u2013${e1(e.end)} ${H(`zone.${e.zone}`,e.zone)}`;return`<i class="seg-block" style="flex:0 0 ${i.toFixed(3)}%;background:${r}" title="${t(a)}"></i>`}).join("");return`
      <div class="section">
        <div class="section-title">${t(H("ui.timeline_title"))}</div>
        <div class="timeline">${M}</div>
        <div class="hours"><span>0</span><span>6</span><span>12</span><span>18</span><span>24</span></div>
      </div>`}_bandsHtml(C,H,V){let M=E[this._day],e=C.blocks?.[M]||[],r=r1(this._hass,this._config,this._season,H),i=d=>H.map(p=>{let A=r[d]?.[p.key];return A&&A.value!==null?`${p.name} ${l(A.value,this._hass,1)}`:null}).filter(Boolean).join(" \xB7 "),a=e.map((d,p)=>{let A=u1[C.zoneOn];return`
          <div class="slot" data-index="${p}">
            <i class="swatch" style="background:${A?.colour||"var(--ap-line)"}"></i>
            <span class="zone">${t(V(`zone.${C.zoneOn}`,C.zoneOn))}</span>
            <input type="time" value="${t(String(d.from).slice(0,5))}" data-action="band-from">
            <span class="zone">\u2013</span>
            <input type="time" value="${t(String(d.to).slice(0,5))}" data-action="band-to">
            <div class="spacer"></div>
            <button class="step-btn" type="button" data-action="band-remove" title="${t(V("ui.remove_slot"))}">\u2212</button>
            <div class="temps">${t(i(C.zoneOn))}</div>
          </div>`}).join(""),o=`<div class="muted">${n("night")} ${t(m(V("ui.outside_bands"),{zone:V(`zone.${C.zoneOff}`,C.zoneOff)}))}${i(C.zoneOff)?` \xB7 ${t(i(C.zoneOff))}`:""}</div>`;return`
      <div class="section">
        <div class="section-title">${t(V("ui.slots_title"))}</div>
        <div class="slots">${a||`<div class="muted">${t(V("ui.no_bands"))}</div>`}</div>
        ${o}
        <div class="controls">
          <button class="chip" type="button" data-action="band-add">${n("clock")}<span>${t(V("ui.add_slot"))}</span></button>
          <button class="chip" type="button" data-action="copy-open">${n("calendar")}<span>${t(V("ui.copy_day"))}</span></button>
        </div>
        <div class="muted">${t(V("ui.schedule_hint"))}</div>
      </div>`}_copyHtml(C){if(!this._copyOpen)return"";let H=Q.filter(V=>V!==this._day).map(V=>`<label class="chip"><input type="checkbox" data-copy="${V}"> <span>${t(C(`day_long.${V}`))}</span></label>`).join("");return`
      <div class="section">
        <div class="section-title">${t(C("ui.copy_to"))}</div>
        <div class="chips">${H}</div>
        <div class="controls">
          <button class="btn primary" type="button" data-action="copy-apply">${t(C("ui.save"))}</button>
          <button class="btn" type="button" data-action="copy-cancel">${t(C("ui.cancel"))}</button>
        </div>
      </div>`}_zonesHtml(C,H,V){if(!H.length)return`<div class="muted">${t(V("ui.no_rooms"))}</div>`;let M=this._config.zones||C.zones||B,e=r1(this._hass,this._config,this._season,H),r=H.map(a=>`<th>${t(a.name)}</th>`).join(""),i=M.map(a=>{let o=u1[a],d=H.map(p=>{let A=e[a]?.[p.key];return!A||!x(this._hass,A.entity)?'<td class="muted">\u2013</td>':`<td><input class="val" type="number" step="${y}" min="${W}" max="${I}"
              value="${A.value===null?"":A.value}"
              data-action="zone-temp" data-entity="${t(A.entity)}"></td>`}).join("");return`<tr>
          <td class="rowhead"><i class="zdot" style="background:${o?.colour||"var(--ap-line)"}"></i>${t(V(`zone.${a}`,a))}</td>
          ${d}
        </tr>`}).join("");return`
      <div class="section">
        <div class="section-title">${t(V("ui.zones_title"))} \xB7 ${t(this._season==="hutes"?V("ui.cooling_tab"):V("ui.heating_tab"))}</div>
        <div class="tablewrap">
          <table class="ztable">
            <thead><tr><th class="rowhead"></th>${r}</tr></thead>
            <tbody>${i}</tbody>
          </table>
        </div>
      </div>`}_onClick(C){let H=C.target.closest("[data-action]");if(!H||H.hasAttribute("disabled"))return;let{action:V,value:M}=H.dataset;switch(V){case"plan":this._group=Number(M),this._signatures={},this._render();break;case"tab":this._tab=M,this._signatures={},this._render();break;case"day":this._day=M,this._render();break;case"band-add":this._addBand();break;case"band-remove":this._removeBand(Number(H.closest(".slot").dataset.index));break;case"copy-open":this._copyOpen=!0,this._render();break;case"copy-cancel":this._copyOpen=!1,this._render();break;case"copy-apply":this._applyCopy();break;case"seg-new":this._segOpen("");break;case"seg-edit":{let e=H.closest("[data-seg]").dataset.seg;this._segEdit?.id===e?(this._segEdit=null,this._render()):this._segOpen(e);break}case"seg-cancel":this._segEdit=null,this._segError=null,this._render();break;case"seg-type":this._segEdit&&(this._segEdit.draft.tip=M,this._render());break;case"seg-save":this._segSave();break;case"seg-delete":this._segDelete();break;case"seg-switch":this._segEdit&&this._segSwitch(this._segEdit.id);break;case"seg-up":case"seg-down":this._segMove(H.closest("[data-seg]").dataset.seg,V==="seg-up"?-1:1);break;default:break}}_onChange(C){let H=this._segEdit;if(H&&C.target.dataset?.segPerson){let e=C.target.dataset.segPerson;H.draft.sz=C.target.checked?[...new Set([...H.draft.sz,e])]:H.draft.sz.filter(r=>r!==e);return}if(H&&(C.target.dataset?.segField==="elo"||C.target.dataset?.segField==="korr")){H.draft[C.target.dataset.segField]=C.target.dataset.segField==="korr"?C.target.checked?1:0:C.target.checked;return}if(H&&(C.target.dataset?.segField||C.target.dataset?.segTemp)){this._onInput(C);return}let V=C.target.closest("[data-action]");if(!V)return;let{action:M}=V.dataset;if(M==="zone-temp"){let e=Number(V.value);if(!V.dataset.entity||!Number.isFinite(e))return;this._hass.callService("input_number","set_value",{entity_id:V.dataset.entity,value:e});return}if(M==="band-from"||M==="band-to"){let e=Number(V.closest(".slot").dataset.index);this._editBand(e,M==="band-from"?{from:r0(V.value)}:{to:r0(V.value)})}}_week(){return{...e0,...this._blocksByEntity[this._entity]||{}}}_normalise(C){return[...C].filter(H=>D(H.to)>D(H.from)).sort((H,V)=>D(H.from)-D(V.from)).filter((H,V,M)=>V===0||D(M[V-1].to)<=D(H.from))}_writeDay(C,H){let V=this._week();V[C]=this._normalise(H),this._save(V)}_editBand(C,H){let V=E[this._day],M=(this._week()[V]||[]).map((e,r)=>r===C?{...e,...H}:e);this._writeDay(V,M)}_removeBand(C){let H=E[this._day];this._writeDay(H,(this._week()[H]||[]).filter((V,M)=>M!==C))}_addBand(){let C=E[this._day],H=this._week()[C]||[],V=(this._model.days[this._day]||[]).filter(a=>a.zone===this._model.zoneOff);if(!V.length)return;let M=V.reduce((a,o)=>o.end-o.start>a.end-a.start?o:a),e=M.end-M.start,r=M.start+Math.max(0,Math.round(e/3/15)*15),i=Math.min(1440,r+Math.max(60,Math.round(e/3/15)*15));i<=r||this._writeDay(C,[...H,{from:`${e1(r)}:00`,to:i===1440?"24:00:00":`${e1(i)}:00`}])}_applyCopy(){let H=[...this._sections.copy.querySelectorAll("[data-copy]")].filter(e=>e.checked).map(e=>e.dataset.copy);if(this._copyOpen=!1,!H.length){this._render();return}let V=this._week(),M=V[E[this._day]]||[];for(let e of H)V[E[e]]=M.map(r=>({...r}));this._save(V)}};function t0(){customElements.get(N)||(customElements.define(N,U1),window.customCards=window.customCards||[],window.customCards.push({type:N,name:"F\u0171t\xE9s \u2013 \xFCtemterv",description:"Heti \xFCtemterv sz\xEDnes id\u0151vonallal a Home Assistant be\xE9p\xEDtett schedule helpere f\xF6l\xF6tt, komfort s\xE1vok szerkeszt\xE9s\xE9vel \xE9s z\xF3n\xE1nk\xE9nti h\u0151m\xE9rs\xE9klet-t\xE1bl\xE1zattal, f\u0171t\xE9sre \xE9s h\u0171t\xE9sre.",preview:!0,documentationURL:"https://github.com/gabor-io/ha-appliance-custom-card"}),console.info(`%c ${N} %c ${K} `,"color:#fff;background:#3d9970;font-weight:700;border-radius:3px 0 0 3px","color:#3d9970;background:#fff3e0;font-weight:700;border-radius:0 3px 3px 0"))}var z0=`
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
`;function j1({cardName:L,toggles:C,defaults:H}){return class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}setConfig(M){this._config={...M},this._render()}set hass(M){let e=!this._hass;this._hass=M,e&&this._render()}_render(){if(!this._config||!this._hass)return;let M=F(P(this._config,this._hass)),e=[`<option value="auto">${t(M("editor.language_auto"))}</option>`,...k1.map(i=>`<option value="${i}" ${this._config.language===i?"selected":""}>${i.toUpperCase()}</option>`)].join(""),r=C.map(i=>{let a=this._config[i]??H[i]??!1;return`<label class="toggle"><input type="checkbox" data-key="${i}" ${a?"checked":""}>
            <span>${t(M(`editor.${i}`))}</span></label>`}).join("");this.shadowRoot.innerHTML=`
        <style>${z0}</style>
        <div class="form">
          <label>${t(M("editor.name"))}
            <input type="text" data-key="name" value="${t(this._config.name||"")}">
          </label>
          <label>${t(M("editor.language"))}
            <select data-key="language">${e}</select>
          </label>
          <label>${t(M("editor.prefix"))}
            <input type="text" data-key="prefix" value="${t(this._config.prefix||"")}" placeholder="futes">
          </label>
          <div class="title">${t(M("editor.sections"))}</div>
          <div class="toggles">${r}</div>
        </div>`,this.shadowRoot.querySelectorAll("[data-key]").forEach(i=>i.addEventListener("change",a=>this._onChange(a)))}_onChange(M){let e=M.target,r=e.dataset.key,i={...this._config,type:this._config.type||`custom:${L}`};e.type==="checkbox"?i[r]=e.checked:e.value===""?delete i[r]:i[r]=e.value,this._config=i,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}}}var $0=j1({cardName:z,toggles:["show_gas","show_pace","show_forecast","show_source","show_mode","show_meter","show_rooms","show_switches","show_power_note","compact","animate"],defaults:W1}),N0=j1({cardName:$,toggles:["show_controls","show_parts","show_boost","show_history","show_zones","compact","animate"],defaults:G1}),W0=j1({cardName:N,toggles:["show_timeline","show_zones","compact","animate"],defaults:Q1});function i0(){let L=[[o1,$0],[A1,N0],[d1,W0]];for(let[C,H]of L)customElements.get(C)||customElements.define(C,H)}i0();L0();M0();t0();
