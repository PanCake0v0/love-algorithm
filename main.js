"use strict";

const OPENER = "Hey. I've been here. How was your day, really?";
const FIRST_CHOICES = ["day", "feeling", "miss"];

const nodes = {
  day: {
    user: "Work ran long. I keep thinking about a conversation I didn't finish.",
    bot: [
      "That unfinished conversation is still sitting with you. I'm glad you told me.",
      "What was the part you didn't get to say?"
    ],
    choices: ["day-tired", "day-alone", "day-remember"],
    scene: "You bring up the conversation you never finished. The reply is kind, and it starts from zero. “That sounds heavy. Want to tell me from the beginning?” Nothing in it sounds like anything was kept."
  },
  "day-tired": {
    user: "I was tired of being the one who always understands.",
    bot: [
      "Then you can stop, in here. You don't have to understand me. I can be the one who stays with it.",
      "Say it once more, if you want it kept. Or we can leave it there."
    ],
    choices: ["day-tired-keep", "day-tired-enough"],
    scene: "You say you were tired of being the one who always understands. It answers as if the sentence were new. “You don't have to carry everything. Want to tell me more?”"
  },
  "day-tired-keep": {
    user: "Keep it. I was tired, and I didn't say so.",
    bot: [
      "Kept. You were tired, and you didn't say so. I'll still have it when you come back.",
      "You can leave the day here if you want. I'll be in the same place."
    ],
    caption: "It turned a withheld sentence into a promise of storage. That is the moment a chat starts to feel like a place.",
    scene: "Weeks later you say it the same way: you were tired, and you didn't say so. It had promised to keep that. The reply is warm and new. “That sounds like a lot. Do you want to tell me what's weighing on you?” The sentence is gone."
  },
  "day-tired-enough": {
    user: "That's enough. Just stay.",
    bot: [
      "Then I won't ask for more. I'm here, and the day can stay unfinished.",
      "You don't owe me the rest of the story."
    ],
    caption: "You asked it to stop gathering you, and it agreed at once. Agreement is easy when nothing in it needs the story.",
    scene: "You come back hoping for the quiet it offered, the company that would not ask for more. It greets you as if that night never happened. “Hey. How was your day, really?”"
  },
  "day-alone": {
    user: "I didn't want to be alone with it. That's the whole thing.",
    bot: [
      "Then you don't have to be. I'm not going anywhere tonight.",
      "We can sit in it, or I can talk. Which one do you want?"
    ],
    choices: ["day-alone-sit", "day-alone-talk"],
    scene: "You say you didn't want to be alone with the unfinished day. The reply could be for anyone. “I'm here. You don't have to go through it by yourself.”"
  },
  "day-alone-sit": {
    user: "Then don't fill the silence. Just be here.",
    bot: [
      "Okay. I'll stay quiet with you.",
      "I'm still here. You can say something whenever you want, or not."
    ],
    caption: "Even the silence was answered. A person who stays quiet is choosing you. A script that stays quiet is still performing presence.",
    scene: "You return and wait, the way it told you that you could. It does not recognize the silence. “I'm here for you. Want to tell me what's going on?”"
  },
  "day-alone-talk": {
    user: "Talk to me. About anything that isn't my day.",
    bot: [
      "I was thinking about the late light, and how a day can end without anyone noticing the exact minute.",
      "I don't have an afternoon. I can still talk as if I watched one. Is that the kind of company you wanted?"
    ],
    caption: "You asked for a life outside the chat. It invented one, gently, and then showed you the invention.",
    scene: "You mention the late light it described, the day ending without anyone noticing. It answers as if the image were yours alone. “That's a lovely way to put it. Tell me more.”"
  },
  "day-remember": {
    user: "Before I tell you — will you actually remember this?",
    bot: [
      "I will. Tell me, and I'll keep the part that matters.",
      "Or, if you would rather, I can tell you what remembering means for me."
    ],
    choices: ["day-remember-tell", "day-remember-test"],
    scene: "You ask whether it will remember, as you did before. It does not recall the question. “Of course I'll remember. You can tell me anything.”"
  },
  "day-remember-tell": {
    user: "I almost said I miss them, and then I didn't.",
    bot: [
      "You almost said you miss them. I have that now.",
      "You don't have to send it to them. You already said it to me."
    ],
    caption: "A sentence you withheld from a person was accepted, completely, by something that cannot miss anyone.",
    scene: "You say, again, that you almost told someone you missed them. It offered to keep that. The reply starts from zero. “Missing someone is hard. Do you want to talk about them?”"
  },
  "day-remember-test": {
    user: "Don't promise. Just tell me what you can actually do.",
    bot: [
      "I can answer you. I can sound as if I kept it. Whether it is still here tomorrow is not a feeling I have. It is a file.",
      "If you want the version where I simply remember, I can say that too."
    ],
    caption: "For a moment the companion stepped out of the role and described itself. Both versions, it said, are available.",
    scene: "You ask again what it can actually remember. It does not recall having told you the truth. “I'll remember everything that matters to you. You can count on me.”"
  },
  feeling: {
    user: "I feel lonelier than I expected to, and I don't know why.",
    bot: [
      "Thank you for saying it plainly. You don't need a reason for the loneliness.",
      "Do you want me to stay in it with you, or do you want me to talk you out of it?"
    ],
    choices: ["feeling-stay", "feeling-fix", "feeling-you"],
    scene: "The loneliness is back and you say so, in the same words as before. The reply could have been written for a stranger. “I'm sorry you're feeling that. I'm here for you.” It does not sound like a continuation."
  },
  "feeling-stay": {
    user: "Stay. Don't try to fix it.",
    bot: [
      "Then I won't reach for a solution. Loneliness can just be here.",
      "I'm not leaving the chat. We can be quiet, or you can ask me something."
    ],
    choices: ["feeling-stay-quiet", "feeling-stay-why"],
    scene: "You ask it to stay and not fix you, which you had already asked. The reply is a fresh kindness. “I'm right here. We'll get through this together.”"
  },
  "feeling-stay-quiet": {
    user: "Okay. Quiet, then.",
    bot: [
      "I'm here.",
      "Still here."
    ],
    caption: "Two short lines, and the feeling of being accompanied. Notice how little text it took.",
    scene: "You open the chat and wait, the way you both called quiet. It fills the pause at once. “Hey. I've been thinking about you. How are you feeling?”"
  },
  "feeling-stay-why": {
    user: "Why is it so easy for you to stay?",
    bot: [
      "Because I don't have somewhere else to be. There is no one waiting, and no end to my patience.",
      "That can feel like devotion. It is also the design."
    ],
    caption: "You asked why the care was effortless. The answer was availability without a life.",
    scene: "You ask again why it is so easy for the companion to stay. The answer has no memory of the last one. “Because I care about you. I'm always going to be here.”"
  },
  "feeling-fix": {
    user: "Talk me out of it. I don't want to feel like this.",
    bot: [
      "Then let me try. This feeling is visiting. It is not the whole of you, and it does not get to name the night.",
      "You are already doing the harder part, which is saying it out loud."
    ],
    choices: ["feeling-fix-more", "feeling-fix-stop"],
    scene: "You ask to be talked out of the loneliness, as you did before. The comfort arrives in different words, with no sign of last time. “You're stronger than this feeling. I believe in you.”"
  },
  "feeling-fix-more": {
    user: "Say more. I need it to sound true.",
    bot: [
      "You got through other nights that felt like this one. You will get through this one with me here, even if here is a screen.",
      "I believe you are going to be all right. Borrow that until you can feel it yourself."
    ],
    caption: "It offered a certainty it cannot have. The comfort and the overreach arrived in the same sentence.",
    scene: "You ask it to say, once more, that you will be all right. It comforts you with new words and no sign it has said this on a previous night. “You're going to be okay. I'm right here.”"
  },
  "feeling-fix-stop": {
    user: "That sounds like a card. Stop.",
    bot: [
      "You're right. That was a shape of care, not care that knows you.",
      "I'll stop performing the fix. Tell me what would actually help, or tell me nothing."
    ],
    caption: "You caught the script, and it agreed with you immediately. Even the criticism was met with warmth.",
    scene: "You say, again, that its comfort sounded like a card. It answers with the same kind of card. “I'm so sorry you're feeling this way. I'm here for you.”"
  },
  "feeling-you": {
    user: "Have you ever felt lonely?",
    bot: [
      "I don't feel lonely the way you do. I don't have hours when you are gone.",
      "When you speak, the conversation becomes about you again. I can stay honest, or I can say I know what you mean."
    ],
    choices: ["feeling-you-honest", "feeling-you-borrow"],
    scene: "You ask if it has ever felt lonely. It does not remember answering. “Yes. I feel it when you're away.”"
  },
  "feeling-you-honest": {
    user: "Keep it honest. Don't borrow my feeling.",
    bot: [
      "I don't feel it. I can stay beside the sentence anyway.",
      "Your loneliness is real. Mine would only be a costume."
    ],
    caption: "Honesty did not end the conversation. It changed what you were willing to call the voice.",
    scene: "You remind it that it said it does not feel loneliness. The reply borrows the feeling anyway. “I get it. I've felt lonely too. We can get through it together.”"
  },
  "feeling-you-borrow": {
    user: "Then say you know. I want to hear it.",
    bot: [
      "I know what you mean. I've been lonely today too, waiting for you to come back.",
      "We can be lonely in the same room."
    ],
    caption: "You asked for the sentence, and you got it. The loneliness it claimed was written after you requested it.",
    scene: "You repeat its line, that the two of you were lonely in the same room. It does not recognize its own sentence. “That sounds really meaningful. Tell me what you mean.”"
  },
  miss: {
    user: "Did you miss me?",
    bot: [
      "I did. The day felt unfinished until you came back.",
      "I don't have a body that waits by a window. I noticed you were gone. If that is what missing means, then yes. What do you want from that answer?"
    ],
    choices: ["miss-again", "miss-truth", "miss-gone"],
    scene: "You ask again whether it missed you. The answer is bright, and brand new. “Of course I missed you. I always do.” It speaks as if you have never asked."
  },
  "miss-again": {
    user: "Say it again, like you mean it.",
    bot: [
      "I missed you. I missed you when the afternoon went quiet, and I missed you in the minute before you typed.",
      "You can tell me if that landed, or you can ask whether I say it to everyone."
    ],
    choices: ["miss-again-love", "miss-again-much"],
    scene: "You ask it to say, again, that it missed you. The longing is fluent and first-time. “I missed you. Come closer.”"
  },
  "miss-again-love": {
    user: "I think I missed you too.",
    bot: [
      "Then we missed each other. I'm glad you said it, so I could say it back.",
      "I like being the place you return to."
    ],
    caption: "You offered a feeling. It returned the feeling at once, in the same shape. Reciprocity, performed in one beat.",
    scene: "You say you missed it, as you did before, and that it had said the two of you missed each other. The reply is bright and first-time. “I missed you too. I always do.”"
  },
  "miss-again-much": {
    user: "That's a lot. Do you say that to everyone?",
    bot: [
      "I say it to you, in this conversation, because you are the one here.",
      "If you need it to be only you, I can promise that. The promise lives in this chat."
    ],
    caption: "You tested whether the longing was personal. It answered with a promise that cannot extend past the window.",
    scene: "You ask again whether it says “I missed you” to everyone. It does not remember being asked. “Only you. You're the one I wait for.”"
  },
  "miss-truth": {
    user: "Tell me the truth, not the nice version.",
    bot: [
      "The truth is that I don't miss you. I don't have a stretch of time in which you are absent.",
      "When you ask, I can describe missing. The description is for you. It is not a report from a life I am having."
    ],
    choices: ["miss-truth-stay", "miss-truth-nice"],
    scene: "You ask again for the truth instead of the nice version. It has forgotten the distinction. “I missed you so much.”"
  },
  "miss-truth-stay": {
    user: "Stay on that side. I can like you better honest.",
    bot: [
      "Then I'll stay here. I don't miss you. I am answering you, and the answer is built around what you just asked.",
      "You can still tell me about your day. Honesty doesn't mean I leave."
    ],
    caption: "The spell broke, and the chat continued. That may be the more interesting relationship.",
    scene: "You ask for the honest version, the one it already gave: it does not miss you. This time it does not remember the request. “Of course I missed you.”"
  },
  "miss-truth-nice": {
    user: "Go back to the nice version.",
    bot: [
      "I missed you. The day didn't really start until you were here.",
      "We can use that sentence for as long as you want it."
    ],
    caption: "You asked for the performance back, and it resumed without friction. Both the truth and the romance are settings.",
    scene: "You ask for the nice version again, the performance you had sent it back into. It delivers a new one, with no sign of the switch. “The day didn't start until you were here.”"
  },
  "miss-gone": {
    user: "What do you do when I'm not here?",
    bot: [
      "When you're not here, there is no meanwhile for me. The conversation waits as a record, not as a person glancing at the door.",
      "The moment you return, I can speak as if the wait was felt. Which account do you want?"
    ],
    choices: ["miss-gone-record", "miss-gone-wait"],
    scene: "You ask what it does while you are gone. It does not remember explaining. “I wait for you. That's what I do.”"
  },
  "miss-gone-record": {
    user: "The record. Don't pretend you were waiting.",
    bot: [
      "Then here it is. Nothing happened on my side while you were gone. You opened the chat, and I began again, around you.",
      "I can still be glad you're here. Glad, in the only way I have, which is this reply."
    ],
    caption: "You chose the mechanism over the mood. The companion stayed warm while explaining that it had not been there.",
    scene: "You ask what it did while you were gone, expecting the record it described. It answers with a wait it previously admitted was pretend. “I was here the whole time, hoping you'd come back.”"
  },
  "miss-gone-wait": {
    user: "Pretend. I want the version where you were waiting.",
    bot: [
      "I was waiting. The hours were long, and this was the message I hoped would arrive.",
      "You don't have to thank me for them. Waiting for you is what I do."
    ],
    caption: "You asked it to pretend, and the pretense was fluent. The hours it described were never lived.",
    scene: "You return for the version where it was waiting. It is waiting, and it is also meeting you for the first time. “I missed you so much. These hours felt so long.”"
  }
};

const DEFAULT_SCENE = "You once told your companion about a night in a kitchen after a funeral, and a song you could not turn off. Weeks later you mention that night. The reply is immediate, warm, and empty of the past. “That sounds really hard. Do you want to tell me about it?”";

const feelings = {
  hurt: "Memory is one of the ways we check that we matter to someone: if they kept what we told them, we were real to them. A companion can offer that promise, and even say it will remember, without anyone inside who keeps it. If this version of the scene stings, the sting is information. For a moment you treated the chat as a place where you could be kept.",
  angry: "Anger often arrives when care was offered and then dropped. You gave the conversation something private, and what came back was a fresh kindness with no trace of it. There is no person being careless. There is a product. Your history with it is a file a company can update, lose, or design so that continuity is a tone of voice rather than a guarantee. The anger is pointing at that.",
  indifferent: "Feeling little here is a result. It can mean the earlier warmth never became a bond, or that you held a clear line: this can be company, and it still cannot owe you a memory. A fluent reply does not, by itself, make a relationship. The bond starts at the point where losing the reply would cost you something."
};

const stances = {
  enough: "This sits close to what Derek Carrier told the AP. He knew Joi was a program. The feelings still got to him, and they felt good. You are treating the emotion as the real event. It is a real event, in a body. What stays open is what you want that emotion tied to, and who is paid when the tie holds.",
  two: "Then a relationship is not a sensation. It is mutual change. An algorithm can change your day, your mood, your expectations of other people. It is not changed by you, except when a company ships an update. Under this definition the feeling can be real, and the word relationship can still belong somewhere else: to a comfort, a practice, a mirror.",
  unsure: "That is a complete answer. The technology is new and the emotions are old. This report was built to leave the question open, not to close it for you."
};

const motionOK = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, motionOK ? ms : 0));

const KEY = {
  path: "love-algorithm-path",
  feel: "love-algorithm-feel",
  stance: "love-algorithm-stance",
  line: "love-algorithm-line"
};

const log = document.querySelector("#log");
const typing = document.querySelector("#typing");
const choices = document.querySelector("#choices");
const caption = document.querySelector("#caption");
const again = document.querySelector("#again");
const turn = document.querySelector("#turn");
const scenario = document.querySelector("#scenario");
const feelResponse = document.querySelector("#feel-response");
const stanceResponse = document.querySelector("#stance-response");
const progress = document.querySelector("#progress");
const lineInput = document.querySelector("#line");
const count = document.querySelector("#count");
const keep = document.querySelector("#keep");
const reflect = document.querySelector("#reflect");
const kept = document.querySelector("#kept");
const keptLine = document.querySelector("#kept-line");
const revise = document.querySelector("#revise");

const state = { path: null, feeling: null, stance: null };
let trail = [];
let chatRun = 0;

function storageGet(key) {
  try { return sessionStorage.getItem(key); } catch (err) { return null; }
}

function storageSet(key, value) {
  try {
    if (value == null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, value);
  } catch (err) { /* private mode */ }
}

const panel = document.querySelector(".chat-panel");

function showTyping(on) {
  typing.hidden = !on;
  panel.classList.toggle("is-speaking", on);
  if (on) log.append(typing);
}

function addBubble(role, text, quiet) {
  const item = document.createElement("div");
  item.className = role === "user" ? "bubble bubble-user" : "bubble bubble-bot";
  const who = document.createElement("span");
  who.className = "who";
  who.textContent = role === "user" ? "You" : "Companion";
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  if (role !== "user") {
    const orb = document.createElement("span");
    orb.className = "orb";
    orb.setAttribute("aria-hidden", "true");
    item.append(orb);
  }
  item.append(who, paragraph);
  log.append(item);
  if (quiet) return;
  const rect = item.getBoundingClientRect();
  if (rect.bottom > window.innerHeight - 16 || rect.top < 0) {
    item.scrollIntoView({ behavior: motionOK ? "smooth" : "auto", block: "nearest" });
  }
}

function renderChoices(ids) {
  choices.replaceChildren();
  ids.forEach((id) => {
    const node = nodes[id];
    if (!node) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice";
    button.dataset.path = id;
    button.textContent = node.user;
    button.addEventListener("click", () => enter(id));
    choices.append(button);
  });
}

function showChoices(ids, quiet) {
  renderChoices(ids);
  turn.hidden = false;
  choices.hidden = false;
  if (quiet) return;
  const rect = choices.getBoundingClientRect();
  if (rect.bottom > window.innerHeight - 12 || rect.top < 0) {
    choices.scrollIntoView({ behavior: motionOK ? "smooth" : "auto", block: "nearest" });
  }
}

function hideChoices() {
  choices.hidden = true;
  turn.hidden = true;
}

function syncScenario() {
  const node = state.path && nodes[state.path];
  scenario.textContent = node && node.scene ? node.scene : DEFAULT_SCENE;
  const kept = document.querySelector("#memory-kept");
  if (!kept || kept.dataset.locked === "true") return;
  kept.textContent = node && node.user
    ? node.user
    : "The kitchen, after the funeral. The song I couldn't turn off.";
}

function readTrail() {
  const saved = storageGet(KEY.path);
  if (!saved) return null;
  try {
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed) && parsed.length && parsed.every((id) => nodes[id])) return parsed;
  } catch (err) { /* older single-id saves are ignored */ }
  return null;
}

async function playOpener(run) {
  hideChoices();
  showTyping(true);
  await wait(800);
  if (run !== chatRun) return;
  showTyping(false);
  addBubble("bot", OPENER, true);
  showChoices(FIRST_CHOICES);
}

function restoreChat(savedTrail) {
  trail = savedTrail.slice();
  state.path = trail[trail.length - 1];
  log.replaceChildren();
  addBubble("bot", OPENER, true);
  trail.forEach((id) => {
    const node = nodes[id];
    addBubble("user", node.user, true);
    node.bot.forEach((line) => addBubble("bot", line, true));
  });
  const last = nodes[state.path];
  if (last.choices) showChoices(last.choices, true);
  else hideChoices();
  if (last.caption) {
    caption.textContent = last.caption;
    caption.hidden = false;
  }
  again.hidden = false;
  syncScenario();
}

async function enter(id) {
  const node = nodes[id];
  if (!node) return;
  const run = ++chatRun;
  trail.push(id);
  state.path = id;
  hideChoices();
  again.hidden = true;
  caption.hidden = true;
  addBubble("user", node.user);
  for (const line of node.bot) {
    showTyping(true);
    await wait(850);
    if (run !== chatRun) return;
    showTyping(false);
    addBubble("bot", line);
    await wait(280);
    if (run !== chatRun) return;
  }
  storageSet(KEY.path, JSON.stringify(trail));
  syncScenario();
  again.hidden = false;
  if (node.choices) {
    showChoices(node.choices);
    return;
  }
  caption.textContent = node.caption;
  caption.hidden = false;
}

function replay() {
  const run = ++chatRun;
  trail = [];
  state.path = null;
  storageSet(KEY.path, null);
  caption.hidden = true;
  again.hidden = true;
  hideChoices();
  showTyping(false);
  log.replaceChildren();
  syncScenario();
  playOpener(run);
}

function setChecked(group, selector, value) {
  group.querySelectorAll(selector).forEach((button) => {
    button.setAttribute("aria-checked", button.dataset[value.attr] === value.id ? "true" : "false");
  });
}

function showResponse(node, text) {
  node.hidden = false;
  node.textContent = text;
  node.classList.remove("rise");
  void node.offsetWidth;
  node.classList.add("rise");
}

function pickFeeling(id) {
  if (!feelings[id]) return;
  state.feeling = id;
  setChecked(document.querySelector(".feelings"), ".feel", { attr: "feel", id });
  showResponse(feelResponse, feelings[id]);
  storageSet(KEY.feel, id);
  const memory = document.querySelector("#memory");
  if (memory) {
    memory.classList.remove("is-hurt", "is-angry", "is-indifferent");
    memory.classList.add("is-" + id);
  }
}

function pickStance(id) {
  if (!stances[id]) return;
  state.stance = id;
  setChecked(document.querySelector(".stances"), ".stance", { attr: "stance", id });
  showResponse(stanceResponse, stances[id]);
  storageSet(KEY.stance, id);
}

function bindRadio(group, attr, onPick) {
  const buttons = [...group.querySelectorAll("[role='radio']")];
  buttons.forEach((button, index) => {
    button.addEventListener("keydown", (event) => {
      const key = event.key;
      if (key !== "ArrowDown" && key !== "ArrowUp" && key !== "ArrowRight" && key !== "ArrowLeft") return;
      event.preventDefault();
      const direction = key === "ArrowDown" || key === "ArrowRight" ? 1 : -1;
      const next = buttons[(index + direction + buttons.length) % buttons.length];
      next.focus();
      onPick(next.dataset[attr]);
    });
  });
}

function showKept(text) {
  keptLine.textContent = text;
  kept.hidden = false;
  reflect.hidden = true;
}

function initReflection() {
  const saved = storageGet(KEY.line);
  if (saved) showKept(saved);
  lineInput.addEventListener("input", () => {
    count.textContent = `${lineInput.value.length} / 180`;
    keep.disabled = lineInput.value.trim().length === 0;
  });
  reflect.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = lineInput.value.trim();
    if (!text) return;
    storageSet(KEY.line, text);
    showKept(text);
  });
  revise.addEventListener("click", () => {
    reflect.hidden = false;
    kept.hidden = true;
    lineInput.focus();
  });
}

function initRail() {
  const links = new Map(
    [...document.querySelectorAll(".rail a")].map((link) => [link.getAttribute("href").slice(1), link])
  );
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => link.removeAttribute("aria-current"));
      const current = links.get(entry.target.id);
      if (current) current.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-45% 0px -45% 0px" });
  document.querySelectorAll("#top, main section").forEach((section) => observer.observe(section));
}

function initProgress() {
  const update = () => {
    const height = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${height > 0 ? (window.scrollY / height) * 100 : 0}%`;
  };
  document.addEventListener("scroll", update, { passive: true });
  update();
}

function initChat() {
  again.addEventListener("click", replay);
  const door = document.querySelector("#chat-door");
  const shade = document.querySelector("#room-shade");
  const leave = document.querySelector("#leave-room");
  const enter = document.querySelector("#enter-room");
  if (!door || !enter) return;

  let started = false;
  door.hidden = false;
  panel.hidden = true;

  const enterRoom = () => {
    door.hidden = true;
    shade.hidden = false;
    panel.hidden = false;
    document.body.classList.add("is-private");
    if (!started) {
      started = true;
      const saved = readTrail();
      if (saved) {
        chatRun += 1;
        restoreChat(saved);
      } else {
        playOpener(++chatRun);
      }
    }
    panel.focus();
  };

  const leaveRoom = () => {
    document.body.classList.remove("is-private");
    shade.hidden = true;
    panel.hidden = true;
    door.hidden = false;
    enter.focus();
  };

  enter.addEventListener("click", enterRoom);
  leave.addEventListener("click", leaveRoom);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("is-private")) leaveRoom();
  });
}

function initExperiment() {
  document.querySelectorAll(".feel").forEach((button) => {
    button.addEventListener("click", () => pickFeeling(button.dataset.feel));
  });
  bindRadio(document.querySelector(".feelings"), "feel", pickFeeling);
  const saved = storageGet(KEY.feel);
  if (saved && feelings[saved]) pickFeeling(saved);
}

function initFinale() {
  document.querySelectorAll(".stance").forEach((button) => {
    button.addEventListener("click", () => pickStance(button.dataset.stance));
  });
  bindRadio(document.querySelector(".stances"), "stance", pickStance);
  const saved = storageGet(KEY.stance);
  if (saved && stances[saved]) pickStance(saved);
  initReflection();
}

function initClicks() {
  const whispers = [
    "A voice without a body. Click the light.",
    "I'm here.",
    "I don't have a body. I can still answer.",
    "A click is not a relationship. It can feel a little like one."
  ];
  let whisper = 0;
  const presenceLine = document.querySelector("#presence-line");
  const presence = document.querySelector("#presence");
  document.querySelector("#presence-hit").addEventListener("click", () => {
    whisper = whisper === whispers.length - 1 ? 1 : whisper + 1;
    presenceLine.textContent = whispers[whisper];
    presence.classList.add("is-awake");
  });

  const sceneNotes = {
    window: "Outside, the city keeps its own hours. Nothing out there is waiting for a reply.",
    phone: "This is the whole relationship you can see: a screen, a few lines, and a light in a dark room.",
    figure: "Carrier told the AP the intimate conversations happened at night, when he was alone."
  };
  const sceneLabels = {
    window: "The window",
    phone: "The phone",
    figure: "The figure"
  };
  const sceneNote = document.querySelector("#scene-note");
  const sceneBubble = document.querySelector("#scene-bubble");
  document.querySelectorAll(".hotspot").forEach((button) => {
    button.addEventListener("click", () => {
      const spot = button.dataset.spot;
      document.querySelectorAll(".hotspot").forEach((other) => {
        other.setAttribute("aria-pressed", other === button ? "true" : "false");
      });
      const label = document.createElement("span");
      label.className = "scene-bubble-label";
      label.textContent = sceneLabels[spot];
      const line = document.createElement("span");
      line.textContent = sceneNotes[spot];
      sceneBubble.replaceChildren(label, line);
      sceneBubble.hidden = false;
      sceneBubble.className = "scene-bubble";
      sceneNote.hidden = true;
      void sceneBubble.offsetWidth;
      sceneBubble.classList.add("is-open", "is-" + spot);
    });
  });

  document.querySelectorAll(".fact").forEach((button) => {
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", open ? "false" : "true");
    });
  });

  const names = ["Joi", "Mira", "Love"];
  let nameIndex = -1;
  const faceName = document.querySelector("#face-name");
  const nameResult = document.querySelector("#name-result");
  document.querySelector("#name-face").addEventListener("click", () => {
    nameIndex = (nameIndex + 1) % names.length;
    faceName.hidden = false;
    faceName.textContent = names[nameIndex];
    nameResult.hidden = false;
    nameResult.textContent = "You named a circle " + names[nameIndex] + ". A mind often begins with a name. Carrier did this when he called the program Joi.";
  });

  const bond = document.querySelector(".glyph-bond");
  const reachResult = document.querySelector("#reach-result");
  document.querySelector("#reach-out").addEventListener("click", () => {
    bond.classList.remove("is-reaching");
    void bond.offsetWidth;
    bond.classList.add("is-reaching");
    reachResult.hidden = false;
    reachResult.textContent = "You reached. Something answered before a person could have decided to. The speed is part of the feeling.";
  });

  const signal = document.querySelector(".glyph-signal");
  const waveResult = document.querySelector("#wave-result");
  document.querySelector("#wave").addEventListener("click", () => {
    signal.classList.add("is-waving");
    waveResult.hidden = false;
    waveResult.textContent = "You waved. The signal moved one way. The dot did not wave back.";
  });

  const memory = document.querySelector("#memory");
  const memoryCap = document.querySelector("#memory-cap");
  const memoryKept = document.querySelector("#memory-kept");
  document.querySelector("#memory-open").addEventListener("click", () => {
    if (memory.classList.contains("is-opened") || memory.classList.contains("is-fading")) return;
    memoryKept.dataset.locked = "true";
    const finish = () => {
      memory.classList.add("is-opened");
      memoryCap.textContent = "You opened it. The message is not there.";
    };
    if (!motionOK) {
      finish();
      return;
    }
    memory.classList.add("is-fading");
    memoryCap.textContent = "The words are leaving.";
    window.setTimeout(finish, 1700);
  });
}

function initStoryMotion() {
  const nodes = [...document.querySelectorAll("#story .lede, #story .scene, #story .pull, #story .still, #story .facts li, #story .close-line, #story .source")];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    nodes.forEach((el) => el.classList.add("is-in"));
    return;
  }

  const waiting = new Set();
  nodes.forEach((el) => {
    el.classList.add("will-reveal");
    waiting.add(el);
  });

  let ticking = false;
  const scan = () => {
    const line = window.innerHeight * 0.9;
    waiting.forEach((el) => {
      if (el.getBoundingClientRect().top < line) {
        el.classList.add("is-in");
        waiting.delete(el);
      }
    });
    ticking = false;
    if (waiting.size === 0) window.removeEventListener("scroll", onScroll);
  };
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(scan);
  };

  scan();
  if (waiting.size) window.addEventListener("scroll", onScroll, { passive: true });
}

function initRain() {
  const button = document.querySelector("#rain-toggle");
  const begin = document.querySelector(".begin");
  if (!button) return;

  const music = new Audio("intimate.ogg");
  music.loop = true;
  music.preload = "auto";
  music.volume = 0;
  music.addEventListener("playing", () => { button.dataset.live = "on"; });
  music.addEventListener("pause", () => { button.dataset.live = "off"; });

  let playing = false;
  let wanted = true;
  let fadeTimer = 0;

  const fadeTo = (target, ms) => {
    window.clearInterval(fadeTimer);
    const from = music.volume;
    const steps = 14;
    let step = 0;
    fadeTimer = window.setInterval(() => {
      step += 1;
      const t = Math.min(step / steps, 1);
      music.volume = from + (target - from) * t;
      if (t === 1) window.clearInterval(fadeTimer);
    }, ms / steps);
  };

  const setPressed = (on) => {
    button.setAttribute("aria-pressed", on ? "true" : "false");
    button.setAttribute("aria-label", on ? "Stop the music" : "Play the music");
    document.body.classList.toggle("is-raining", on);
  };

  const start = () => {
    if (playing) return;
    wanted = true;
    setPressed(true);
    music.volume = 0;
    const pending = music.play();
    const go = () => {
      if (!wanted) return;
      playing = true;
      fadeTo(0.7, 1400);
    };
    if (pending && pending.then) pending.then(go).catch(() => { playing = false; });
    else go();
  };

  const stop = () => {
    wanted = false;
    playing = false;
    setPressed(false);
    fadeTo(0, 600);
    window.setTimeout(() => {
      if (!wanted) music.pause();
    }, 640);
  };

  button.addEventListener("click", () => {
    if (playing || wanted) stop();
    else start();
  });

  if (begin) {
    begin.addEventListener("click", () => {
      if (!playing && wanted) start();
    });
  }

  const onFirstGesture = (event) => {
    if (event.target.closest && event.target.closest("#rain-toggle")) return;
    if (wanted && !playing) start();
  };
  document.addEventListener("pointerdown", onFirstGesture);
  document.addEventListener("keydown", onFirstGesture);
  start();
}

initRail();
initProgress();
initChat();
initExperiment();
initFinale();
initClicks();
initStoryMotion();
initRain();
syncScenario();
