const tg = Telegram.WebApp;
tg.expand();

let data, currentNovel;

fetch("data.json")
  .then(res => res.json())
  .then(json => {
    data = json.novels;
    renderNovels();
  });

function renderNovels() {
  const list = document.getElementById("novelList");
  list.innerHTML = "";
  list.classList.remove("hidden");

  data.forEach(novel => {
    const div = document.createElement("div");
    div.className = "novel-card";
    div.innerHTML = `<h3>${novel.title}</h3><p>${novel.description}</p>`;
    div.onclick = () => openNovel(novel);
    list.appendChild(div);
  });
}

function openNovel(novel) {
  currentNovel = novel;
  document.getElementById("novelList").classList.add("hidden");
  document.getElementById("chapterList").classList.remove("hidden");
  document.getElementById("novelTitle").innerText = novel.title;

  const chapters = document.getElementById("chapters");
  chapters.innerHTML = "";

  novel.chapters.forEach((ch, i) => {
    const li = document.createElement("li");
    li.innerText = ch.title;
    li.onclick = () => openChapter(i);
    chapters.appendChild(li);
  });
}

function openChapter(index) {
  const ch = currentNovel.chapters[index];
  localStorage.setItem("lastChapter", index);

  document.getElementById("chapterList").classList.add("hidden");
  document.getElementById("reader").classList.remove("hidden");
  document.getElementById("chapterTitle").innerText = ch.title;
  document.getElementById("chapterContent").innerText = ch.content;
}

function showNovels() {
  document.getElementById("chapterList").classList.add("hidden");
  renderNovels();
}

function showChapters() {
  document.getElementById("reader").classList.add("hidden");
  document.getElementById("chapterList").classList.remove("hidden");
}