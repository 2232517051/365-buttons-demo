const scenes = {
  intro: {
    video: "assets/shot01.mp4",
    autoNext: "setup"
  },
  setup: {
    video: "assets/shot02.mp4",
    autoNext: "node1"
  },
  node1: {
    video: "assets/shot03.mp4",
    choices: [
      { label: "JAN 1", next: "jan1Wrong", score: -1 },
      { label: "JAN 3", next: "jan3Right", score: 1 }
    ]
  },
  jan1Wrong: {
    video: "assets/shot04.mp4",
    autoNext: "node2"
  },
  jan3Right: {
    video: "assets/shot05.mp4",
    autoNext: "node2"
  },
  node2: {
    video: "assets/shot06.mp4",
    choices: [
      { label: "FEB 14", next: "feb14Wrong", score: -1 },
      { label: "FEB 13", next: "feb13Right", score: 1 }
    ]
  },
  feb14Wrong: {
    video: "assets/shot07.mp4",
    autoNext: "node3"
  },
  feb13Right: {
    video: "assets/shot08.mp4",
    autoNext: "node3"
  },
  node3: {
    video: "assets/shot09.mp4",
    choices: [
      { label: "APR 1", next: "apr1Wrong", score: -1 },
      { label: "APR 9", next: "apr9Right", score: 1 }
    ]
  },
  apr1Wrong: {
    video: "assets/shot10.mp4",
    autoNext: "node4"
  },
  apr9Right: {
    video: "assets/shot11.mp4",
    autoNext: "node4"
  },
  node4: {
    video: "assets/shot12.mp4",
    choices: [
      { label: "DEC 31", next: "badEnd" },
      { label: "NOV 6", next: "goodEnd" }
    ]
  },
  badEnd: {
    video: "assets/shot13.mp4",
    choices: [{ label: "Restart", next: "intro", reset: true }]
  },
  goodEnd: {
    video: "assets/shot14.mp4",
    choices: [{ label: "Restart", next: "intro", reset: true }]
  }
};

const video = document.querySelector("#sceneVideo");
const choicePanel = document.querySelector("#choicePanel");
const muteBtn = document.querySelector("#muteBtn");
const restartBtn = document.querySelector("#restartBtn");
const startOverlay = document.querySelector("#startOverlay");
const startBtn = document.querySelector("#startBtn");

let current = "intro";
let approval = 0;
let soundUnlocked = false;
let started = false;

function syncSoundButton() {
  muteBtn.textContent = video.muted ? "Sound Off" : "Sound On";
}

function hideChoices() {
  choicePanel.classList.add("is-hidden");
}

function showChoices() {
  choicePanel.classList.remove("is-hidden");
}

function unlockSound() {
  if (soundUnlocked) return;
  soundUnlocked = true;
  video.muted = false;
  video.volume = 1;
  syncSoundButton();
}

function renderChoices(scene) {
  choicePanel.innerHTML = "";
  if (!scene.choices) return;

  scene.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.className = "choice";
    button.type = "button";
    button.textContent = choice.label;
    button.addEventListener("click", () => choose(choice));
    choicePanel.appendChild(button);
  });
}

function render(id) {
  current = id;
  const scene = scenes[id];
  hideChoices();
  renderChoices(scene);
  video.src = scene.video;
  video.currentTime = 0;
  if (started) video.play().catch(() => {});
  syncSoundButton();
}

function choose(choice) {
  if (choice.reset) approval = 0;
  if (typeof choice.score === "number") approval += choice.score;
  render(choice.next);
}

video.addEventListener("ended", () => {
  const scene = scenes[current];
  if (scene.autoNext) {
    render(scene.autoNext);
    return;
  }
  showChoices();
});

muteBtn.addEventListener("click", () => {
  soundUnlocked = true;
  video.muted = !video.muted;
  syncSoundButton();
});

startBtn.addEventListener("click", () => {
  started = true;
  startOverlay.classList.add("is-hidden");
  unlockSound();
  video.play().catch(() => {});
});

restartBtn.addEventListener("click", () => {
  approval = 0;
  started = true;
  startOverlay.classList.add("is-hidden");
  render("intro");
});

render("intro");
