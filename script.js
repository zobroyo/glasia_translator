
const glasianDictionary = {
    "my": "boot",
    "name": "lami",
    "what's": "boot",
    "your": "lama",
    "yes": "ee",
    "no": "gla",
    "give": "sahur",
    "me": "",
    "rubix": "tu",
    "cube": "tu",
    "rock": "moooooo",
    "spoon": "inglezia",
    "water": "wa",
    "what": "boot",
    "indian": "ding ding ding",
    "food": "chom chom",
    "friend": "dookie",
    "enemy": "grunga",
    "fire": "skrrrah",
    "cold": "brrrr",
    "house": "glumbop",
    "car": "zoom zoom",
    "phone": "bip bip",
    "computer": "zzzapp",
    "light": "blinko",
    "dark": "glooma",
    "night": "snoozah",
    "day": "wakka",
    "run": "zooma",
    "walk": "plod plod",
    "jump": "boinga",
    "fall": "flump",
    "help": "sahur gla",
    "stop": "nah nah",
    "go": "yee yee",
    "toilet": "poop chamber",
    "door": "click clack",
    "chair": "butt holder",
    "tree": "swish swish",
    "cat": "mewmew",
    "dog": "arf arf",
    "fish": "blub blub",
    "human": "beep bop",
    "school": "pain box",
    "work": "grind grind",
    "game": "funfun",
    "fortnite": "tu tu blammo",
    "roblox": "blox blox",
    "minecraft": "diggy diggy",
    "shark": "chompa chompa",
    "attack": "sahur skrrrah",
    "love": "mush mush",
    "hate": "bleh bleh",
    "ok": "ee gla",
    "thank": "sahur",
    "you": "ee",
    "bye": "toodaloo"
};

function translateText(text) {
    // Look up each word on its own, so punctuation, capitals and line breaks stay where they are.
    const word = /([ \t]*)([\p{L}\p{N}]+(?:['\u2019][\p{L}\p{N}]+)*)/gu;
    return text.replace(word, (match, space, original) => {
        const key = original.toLowerCase().replace(/\u2019/g, "'"); // iPhones type a curly apostrophe
        if (!Object.prototype.hasOwnProperty.call(glasianDictionary, key)) return match;
        let glasian = glasianDictionary[key];
        if (!glasian) return ""; // a word that Glasian leaves out
        const first = original.charAt(0);
        if (first !== first.toLowerCase()) glasian = glasian.charAt(0).toUpperCase() + glasian.slice(1);
        return space + glasian;
    }).trim();
}

function translateToGlasia() {
    const englishText = document.getElementById('englishInput').value;
    const output = document.getElementById('glasiaOutput');
    const result = translateText(englishText);
    output.textContent = result || (englishText.trim() ? "(silence)" : "Type something first.");
    output.classList.toggle('empty', !result);
}

const form = document.getElementById('form');
form.addEventListener('submit', event => {
    event.preventDefault();
    translateToGlasia();
});
document.getElementById('englishInput').addEventListener('keydown', event => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        translateToGlasia();
    }
});
