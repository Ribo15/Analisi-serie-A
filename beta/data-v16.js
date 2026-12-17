/* PronosticiRibo15.xlsx, Dropbox /Prono, 17 dicembre 2026.
 * Risultati lega G15, classifica e pronostici congelati G16.
 */
(() => {
  'use strict';
  const data = window.SERIE_A_DATA;
  const standings = {
    "Lazio": {
      "position": 1,
      "played": 15,
      "points": 39,
      "level": 3
    },
    "Inter": {
      "position": 2,
      "played": 15,
      "points": 34,
      "level": 3
    },
    "Milan": {
      "position": 3,
      "played": 15,
      "points": 34,
      "level": 3
    },
    "Roma": {
      "position": 4,
      "played": 15,
      "points": 33,
      "level": 3
    },
    "Como": {
      "position": 5,
      "played": 15,
      "points": 32,
      "level": 3
    },
    "Frosinone": {
      "position": 6,
      "played": 15,
      "points": 27,
      "level": 3
    },
    "Juventus": {
      "position": 7,
      "played": 15,
      "points": 24,
      "level": 2
    },
    "Bologna": {
      "position": 8,
      "played": 15,
      "points": 22,
      "level": 2
    },
    "Atalanta": {
      "position": 9,
      "played": 15,
      "points": 22,
      "level": 2
    },
    "Napoli": {
      "position": 10,
      "played": 15,
      "points": 20,
      "level": 2
    },
    "Genoa": {
      "position": 11,
      "played": 15,
      "points": 17,
      "level": 2
    },
    "Cagliari": {
      "position": 12,
      "played": 15,
      "points": 17,
      "level": 2
    },
    "Torino": {
      "position": 13,
      "played": 15,
      "points": 16,
      "level": 2
    },
    "Monza": {
      "position": 14,
      "played": 15,
      "points": 16,
      "level": 2
    },
    "Lecce": {
      "position": 15,
      "played": 15,
      "points": 13,
      "level": 1
    },
    "Fiorentina": {
      "position": 16,
      "played": 15,
      "points": 12,
      "level": 1
    },
    "Sassuolo": {
      "position": 17,
      "played": 15,
      "points": 12,
      "level": 1
    },
    "Parma": {
      "position": 18,
      "played": 15,
      "points": 11,
      "level": 1
    },
    "Venezia": {
      "position": 19,
      "played": 15,
      "points": 11,
      "level": 1
    },
    "Udinese": {
      "position": 20,
      "played": 15,
      "points": 9,
      "level": 1
    }
  };
  const games = [
    {"round":15,"date":"2026-12-11","team":"Udinese","opponent":"Frosinone","venue":"Casa","gf":2,"ga":3,"shots":18,"shotsAgainst":17,"sot":5,"sotAgainst":10,"possession":0.54,"yellow":2,"oppYellow":5,"red":0,"oppRed":0,"corners":6,"cornersAgainst":6,"win":0,"draw":0,"loss":1,"oppLevel":3},
    {"round":15,"date":"2026-12-11","team":"Frosinone","opponent":"Udinese","venue":"Trasferta","gf":3,"ga":2,"shots":17,"shotsAgainst":18,"sot":10,"sotAgainst":5,"possession":0.46,"yellow":5,"oppYellow":2,"red":0,"oppRed":0,"corners":6,"cornersAgainst":6,"win":1,"draw":0,"loss":0,"oppLevel":1},
    {"round":15,"date":"2026-12-12","team":"Cagliari","opponent":"Venezia","venue":"Casa","gf":0,"ga":0,"shots":15,"shotsAgainst":9,"sot":3,"sotAgainst":2,"possession":0.54,"yellow":1,"oppYellow":2,"red":0,"oppRed":0,"corners":6,"cornersAgainst":6,"win":0,"draw":1,"loss":0,"oppLevel":1},
    {"round":15,"date":"2026-12-12","team":"Venezia","opponent":"Cagliari","venue":"Trasferta","gf":0,"ga":0,"shots":9,"shotsAgainst":15,"sot":2,"sotAgainst":3,"possession":0.46,"yellow":2,"oppYellow":1,"red":0,"oppRed":0,"corners":6,"cornersAgainst":6,"win":0,"draw":1,"loss":0,"oppLevel":2},
    {"round":15,"date":"2026-12-12","team":"Como","opponent":"Bologna","venue":"Casa","gf":2,"ga":1,"shots":15,"shotsAgainst":11,"sot":5,"sotAgainst":3,"possession":0.67,"yellow":1,"oppYellow":3,"red":0,"oppRed":0,"corners":7,"cornersAgainst":3,"win":1,"draw":0,"loss":0,"oppLevel":2},
    {"round":15,"date":"2026-12-12","team":"Bologna","opponent":"Como","venue":"Trasferta","gf":1,"ga":2,"shots":11,"shotsAgainst":15,"sot":3,"sotAgainst":5,"possession":0.33,"yellow":3,"oppYellow":1,"red":0,"oppRed":0,"corners":3,"cornersAgainst":7,"win":0,"draw":0,"loss":1,"oppLevel":3},
    {"round":15,"date":"2026-12-12","team":"Lecce","opponent":"Sassuolo","venue":"Casa","gf":0,"ga":1,"shots":15,"shotsAgainst":10,"sot":3,"sotAgainst":2,"possession":0.43,"yellow":3,"oppYellow":3,"red":0,"oppRed":0,"corners":5,"cornersAgainst":4,"win":0,"draw":0,"loss":1,"oppLevel":1},
    {"round":15,"date":"2026-12-12","team":"Sassuolo","opponent":"Lecce","venue":"Trasferta","gf":1,"ga":0,"shots":10,"shotsAgainst":15,"sot":2,"sotAgainst":3,"possession":0.57,"yellow":3,"oppYellow":3,"red":0,"oppRed":0,"corners":4,"cornersAgainst":5,"win":1,"draw":0,"loss":0,"oppLevel":1},
    {"round":15,"date":"2026-12-13","team":"Inter","opponent":"Torino","venue":"Casa","gf":3,"ga":3,"shots":23,"shotsAgainst":12,"sot":7,"sotAgainst":5,"possession":0.66,"yellow":1,"oppYellow":0,"red":0,"oppRed":1,"corners":9,"cornersAgainst":6,"win":0,"draw":1,"loss":0,"oppLevel":2},
    {"round":15,"date":"2026-12-13","team":"Torino","opponent":"Inter","venue":"Trasferta","gf":3,"ga":3,"shots":12,"shotsAgainst":23,"sot":5,"sotAgainst":7,"possession":0.34,"yellow":0,"oppYellow":1,"red":1,"oppRed":0,"corners":6,"cornersAgainst":9,"win":0,"draw":1,"loss":0,"oppLevel":3},
    {"round":15,"date":"2026-12-13","team":"Lazio","opponent":"Roma","venue":"Casa","gf":2,"ga":1,"shots":7,"shotsAgainst":18,"sot":3,"sotAgainst":2,"possession":0.46,"yellow":4,"oppYellow":6,"red":0,"oppRed":0,"corners":2,"cornersAgainst":13,"win":1,"draw":0,"loss":0,"oppLevel":3},
    {"round":15,"date":"2026-12-13","team":"Roma","opponent":"Lazio","venue":"Trasferta","gf":1,"ga":2,"shots":18,"shotsAgainst":7,"sot":2,"sotAgainst":3,"possession":0.54,"yellow":6,"oppYellow":4,"red":0,"oppRed":0,"corners":13,"cornersAgainst":2,"win":0,"draw":0,"loss":1,"oppLevel":3},
    {"round":15,"date":"2026-12-13","team":"Napoli","opponent":"Milan","venue":"Casa","gf":1,"ga":1,"shots":13,"shotsAgainst":13,"sot":9,"sotAgainst":7,"possession":0.51,"yellow":1,"oppYellow":2,"red":0,"oppRed":0,"corners":3,"cornersAgainst":5,"win":0,"draw":1,"loss":0,"oppLevel":3},
    {"round":15,"date":"2026-12-13","team":"Milan","opponent":"Napoli","venue":"Trasferta","gf":1,"ga":1,"shots":13,"shotsAgainst":13,"sot":7,"sotAgainst":9,"possession":0.49,"yellow":2,"oppYellow":1,"red":0,"oppRed":0,"corners":5,"cornersAgainst":3,"win":0,"draw":1,"loss":0,"oppLevel":2},
    {"round":15,"date":"2026-12-13","team":"Parma","opponent":"Fiorentina","venue":"Casa","gf":1,"ga":0,"shots":12,"shotsAgainst":21,"sot":2,"sotAgainst":3,"possession":0.43,"yellow":5,"oppYellow":2,"red":0,"oppRed":0,"corners":4,"cornersAgainst":3,"win":1,"draw":0,"loss":0,"oppLevel":1},
    {"round":15,"date":"2026-12-13","team":"Fiorentina","opponent":"Parma","venue":"Trasferta","gf":0,"ga":1,"shots":21,"shotsAgainst":12,"sot":3,"sotAgainst":2,"possession":0.57,"yellow":2,"oppYellow":5,"red":0,"oppRed":0,"corners":3,"cornersAgainst":4,"win":0,"draw":0,"loss":1,"oppLevel":1},
    {"round":15,"date":"2026-12-14","team":"Atalanta","opponent":"Genoa","venue":"Casa","gf":3,"ga":0,"shots":18,"shotsAgainst":11,"sot":7,"sotAgainst":3,"possession":0.5,"yellow":1,"oppYellow":1,"red":0,"oppRed":0,"corners":5,"cornersAgainst":3,"win":1,"draw":0,"loss":0,"oppLevel":2},
    {"round":15,"date":"2026-12-14","team":"Genoa","opponent":"Atalanta","venue":"Trasferta","gf":0,"ga":3,"shots":11,"shotsAgainst":18,"sot":3,"sotAgainst":7,"possession":0.5,"yellow":1,"oppYellow":1,"red":0,"oppRed":0,"corners":3,"cornersAgainst":5,"win":0,"draw":0,"loss":1,"oppLevel":2},
    {"round":15,"date":"2026-12-14","team":"Juventus","opponent":"Monza","venue":"Casa","gf":1,"ga":2,"shots":13,"shotsAgainst":5,"sot":3,"sotAgainst":2,"possession":0.54,"yellow":1,"oppYellow":2,"red":0,"oppRed":0,"corners":3,"cornersAgainst":2,"win":0,"draw":0,"loss":1,"oppLevel":2},
    {"round":15,"date":"2026-12-14","team":"Monza","opponent":"Juventus","venue":"Trasferta","gf":2,"ga":1,"shots":5,"shotsAgainst":13,"sot":2,"sotAgainst":3,"possession":0.46,"yellow":2,"oppYellow":1,"red":0,"oppRed":0,"corners":2,"cornersAgainst":3,"win":1,"draw":0,"loss":0,"oppLevel":2}
  ];
  // Orari iniziali da SOS Fanta, disponibili anche al primo avvio.
  const schedule = [
    [
      "Frosinone",
      "Lazio",
      "2026-12-18",
      "18:30"
    ],
    [
      "Lecce",
      "Inter",
      "2026-12-18",
      "20:45"
    ],
    [
      "Sassuolo",
      "Parma",
      "2026-12-19",
      "15:00"
    ],
    [
      "Milan",
      "Como",
      "2026-12-19",
      "18:00"
    ],
    [
      "Roma",
      "Juventus",
      "2026-12-19",
      "20:45"
    ],
    [
      "Fiorentina",
      "Bologna",
      "2026-12-20",
      "12:30"
    ],
    [
      "Torino",
      "Cagliari",
      "2026-12-20",
      "15:00"
    ],
    [
      "Venezia",
      "Monza",
      "2026-12-20",
      "15:00"
    ],
    [
      "Genoa",
      "Udinese",
      "2026-12-20",
      "18:00"
    ],
    [
      "Atalanta",
      "Napoli",
      "2026-12-20",
      "20:45"
    ]
  ];
  const predictions = [
    {"round":16,"home":"Frosinone","away":"Lazio","oneXtwo":"2","oneXtwoConf":0.45375301752953245,"band":"NoBet","poisson":"2","poissonConf":0.4587256753678102,"poissonBand":"NoBet","doubleChance":"X2","doubleChanceConf":0.7307880140400909,"doubleChanceBand":"NoBet","doubleChancePoisson":"X2","doubleChancePoissonConf":0.7136205649207672,"doubleChancePoissonBand":"NoBet","btts":"Gol","bttsConf":0.7485195924836318,"bttsBand":"Possible Bet","uo25":"Over 2,5","uo25Conf":0.7699393469719878,"uo25Band":"Possible Bet","uo15":"Over 1,5","uo15Conf":0.9164732144048248,"uo35":"Over 3,5","uo35Conf":0.5584463640056094,"scoreHome":1,"scoreAway":2,"scoreConf":0.08060165433105397,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.8377702460816112,"scoreHomeYNBand":"C","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.9004916837675329,"scoreAwayYNBand":"A","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.6186026223911144,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.803475339970052,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.8247523521041373,"xgHome":1.7702528865388139,"xgAway":2.2296275954879587,"bandSample":46,"bandRate":0.4782608695652174,"poissonBandSample":42,"poissonBandRate":0.5,"bttsBandSample":44,"bttsBandRate":0.5681818181818182,"uo25BandSample":44,"uo25BandRate":0.6136363636363636,"doubleChanceBandSample":43,"doubleChanceBandRate":0.7441860465116279,"doubleChancePoissonBandSample":42,"doubleChancePoissonBandRate":0.7380952380952381,"scoreHomeYNBandSample":23,"scoreHomeYNBandRate":0.782608695652174,"scoreAwayYNBandSample":13,"scoreAwayYNBandRate":0.6923076923076923},
    {"round":16,"home":"Lecce","away":"Inter","oneXtwo":"2","oneXtwoConf":0.7665015822620452,"band":"A","poisson":"2","poissonConf":0.7461731248403166,"poissonBand":"A","doubleChance":"X2","doubleChanceConf":0.9280284469591266,"doubleChanceBand":"A","doubleChancePoisson":"X2","doubleChancePoissonConf":0.9068067753840247,"doubleChancePoissonBand":"A","btts":"Gol","bttsConf":0.6152249039775656,"bttsBand":"Possible Bet","uo25":"Over 2,5","uo25Conf":0.7424433372591144,"uo25Band":"Possible Bet","uo15":"Over 1,5","uo15Conf":0.9027658411396605,"uo35":"Over 3,5","uo35Conf":0.5208844610593999,"scoreHome":1,"scoreAway":2,"scoreConf":0.08824086397290855,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.6555414287930655,"scoreHomeYNBand":"NoBet","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.946483830194872,"scoreAwayYNBand":"A","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.651603996844445,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.6512224529127874,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.7980095784749894,"xgHome":1.0404868127048685,"xgAway":2.775147894891705,"bandSample":19,"bandRate":0.7368421052631579,"poissonBandSample":18,"poissonBandRate":0.8333333333333334,"bttsBandSample":44,"bttsBandRate":0.5681818181818182,"uo25BandSample":44,"uo25BandRate":0.6136363636363636,"doubleChanceBandSample":9,"doubleChanceBandRate":1,"doubleChancePoissonBandSample":9,"doubleChancePoissonBandRate":1,"scoreHomeYNBandSample":33,"scoreHomeYNBandRate":0.7272727272727273,"scoreAwayYNBandSample":13,"scoreAwayYNBandRate":0.6923076923076923},
    {"round":16,"home":"Sassuolo","away":"Parma","oneXtwo":"2","oneXtwoConf":0.439087765725199,"band":"NoBet","poisson":"2","poissonConf":0.4180849151176436,"poissonBand":"NoBet","doubleChance":"X2","doubleChanceConf":0.6324683705320093,"doubleChanceBand":"NoBet","doubleChancePoisson":"X2","doubleChancePoissonConf":0.6303528768414202,"doubleChancePoissonBand":"NoBet","btts":"Gol","bttsConf":0.5317518775477261,"bttsBand":"NoBet","uo25":"Under 2,5","uo25Conf":0.5439249516002139,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.7353652707117196,"uo35":"Under 3,5","uo35Conf":0.7596818615189949,"scoreHome":1,"scoreAway":1,"scoreConf":0.12694464157596777,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.7307043967428936,"scoreHomeYNBand":"NoBet","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.7356056521981151,"scoreAwayYNBand":"NoBet","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.8190528755655079,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.7211090662847459,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.7254712252515823,"xgHome":1.265883430598007,"xgAway":1.2834172033903088,"bandSample":46,"bandRate":0.4782608695652174,"poissonBandSample":42,"poissonBandRate":0.5,"bttsBandSample":36,"bttsBandRate":0.5,"uo25BandSample":36,"uo25BandRate":0.4444444444444444,"doubleChanceBandSample":43,"doubleChanceBandRate":0.7441860465116279,"doubleChancePoissonBandSample":42,"doubleChancePoissonBandRate":0.7380952380952381,"scoreHomeYNBandSample":33,"scoreHomeYNBandRate":0.7272727272727273,"scoreAwayYNBandSample":31,"scoreAwayYNBandRate":0.5161290322580645},
    {"round":16,"home":"Milan","away":"Como","oneXtwo":"1","oneXtwoConf":0.57005019153212,"band":"NoBet","poisson":"1","poissonConf":0.5529981295098934,"poissonBand":"NoBet","doubleChance":"1X","doubleChanceConf":0.7428418717950229,"doubleChanceBand":"NoBet","doubleChancePoisson":"1X","doubleChancePoissonConf":0.7445116613324075,"doubleChancePoissonBand":"NoBet","btts":"Gol","bttsConf":0.5643221020002048,"bttsBand":"NoBet","uo25":"Over 2,5","uo25Conf":0.5307716898084768,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.7882030192268599,"uo35":"Under 3,5","uo35Conf":0.6923817494445599,"scoreHome":1,"scoreAway":1,"scoreConf":0.11193922552892546,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.8347066341795252,"scoreHomeYNBand":"C","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.68286318963045,"scoreAwayYNBand":"NoBet","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.793334201846711,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.8028466986757313,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.6771439287171883,"xgHome":1.7345064257498835,"xgAway":1.1137338465426916,"bandSample":46,"bandRate":0.4782608695652174,"poissonBandSample":42,"poissonBandRate":0.5,"bttsBandSample":36,"bttsBandRate":0.5,"uo25BandSample":36,"uo25BandRate":0.4444444444444444,"doubleChanceBandSample":43,"doubleChanceBandRate":0.7441860465116279,"doubleChancePoissonBandSample":42,"doubleChancePoissonBandRate":0.7380952380952381,"scoreHomeYNBandSample":23,"scoreHomeYNBandRate":0.782608695652174,"scoreAwayYNBandSample":31,"scoreAwayYNBandRate":0.5161290322580645},
    {"round":16,"home":"Roma","away":"Juventus","oneXtwo":"1","oneXtwoConf":0.603368108556111,"band":"NoBet","poisson":"1","poissonConf":0.6081063851421566,"poissonBand":"C","doubleChance":"1X","doubleChanceConf":0.7850265613567772,"doubleChanceBand":"NoBet","doubleChancePoisson":"1X","doubleChancePoissonConf":0.7981538364406082,"doubleChancePoissonBand":"C","btts":"Gol","bttsConf":0.5495219371893543,"bttsBand":"NoBet","uo25":"Over 2,5","uo25Conf":0.6040972919131565,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.8348853557898893,"uo35":"Under 3,5","uo35Conf":0.6188951352846557,"scoreHome":2,"scoreAway":0,"scoreConf":0.09909759560812473,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.8961064212671016,"scoreHomeYNBand":"C","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.6213628697820166,"scoreAwayYNBand":"NoBet","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.7537089261676515,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.8264679117675361,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.617738190982358,"xgHome":2.1732834229775344,"xgAway":0.9976977409205495,"bandSample":46,"bandRate":0.4782608695652174,"poissonBandSample":11,"poissonBandRate":0.45454545454545453,"bttsBandSample":36,"bttsBandRate":0.5,"uo25BandSample":36,"uo25BandRate":0.4444444444444444,"doubleChanceBandSample":43,"doubleChanceBandRate":0.7441860465116279,"doubleChancePoissonBandSample":9,"doubleChancePoissonBandRate":0.6666666666666666,"scoreHomeYNBandSample":23,"scoreHomeYNBandRate":0.782608695652174,"scoreAwayYNBandSample":31,"scoreAwayYNBandRate":0.5161290322580645},
    {"round":16,"home":"Fiorentina","away":"Bologna","oneXtwo":"2","oneXtwoConf":0.44626800046533566,"band":"NoBet","poisson":"2","poissonConf":0.4621235488530717,"poissonBand":"NoBet","doubleChance":"X2","doubleChanceConf":0.8206021584320092,"doubleChanceBand":"C","doubleChancePoisson":"X2","doubleChancePoissonConf":0.7842408299276835,"doubleChancePoissonBand":"C","btts":"Gol","bttsConf":0.5695398240335815,"bttsBand":"NoBet","uo25":"Over 2,5","uo25Conf":0.5236821022527909,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.7837722965805967,"uo35":"Under 3,5","uo35Conf":0.6990974304359386,"scoreHome":1,"scoreAway":1,"scoreConf":0.11529676282109305,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.7034756685641035,"scoreHomeYNBand":"NoBet","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.8179656611357682,"scoreAwayYNBand":"B","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.7965080648203671,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.6963006537084496,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.7918858577642748,"xgHome":1.1774801616467447,"xgAway":1.6421469935940243,"bandSample":46,"bandRate":0.4782608695652174,"poissonBandSample":42,"poissonBandRate":0.5,"bttsBandSample":36,"bttsBandRate":0.5,"uo25BandSample":36,"uo25BandRate":0.4444444444444444,"doubleChanceBandSample":10,"doubleChanceBandRate":0.7,"doubleChancePoissonBandSample":9,"doubleChancePoissonBandRate":0.6666666666666666,"scoreHomeYNBandSample":33,"scoreHomeYNBandRate":0.7272727272727273,"scoreAwayYNBandSample":25,"scoreAwayYNBandRate":0.76},
    {"round":16,"home":"Torino","away":"Cagliari","oneXtwo":"1","oneXtwoConf":0.47513999201833057,"band":"NoBet","poisson":"1","poissonConf":0.4927183617374314,"poissonBand":"NoBet","doubleChance":"1X","doubleChanceConf":0.7459537696282313,"doubleChanceBand":"NoBet","doubleChancePoisson":"1X","doubleChancePoissonConf":0.7435074838922995,"doubleChancePoissonBand":"NoBet","btts":"Gol","bttsConf":0.5748799931455231,"bttsBand":"NoBet","uo25":"Over 2,5","uo25Conf":0.5412931613232305,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.7953863062214542,"uo35":"Under 3,5","uo35Conf":0.6823105740614069,"scoreHome":1,"scoreAway":1,"scoreConf":0.111069760956425,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.8360976248791204,"scoreHomeYNBand":"C","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.694475954739478,"scoreAwayYNBand":"NoBet","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.7886148979633362,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.8036748899143219,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.6879564652186699,"xgHome":1.7429158709632664,"xgAway":1.1500181535299063,"bandSample":46,"bandRate":0.4782608695652174,"poissonBandSample":42,"poissonBandRate":0.5,"bttsBandSample":36,"bttsBandRate":0.5,"uo25BandSample":36,"uo25BandRate":0.4444444444444444,"doubleChanceBandSample":43,"doubleChanceBandRate":0.7441860465116279,"doubleChancePoissonBandSample":42,"doubleChancePoissonBandRate":0.7380952380952381,"scoreHomeYNBandSample":23,"scoreHomeYNBandRate":0.782608695652174,"scoreAwayYNBandSample":31,"scoreAwayYNBandRate":0.5161290322580645},
    {"round":16,"home":"Venezia","away":"Monza","oneXtwo":"1","oneXtwoConf":0.4767392782079511,"band":"NoBet","poisson":"1","poissonConf":0.42014477219936835,"poissonBand":"NoBet","doubleChance":"1X","doubleChanceConf":0.6540027588003302,"doubleChanceBand":"NoBet","doubleChancePoisson":"1X","doubleChancePoissonConf":0.6269375691420427,"doubleChancePoissonBand":"NoBet","btts":"Gol","bttsConf":0.5353216689635175,"bttsBand":"NoBet","uo25":"Under 2,5","uo25Conf":0.5373560257397911,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.7402964972867001,"uo35":"Under 3,5","uo35Conf":0.7540557792513288,"scoreHome":1,"scoreAway":1,"scoreConf":0.12583999189293107,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.7157942848297975,"scoreHomeYNBand":"NoBet","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.7559429637102681,"scoreAwayYNBand":"NoBet","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.8173774429539262,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.7076585125528699,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.74320768859844,"xgHome":1.2147314234124074,"xgAway":1.3600769195590687,"bandSample":46,"bandRate":0.4782608695652174,"poissonBandSample":42,"poissonBandRate":0.5,"bttsBandSample":36,"bttsBandRate":0.5,"uo25BandSample":36,"uo25BandRate":0.4444444444444444,"doubleChanceBandSample":43,"doubleChanceBandRate":0.7441860465116279,"doubleChancePoissonBandSample":42,"doubleChancePoissonBandRate":0.7380952380952381,"scoreHomeYNBandSample":33,"scoreHomeYNBandRate":0.7272727272727273,"scoreAwayYNBandSample":31,"scoreAwayYNBandRate":0.5161290322580645},
    {"round":16,"home":"Genoa","away":"Udinese","oneXtwo":"1","oneXtwoConf":0.5332904177203536,"band":"NoBet","poisson":"1","poissonConf":0.5225489601725678,"poissonBand":"NoBet","doubleChance":"1X","doubleChanceConf":0.7367478268994552,"doubleChanceBand":"NoBet","doubleChancePoisson":"1X","doubleChancePoissonConf":0.7341790302808726,"doubleChancePoissonBand":"NoBet","btts":"Gol","bttsConf":0.5578417481938625,"bttsBand":"NoBet","uo25":"Over 2,5","uo25Conf":0.5136155154717581,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.7766455495181296,"uo35":"Under 3,5","uo35Conf":0.7084907257488164,"scoreHome":1,"scoreAway":1,"scoreConf":0.1156904551978984,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.8195917948152674,"scoreHomeYNBand":"C","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.6876300885416264,"scoreAwayYNBand":"NoBet","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.8005312002063765,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.7930263706902667,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.6816224024463123,"xgHome":1.6503783998883117,"xgAway":1.1272001853285283,"bandSample":46,"bandRate":0.4782608695652174,"poissonBandSample":42,"poissonBandRate":0.5,"bttsBandSample":36,"bttsBandRate":0.5,"uo25BandSample":36,"uo25BandRate":0.4444444444444444,"doubleChanceBandSample":43,"doubleChanceBandRate":0.7441860465116279,"doubleChancePoissonBandSample":42,"doubleChancePoissonBandRate":0.7380952380952381,"scoreHomeYNBandSample":23,"scoreHomeYNBandRate":0.782608695652174,"scoreAwayYNBandSample":31,"scoreAwayYNBandRate":0.5161290322580645},
    {"round":16,"home":"Atalanta","away":"Napoli","oneXtwo":"1","oneXtwoConf":0.37086425764142955,"band":"NoBet","poisson":"2","poissonConf":0.36400840862288436,"poissonBand":"NoBet","doubleChance":"1X","doubleChanceConf":0.6691820569412302,"doubleChanceBand":"NoBet","doubleChancePoisson":"X2","doubleChancePoissonConf":0.6385121317537891,"doubleChancePoissonBand":"NoBet","btts":"Gol","bttsConf":0.5737459807440181,"bttsBand":"NoBet","uo25":"Over 2,5","uo25Conf":0.5136007176293975,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.7772763387606145,"uo35":"Under 3,5","uo35Conf":0.7085319889074841,"scoreHome":1,"scoreAway":1,"scoreConf":0.11942007434541783,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.7399568703282715,"scoreHomeYNBand":"NoBet","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.7836350070477712,"scoreAwayYNBand":"C","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.8007665699165689,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.7292285810264834,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.7661180481312458,"xgHome":1.3020078571707756,"xgAway":1.477064062811933,"bandSample":46,"bandRate":0.4782608695652174,"poissonBandSample":42,"poissonBandRate":0.5,"bttsBandSample":36,"bttsBandRate":0.5,"uo25BandSample":36,"uo25BandRate":0.4444444444444444,"doubleChanceBandSample":43,"doubleChanceBandRate":0.7441860465116279,"doubleChancePoissonBandSample":42,"doubleChancePoissonBandRate":0.7380952380952381,"scoreHomeYNBandSample":33,"scoreHomeYNBandRate":0.7272727272727273,"scoreAwayYNBandSample":11,"scoreAwayYNBandRate":0.5454545454545454}
  ];
  const homeGames = games.filter(game => game.venue === 'Casa');
  const played = data.calendar.filter(fixture => fixture.round === 15);
  const upcoming = data.calendar.filter(fixture => fixture.round === 16);
  const sameMatch = (fixture, match) => fixture.home === match.home && fixture.away === match.away;

  if (played.length !== 10 || upcoming.length !== 10 ||
      !played.every(f => homeGames.some(g => g.team === f.home && g.opponent === f.away)) ||
      !upcoming.every(f => schedule.some(([h, a]) => h === f.home && a === f.away) && predictions.some(p => sameMatch(f, p)))) {
    throw new Error('Dati Excel G16 incompatibili con il calendario.');
  }

  for (const fixture of played) {
    fixture.status = 'FINISHED';
  }
  for (const fixture of upcoming) {
    const [, , date, time] = schedule.find(([h, a]) => h === fixture.home && a === fixture.away);
    Object.assign(fixture, {date, time, status: 'UPCOMING'});
  }
  data.lastRound = 15;
  data.meta = standings;
  data.games = data.games.filter(g => g.round !== 15).concat(games);
  for (const game of data.games) {
    game.oppLevel = standings[game.opponent].level;
  }
  data.predictions = predictions.concat(data.predictions.filter(p => p.round !== 16));
  data.predictionRounds = [16, ...data.predictionRounds.filter(round => round !== 16)];
  data.betaSnapshot = {
    source: 'PronosticiRibo15.xlsx • Dropbox', generated: '2026-12-17',
    lastResultsRound: 15, predictionRound: 16, predictionsFrozen: true
  };
})();
