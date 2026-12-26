const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

let musics = [
  {id:1, composer:"ベートーヴェン", name:"交響曲第3番　変ホ長調　作品55　『英雄』", genre:"交響曲", year:1805},
  {id:2, composer:"ベートーヴェン", name:"交響曲第5番　ハ短調　作品67　（運命）", genre:"交響曲", year:1808},
  {id:3, composer:"ベートーヴェン", name:"ピアノ協奏曲第5番　変ホ長調　作品73　（皇帝）", genre:"協奏曲", year:1809},
  {id:4, composer:"ベートーヴェン", name:"ピアノソナタ第14番　嬰ハ短調　（月光）", genre:"ピアノ独奏曲", year:1801},
  {id:5, composer:"ホルスト", name:"作品32, H. 125　『惑星』", genre:"組曲", year:1916},
  {id:6, composer:"ドヴォルザーク", name:"交響曲第9番　ホ短調　『新世界より』", genre:"交響曲", year:1892},
];

let warming = [
  {id:1, formula:"CO2", name:"二酸化炭素", cause:"化石燃料の燃焼，セメントの製造など", GWP:1},
  {id:2, formula:"CH4", name:"メタン", cause:"永久凍土の融解，水田や廃棄物の埋立地など", GWP:27},
  {id:3, formula:"N2O", name:"一酸化二窒素", cause:"下水処理や廃棄物の燃焼，窒素肥料を使った農地からの放出など", GWP:273},
  {id:4, formula:"CH2F2", name:"ジフルオロメタン", cause:"エアコンや冷蔵機器の稼働時の漏洩など", GWP:675},
]

let ken = [
  {id:1, area:12584, name:"新潟県", region:"中部地方", pop:2083103, loca:"米，日本酒，枝豆，金属加工品など"},
  {id:2, area:5156.487, name:"千葉県", region:"関東地方", pop:6255125, loca:"落花生，なし，びわ，さつまいもなど"},
  {id:3, area:6098.22, name:"茨城県", region:"関東地方", pop:2770432, loca:"干し芋，メロン，蓮根，栗など"},
  {id:4, area:4612.09, name:"京都府", region:"近畿地方", pop:2485781, loca:"宇治茶，京菓子，西陣織など"},
]

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db2', { data: station });
});

app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
})

app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number, data: detail} );
});

app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.redirect('public/keiyo_add.html');
});

app.get("/music", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('music', {data: musics} );
});

app.get("/music/create", (req, res) => {
  res.redirect('/public/music_new.html');
})

app.get("/music/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = musics[ number ];
  res.render('music_detail', {id: number, data: detail} );
});

// Delete
app.get("/music/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  musics.splice( req.params.number, 1 );
  res.redirect('/music' );
});

app.post("/music", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = musics.length + 1;
  const composer = req.body.composer;
  const name = req.body.name;
  const genre = req.body.genre;
  const year = req.body.year;
  musics.push( { id: id, composer: composer, name: name, genre: genre, year: year} );
  console.log( musics );
  res.render('music', {data: musics} );
});


app.get("/music/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = musics[ number ];
  res.render('music_edit', {id: number, data: detail} );
});

app.post("/music/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  musics[req.params.number].composer = req.body.composer;
  musics[req.params.number].name = req.body.name;
  musics[req.params.number].genre = req.body.genre;
  musics[req.params.number].year = req.body.year;
  console.log( musics );
  res.redirect('/music' );
});

app.get("/gas", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('gas', {data: warming} );
});

app.get("/gas/create", (req, res) => {
  res.redirect('/public/gas_new.html');
})

app.get("/gas/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = warming[ number ];
  res.render('gas_detail', {id: number, data: detail} );
});

// Delete
app.get("/gas/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  warming.splice( req.params.number, 1 );
  res.redirect('/gas' );
});

app.post("/gas", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = warming.length + 1;
  const formula = req.body.formula;
  const name = req.body.name;
  const cause = req.body.cause;
  const GWP = req.body.GWP;
  warming.push( { id: id, formula: formula, name: name, cause: cause, GWP: GWP} );
  console.log( warming );
  res.render('gas', {data: warming} );
});


app.get("/gas/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = warming[ number ];
  res.render('gas_edit', {id: number, data: detail} );
});

app.post("/gas/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  warming[req.params.number].formula = req.body.formula;
  warming[req.params.number].name = req.body.name;
  warming[req.params.number].cause = req.body.cause;
  warming[req.params.number].GWP = req.body.GWP;
  console.log( warming );
  res.redirect('/gas' );
});

app.get("/gas", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('gas', {data: warming} );
});

app.get("/gas/create", (req, res) => {
  res.redirect('/public/gas_new.html');
})

app.get("/gas/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = warming[ number ];
  res.render('gas_detail', {id: number, data: detail} );
});

// Delete
app.get("/gas/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  warming.splice( req.params.number, 1 );
  res.redirect('/gas' );
});

app.post("/gas", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = warming.length + 1;
  const formula = req.body.formula;
  const name = req.body.name;
  const cause = req.body.cause;
  const GWP = req.body.GWP;
  warming.push( { id: id, formula: formula, name: name, cause: cause, GWP: GWP} );
  console.log( warming );
  res.render('gas', {data: warming} );
});


app.get("/gas/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = warming[ number ];
  res.render('gas_edit', {id: number, data: detail} );
});

app.post("/gas/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  warming[req.params.number].formula = req.body.formula;
  warming[req.params.number].name = req.body.name;
  warming[req.params.number].cause = req.body.cause;
  warming[req.params.number].GWP = req.body.GWP;
  console.log( warming );
  res.redirect('/gas' );
});

app.get("/prefecture", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('prefecture', {data: ken} );
});

app.get("/prefecture/create", (req, res) => {
  res.redirect('/public/prefecture_new.html');
})

app.get("/prefecture/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = ken[ number ];
  res.render('prefecture_detail', {id: number, data: detail} );
});

// Delete
app.get("/prefecture/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  ken.splice( req.params.number, 1 );
  res.redirect('/prefecture' );
});

app.post("/prefecture", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = ken.length + 1;
  const area = req.body.area;
  const name = req.body.name;
  const region = req.body.region;
  const pop = req.body.pop;
  const loca = req.body.loca;
  ken.push( { id: id, area: area, name: name, region: region, pop: pop, loca: loca} );
  console.log( ken );
  res.render('prefecture', {data: ken} );
});


app.get("/prefecture/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = ken[ number ];
  res.render('prefecture_edit', {id: number, data: detail} );
});

app.post("/prefecture/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  ken[req.params.number].area = req.body.area;
  ken[req.params.number].name = req.body.name;
  ken[req.params.number].region = req.body.region;
  ken[req.params.number].pop = req.body.pop;
  ken[req.params.number].loca = req.body.loca;
  console.log( ken );
  res.redirect('/prefecture' );
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
