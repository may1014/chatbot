<script>
const database = {
  "入学金": "入学金は全学科共通で25万円です。納入方法などの詳細は入学手続き時に案内されます。",
  "授業料": "授業料は学科によって異なりますが、年間約80万円前後です。分割納入も可能です。",
  "奨学金（留学生）":
    "入学前の日本語能力試験の結果N2以上－入学金から15万円減額\n" +
    "日本語学校の出席率95%以上ー入学金から5万円減額\n" +
    "入学後の出席率95%以上ー3学期の授業料から20万円減額\n" +
    "留学生特待制度開始！優秀な学生は1年次1学期学費免除！\n" +
    "条件その1：2025年12月末までに出願\n" +
    "条件その2：特待生選抜試験で優秀な学生",

  "奨学金（日本人学生）":
    "🤍AOエントリ対象者：入学時納入金から50万円減額（特待生制度プレミアム）\n" +
    "🤍創立者 特待生制度：入学時納入金から30万円減額（9月30日まで）\n" +
    "🤍AO合格者：入学時納入金から15万円減額（先着順）\n" +
    "🤍電子/IT/プロダクト系出願者：入学時納入金から5万円減額（5名）\n" +
    "🤍部活動3年間 or ボランティア経験：入学金から5万円減額（先着）\n" +
    "🤍皆勤者：入学金から10万円減額（先着）\n" +
    "🤍年内(12/25まで)一般出願：入学時納入金から5万円減額（7名）",

  "オープンキャンパス":
    "オープンキャンパスは毎月開催されています。授業体験・施設見学・在校生との交流ができます。",

  "学校紹介":
    "大阪電子専門学校は精神を大切に、資格取得率97.3%、就職率98%を誇る歴史ある専門学校です。1946年創立で、これまで3万人以上の卒業生を輩出し、最新の設備を使った実践的な授業で学べます。",

  "学校アクセス":
    "大阪電子専門学校へのアクセス：\n" +
    "📍住所：〒543-0043 大阪府大阪市天王寺区勝山4丁目5-6\n" +
    "🚃 JR大阪環状線桃谷駅から徒歩約5分\n" +
    "🚌 線路沿いに南へ400m\n" +
    "🚗 道路側（西）に出て南を見ると校舎が見えます\n" +
    "★ 天王寺駅から4分・難波駅から13分・大阪駅から18分",

  "AO入試": `<img src="normal_image.png" style="width:100%;max-width:300px;">`,
  "一般入試": `<img src="normal1_image.png" style="width:100%;max-width:300px;">`,
  "留学生入試": `<img src="normal2_image.png" style="width:100%;max-width:300px;">`

};

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("sendBtn").addEventListener("click", () => {
    const inputElem = document.getElementById("userInput");
    const input = inputElem.value.trim();
    const chatBox = document.getElementById("chatBox");
    if (!input) return;

    chatBox.innerHTML += `<div class="user-message">${input}</div>`;

     if (input.includes("取得できる資格")) {
      showButtons(["情報エンジニア学科","電子工学科","電気設備科"]);
      inputElem.value = "";
      chatBox.scrollTop = chatBox.scrollHeight;
      return;
    }

    if (input.includes("設備環境")) {
      showButtons(["教室","共有スペース","オンライン授業"]);
      inputElem.value = "";
      chatBox.scrollTop = chatBox.scrollHeight;
      return;
    }

    if (input.includes("就職")) {
      chatBox.innerHTML += `<div class="bot-message">${database["就職"]}</div>`;
      inputElem.value = "";
      chatBox.scrollTop = chatBox.scrollHeight;
      return;
    }

if (input.includes("編入実績")) {
      chatBox.innerHTML += `<div class="bot-message">${database["編入実績"]}</div>`;
      inputElem.value = "";
      chatBox.scrollTop = chatBox.scrollHeight;
      return;
    }

if (input.includes("SNS")) {
      chatBox.innerHTML += `<div class="bot-message">${database["SNS"]}</div>`;
      inputElem.value = "";
      chatBox.scrollTop = chatBox.scrollHeight;
      return;
    }


    if (input.includes("学科") || input.includes("コース")) {
      showButtons(["IT","WEBデザイン","電子","電気設備"]);
      inputElem.value = "";
      chatBox.scrollTop = chatBox.scrollHeight;
      return;
    }

    if (input.includes("入学手続き")) {
      showButtons(["AO入試","一般入試","留学生入試"]);
      inputElem.value = "";
      chatBox.scrollTop = chatBox.scrollHeight;
      return;
    }

    let found = false;
    for (const key in database) {
      if (input.includes(key)) {
        chatBox.innerHTML += `<div class="bot-message">${database[key]}</div>`;
        found = true;
        break;
      }
    }

    if (!found) {
      chatBox.innerHTML += `<div class="bot-message">すみません、その質問にはまだ対応していません。</div>`;
    }

    inputElem.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
  });
});


function selectCourse(course) {
  const chatBox = document.getElementById("chatBox");
  chatBox.innerHTML += `<div class="user-message">${course}</div>`;

  if (course === "IT") {
    showButtons(["ITコース","パソコンメンテコース","ネットワークコース"]);
    return;
  }

  if (course === "WEBデザイン") {
    showButtons(["WEBデザインコース","プロダクトデザインコース","グラフィックデザインコース"]);
    return;
  }

  if (course === "電子") {
    showButtons(["ロボットコース","電子コース","家電サービスコース","情報通信コース"]);
    return;
  }

  if (course === "電気設備") {
    showButtons(["電気設備コース"]);
    return;
  }

  chatBox.innerHTML += `<div class="bot-message">${database[course] || "説明は後で追加されます"}</div>`;
  chatBox.scrollTop = chatBox.scrollHeight;
}

function showButtons(list) {
  const chatBox = document.getElementById("chatBox");
  list.forEach(item => {
    chatBox.innerHTML += `<button onclick="selectCourse('${item}')">${item}</button>`;
  });
  chatBox.scrollTop = chatBox.scrollHeight;
}
</script>
