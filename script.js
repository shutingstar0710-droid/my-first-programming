// script.js … ページに「動き」をつけるファイルです。
// 「//」で始まる行はコメント（説明書き）で、プログラムとしては無視されます。

// ===== 1. 時間帯であいさつを変える =====
const hour = new Date().getHours(); // 今の「時」（0〜23）を取得
let message;

if (hour < 11) {
  message = "おはようございます！☀️";
} else if (hour < 18) {
  message = "こんにちは！😊";
} else {
  message = "こんばんは！🌙";
}

// id="greeting" の要素を探して、文字を書き換える
document.getElementById("greeting").textContent = message;

// ===== 2. フッターの年を自動で今年にする =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== 3. いいねボタン =====
let likes = 0; // いいねの数を覚えておく「変数」
const likeButton = document.getElementById("like-button");
const likeCount = document.getElementById("like-count");

// ボタンが「クリック」されたら、{ } の中を実行する
likeButton.addEventListener("click", function () {
  likes = likes + 1;              // 数を1つ増やす
  likeCount.textContent = likes;  // 画面の数字を更新する
});

// ===== 4. ダークモードの切り替え =====
const themeButton = document.getElementById("theme-button");

themeButton.addEventListener("click", function () {
  // body に "dark" がついていれば外し、ついていなければつける
  document.body.classList.toggle("dark");

  // 今の状態に合わせてボタンの文字を変える
  if (document.body.classList.contains("dark")) {
    themeButton.textContent = "☀️ ライトモードにする";
  } else {
    themeButton.textContent = "🌙 ダークモードにする";
  }
});
