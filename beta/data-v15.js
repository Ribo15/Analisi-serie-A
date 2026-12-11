/* PronosticiRibo15.xlsx, Dropbox /Prono, 11 dicembre 2026.
 * Risultati lega G14, classifica, formazioni e pronostici congelati G15.
 */
(() => {
  'use strict';
  const data = window.SERIE_A_DATA;
  const standings = {
  "Lazio": {
    "position": 1,
    "played": 14,
    "points": 36,
    "level": 3
  },
  "Roma": {
    "position": 2,
    "played": 14,
    "points": 33,
    "level": 3
  },
  "Inter": {
    "position": 3,
    "played": 14,
    "points": 33,
    "level": 3
  },
  "Milan": {
    "position": 4,
    "played": 14,
    "points": 33,
    "level": 3
  },
  "Como": {
    "position": 5,
    "played": 14,
    "points": 29,
    "level": 3
  },
  "Frosinone": {
    "position": 6,
    "played": 14,
    "points": 24,
    "level": 3
  },
  "Juventus": {
    "position": 7,
    "played": 14,
    "points": 24,
    "level": 2
  },
  "Bologna": {
    "position": 8,
    "played": 14,
    "points": 22,
    "level": 2
  },
  "Napoli": {
    "position": 9,
    "played": 14,
    "points": 19,
    "level": 2
  },
  "Atalanta": {
    "position": 10,
    "played": 14,
    "points": 19,
    "level": 2
  },
  "Genoa": {
    "position": 11,
    "played": 14,
    "points": 17,
    "level": 2
  },
  "Cagliari": {
    "position": 12,
    "played": 14,
    "points": 16,
    "level": 2
  },
  "Torino": {
    "position": 13,
    "played": 14,
    "points": 15,
    "level": 2
  },
  "Monza": {
    "position": 14,
    "played": 14,
    "points": 13,
    "level": 2
  },
  "Lecce": {
    "position": 15,
    "played": 14,
    "points": 13,
    "level": 1
  },
  "Fiorentina": {
    "position": 16,
    "played": 14,
    "points": 12,
    "level": 1
  },
  "Venezia": {
    "position": 17,
    "played": 14,
    "points": 10,
    "level": 1
  },
  "Udinese": {
    "position": 18,
    "played": 14,
    "points": 9,
    "level": 1
  },
  "Sassuolo": {
    "position": 19,
    "played": 14,
    "points": 9,
    "level": 1
  },
  "Parma": {
    "position": 20,
    "played": 14,
    "points": 8,
    "level": 1
  }
};
  const games = [
    {"round":14,"date":"2026-12-04","team":"Bologna","opponent":"Roma","venue":"Casa","gf":1,"ga":0,"shots":11,"shotsAgainst":20,"sot":6,"sotAgainst":5,"possession":0.34,"yellow":1,"oppYellow":5,"red":0,"oppRed":0,"corners":3,"cornersAgainst":10,"win":1,"draw":0,"loss":0,"oppLevel":3},
    {"round":14,"date":"2026-12-04","team":"Roma","opponent":"Bologna","venue":"Trasferta","gf":0,"ga":1,"shots":20,"shotsAgainst":11,"sot":5,"sotAgainst":6,"possession":0.66,"yellow":5,"oppYellow":1,"red":0,"oppRed":0,"corners":10,"cornersAgainst":3,"win":0,"draw":0,"loss":1,"oppLevel":2},
    {"round":14,"date":"2026-12-05","team":"Frosinone","opponent":"Inter","venue":"Casa","gf":4,"ga":4,"shots":19,"shotsAgainst":29,"sot":11,"sotAgainst":11,"possession":0.32,"yellow":2,"oppYellow":1,"red":0,"oppRed":0,"corners":5,"cornersAgainst":7,"win":0,"draw":1,"loss":0,"oppLevel":3},
    {"round":14,"date":"2026-12-05","team":"Inter","opponent":"Frosinone","venue":"Trasferta","gf":4,"ga":4,"shots":29,"shotsAgainst":19,"sot":11,"sotAgainst":11,"possession":0.68,"yellow":1,"oppYellow":2,"red":0,"oppRed":0,"corners":7,"cornersAgainst":5,"win":0,"draw":1,"loss":0,"oppLevel":3},
    {"round":14,"date":"2026-12-05","team":"Monza","opponent":"Como","venue":"Casa","gf":2,"ga":0,"shots":11,"shotsAgainst":12,"sot":4,"sotAgainst":4,"possession":0.33,"yellow":1,"oppYellow":0,"red":0,"oppRed":0,"corners":1,"cornersAgainst":5,"win":1,"draw":0,"loss":0,"oppLevel":3},
    {"round":14,"date":"2026-12-05","team":"Como","opponent":"Monza","venue":"Trasferta","gf":0,"ga":2,"shots":12,"shotsAgainst":11,"sot":4,"sotAgainst":4,"possession":0.67,"yellow":0,"oppYellow":1,"red":0,"oppRed":0,"corners":5,"cornersAgainst":1,"win":0,"draw":0,"loss":1,"oppLevel":2},
    {"round":14,"date":"2026-12-05","team":"Napoli","opponent":"Lecce","venue":"Casa","gf":0,"ga":1,"shots":21,"shotsAgainst":5,"sot":5,"sotAgainst":3,"possession":0.68,"yellow":0,"oppYellow":1,"red":0,"oppRed":0,"corners":12,"cornersAgainst":3,"win":0,"draw":0,"loss":1,"oppLevel":1},
    {"round":14,"date":"2026-12-05","team":"Lecce","opponent":"Napoli","venue":"Trasferta","gf":1,"ga":0,"shots":5,"shotsAgainst":21,"sot":3,"sotAgainst":5,"possession":0.32,"yellow":1,"oppYellow":0,"red":0,"oppRed":0,"corners":3,"cornersAgainst":12,"win":1,"draw":0,"loss":0,"oppLevel":2},
    {"round":14,"date":"2026-12-06","team":"Genoa","opponent":"Torino","venue":"Casa","gf":2,"ga":2,"shots":11,"shotsAgainst":14,"sot":3,"sotAgainst":4,"possession":0.51,"yellow":1,"oppYellow":3,"red":0,"oppRed":0,"corners":5,"cornersAgainst":2,"win":0,"draw":1,"loss":0,"oppLevel":2},
    {"round":14,"date":"2026-12-06","team":"Torino","opponent":"Genoa","venue":"Trasferta","gf":2,"ga":2,"shots":14,"shotsAgainst":11,"sot":4,"sotAgainst":3,"possession":0.49,"yellow":3,"oppYellow":1,"red":0,"oppRed":0,"corners":2,"cornersAgainst":5,"win":0,"draw":1,"loss":0,"oppLevel":2},
    {"round":14,"date":"2026-12-06","team":"Juventus","opponent":"Udinese","venue":"Casa","gf":4,"ga":0,"shots":15,"shotsAgainst":4,"sot":6,"sotAgainst":0,"possession":0.51,"yellow":0,"oppYellow":2,"red":0,"oppRed":0,"corners":10,"cornersAgainst":0,"win":1,"draw":0,"loss":0,"oppLevel":1},
    {"round":14,"date":"2026-12-06","team":"Udinese","opponent":"Juventus","venue":"Trasferta","gf":0,"ga":4,"shots":4,"shotsAgainst":15,"sot":0,"sotAgainst":6,"possession":0.49,"yellow":2,"oppYellow":0,"red":0,"oppRed":0,"corners":0,"cornersAgainst":10,"win":0,"draw":0,"loss":1,"oppLevel":2},
    {"round":14,"date":"2026-12-06","team":"Lazio","opponent":"Atalanta","venue":"Casa","gf":2,"ga":2,"shots":15,"shotsAgainst":14,"sot":5,"sotAgainst":8,"possession":0.57,"yellow":1,"oppYellow":4,"red":1,"oppRed":0,"corners":8,"cornersAgainst":3,"win":0,"draw":1,"loss":0,"oppLevel":2},
    {"round":14,"date":"2026-12-06","team":"Atalanta","opponent":"Lazio","venue":"Trasferta","gf":2,"ga":2,"shots":14,"shotsAgainst":15,"sot":8,"sotAgainst":5,"possession":0.43,"yellow":4,"oppYellow":1,"red":0,"oppRed":1,"corners":3,"cornersAgainst":8,"win":0,"draw":1,"loss":0,"oppLevel":3},
    {"round":14,"date":"2026-12-06","team":"Milan","opponent":"Parma","venue":"Casa","gf":1,"ga":0,"shots":18,"shotsAgainst":4,"sot":3,"sotAgainst":0,"possession":0.64,"yellow":0,"oppYellow":2,"red":0,"oppRed":1,"corners":11,"cornersAgainst":0,"win":1,"draw":0,"loss":0,"oppLevel":1},
    {"round":14,"date":"2026-12-06","team":"Parma","opponent":"Milan","venue":"Trasferta","gf":0,"ga":1,"shots":4,"shotsAgainst":18,"sot":0,"sotAgainst":3,"possession":0.36,"yellow":2,"oppYellow":0,"red":1,"oppRed":0,"corners":0,"cornersAgainst":11,"win":0,"draw":0,"loss":1,"oppLevel":3},
    {"round":14,"date":"2026-12-07","team":"Fiorentina","opponent":"Cagliari","venue":"Casa","gf":3,"ga":1,"shots":27,"shotsAgainst":5,"sot":11,"sotAgainst":3,"possession":0.57,"yellow":1,"oppYellow":2,"red":0,"oppRed":1,"corners":8,"cornersAgainst":3,"win":1,"draw":0,"loss":0,"oppLevel":2},
    {"round":14,"date":"2026-12-07","team":"Cagliari","opponent":"Fiorentina","venue":"Trasferta","gf":1,"ga":3,"shots":5,"shotsAgainst":27,"sot":3,"sotAgainst":11,"possession":0.43,"yellow":2,"oppYellow":1,"red":1,"oppRed":0,"corners":3,"cornersAgainst":8,"win":0,"draw":0,"loss":1,"oppLevel":1},
    {"round":14,"date":"2026-12-07","team":"Venezia","opponent":"Sassuolo","venue":"Casa","gf":2,"ga":1,"shots":29,"shotsAgainst":9,"sot":8,"sotAgainst":2,"possession":0.64,"yellow":5,"oppYellow":3,"red":0,"oppRed":1,"corners":8,"cornersAgainst":3,"win":1,"draw":0,"loss":0,"oppLevel":1},
    {"round":14,"date":"2026-12-07","team":"Sassuolo","opponent":"Venezia","venue":"Trasferta","gf":1,"ga":2,"shots":9,"shotsAgainst":29,"sot":2,"sotAgainst":8,"possession":0.36,"yellow":3,"oppYellow":5,"red":1,"oppRed":0,"corners":3,"cornersAgainst":8,"win":0,"draw":0,"loss":1,"oppLevel":1}
  ];
  const lineups = [
    {"round":15,"date":"2026-12-11","time":"20:45","home":"Udinese","away":"Frosinone","source":"Excel","status":"UPCOMING","homeXI":[{"name":"Okoye","prob":0.95},{"name":"Abankwah","prob":0.51},{"name":"Kabasele","prob":0.95},{"name":"Solet","prob":0.95},{"name":"Vojvoda","prob":0.95},{"name":"Alaba","prob":0.55},{"name":"Karlstrom","prob":0.95},{"name":"Kamara H.","prob":0.95},{"name":"Lovric","prob":0.95},{"name":"Ekkelenkamp","prob":0.95},{"name":"Zaniolo","prob":0.95}],"awayXI":[{"name":"Palmisani","prob":0.95},{"name":"Oyono A.","prob":0.95},{"name":"Calvani","prob":0.51},{"name":"Monterisi","prob":0.95},{"name":"Bracaglia","prob":0.6},{"name":"Calò","prob":0.95},{"name":"Masini","prob":0.6},{"name":"Ghedjemis","prob":0.95},{"name":"Schmid","prob":0.95},{"name":"Zerbin","prob":0.95},{"name":"Bobcek","prob":0.55}],"homeOut":["Gueye","Bertola","Davis K.","Piotrowski","Zanoli"],"awayOut":["Kone B.","Gelli F.","Lolic","Birligea","El Azzouzi A."],"homeModule":"3-4-2-1","awayModule":"4-2-3-1"},
    {"round":15,"date":"2026-12-12","time":"15:00","home":"Cagliari","away":"Venezia","source":"Excel","status":"UPCOMING","homeXI":[{"name":"Caprile","prob":0.95},{"name":"Zè Pedro","prob":0.6},{"name":"Rodriguez Ju.","prob":0.95},{"name":"Obert","prob":0.95},{"name":"Grandu","prob":0.6},{"name":"Romano","prob":0.95},{"name":"Winks","prob":0.95},{"name":"Adopo","prob":0.95},{"name":"Fadera","prob":0.51},{"name":"Maldini","prob":0.95},{"name":"Nzola","prob":0.6}],"awayXI":[{"name":"Stankovic F.","prob":0.95},{"name":"Halhal","prob":0.95},{"name":"Moreno M.","prob":0.6},{"name":"Juan Jesus","prob":0.95},{"name":"Hainaut","prob":0.95},{"name":"Perez K.","prob":0.95},{"name":"Sohm","prob":0.51},{"name":"Busio","prob":0.95},{"name":"Haps","prob":0.95},{"name":"Yeboah J.","prob":0.51},{"name":"Adams A.","prob":0.51}],"homeOut":["Felici","Liteta","Mina","Mendy P.","Deiola"],"awayOut":["Sverko","Pozzi","Franjic","Duncan"],"homeModule":"4-3-2-1","awayModule":"3-5-2"},
    {"round":15,"date":"2026-12-12","time":"18:00","home":"Lecce","away":"Sassuolo","source":"Excel","status":"UPCOMING","homeXI":[{"name":"Falcone","prob":0.95},{"name":"Veiga D.","prob":0.95},{"name":"Siebert","prob":0.95},{"name":"Tiago Gabriel","prob":0.51},{"name":"Gallo","prob":0.95},{"name":"Coulibaly L.","prob":0.95},{"name":"Ngom","prob":0.95},{"name":"Maleh","prob":0.95},{"name":"N'Dri","prob":0.95},{"name":"Geubbels","prob":0.95},{"name":"Monteiro J.","prob":0.51}],"awayXI":[{"name":"Muric","prob":0.95},{"name":"Walukiewicz","prob":0.95},{"name":"Idzes","prob":0.95},{"name":"Caleta-Car","prob":0.95},{"name":"Doig","prob":0.55},{"name":"Thorstvedt","prob":0.95},{"name":"Matic","prob":0.95},{"name":"Bakola","prob":0.51},{"name":"Berardi","prob":0.95},{"name":"Esposito Se.","prob":0.95},{"name":"Laurientè","prob":0.95}],"homeOut":["Kaba","Gandelman","Gaspar K.","Berisha M.","Laerke","Penev","Ilic","Pierotti"],"awayOut":["Bowie","Leysen F.","Russo A.","Konè I.","Adzic","Boloca","Turati"],"homeModule":"4-3-3","awayModule":"4-3-3"},
    {"round":15,"date":"2026-12-12","time":"20:45","home":"Como","away":"Bologna","source":"Excel","status":"UPCOMING","homeXI":[{"name":"Butez","prob":0.95},{"name":"Couto","prob":0.6},{"name":"Chalobah T.","prob":0.55},{"name":"Ramon","prob":0.95},{"name":"Kaiki","prob":0.95},{"name":"Perrone","prob":0.95},{"name":"Da Cunha","prob":0.95},{"name":"Diao","prob":0.51},{"name":"Paz N.","prob":0.95},{"name":"Caqueret","prob":0.51},{"name":"Douvikas","prob":0.95}],"awayXI":[{"name":"Skorupski","prob":0.95},{"name":"Darmian","prob":0.95},{"name":"Casale","prob":0.95},{"name":"Theate","prob":0.95},{"name":"Zortea","prob":0.95},{"name":"Pobega","prob":0.95},{"name":"Ferguson","prob":0.95},{"name":"Miranda J.","prob":0.95},{"name":"Orsolini","prob":0.55},{"name":"Piccoli","prob":0.51},{"name":"Cambiaghi","prob":0.95}],"homeOut":["Rodriguez Je.","Kean","Milla"],"awayOut":["Happonen","Enem","Holm","Vitik"],"homeModule":"4-2-3-1","awayModule":"3-4-3"},
    {"round":15,"date":"2026-12-13","time":"12:30","home":"Lazio","away":"Roma","source":"Excel","status":"UPCOMING","homeXI":[{"name":"Mandas","prob":0.95},{"name":"Floriani Mussolini","prob":0.95},{"name":"Doekhi","prob":0.55},{"name":"Provstgaard","prob":0.95},{"name":"Pedraza","prob":0.51},{"name":"Frattesi","prob":0.95},{"name":"Belahyane","prob":0.95},{"name":"Taylor K.","prob":0.95},{"name":"Isaksen","prob":0.95},{"name":"Noslin","prob":0.95},{"name":"Zaccagni","prob":0.95}],"awayXI":[{"name":"Svilar","prob":0.95},{"name":"Balerdi","prob":0.95},{"name":"Ndicka","prob":0.95},{"name":"Hermoso","prob":0.95},{"name":"Molina N.","prob":0.95},{"name":"Konè M.","prob":0.95},{"name":"Cristante","prob":0.95},{"name":"Lulli","prob":0.95},{"name":"Soulè","prob":0.95},{"name":"Pisilli","prob":0.5},{"name":"Malen","prob":0.95}],"homeOut":["Sutalo J.","Marusic","Dele-Bashiru"],"awayOut":["Pellegrini Lo.","Rensch","Vasquez D.","Wesley","Mancini"],"homeModule":"4-3-3","awayModule":"3-4-2-1"},
    {"round":15,"date":"2026-12-13","time":"15:00","home":"Inter","away":"Torino","source":"Excel","status":"UPCOMING","homeXI":[{"name":"Martinez Jo.","prob":0.95},{"name":"Akanji","prob":0.95},{"name":"Stones","prob":0.51},{"name":"Bisseck","prob":0.95},{"name":"Spence","prob":0.51},{"name":"Barella","prob":0.95},{"name":"Sucic P.","prob":0.95},{"name":"Mkhitaryan","prob":0.51},{"name":"Dimarco","prob":0.95},{"name":"Esposito F.P.","prob":0.95},{"name":"Martinez L.","prob":0.95}],"awayXI":[{"name":"Perri","prob":0.95},{"name":"Patterson","prob":0.51},{"name":"Coco","prob":0.95},{"name":"Comuzzo","prob":0.95},{"name":"Fortini","prob":0.95},{"name":"Casadei","prob":0.6},{"name":"Mandragora","prob":0.95},{"name":"Gineitis","prob":0.95},{"name":"Vlasic","prob":0.95},{"name":"Adams C.","prob":0.95},{"name":"Simeone","prob":0.95}],"homeOut":["Bastoni","Calhanoglu","Carlos Augusto"],"awayOut":["Rodriguez R.","Cacciamani","Belghali"],"homeModule":"3-5-2","awayModule":"4-3-1-2"},
    {"round":15,"date":"2026-12-13","time":"18:00","home":"Parma","away":"Fiorentina","source":"Excel","status":"UPCOMING","homeXI":[{"name":"Daffara","prob":0.95},{"name":"Diego Carlos","prob":0.95},{"name":"Troilo","prob":0.95},{"name":"Ndiaye","prob":0.95},{"name":"Delprato","prob":0.95},{"name":"Keita M.","prob":0.95},{"name":"Nicolussi Caviglia","prob":0.55},{"name":"Ordonez C.","prob":0.51},{"name":"Valeri","prob":0.95},{"name":"Lontani","prob":0.55},{"name":"Elphege","prob":0.55}],"awayXI":[{"name":"De Gea","prob":0.95},{"name":"Jimenez A.","prob":0.95},{"name":"Dragusin","prob":0.95},{"name":"Ranieri L.","prob":0.55},{"name":"Joao Mario","prob":0.55},{"name":"Ndour","prob":0.95},{"name":"Oulai","prob":0.95},{"name":"Brescianini","prob":0.95},{"name":"Mastantuono","prob":0.95},{"name":"Pellegrino M.","prob":0.95},{"name":"Goncalves P.","prob":0.51}],"homeOut":["Valenti","De Martis","Britschgi","Fabbian"],"awayOut":["Parisi","Pongracic","Valdepenas"],"homeModule":"3-5-2","awayModule":"4-3-3"},
    {"round":15,"date":"2026-12-13","time":"20:45","home":"Napoli","away":"Milan","source":"Excel","status":"UPCOMING","homeXI":[{"name":"Milinkovic-Savic V.","prob":0.95},{"name":"Di Lorenzo","prob":0.95},{"name":"Beukema","prob":0.95},{"name":"Rrahmani","prob":0.95},{"name":"Politano","prob":0.51},{"name":"De Bruyne","prob":0.95},{"name":"Gilmour","prob":0.95},{"name":"Mctominay","prob":0.95},{"name":"Olivera","prob":0.51},{"name":"Lang","prob":0.95},{"name":"Hojlund","prob":0.95}],"awayXI":[{"name":"Maignan","prob":0.95},{"name":"Tomori","prob":0.95},{"name":"De Winter","prob":0.95},{"name":"Pavlovic","prob":0.95},{"name":"Diawara S.","prob":0.51},{"name":"Musah","prob":0.95},{"name":"Modric","prob":0.95},{"name":"Moreira","prob":0.95},{"name":"Pulisic","prob":0.95},{"name":"Cissè A.","prob":0.51},{"name":"Ramos G.","prob":0.95}],"homeOut":["Buongiorno","Vergara","Meret","Neres"],"awayOut":["Loftus-Cheek","Saelemaekers","Terracciano","Gabbia","Chukwueze","Gila","Rabiot"],"homeModule":"3-5-2","awayModule":"4-2-3-1"},
    {"round":15,"date":"2026-12-14","time":"18:30","home":"Atalanta","away":"Genoa","source":"Excel","status":"UPCOMING","homeXI":[{"name":"Sportiello","prob":0.95},{"name":"Bellanova","prob":0.95},{"name":"Scalvini","prob":0.95},{"name":"Kristensen T.","prob":0.95},{"name":"Zappacosta","prob":0.95},{"name":"Ederson D.S.","prob":0.95},{"name":"Kessiè","prob":0.51},{"name":"Elmas","prob":0.95},{"name":"De Ketelaere","prob":0.95},{"name":"Rowe","prob":0.51},{"name":"Krstovic","prob":0.95}],"awayXI":[{"name":"Bijlow","prob":0.95},{"name":"Ehizibue","prob":0.95},{"name":"Marcandalli","prob":0.95},{"name":"Vasquez","prob":0.95},{"name":"Ellertsson","prob":0.95},{"name":"Sow","prob":0.55},{"name":"Frendrup","prob":0.95},{"name":"Mitaj","prob":0.51},{"name":"Messias","prob":0.55},{"name":"Traorè Hj.","prob":0.95},{"name":"Osmajic","prob":0.95}],"homeOut":["Carnesecchi","Hien","Raspadori","Pompei"],"awayOut":["Colombo","Ostigard","Otoa"],"homeModule":"4-2-3-1","awayModule":"3-4-2-1"},
    {"round":15,"date":"2026-12-14","time":"20:45","home":"Juventus","away":"Monza","source":"Excel","status":"UPCOMING","homeXI":[{"name":"Vicario","prob":0.95},{"name":"Kalulu","prob":0.95},{"name":"Bremer","prob":0.95},{"name":"Kelly L.","prob":0.51},{"name":"Celik","prob":0.95},{"name":"Koopmeiners","prob":0.95},{"name":"Mckennie","prob":0.95},{"name":"Cambiaso","prob":0.95},{"name":"Alajbegovic","prob":0.6},{"name":"Conceicao","prob":0.6},{"name":"Woltemade","prob":0.95}],"awayXI":[{"name":"Thiam","prob":0.55},{"name":"Kouadio","prob":0.95},{"name":"Ziolkowski","prob":0.95},{"name":"Carboni A.","prob":0.95},{"name":"Tourè I.","prob":0.95},{"name":"Pessina","prob":0.95},{"name":"Colombo L.","prob":0.95},{"name":"Mangas","prob":0.95},{"name":"Mota","prob":0.95},{"name":"Robinson J.","prob":0.95},{"name":"Varela G.","prob":0.51}],"homeOut":["Thuram K.","Milik","Locatelli","Grabara","Yildiz","Kolo Muani","Cabal","Pinsoglio"],"awayOut":["Ngonge","Ciurria","Forson O.","Antov","Birindelli","Lucchesi"],"homeModule":"3-4-2-1","awayModule":"3-4-2-1"}
  ];
  const predictions = [
    {"round":15,"home":"Udinese","away":"Frosinone","oneXtwo":"2","oneXtwoConf":0.6509185083501008,"band":"C","poisson":"2","poissonConf":0.6371902932335102,"poissonBand":"C","doubleChance":"X2","doubleChanceConf":0.8082177419605189,"doubleChanceBand":"C","doubleChancePoisson":"X2","doubleChancePoissonConf":0.8076664930170843,"doubleChancePoissonBand":"C","btts":"Gol","bttsConf":0.6714566348245422,"bttsBand":"Possible Bet","uo25":"Over 2,5","uo25Conf":0.733630417917728,"uo25Band":"Possible Bet","uo15":"Over 1,5","uo15Conf":0.8982728704977357,"uo35":"Over 3,5","uo35Conf":0.5089867636265383,"scoreHome":1,"scoreAway":2,"scoreConf":0.0916524685555102,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.7323194593381537,"scoreHomeYNBand":"NoBet","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.9250022516561339,"scoreAwayYNBand":"A","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.6616110529391241,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.7221575215491627,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.8194951785984292,"xgHome":1.2842946515869234,"xgAway":2.4749999412793375,"bandSample":7,"bandRate":0.42857142857142855,"poissonBandSample":9,"poissonBandRate":0.4444444444444444,"bttsBandSample":40,"bttsBandRate":0.55,"uo25BandSample":40,"uo25BandRate":0.575,"doubleChanceBandSample":7,"doubleChanceBandRate":0.7142857142857143,"doubleChancePoissonBandSample":7,"doubleChancePoissonBandRate":0.7142857142857143,"scoreHomeYNBandSample":27,"scoreHomeYNBandRate":0.7037037037037037,"scoreAwayYNBandSample":12,"scoreAwayYNBandRate":0.6666666666666666},
    {"round":15,"home":"Cagliari","away":"Venezia","oneXtwo":"1","oneXtwoConf":0.5344241102231708,"band":"NoBet","poisson":"1","poissonConf":0.4813798325509295,"poissonBand":"NoBet","doubleChance":"1X","doubleChanceConf":0.6211491578443137,"doubleChanceBand":"NoBet","doubleChancePoisson":"1X","doubleChancePoissonConf":0.6646574707329169,"doubleChancePoissonBand":"NoBet","btts":"No gol","bttsConf":0.6102763103915476,"bttsBand":"NoBet","uo25":"Under 2,5","uo25Conf":0.675112131730181,"uo25Band":"Possible Bet","uo15":"Over 1,5","uo15Conf":0.595306080910803,"uo35":"Under 3,5","uo35Conf":0.8609530608501661,"scoreHome":1,"scoreAway":0,"scoreConf":0.15132431518124598,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.7107020849836904,"scoreHomeYNBand":"NoBet","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.5669172871684877,"scoreAwayYNBand":"NoBet","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.8295036405070811,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.7032309539472434,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.5648656881847096,"xgHome":1.1893129650121261,"xgAway":0.8723927977581512,"bandSample":40,"bandRate":0.5,"poissonBandSample":36,"poissonBandRate":0.5277777777777778,"bttsBandSample":30,"bttsBandRate":0.5,"uo25BandSample":40,"uo25BandRate":0.575,"doubleChanceBandSample":37,"doubleChanceBandRate":0.7567567567567568,"doubleChancePoissonBandSample":35,"doubleChancePoissonBandRate":0.7714285714285715,"scoreHomeYNBandSample":27,"scoreHomeYNBandRate":0.7037037037037037,"scoreAwayYNBandSample":26,"scoreAwayYNBandRate":0.46153846153846156},
    {"round":15,"home":"Lecce","away":"Sassuolo","oneXtwo":"1","oneXtwoConf":0.686697935213205,"band":"B","poisson":"1","poissonConf":0.6268345441329454,"poissonBand":"C","doubleChance":"1X","doubleChanceConf":0.7718333314293161,"doubleChanceBand":"NoBet","doubleChancePoisson":"1X","doubleChancePoissonConf":0.7685649457636428,"doubleChancePoissonBand":"NoBet","btts":"Gol","bttsConf":0.60628221474812,"bttsBand":"NoBet","uo25":"Over 2,5","uo25Conf":0.5975615222311499,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.8309363237496592,"uo35":"Under 3,5","uo35Conf":0.6257642524351292,"scoreHome":1,"scoreAway":1,"scoreConf":0.10027911887417544,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.8683851123781656,"scoreHomeYNBand":"C","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.7046738035043416,"scoreAwayYNBand":"NoBet","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.7578645346358452,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.8197484628080469,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.6972792884773269,"xgHome":1.954446886971516,"xgAway":1.1862831647348442,"bandSample":6,"bandRate":0.6666666666666666,"poissonBandSample":9,"poissonBandRate":0.4444444444444444,"bttsBandSample":30,"bttsBandRate":0.5,"uo25BandSample":30,"uo25BandRate":0.4666666666666667,"doubleChanceBandSample":37,"doubleChanceBandRate":0.7567567567567568,"doubleChancePoissonBandSample":35,"doubleChancePoissonBandRate":0.7714285714285715,"scoreHomeYNBandSample":21,"scoreHomeYNBandRate":0.8095238095238095,"scoreAwayYNBandSample":26,"scoreAwayYNBandRate":0.46153846153846156},
    {"round":15,"home":"Como","away":"Bologna","oneXtwo":"1","oneXtwoConf":0.5222058520079647,"band":"NoBet","poisson":"1","poissonConf":0.49596535482291754,"poissonBand":"NoBet","doubleChance":"1X","doubleChanceConf":0.6561179452199537,"doubleChanceBand":"NoBet","doubleChancePoisson":"1X","doubleChancePoissonConf":0.6872348737065108,"doubleChancePoissonBand":"NoBet","btts":"No gol","bttsConf":0.5627546093619638,"bttsBand":"NoBet","uo25":"Under 2,5","uo25Conf":0.608682961034647,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.6563494869349055,"uo35":"Under 3,5","uo35Conf":0.8122608862459941,"scoreHome":1,"scoreAway":0,"scoreConf":0.13803613889205596,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.7629366189123968,"scoreHomeYNBand":"NoBet","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.588291076242994,"scoreAwayYNBand":"NoBet","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.8297194758568838,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.7493502067179382,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.5856985211368322,"xgHome":1.3828323807880372,"xgAway":0.9215412169089643,"bandSample":40,"bandRate":0.5,"poissonBandSample":36,"poissonBandRate":0.5277777777777778,"bttsBandSample":30,"bttsBandRate":0.5,"uo25BandSample":30,"uo25BandRate":0.4666666666666667,"doubleChanceBandSample":37,"doubleChanceBandRate":0.7567567567567568,"doubleChancePoissonBandSample":35,"doubleChancePoissonBandRate":0.7714285714285715,"scoreHomeYNBandSample":27,"scoreHomeYNBandRate":0.7037037037037037,"scoreAwayYNBandSample":26,"scoreAwayYNBandRate":0.46153846153846156},
    {"round":15,"home":"Lazio","away":"Roma","oneXtwo":"X","oneXtwoConf":0.44939352326841925,"band":"NoBet","poisson":"2","poissonConf":0.3465699177245463,"poissonBand":"NoBet","doubleChance":"1X","doubleChanceConf":0.7562866651167286,"doubleChanceBand":"NoBet","doubleChancePoisson":"X2","doubleChancePoissonConf":0.6833367871503788,"doubleChancePoissonBand":"NoBet","btts":"Gol","bttsConf":0.6635804340267105,"bttsBand":"Possible Bet","uo25":"Over 2,5","uo25Conf":0.6380229946825822,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.8555883838095812,"uo35":"Under 3,5","uo35Conf":0.5821188194940112,"scoreHome":1,"scoreAway":1,"scoreConf":0.0981022890112086,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.7892939303033095,"scoreHomeYNBand":"NoBet","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.8485323265531218,"scoreAwayYNBand":"B","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.7301752493716206,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.7701579188061788,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.8103183003160027,"xgHome":1.5117836702835676,"xgAway":1.8246263004585235,"bandSample":40,"bandRate":0.5,"poissonBandSample":36,"poissonBandRate":0.5277777777777778,"bttsBandSample":40,"bttsBandRate":0.55,"uo25BandSample":30,"uo25BandRate":0.4666666666666667,"doubleChanceBandSample":37,"doubleChanceBandRate":0.7567567567567568,"doubleChancePoissonBandSample":35,"doubleChancePoissonBandRate":0.7714285714285715,"scoreHomeYNBandSample":27,"scoreHomeYNBandRate":0.7037037037037037,"scoreAwayYNBandSample":24,"scoreAwayYNBandRate":0.75},
    {"round":15,"home":"Inter","away":"Torino","oneXtwo":"1","oneXtwoConf":0.7495587541647626,"band":"A","poisson":"1","poissonConf":0.7085093100663168,"poissonBand":"A","doubleChance":"1X","doubleChanceConf":0.9332380939978219,"doubleChanceBand":"A","doubleChancePoisson":"1X","doubleChancePoissonConf":0.8929122785746493,"doubleChancePoissonBand":"B","btts":"Gol","bttsConf":0.6283589814181015,"bttsBand":"Possible Bet","uo25":"Over 2,5","uo25Conf":0.7064303247338307,"uo25Band":"Possible Bet","uo15":"Over 1,5","uo15Conf":0.8835954492356076,"uo35":"Under 3,5","uo35Conf":0.5249249960355427,"scoreHome":2,"scoreAway":1,"scoreConf":0.09418883588612052,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.924961818240844,"scoreHomeYNBand":"B","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.6854550086061605,"scoreAwayYNBand":"NoBet","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.6887572473782174,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.8199132201998646,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.679448998406398,"xgHome":2.471511976140049,"xgAway":1.1271232663737987,"bandSample":17,"bandRate":0.8235294117647058,"poissonBandSample":17,"poissonBandRate":0.8823529411764706,"bttsBandSample":40,"bttsBandRate":0.55,"uo25BandSample":40,"uo25BandRate":0.575,"doubleChanceBandSample":8,"doubleChanceBandRate":1,"doubleChancePoissonBandSample":19,"doubleChancePoissonBandRate":0.7368421052631579,"scoreHomeYNBandSample":14,"scoreHomeYNBandRate":0.8571428571428571,"scoreAwayYNBandSample":26,"scoreAwayYNBandRate":0.46153846153846156},
    {"round":15,"home":"Parma","away":"Fiorentina","oneXtwo":"2","oneXtwoConf":0.47651134614727875,"band":"NoBet","poisson":"2","poissonConf":0.4905337090205283,"poissonBand":"NoBet","doubleChance":"X2","doubleChanceConf":0.7057295724094381,"doubleChanceBand":"NoBet","doubleChancePoisson":"X2","doubleChancePoissonConf":0.7173351340245495,"doubleChancePoissonBand":"NoBet","btts":"Gol","bttsConf":0.5638058213206908,"bttsBand":"NoBet","uo25":"Over 2,5","uo25Conf":0.5244219858576474,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.7840341338255057,"uo35":"Under 3,5","uo35Conf":0.69839254665584,"scoreHome":1,"scoreAway":1,"scoreConf":0.11375936189782067,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.6886094133174766,"scoreHomeYNBand":"NoBet","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.8270914963152103,"scoreAwayYNBand":"C","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.796112972110707,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.6825223540545722,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.7980281175820686,"xgHome":1.130826056538472,"xgAway":1.6912748461149447,"bandSample":40,"bandRate":0.5,"poissonBandSample":36,"poissonBandRate":0.5277777777777778,"bttsBandSample":30,"bttsBandRate":0.5,"uo25BandSample":30,"uo25BandRate":0.4666666666666667,"doubleChanceBandSample":37,"doubleChanceBandRate":0.7567567567567568,"doubleChancePoissonBandSample":35,"doubleChancePoissonBandRate":0.7714285714285715,"scoreHomeYNBandSample":27,"scoreHomeYNBandRate":0.7037037037037037,"scoreAwayYNBandSample":8,"scoreAwayYNBandRate":0.625},
    {"round":15,"home":"Napoli","away":"Milan","oneXtwo":"2","oneXtwoConf":0.5265987947412708,"band":"NoBet","poisson":"2","poissonConf":0.5034011538700093,"poissonBand":"NoBet","doubleChance":"X2","doubleChanceConf":0.8218907510062105,"doubleChanceBand":"C","doubleChancePoisson":"X2","doubleChancePoissonConf":0.7760612793107524,"doubleChancePoissonBand":"NoBet","btts":"Gol","bttsConf":0.5616842410858728,"bttsBand":"NoBet","uo25":"Over 2,5","uo25Conf":0.5044063575321195,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.7706169453582563,"uo35":"Under 3,5","uo35Conf":0.7169908705858524,"scoreHome":1,"scoreAway":1,"scoreConf":0.11943955467713457,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.7128800158238264,"scoreHomeYNBand":"NoBet","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.7962384392453947,"scoreAwayYNBand":"C","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.804190205344159,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.7049479843640786,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.7760245006059924,"xgHome":1.2070978834901926,"xgAway":1.5338411523288666,"bandSample":40,"bandRate":0.5,"poissonBandSample":36,"poissonBandRate":0.5277777777777778,"bttsBandSample":30,"bttsBandRate":0.5,"uo25BandSample":30,"uo25BandRate":0.4666666666666667,"doubleChanceBandSample":7,"doubleChanceBandRate":0.7142857142857143,"doubleChancePoissonBandSample":35,"doubleChancePoissonBandRate":0.7714285714285715,"scoreHomeYNBandSample":27,"scoreHomeYNBandRate":0.7037037037037037,"scoreAwayYNBandSample":8,"scoreAwayYNBandRate":0.625},
    {"round":15,"home":"Atalanta","away":"Genoa","oneXtwo":"1","oneXtwoConf":0.4489661448787356,"band":"NoBet","poisson":"1","poissonConf":0.4451832331116939,"poissonBand":"NoBet","doubleChance":"1X","doubleChanceConf":0.6698400182329536,"doubleChanceBand":"NoBet","doubleChancePoisson":"1X","doubleChancePoissonConf":0.6611735726248789,"doubleChancePoissonBand":"NoBet","btts":"Gol","bttsConf":0.6597037482439783,"bttsBand":"Possible Bet","uo25":"Over 2,5","uo25Conf":0.6282749326731568,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.8501006208432481,"uo35":"Under 3,5","uo35Conf":0.592856669728065,"scoreHome":1,"scoreAway":1,"scoreConf":0.10058297228428789,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.8327325477024852,"scoreHomeYNBand":"C","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.7997334944783717,"scoreAwayYNBand":"C","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.7373788904454849,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.8011870972753935,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.7782372407701298,"xgHome":1.7297668450542318,"xgAway":1.5591022633797325,"bandSample":40,"bandRate":0.5,"poissonBandSample":36,"poissonBandRate":0.5277777777777778,"bttsBandSample":40,"bttsBandRate":0.55,"uo25BandSample":30,"uo25BandRate":0.4666666666666667,"doubleChanceBandSample":37,"doubleChanceBandRate":0.7567567567567568,"doubleChancePoissonBandSample":35,"doubleChancePoissonBandRate":0.7714285714285715,"scoreHomeYNBandSample":21,"scoreHomeYNBandRate":0.8095238095238095,"scoreAwayYNBandSample":8,"scoreAwayYNBandRate":0.625},
    {"round":15,"home":"Juventus","away":"Monza","oneXtwo":"1","oneXtwoConf":0.7482015324112203,"band":"A","poisson":"1","poissonConf":0.6845109366352526,"poissonBand":"B","doubleChance":"1X","doubleChanceConf":0.8238967443295334,"doubleChanceBand":"C","doubleChancePoisson":"1X","doubleChancePoissonConf":0.8150671490982209,"doubleChancePoissonBand":"C","btts":"Gol","bttsConf":0.6123234900122495,"bttsBand":"NoBet","uo25":"Over 2,5","uo25Conf":0.6539479995114578,"uo25Band":"Possible Bet","uo15":"Over 1,5","uo15Conf":0.8533613593340056,"uo35":"Under 3,5","uo35Conf":0.5861875501418881,"scoreHome":2,"scoreAway":1,"scoreConf":0.09796150635530732,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.8968434056682785,"scoreHomeYNBand":"B","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.6890467046034531,"scoreAwayYNBand":"NoBet","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.7328920686064962,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.8264087902113514,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.6828206806153334,"xgHome":2.180785733864512,"xgAway":1.137095002589745,"bandSample":17,"bandRate":0.8235294117647058,"poissonBandSample":8,"poissonBandRate":0.375,"bttsBandSample":30,"bttsBandRate":0.5,"uo25BandSample":40,"uo25BandRate":0.575,"doubleChanceBandSample":7,"doubleChanceBandRate":0.7142857142857143,"doubleChancePoissonBandSample":7,"doubleChancePoissonBandRate":0.7142857142857143,"scoreHomeYNBandSample":14,"scoreHomeYNBandRate":0.8571428571428571,"scoreAwayYNBandSample":26,"scoreAwayYNBandRate":0.46153846153846156}
  ];
  const homeGames = games.filter(game => game.venue === 'Casa');
  const played = data.calendar.filter(fixture => fixture.round === 14);
  const upcoming = data.calendar.filter(fixture => fixture.round === 15);
  const sameMatch = (fixture, match) => fixture.home === match.home && fixture.away === match.away;

  if (played.length !== 10 || upcoming.length !== 10 ||
      !played.every(f => homeGames.some(g => g.team === f.home && g.opponent === f.away)) ||
      !upcoming.every(f => lineups.some(l => sameMatch(f, l)) && predictions.some(p => sameMatch(f, p)))) {
    throw new Error('Dati Excel G15 incompatibili con il calendario.');
  }

  for (const fixture of played) {
    fixture.status = 'FINISHED';
  }
  for (const fixture of upcoming) {
    const lineup = lineups.find(l => sameMatch(fixture, l));
    Object.assign(fixture, {date: lineup.date, time: lineup.time, status: lineup.status});
  }
  data.lastRound = 14;
  data.meta = standings;
  data.games = data.games.filter(g => g.round !== 14).concat(games);
  for (const game of data.games) {
    game.oppLevel = standings[game.opponent].level;
  }
  data.lineups = data.lineups.filter(l => l.round !== 15).concat(lineups);
  data.predictions = predictions.concat(data.predictions.filter(p => p.round !== 15));
  data.predictionRounds = [15, ...data.predictionRounds.filter(round => round !== 15)];
  data.betaSnapshot = {
    source: 'PronosticiRibo15.xlsx • Dropbox', generated: '2026-12-11',
    lastResultsRound: 14, predictionRound: 15, predictionsFrozen: true
  };
})();
