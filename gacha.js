
// ===== ガチャの基本設定 =====

let remainingSongs = [...songs];
let results = [];

const oneButton = document.getElementById("one-pull");
const tenButton = document.getElementById("ten-pull");
const resultArea = document.getElementById("results");
const songList = document.getElementById("song-list");
const message = document.getElementById("message");
const capsule = document.getElementById("capsule");

// ===== 曲一覧を表示 =====

function showSongList() {
  songList.replaceChildren();

  songs.forEach(song => {
    const item = document.createElement("p");
    item.textContent = `${song.title}　[${song.rarity}]`;
    songList.appendChild(item);
  });
}

// ===== 1曲抽選 =====

function drawSong() {
  if (remainingSongs.length === 0) {
    return null;
  }

  const index = Math.floor(Math.random() * remainingSongs.length);
  const selected = remainingSongs[index];

  remainingSongs.splice(index, 1);

  return selected;
}

// ===== 結果を表示 =====

function showResults() {
  resultArea.replaceChildren();

  results.forEach(song => {
    const card = document.createElement("div");
    card.style.padding = "12px";
    card.style.margin = "10px 0";
    card.style.borderRadius = "14px";
    card.style.background = "#fff0f7";

    const title = document.createElement("strong");
    title.textContent = `${song.rarity}　${song.title}`;
    card.appendChild(title);

    const artist = document.createElement("p");
    artist.textContent = song.artist || "ボカロP：未登録";
    card.appendChild(artist);

    const tag = document.createElement("small");
    tag.textContent = (song.tags || []).join("・");
    card.appendChild(tag);

    if (song.satomiUrl) {
      const link = document.createElement("p");
      const a = document.createElement("a");
      a.href = song.satomiUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "歌唱動画を聴く";
      link.appendChild(a);
      card.appendChild(link);
    }

    resultArea.appendChild(card);
  });

  if (results.length === 0) {
    resultArea.textContent = "まだ結果はありません。";
  }
}

// ===== ガチャを回す =====

function playGacha(count) {
  if (remainingSongs.length === 0) {
    message.textContent = "すべての曲を引き終わったよ！";
    return;
  }

  results = [];

  for (let i = 0; i < count; i++) {
    const song = drawSong();

    if (!song) break;

    results.push(song);
  }

  capsule.textContent = "💖";
  message.textContent =
    `${results.length}曲ゲット！ 残り${remainingSongs.length}曲`;

  showResults();
}

// ===== ボタン設定 =====

oneButton.addEventListener("click", () => {
  playGacha(1);
});

tenButton.addEventListener("click", () => {
  playGacha(10);
});

// ===== 初期表示 =====

showSongList();
