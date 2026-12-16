
// ===== ガチャの基本設定 =====

// ===== 予習進捗の保存 =====
const STUDY_KEY = "satomiGachaStudy";

let studiedSongs = JSON.parse(
  localStorage.getItem(STUDY_KEY) || "[]"
);

function saveStudy() {
  localStorage.setItem(
    STUDY_KEY,
    JSON.stringify(studiedSongs)
  );
}

function updateStudyProgress() {
  const total = songs.length;
  const count = studiedSongs.length;
  const percent = total === 0 ? 0 : Math.round(count / total * 100);

  const countElement = document.getElementById("study-count");
  const barElement = document.getElementById("study-bar");
  const percentElement = document.getElementById("study-percent");
  const completeElement = document.getElementById("study-complete");

  if (countElement) countElement.textContent = `${count} / ${total} 曲`;
  if (barElement) barElement.style.width = `${percent}%`;
  if (percentElement) percentElement.textContent = `${percent}%`;

  if (completeElement) {
    completeElement.textContent =
      count === total ? "🎉 全曲コンプリート！！" : "✨ コンプリートを目指そう！";
  }
}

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

// ===== 曲の分類 =====


function getSongStatus(song) {
  if (song.songStatus) return song.songStatus;

  const category = [
    song.category,
    song.type,
    song.tags
  ].flat().filter(Boolean).join(" ");

  if (category.includes("歌枠")) return "stream";

  if (
    category.includes("歌ってみた") ||
    category.includes("歌唱") ||
    category.includes("アルバム特典")
  ) {
    return "cover";
  }

  return "discovery";
}



function getStatusLabel(song) {
  const status = getSongStatus(song);

  if (status === "cover") return "🎤 歌ってみた投稿曲";
  if (status === "stream") return "🎶 歌枠で歌った曲";

  return "💎 予習候補曲";
}

function getStatusClass(song) {
  const status = getSongStatus(song);

  if (status === "cover") return "status-cover";
  if (status === "stream") return "status-stream";

  return "status-discovery";
}

// ===== 本家リンク =====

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

// ===== 曲一覧 =====

function showSongList() {
  songList.replaceChildren();

  songs.forEach(song => {
    const item = document.createElement("details");
    item.className = `song-item ${getStatusClass(song)}`;

    const heading = document.createElement("summary");
    heading.className = "song-heading";
    heading.textContent = `${getStatusLabel(song)}　${song.title}`;

    item.appendChild(heading);

    const info = document.createElement("div");
    info.className = "song-info";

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
    label.className = "study-label";

const check = document.createElement("input");
check.type = "checkbox";

check.checked = studiedSongs.includes(song.title);

check.addEventListener("change", () => {
  if (check.checked) {
    if (!studiedSongs.includes(song.title)) {
      studiedSongs.push(song.title);
    }
  } else {
    studiedSongs = studiedSongs.filter(
      title => title !== song.title
    );
  }

  saveStudy();
  updateStudyProgress();
});


    label.appendChild(check);
    label.appendChild(document.createTextNode(" 予習済み"));

    info.appendChild(label);

    item.appendChild(info);
    songList.appendChild(item);
  });
}

// ===== 1曲抽選 =====

function drawSong() {
  if (remainingSongs.length === 0) return null;

  const index = Math.floor(
    Math.random() * remainingSongs.length
  );

  const selected = remainingSongs[index];
  remainingSongs.splice(index, 1);

  return selected;
}

// ===== 結果表示 =====

function showResults() {
  resultArea.replaceChildren();

  results.forEach(song => {
    const card = document.createElement("div");
    card.className = `result-card ${getStatusClass(song)}`;
card.style.animationDelay = `${results.indexOf(song) * 0.08}s`;
    const status = document.createElement("div");
    status.className = "result-label";
    status.textContent = getStatusLabel(song);

    card.appendChild(status);

    const title = document.createElement("h3");
    title.className = "result-title";
    title.textContent = song.title;

    card.appendChild(title);

    const artist = document.createElement("p");
    artist.className = "result-artist";
    artist.textContent =
      `原曲アーティスト：${song.artist || song.creator || "未登録"}`;

    card.appendChild(artist);

    const tag = document.createElement("p");
    tag.className = "result-tags";
    tag.textContent = formatTags(song.tags);

    card.appendChild(tag);

    addOriginalLink(card, song);
// ===== ガチャ結果の予習チェック =====
const studyLabel = document.createElement("label");
studyLabel.className = "study-label";

const studyCheck = document.createElement("input");
studyCheck.type = "checkbox";
studyCheck.checked = studiedSongs.includes(song.title);

studyCheck.addEventListener("change", () => {
  if (studyCheck.checked) {
    if (!studiedSongs.includes(song.title)) {
      studiedSongs.push(song.title);
    }
  } else {
    studiedSongs = studiedSongs.filter(
      title => title !== song.title
    );
  }

  saveStudy();
  updateStudyProgress();

  // 曲一覧側のチェックにも反映
  const songChecks = document.querySelectorAll(
    "#song-list .study-label input"
  );

  songChecks.forEach((check, index) => {
    if (songs[index] && songs[index].title === song.title) {
      check.checked = studyCheck.checked;
    }
  });
});

studyLabel.appendChild(studyCheck);
studyLabel.appendChild(
  document.createTextNode(" 予習済み")
);

card.appendChild(studyLabel);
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

  capsule.textContent = "💎";

// ガチャの揺れアニメーション
capsule.classList.remove("gacha-shake");
void capsule.offsetWidth;
capsule.classList.add("gacha-shake");

// アニメーション終了後にクラスを戻す
capsule.addEventListener("animationend", () => {
  capsule.classList.remove("gacha-shake");
}, { once: true });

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

// ===== 予習データ管理 =====

// バックアップを書き出す
document.getElementById("export-study").addEventListener("click", () => {
  const backup = {
    version: 1,
    studiedSongs: studiedSongs
  };

  const blob = new Blob(
    [JSON.stringify(backup, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");

  a.href = url;
  a.download = "satomi-study-backup.json";
  a.click();

  URL.revokeObjectURL(url);
});

// 読み込みボタン
const importButton = document.getElementById("import-study");
const importFile = document.getElementById("import-study-file");

importButton.addEventListener("click", () => {
  importFile.click();
});

// バックアップを復元
importFile.addEventListener("change", () => {
  const file = importFile.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    try {
      const backup = JSON.parse(reader.result);

      if (
        backup.version !== 1 ||
        !Array.isArray(backup.studiedSongs) ||
        !backup.studiedSongs.every(title => typeof title === "string")
      ) {
        throw new Error("データ形式が違います");
      }

      const validTitles = new Set(songs.map(song => song.title));

      studiedSongs = [...new Set(backup.studiedSongs)]
        .filter(title => validTitles.has(title));

      saveStudy();

      document.querySelectorAll("#song-list .study-label input")
        .forEach((check, index) => {
          const song = songs[index];
          if (song) {
            check.checked = studiedSongs.includes(song.title);
          }
        });

      updateStudyProgress();
      alert("予習データを復元しました！🎀");

    } catch (error) {
      alert("読み込みに失敗しました。バックアップファイルを確認してね。");
    }
  };

  reader.readAsText(file);
  importFile.value = "";
});

// 予習データをリセット
document.getElementById("reset-study").addEventListener("click", () => {
  const confirmed = confirm(
    "本当に予習データをリセットする？\nこの操作は取り消せないよ！"
  );

  if (!confirmed) return;

  studiedSongs = [];
  saveStudy();

  document.querySelectorAll("#song-list .study-label input")
    .forEach(check => {
      check.checked = false;
    });

  updateStudyProgress();

  alert("予習データをリセットしたよ！");
});

updateStudyProgress();

