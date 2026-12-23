/* PronosticiRibo15.xlsx, Dropbox /Prono, 23 dicembre 2026.
 * Risultati lega G16, classifica e pronostici congelati G17.
 */
(() => {
  'use strict';
  const data = window.SERIE_A_DATA;
  const standings = {
    "Lazio": {
      "position": 1,
      "played": 16,
      "points": 42,
      "level": 3
    },
    "Inter": {
      "position": 2,
      "played": 16,
      "points": 37,
      "level": 3
    },
    "Milan": {
      "position": 3,
      "played": 16,
      "points": 35,
      "level": 3
    },
    "Roma": {
      "position": 4,
      "played": 16,
      "points": 33,
      "level": 3
    },
    "Como": {
      "position": 5,
      "played": 16,
      "points": 33,
      "level": 3
    },
    "Juventus": {
      "position": 6,
      "played": 16,
      "points": 27,
      "level": 3
    },
    "Frosinone": {
      "position": 7,
      "played": 16,
      "points": 27,
      "level": 2
    },
    "Bologna": {
      "position": 8,
      "played": 16,
      "points": 25,
      "level": 2
    },
    "Atalanta": {
      "position": 9,
      "played": 16,
      "points": 23,
      "level": 2
    },
    "Napoli": {
      "position": 10,
      "played": 16,
      "points": 21,
      "level": 2
    },
    "Torino": {
      "position": 11,
      "played": 16,
      "points": 19,
      "level": 2
    },
    "Monza": {
      "position": 12,
      "played": 16,
      "points": 19,
      "level": 2
    },
    "Cagliari": {
      "position": 13,
      "played": 16,
      "points": 17,
      "level": 2
    },
    "Genoa": {
      "position": 14,
      "played": 16,
      "points": 17,
      "level": 2
    },
    "Sassuolo": {
      "position": 15,
      "played": 16,
      "points": 15,
      "level": 1
    },
    "Lecce": {
      "position": 16,
      "played": 16,
      "points": 13,
      "level": 1
    },
    "Fiorentina": {
      "position": 17,
      "played": 16,
      "points": 12,
      "level": 1
    },
    "Udinese": {
      "position": 18,
      "played": 16,
      "points": 12,
      "level": 1
    },
    "Venezia": {
      "position": 19,
      "played": 16,
      "points": 11,
      "level": 1
    },
    "Parma": {
      "position": 20,
      "played": 16,
      "points": 11,
      "level": 1
    }
  };
  const games = [
    {"round":16,"date":"2026-12-18","team":"Frosinone","opponent":"Lazio","venue":"Casa","gf":2,"ga":6,"shots":19,"shotsAgainst":17,"sot":8,"sotAgainst":10,"possession":0.48,"yellow":2,"oppYellow":3,"red":0,"oppRed":0,"corners":5,"cornersAgainst":4,"win":0,"draw":0,"loss":1,"oppLevel":3},
    {"round":16,"date":"2026-12-18","team":"Lazio","opponent":"Frosinone","venue":"Trasferta","gf":6,"ga":2,"shots":17,"shotsAgainst":19,"sot":10,"sotAgainst":8,"possession":0.52,"yellow":3,"oppYellow":2,"red":0,"oppRed":0,"corners":4,"cornersAgainst":5,"win":1,"draw":0,"loss":0,"oppLevel":2},
    {"round":16,"date":"2026-12-18","team":"Lecce","opponent":"Inter","venue":"Casa","gf":1,"ga":5,"shots":17,"shotsAgainst":8,"sot":7,"sotAgainst":7,"possession":0.34,"yellow":0,"oppYellow":0,"red":0,"oppRed":0,"corners":8,"cornersAgainst":1,"win":0,"draw":0,"loss":1,"oppLevel":3},
    {"round":16,"date":"2026-12-18","team":"Inter","opponent":"Lecce","venue":"Trasferta","gf":5,"ga":1,"shots":8,"shotsAgainst":17,"sot":7,"sotAgainst":7,"possession":0.66,"yellow":0,"oppYellow":0,"red":0,"oppRed":0,"corners":1,"cornersAgainst":8,"win":1,"draw":0,"loss":0,"oppLevel":1},
    {"round":16,"date":"2026-12-19","team":"Milan","opponent":"Como","venue":"Casa","gf":1,"ga":1,"shots":15,"shotsAgainst":13,"sot":4,"sotAgainst":3,"possession":0.51,"yellow":0,"oppYellow":0,"red":0,"oppRed":0,"corners":7,"cornersAgainst":5,"win":0,"draw":1,"loss":0,"oppLevel":3},
    {"round":16,"date":"2026-12-19","team":"Como","opponent":"Milan","venue":"Trasferta","gf":1,"ga":1,"shots":13,"shotsAgainst":15,"sot":3,"sotAgainst":4,"possession":0.49,"yellow":0,"oppYellow":0,"red":0,"oppRed":0,"corners":5,"cornersAgainst":7,"win":0,"draw":1,"loss":0,"oppLevel":3},
    {"round":16,"date":"2026-12-19","team":"Roma","opponent":"Juventus","venue":"Casa","gf":0,"ga":3,"shots":12,"shotsAgainst":16,"sot":5,"sotAgainst":11,"possession":0.63,"yellow":3,"oppYellow":1,"red":0,"oppRed":0,"corners":8,"cornersAgainst":3,"win":0,"draw":0,"loss":1,"oppLevel":3},
    {"round":16,"date":"2026-12-19","team":"Juventus","opponent":"Roma","venue":"Trasferta","gf":3,"ga":0,"shots":16,"shotsAgainst":12,"sot":11,"sotAgainst":5,"possession":0.37,"yellow":1,"oppYellow":3,"red":0,"oppRed":0,"corners":3,"cornersAgainst":8,"win":1,"draw":0,"loss":0,"oppLevel":3},
    {"round":16,"date":"2026-12-19","team":"Sassuolo","opponent":"Parma","venue":"Casa","gf":4,"ga":1,"shots":23,"shotsAgainst":8,"sot":8,"sotAgainst":2,"possession":0.58,"yellow":2,"oppYellow":6,"red":0,"oppRed":0,"corners":10,"cornersAgainst":3,"win":1,"draw":0,"loss":0,"oppLevel":1},
    {"round":16,"date":"2026-12-19","team":"Parma","opponent":"Sassuolo","venue":"Trasferta","gf":1,"ga":4,"shots":8,"shotsAgainst":23,"sot":2,"sotAgainst":8,"possession":0.42,"yellow":6,"oppYellow":2,"red":0,"oppRed":0,"corners":3,"cornersAgainst":10,"win":0,"draw":0,"loss":1,"oppLevel":1},
    {"round":16,"date":"2026-12-20","team":"Atalanta","opponent":"Napoli","venue":"Casa","gf":2,"ga":2,"shots":12,"shotsAgainst":18,"sot":5,"sotAgainst":5,"possession":0.53,"yellow":1,"oppYellow":0,"red":0,"oppRed":0,"corners":1,"cornersAgainst":7,"win":0,"draw":1,"loss":0,"oppLevel":2},
    {"round":16,"date":"2026-12-20","team":"Napoli","opponent":"Atalanta","venue":"Trasferta","gf":2,"ga":2,"shots":18,"shotsAgainst":12,"sot":5,"sotAgainst":5,"possession":0.47,"yellow":0,"oppYellow":1,"red":0,"oppRed":0,"corners":7,"cornersAgainst":1,"win":0,"draw":1,"loss":0,"oppLevel":2},
    {"round":16,"date":"2026-12-20","team":"Fiorentina","opponent":"Bologna","venue":"Casa","gf":1,"ga":3,"shots":13,"shotsAgainst":11,"sot":7,"sotAgainst":7,"possession":0.48,"yellow":2,"oppYellow":4,"red":1,"oppRed":0,"corners":5,"cornersAgainst":5,"win":0,"draw":0,"loss":1,"oppLevel":2},
    {"round":16,"date":"2026-12-20","team":"Bologna","opponent":"Fiorentina","venue":"Trasferta","gf":3,"ga":1,"shots":11,"shotsAgainst":13,"sot":7,"sotAgainst":7,"possession":0.52,"yellow":4,"oppYellow":2,"red":0,"oppRed":1,"corners":5,"cornersAgainst":5,"win":1,"draw":0,"loss":0,"oppLevel":1},
    {"round":16,"date":"2026-12-20","team":"Genoa","opponent":"Udinese","venue":"Casa","gf":0,"ga":2,"shots":8,"shotsAgainst":13,"sot":2,"sotAgainst":8,"possession":0.55,"yellow":1,"oppYellow":2,"red":0,"oppRed":0,"corners":3,"cornersAgainst":4,"win":0,"draw":0,"loss":1,"oppLevel":1},
    {"round":16,"date":"2026-12-20","team":"Udinese","opponent":"Genoa","venue":"Trasferta","gf":2,"ga":0,"shots":13,"shotsAgainst":8,"sot":8,"sotAgainst":2,"possession":0.45,"yellow":2,"oppYellow":1,"red":0,"oppRed":0,"corners":4,"cornersAgainst":3,"win":1,"draw":0,"loss":0,"oppLevel":2},
    {"round":16,"date":"2026-12-20","team":"Torino","opponent":"Cagliari","venue":"Casa","gf":1,"ga":0,"shots":13,"shotsAgainst":12,"sot":5,"sotAgainst":5,"possession":0.49,"yellow":4,"oppYellow":1,"red":0,"oppRed":0,"corners":6,"cornersAgainst":6,"win":1,"draw":0,"loss":0,"oppLevel":2},
    {"round":16,"date":"2026-12-20","team":"Cagliari","opponent":"Torino","venue":"Trasferta","gf":0,"ga":1,"shots":12,"shotsAgainst":13,"sot":5,"sotAgainst":5,"possession":0.51,"yellow":1,"oppYellow":4,"red":0,"oppRed":0,"corners":6,"cornersAgainst":6,"win":0,"draw":0,"loss":1,"oppLevel":2},
    {"round":16,"date":"2026-12-20","team":"Venezia","opponent":"Monza","venue":"Casa","gf":1,"ga":2,"shots":6,"shotsAgainst":16,"sot":3,"sotAgainst":4,"possession":0.52,"yellow":4,"oppYellow":2,"red":0,"oppRed":0,"corners":2,"cornersAgainst":3,"win":0,"draw":0,"loss":1,"oppLevel":2},
    {"round":16,"date":"2026-12-20","team":"Monza","opponent":"Venezia","venue":"Trasferta","gf":2,"ga":1,"shots":16,"shotsAgainst":6,"sot":4,"sotAgainst":3,"possession":0.48,"yellow":2,"oppYellow":4,"red":0,"oppRed":0,"corners":3,"cornersAgainst":2,"win":1,"draw":0,"loss":0,"oppLevel":1}
  ];
  // Orari locali della Lega Serie A, programma della 17ª giornata.
  const schedule = [
    ["Cagliari","Genoa","2027-01-02","12:30"],
    ["Fiorentina","Lazio","2027-01-02","15:00"],
    ["Torino","Venezia","2027-01-02","15:00"],
    ["Roma","Frosinone","2027-01-02","18:00"],
    ["Monza","Milan","2027-01-02","20:45"],
    ["Inter","Sassuolo","2027-01-03","12:30"],
    ["Como","Lecce","2027-01-03","15:00"],
    ["Udinese","Atalanta","2027-01-03","15:00"],
    ["Parma","Napoli","2027-01-03","18:00"],
    ["Bologna","Juventus","2027-01-03","20:45"]
  ];
  const predictions = [
    {"round":17,"home":"Cagliari","away":"Genoa","oneXtwo":"1","oneXtwoConf":0.40697571894532575,"band":"NoBet","poisson":"1","poissonConf":0.3991293516547375,"poissonBand":"NoBet","doubleChance":"1X","doubleChanceConf":0.6125694397414079,"doubleChanceBand":"NoBet","doubleChancePoisson":"1X","doubleChancePoissonConf":0.6237492117639384,"doubleChancePoissonBand":"NoBet","btts":"No gol","bttsConf":0.5530558467113703,"bttsBand":"NoBet","uo25":"Under 2,5","uo25Conf":0.6497143457319747,"uo25Band":"Possible Bet","uo15":"Over 1,5","uo15Conf":0.6464202661222842,"uo35":"Under 3,5","uo35Conf":0.8426259378473006,"scoreHome":1,"scoreAway":1,"scoreConf":0.13451332839706595,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.6820638766020646,"scoreHomeYNBand":"NoBet","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.6617981586554625,"scoreAwayYNBand":"NoBet","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.8297620632504237,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.676537338154052,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.6573988964928497,"xgHome":1.1044670255278755,"xgAway":1.0451098897247169,"bandSample":55,"bandRate":0.45454545454545453,"poissonBandSample":50,"poissonBandRate":0.48,"bttsBandSample":44,"bttsBandRate":0.5227272727272727,"uo25BandSample":46,"uo25BandRate":0.6304347826086957,"doubleChanceBandSample":51,"doubleChanceBandRate":0.7058823529411765,"doubleChancePoissonBandSample":49,"doubleChancePoissonBandRate":0.7142857142857143,"scoreHomeYNBandSample":38,"scoreHomeYNBandRate":0.7631578947368421,"scoreAwayYNBandSample":37,"scoreAwayYNBandRate":0.5675675675675675},
    {"round":17,"home":"Fiorentina","away":"Lazio","oneXtwo":"2","oneXtwoConf":0.7690353257543637,"band":"A","poisson":"2","poissonConf":0.741431573984238,"poissonBand":"A","doubleChance":"X2","doubleChanceConf":0.9347413137486734,"doubleChanceBand":"A","doubleChancePoisson":"X2","doubleChancePoissonConf":0.9082585007373255,"doubleChancePoissonBand":"A","btts":"Gol","bttsConf":0.6253608004829744,"bttsBand":"Possible Bet","uo25":"Over 2,5","uo25Conf":0.7359108450327545,"uo25Band":"Possible Bet","uo15":"Over 1,5","uo15Conf":0.899406884399011,"uo35":"Over 3,5","uo35Conf":0.5122194054091317,"scoreHome":1,"scoreAway":2,"scoreConf":0.09001480768358484,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.6701507227797652,"scoreHomeYNBand":"NoBet","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.9412559258305249,"scoreAwayYNBand":"A","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.6589019110690559,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.6650685610124042,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.8053525461782991,"xgHome":1.082195510458166,"xgAway":2.691996431148416,"bandSample":20,"bandRate":0.75,"poissonBandSample":19,"poissonBandRate":0.8421052631578947,"bttsBandSample":46,"bttsBandRate":0.5869565217391305,"uo25BandSample":46,"uo25BandRate":0.6304347826086957,"doubleChanceBandSample":10,"doubleChanceBandRate":1.0,"doubleChancePoissonBandSample":10,"doubleChancePoissonBandRate":1.0,"scoreHomeYNBandSample":38,"scoreHomeYNBandRate":0.7631578947368421,"scoreAwayYNBandSample":15,"scoreAwayYNBandRate":0.7333333333333333},
    {"round":17,"home":"Torino","away":"Venezia","oneXtwo":"1","oneXtwoConf":0.48159105631330273,"band":"NoBet","poisson":"1","poissonConf":0.48427376657578286,"poissonBand":"NoBet","doubleChance":"1X","doubleChanceConf":0.7369770018521289,"doubleChanceBand":"NoBet","doubleChancePoisson":"1X","doubleChancePoissonConf":0.7434875377630077,"doubleChancePoissonBand":"NoBet","btts":"No gol","bttsConf":0.5252150689226788,"bttsBand":"NoBet","uo25":"Under 2,5","uo25Conf":0.5513636578886962,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.7041354646590553,"uo35":"Under 3,5","uo35Conf":0.7659444932595415,"scoreHome":1,"scoreAway":0,"scoreConf":0.1255522143555224,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.8023632282191708,"scoreHomeYNBand":"C","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.604481005504584,"scoreAwayYNBand":"NoBet","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.8206102957201038,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.7808342503682043,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.6014008297690175,"xgHome":1.559733912528424,"xgAway":0.9598148815862133,"bandSample":55,"bandRate":0.45454545454545453,"poissonBandSample":50,"poissonBandRate":0.48,"bttsBandSample":44,"bttsBandRate":0.5227272727272727,"uo25BandSample":44,"uo25BandRate":0.4318181818181818,"doubleChanceBandSample":51,"doubleChanceBandRate":0.7058823529411765,"doubleChancePoissonBandSample":49,"doubleChancePoissonBandRate":0.7142857142857143,"scoreHomeYNBandSample":28,"scoreHomeYNBandRate":0.75,"scoreAwayYNBandSample":37,"scoreAwayYNBandRate":0.5675675675675675},
    {"round":17,"home":"Roma","away":"Frosinone","oneXtwo":"1","oneXtwoConf":0.6059173411334793,"band":"C","poisson":"1","poissonConf":0.6133596682372853,"poissonBand":"C","doubleChance":"1X","doubleChanceConf":0.7329024906180862,"doubleChanceBand":"NoBet","doubleChancePoisson":"1X","doubleChancePoissonConf":0.7612336996248623,"doubleChancePoissonBand":"NoBet","btts":"Gol","bttsConf":0.727188769372154,"bttsBand":"Possible Bet","uo25":"Over 2,5","uo25Conf":0.7987331576030867,"uo25Band":"Possible Bet","uo15":"Over 1,5","uo15Conf":0.9305922516602244,"uo35":"Over 3,5","uo35Conf":0.5974664756211125,"scoreHome":2,"scoreAway":1,"scoreConf":0.08204374534821733,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.9438127978632646,"scoreHomeYNBand":"A","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.7766715846519914,"scoreAwayYNBand":"C","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.5819939242780755,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.8002905263568086,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.7597823260184947,"xgHome":2.742772451452016,"xgAway":1.4630337745234323,"bandSample":8,"bandRate":0.5,"poissonBandSample":12,"poissonBandRate":0.4166666666666667,"bttsBandSample":46,"bttsBandRate":0.5869565217391305,"uo25BandSample":46,"uo25BandRate":0.6304347826086957,"doubleChanceBandSample":51,"doubleChanceBandRate":0.7058823529411765,"doubleChancePoissonBandSample":49,"doubleChancePoissonBandRate":0.7142857142857143,"scoreHomeYNBandSample":8,"scoreHomeYNBandRate":1.0,"scoreAwayYNBandSample":12,"scoreAwayYNBandRate":0.5833333333333334},
    {"round":17,"home":"Monza","away":"Milan","oneXtwo":"2","oneXtwoConf":0.582564491324553,"band":"NoBet","poisson":"2","poissonConf":0.5645459101434234,"poissonBand":"C","doubleChance":"X2","doubleChanceConf":0.7457302293995529,"doubleChanceBand":"NoBet","doubleChancePoisson":"X2","doubleChancePoissonConf":0.7429196572385743,"doubleChancePoissonBand":"NoBet","btts":"Gol","bttsConf":0.6101080207193254,"bttsBand":"Possible Bet","uo25":"Over 2,5","uo25Conf":0.5892212106677353,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.8261391714574431,"uo35":"Under 3,5","uo35Conf":0.6344303290611053,"scoreHome":1,"scoreAway":1,"scoreConf":0.10360569541752568,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.7196358500983882,"scoreHomeYNBand":"NoBet","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.8559383975282208,"scoreAwayYNBand":"B","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.7630584652551702,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.7109308937243762,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.8144049162776876,"xgHome":1.2353784408276098,"xgAway":1.8680650505772047,"bandSample":55,"bandRate":0.45454545454545453,"poissonBandSample":12,"poissonBandRate":0.4166666666666667,"bttsBandSample":46,"bttsBandRate":0.5869565217391305,"uo25BandSample":44,"uo25BandRate":0.4318181818181818,"doubleChanceBandSample":51,"doubleChanceBandRate":0.7058823529411765,"doubleChancePoissonBandSample":49,"doubleChancePoissonBandRate":0.7142857142857143,"scoreHomeYNBandSample":38,"scoreHomeYNBandRate":0.7631578947368421,"scoreAwayYNBandSample":26,"scoreAwayYNBandRate":0.7692307692307693},
    {"round":17,"home":"Inter","away":"Sassuolo","oneXtwo":"1","oneXtwoConf":0.7152855078933648,"band":"A","poisson":"1","poissonConf":0.6979675793173666,"poissonBand":"A","doubleChance":"1X","doubleChanceConf":0.8894041369345478,"doubleChanceBand":"B","doubleChancePoisson":"1X","doubleChancePoissonConf":0.8705048339072182,"doubleChancePoissonBand":"B","btts":"Gol","bttsConf":0.6812871910788606,"bttsBand":"Possible Bet","uo25":"Over 2,5","uo25Conf":0.7770017576252263,"uo25Band":"Possible Bet","uo15":"Over 1,5","uo15Conf":0.9202346562636832,"uo35":"Over 3,5","uo35Conf":0.5667522635424727,"scoreHome":2,"scoreAway":1,"scoreConf":0.08557215675311489,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.9466742943420162,"scoreHomeYNBand":"A","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.7256638441567629,"scoreAwayYNBand":"NoBet","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.6110587773422893,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.7970638044969723,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.71616467536531,"xgHome":2.782511044739135,"xgAway":1.2626852314243746,"bandSample":20,"bandRate":0.75,"poissonBandSample":19,"poissonBandRate":0.8421052631578947,"bttsBandSample":46,"bttsBandRate":0.5869565217391305,"uo25BandSample":46,"uo25BandRate":0.6304347826086957,"doubleChanceBandSample":18,"doubleChanceBandRate":0.7777777777777778,"doubleChancePoissonBandSample":20,"doubleChancePoissonBandRate":0.75,"scoreHomeYNBandSample":8,"scoreHomeYNBandRate":1.0,"scoreAwayYNBandSample":37,"scoreAwayYNBandRate":0.5675675675675675},
    {"round":17,"home":"Como","away":"Lecce","oneXtwo":"1","oneXtwoConf":0.7915508279459474,"band":"A","poisson":"1","poissonConf":0.7618095583477739,"poissonBand":"A","doubleChance":"1X","doubleChanceConf":0.8783902840008274,"doubleChanceBand":"B","doubleChancePoisson":"1X","doubleChancePoissonConf":0.8836895473846772,"doubleChancePoissonBand":"B","btts":"No gol","bttsConf":0.5961912915296079,"bttsBand":"NoBet","uo25":"Over 2,5","uo25Conf":0.5260472989501697,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.7900186473736011,"uo35":"Under 3,5","uo35Conf":0.6970176746104104,"scoreHome":2,"scoreAway":0,"scoreConf":0.1421037547172597,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.9041391766669749,"scoreHomeYNBand":"B","scoreAwayYN":"SegnaTrasferta no","scoreAwayYNConf":0.5444884343673551,"scoreAwayYNBand":"NoBet","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.7970802060857718,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.8309241135288388,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.45500493398102315,"xgHome":2.206627860711959,"xgAway":0.6343537705854017,"bandSample":20,"bandRate":0.75,"poissonBandSample":19,"poissonBandRate":0.8421052631578947,"bttsBandSample":44,"bttsBandRate":0.5227272727272727,"uo25BandSample":44,"uo25BandRate":0.4318181818181818,"doubleChanceBandSample":18,"doubleChanceBandRate":0.7777777777777778,"doubleChancePoissonBandSample":20,"doubleChancePoissonBandRate":0.75,"scoreHomeYNBandSample":16,"scoreHomeYNBandRate":0.875,"scoreAwayYNBandSample":37,"scoreAwayYNBandRate":0.5675675675675675},
    {"round":17,"home":"Udinese","away":"Atalanta","oneXtwo":"2","oneXtwoConf":0.49506367636216003,"band":"NoBet","poisson":"2","poissonConf":0.5001985468424581,"poissonBand":"NoBet","doubleChance":"X2","doubleChanceConf":0.7629098561001302,"doubleChanceBand":"NoBet","doubleChancePoisson":"X2","doubleChancePoissonConf":0.7470019119424403,"doubleChancePoissonBand":"NoBet","btts":"Gol","bttsConf":0.6599816922915718,"bttsBand":"Possible Bet","uo25":"Over 2,5","uo25Conf":0.645972227093386,"uo25Band":"Possible Bet","uo15":"Over 1,5","uo15Conf":0.8598141321581616,"uo35":"Under 3,5","uo35Conf":0.5732649031954429,"scoreHome":1,"scoreAway":1,"scoreConf":0.0948946224139364,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.7666386505548805,"scoreHomeYNBand":"NoBet","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.8686229594311854,"scoreAwayYNBand":"B","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.7240504221813692,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.751772496836986,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.8195116831781628,"xgHome":1.4153079678590808,"xgAway":1.9599426256714638,"bandSample":55,"bandRate":0.45454545454545453,"poissonBandSample":50,"poissonBandRate":0.48,"bttsBandSample":46,"bttsBandRate":0.5869565217391305,"uo25BandSample":46,"uo25BandRate":0.6304347826086957,"doubleChanceBandSample":51,"doubleChanceBandRate":0.7058823529411765,"doubleChancePoissonBandSample":49,"doubleChancePoissonBandRate":0.7142857142857143,"scoreHomeYNBandSample":38,"scoreHomeYNBandRate":0.7631578947368421,"scoreAwayYNBandSample":26,"scoreAwayYNBandRate":0.7692307692307693},
    {"round":17,"home":"Parma","away":"Napoli","oneXtwo":"2","oneXtwoConf":0.46604124823775606,"band":"NoBet","poisson":"2","poissonConf":0.489049836375527,"poissonBand":"NoBet","doubleChance":"X2","doubleChanceConf":0.7366411676430621,"doubleChanceBand":"NoBet","doubleChancePoisson":"X2","doubleChancePoissonConf":0.7578312199645965,"doubleChancePoissonBand":"NoBet","btts":"No gol","bttsConf":0.5784779682665705,"bttsBand":"NoBet","uo25":"Under 2,5","uo25Conf":0.5877588687490034,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.674067093092229,"uo35":"Under 3,5","uo35Conf":0.7960865543882419,"scoreHome":0,"scoreAway":1,"scoreConf":0.14654479112242297,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.5326180212249545,"scoreHomeYNBand":"NoBet","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.8116550785886015,"scoreAwayYNBand":"C","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.8285035821084493,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.5312636290185769,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.7882719153059954,"xgHome":0.7924648804987148,"xgAway":1.5945522530302236,"bandSample":55,"bandRate":0.45454545454545453,"poissonBandSample":50,"poissonBandRate":0.48,"bttsBandSample":44,"bttsBandRate":0.5227272727272727,"uo25BandSample":44,"uo25BandRate":0.4318181818181818,"doubleChanceBandSample":51,"doubleChanceBandRate":0.7058823529411765,"doubleChancePoissonBandSample":49,"doubleChancePoissonBandRate":0.7142857142857143,"scoreHomeYNBandSample":38,"scoreHomeYNBandRate":0.7631578947368421,"scoreAwayYNBandSample":12,"scoreAwayYNBandRate":0.5833333333333334},
    {"round":17,"home":"Bologna","away":"Juventus","oneXtwo":"2","oneXtwoConf":0.45784804780654204,"band":"NoBet","poisson":"2","poissonConf":0.4584414700350654,"poissonBand":"NoBet","doubleChance":"X2","doubleChanceConf":0.6587540310293025,"doubleChanceBand":"NoBet","doubleChancePoisson":"X2","doubleChancePoissonConf":0.6675642347795554,"doubleChancePoissonBand":"NoBet","btts":"Gol","bttsConf":0.5447202237235181,"bttsBand":"NoBet","uo25":"Under 2,5","uo25Conf":0.5177459952262427,"uo25Band":"NoBet","uo15":"Over 1,5","uo15Conf":0.7546573990962924,"uo35":"Under 3,5","uo35Conf":0.7369271357316978,"scoreHome":1,"scoreAway":1,"scoreConf":0.12216392982465728,"scoreHomeYN":"SegnaCasa si","scoreHomeYNConf":0.7003411884683314,"scoreHomeYNBand":"NoBet","scoreAwayYN":"SegnaTrasferta si","scoreAwayYNConf":0.78606415175283,"scoreAwayYNBand":"C","multiTotal":"Multigoal totale 1-4","multiTotalConf":0.8116964636354163,"multiHome":"Multigoal Casa 1-4","multiHomeConf":0.6934658758416468,"multiAway":"Multigoal Trasferta 1-4","multiAwayConf":0.768114327934575,"xgHome":1.1651521567198257,"xgAway":1.4865468727397788,"bandSample":55,"bandRate":0.45454545454545453,"poissonBandSample":50,"poissonBandRate":0.48,"bttsBandSample":44,"bttsBandRate":0.5227272727272727,"uo25BandSample":44,"uo25BandRate":0.4318181818181818,"doubleChanceBandSample":51,"doubleChanceBandRate":0.7058823529411765,"doubleChancePoissonBandSample":49,"doubleChancePoissonBandRate":0.7142857142857143,"scoreHomeYNBandSample":38,"scoreHomeYNBandRate":0.7631578947368421,"scoreAwayYNBandSample":12,"scoreAwayYNBandRate":0.5833333333333334}
  ];
  const homeGames = games.filter(game => game.venue === 'Casa');
  const played = data.calendar.filter(fixture => fixture.round === 16);
  const upcoming = data.calendar.filter(fixture => fixture.round === 17);
  const sameMatch = (fixture, match) => fixture.home === match.home && fixture.away === match.away;

  if (played.length !== 10 || upcoming.length !== 10 ||
      !played.every(f => homeGames.some(g => g.team === f.home && g.opponent === f.away)) ||
      !upcoming.every(f => schedule.some(([h, a]) => h === f.home && a === f.away) && predictions.some(p => sameMatch(f, p)))) {
    throw new Error('Dati Excel G17 incompatibili con il calendario.');
  }

  for (const fixture of played) {
    fixture.status = 'FINISHED';
  }
  for (const fixture of upcoming) {
    const [, , date, time] = schedule.find(([h, a]) => h === fixture.home && a === fixture.away);
    Object.assign(fixture, {date, time, status: 'UPCOMING'});
  }
  data.lastRound = 16;
  data.meta = standings;
  data.games = data.games.filter(g => g.round !== 16).concat(games);
  for (const game of data.games) {
    game.oppLevel = standings[game.opponent].level;
  }
  data.predictions = predictions.concat(data.predictions.filter(p => p.round !== 17));
  data.predictionRounds = [17, ...data.predictionRounds.filter(round => round !== 17)];
  data.betaSnapshot = {
    source: 'PronosticiRibo15.xlsx • Dropbox', generated: '2026-12-23',
    lastResultsRound: 16, predictionRound: 17, predictionsFrozen: true
  };
})();
