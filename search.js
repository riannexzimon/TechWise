// Simple topic search for the TechWise home page.
// It matches what the visitor types to a topic and opens the right page.
var topics = [
  { words: ["cpu", "processor"], url: "components.html#cpu" },
  { words: ["gpu", "graphics card", "graphics"], url: "components.html#gpu" },
  { words: ["ram", "memory"], url: "components.html#ram" },
  { words: ["motherboard"], url: "components.html#motherboard" },
  { words: ["ssd", "hdd", "storage"], url: "components.html#storage" },
  { words: ["power supply", "psu"], url: "components.html#psu" },
  { words: ["cooling", "cooler", "fan"], url: "components.html#cooling" },
  { words: ["pc case", "case"], url: "components.html#case" },
  { words: ["component", "components"], url: "components.html" },
  { words: ["laptop", "specifications", "specs", "battery", "refresh rate"], url: "laptop-guide.html" },
  { words: ["build", "compatibility", "sample builds", "price"], url: "build-pc.html" },
  { words: ["glossary", "quiz", "knowledge check", "fps", "benchmark", "cybersecurity", "learning"], url: "tech-learning.html" },
  { words: ["program", "programs", "gallery", "photos"], url: "programs-gallery.html" },
  { words: ["faq", "question", "contact", "email"], url: "faq-contact.html" },
  { words: ["about", "mission", "vision"], url: "about.html" }
];

function findTopic(text) {
  var q = text.toLowerCase().trim();
  if (q === "") { return null; }
  for (var i = 0; i < topics.length; i++) {
    for (var j = 0; j < topics[i].words.length; j++) {
      var w = topics[i].words[j];
      if (w === q) { return topics[i].url; }
    }
  }
  for (var a = 0; a < topics.length; a++) {
    for (var b = 0; b < topics[a].words.length; b++) {
      var word = topics[a].words[b];
      if (word.indexOf(q) !== -1 || q.indexOf(word) !== -1) { return topics[a].url; }
    }
  }
  return null;
}

var form = document.getElementById("site-search");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var message = document.getElementById("search-msg");
    var url = findTopic(document.getElementById("q").value);
    if (url) {
      location.href = url;
    } else {
      message.textContent = "No match found. Try a topic like CPU, RAM, SSD, laptop, build or glossary.";
    }
  });
}
