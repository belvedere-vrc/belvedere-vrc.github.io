// アンケート画面(survey.html)の設定。入力画面はこのサイトで作り、送信だけ、アンケート用のGoogleフォームに渡す。
// このファイルは、フォームの公開ページから、質問・選択肢・質問の番号(entry.数字)を読み取って作った。
// フォームの質問を変えたり、足したりしたら、フォームのURLを渡して、作り直してもらう(質問の番号が変わるため)。
//
// 質問の種類: choice=選択(1つ選ぶ。選ぶと次に進む)/ paragraph=長文 / text=短文。required=必須。
// 選択肢の文字は、フォームの選択肢と、完全に同じにする(違うと、Googleに受け付けられない)。
// route: common=全員 / joined=今月参加した人だけ / notJoined=参加していない人だけ。
// branchKey の質問の答え(branchValues のどちらか)で、出す質問を切り替える。
window.SURVEY_CONFIG = {
  action: "https://docs.google.com/forms/d/e/1FAIpQLSfnMmf7VaX8LJVFDFWAarqZKbzYgRYmOfg9cNcVjtB6JJGf2Q/formResponse",
  intro: "お客様によりイベントを楽しんでいただくため、アンケートにご協力ください。\n所要時間は1~2分を見込んでおります。\n回答の一部はキャストにも共有させていただく場合がございますので、ご了承ください。",
  branchKey: "branch",
  branchValues: { joined: "参加した", notJoined: "参加していない" },
  questions: [
    {
      "key": "branch",
      "entry": "entry.688509645",
      "type": "choice",
      "route": "common",
      "title": "今月、Belvedereに参加しましたか？",
      "lead": "",
      "required": true,
      "options": ["参加した", "参加していない"]
    },
    {
      "key": "satisfaction",
      "entry": "entry.627368486",
      "type": "choice",
      "route": "joined",
      "title": "本日の満足度",
      "lead": "",
      "required": false,
      "options": ["5（とても満足）", "4（満足）", "3（どちらでもない）", "2（やや不満）", "1（不満）"]
    },
    {
      "key": "cast",
      "entry": "entry.1366231907",
      "type": "text",
      "route": "joined",
      "title": "担当キャスト",
      "lead": "",
      "required": false
    },
    {
      "key": "q2",
      "entry": "entry.1682283147",
      "type": "paragraph",
      "route": "joined",
      "title": "本イベントのよかったところを教えてください。",
      "lead": "",
      "required": true
    },
    {
      "key": "q3",
      "entry": "entry.1706583317",
      "type": "choice",
      "route": "joined",
      "title": "よかったところの内容をキャストに共有してもよいでしょうか？",
      "lead": "",
      "required": true,
      "options": ["はい", "いいえ"]
    },
    {
      "key": "q4",
      "entry": "entry.1142119641",
      "type": "paragraph",
      "route": "joined",
      "title": "本イベントの改善点、希望などありましたらご記入ください。",
      "lead": "こちらの内容は運営のみ拝見いたします。",
      "required": false
    },
    {
      "key": "wish",
      "entry": "entry.1524885143",
      "type": "paragraph",
      "route": "joined",
      "title": "希望すること",
      "lead": "",
      "required": false
    },
    {
      "key": "q1",
      "entry": "entry.1975806787",
      "type": "choice",
      "route": "common",
      "title": "本イベントを知ったきっかけを教えてください。",
      "lead": "",
      "required": true,
      "options": [
        "X（旧Twitter）でポストを見た",
        "YouTubeの動画を見た",
        "公式サイトを見た",
        "フレンドが紹介してくれた",
        "VRChat内で見た",
        "その他"
      ]
    },
    {
      "key": "q5",
      "entry": "entry.1584653819",
      "type": "paragraph",
      "route": "common",
      "title": "本イベントで、接客を受けてみたいキャストはいますか？",
      "lead": "所属しているキャスト以外でも構いません。\nその場合はX（旧Twitter）のIDも添えていただけると幸いです。",
      "required": false
    },
    {
      "key": "expectation",
      "entry": "entry.1781228656",
      "type": "paragraph",
      "route": "notJoined",
      "title": "期待していること・受けてみたい接客やテーマ",
      "lead": "",
      "required": false
    },
    {
      "key": "reason",
      "entry": "entry.1956880254",
      "type": "choice",
      "route": "notJoined",
      "title": "参加しなかった理由",
      "lead": "",
      "required": false,
      "options": ["知らなかった", "予約方法が分からない", "料金", "時間帯", "その他"]
    },
    {
      "key": "future",
      "entry": "entry.1358592249",
      "type": "choice",
      "route": "notJoined",
      "title": "今後参加してみたいか",
      "lead": "",
      "required": false,
      "options": ["はい", "どちらでもない", "いいえ"]
    },
    {
      "key": "q6",
      "entry": "entry.423197244",
      "type": "name",
      "route": "common",
      "title": "お名前",
      "lead": "",
      "required": true
    },
    {
      "key": "q7",
      "entry": "entry.414289435",
      "type": "vrchat",
      "route": "common",
      "title": "VRChat ユーザープロフィール",
      "lead": "",
      "required": true
    },
    {
      "key": "q8",
      "entry": "entry.1907220206",
      "type": "x",
      "route": "common",
      "title": "X プロフィールURL",
      "lead": "",
      "required": true
    },
    {
      "key": "q9",
      "entry": "entry.981569200",
      "type": "email",
      "route": "common",
      "title": "メールアドレス",
      "lead": "",
      "required": true
    }
  ]
};
