
// ===== ガチャの基本設定 =====

let remainingSongs = [...songs];
let results = [];

const oneButton = document.getElementById("one-pull");
const tenButton = document.getElementById("ten-pull");
const resultArea = document.getElementById("results");
const songList = document.getElementById("song-list");
const message = document.getElementById("message");
const capsule = document.getElementById("capsule");

// ===== タグの日本語表示 =====

const tagNames = {
  niconico: "ニコニコ動画",
  YouTube: "YouTube",
  strawberry: "すとぷり",
  collaboration: "コラボ",
  album: "アルバム特典"
};

function formatTags(tags) {
  return (tags || [])
    .map(tag => tagNames[tag] || tag)
    .join("・");
}

function addOriginalLink(container, song) {
  if (!song.originalUrl) return;

  const p = document.createElement("p");
  const a = document.createElement("a");

  a.href = song.originalUrl;
  a.target = "_blank";
  a.rel = "noopener noreferrer";

  const platform = song.originalUrl.includes("nicovideo.jp")
    ? "ニコニコ動画"
    : "YouTube";

  a.textContent = `本家（${platform}）を聴く`;

  p.appendChild(a);
  container.appendChild(p);
}

// ===== 曲一覧を表示 =====

function showSongList() {
  songList.replaceChildren();

  songs.forEach(song => {
    const item = document.createElement("details");

    item.style.padding = "12px";
    item.style.margin = "8px 0";
    item.style.borderRadius = "12px";
    item.style.background = "#fff0f7";

    const heading = document.createElement("summary");

    heading.style.cursor = "pointer";
    heading.style.fontWeight = "bold";
    heading.textContent = `${song.rarity || "R"}　${song.title}`;

    item.appendChild(heading);

    const info = document.createElement("div");
    info.style.padding = "10px 4px";

    function addInfo(label, value) {
      const p = document.createElement("p");
      p.textContent = `${label}：${value || "未登録"}`;
      info.appendChild(p);
    }

    addInfo("原曲アーティスト", song.artist || song.creator);

    addInfo(
      "原曲ボーカル",
      song.originalVocal || song.vocal || song.singer
    );

    addInfo("分類", song.category || song.type);

    addInfo("タグ", formatTags(song.tags));

    addOriginalLink(info, song);
    // ===== 歌唱動画リンク =====

    if (song.youtubeUrl) {
      const a = document.createElement("a");
      a.href = song.youtubeUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "YouTubeで聴く";
      info.appendChild(a);
    }

    if (song.niconicoUrl) {
      const p = document.createElement("p");
      const a = document.createElement("a");
      a.href = song.niconicoUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "ニコニコ動画で聴く";
      p.appendChild(a);
      info.appendChild(p);
    }

    if (!song.youtubeUrl && !song.niconicoUrl && song.satomiUrl) {
      const a = document.createElement("a");
      a.href = song.satomiUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "さとみくんの歌唱動画を聴く";
      info.appendChild(a);
    }

    const label = document.createElement("label");

    label.style.display = "block";
    label.style.marginTop = "10px";

    const check = document.createElement("input");

    check.type = "checkbox";

    label.appendChild(check);
    label.appendChild(
      document.createTextNode(" 予習済み")
    );

    info.appendChild(label);

    item.appendChild(info);
    songList.appendChild(item);
  });
}

// ===== 1曲抽選 =====

function drawSong() {
  if (remainingSongs.length === 0) {
    return null;
  }

  const index = Math.floor(
    Math.random() * remainingSongs.length
  );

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

    title.textContent = `${song.rarity || "R"}　${song.title}`;

    card.appendChild(title);

    const artist = document.createElement("p");

    artist.textContent =
      `原曲アーティスト：${song.artist || song.creator || "未登録"}`;

    card.appendChild(artist);

    const tag = document.createElement("small");

    tag.textContent = formatTags(song.tags);

    card.appendChild(tag);

    addOriginalLink(card, song);

    // ===== 歌唱動画リンク =====

    if (song.youtubeUrl) {
      const p = document.createElement("p");
      const a = document.createElement("a");

      a.href = song.youtubeUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "YouTubeで聴く";

      p.appendChild(a);
      card.appendChild(p);
    }

    if (song.niconicoUrl) {
      const p = document.createElement("p");
      const a = document.createElement("a");

      a.href = song.niconicoUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "ニコニコ動画で聴く";

      p.appendChild(a);
      card.appendChild(p);
    }

    if (!song.youtubeUrl && !song.niconicoUrl && song.satomiUrl) {
      const p = document.createElement("p");
      const a = document.createElement("a");

      a.href = song.satomiUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "歌唱動画を聴く";

      p.appendChild(a);
      card.appendChild(p);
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
