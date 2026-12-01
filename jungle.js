/* =====================================================
   MATH FUN - JUNGLE THEME helper (add to every game page)
   - makes the home button work
   - adds vines, butterflies and a flying parrot
   - puts the animal friend of the game on the question card
   - the animal cheers for a right answer and shakes for a wrong one
   ===================================================== */

(function () {

    // The name of your home page file
    const HOME_PAGE = "home.html";

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---------- Home button ----------
    const homeBtn = document.querySelector("header .icon");

    if (homeBtn) {
        homeBtn.title = "Home";
        homeBtn.setAttribute("aria-label", "Home");
        homeBtn.addEventListener("click", function () {
            window.location.href = HOME_PAGE;
        });
    }

    // ---------- Scenery: vines, butterflies, parrot ----------
    if (!reduceMotion) {
        const scenery = document.createElement("div");
        scenery.className = "scenery";
        scenery.setAttribute("aria-hidden", "true");

        // vines hanging from the top
        [
            { side: "left",  pos: "3%",  height: 150, delay: 0 },
            { side: "left",  pos: "9%",  height: 90,  delay: -2 },
            { side: "left",  pos: "14%", height: 200, delay: -4 },
            { side: "right", pos: "14%", height: 120, delay: -1 },
            { side: "right", pos: "8%",  height: 210, delay: -3 },
            { side: "right", pos: "2%",  height: 100, delay: -5 }
        ].forEach(function (v) {
            const vine = document.createElement("div");
            vine.className = "vine";
            vine.style[v.side] = v.pos;
            vine.style.height = v.height + "px";
            vine.style.animationDelay = v.delay + "s";
            scenery.appendChild(vine);
        });

        // butterflies and bugs
        const bugs = ["🦋", "🦋", "🐝", "🦋", "🐞", "🦋"];

        bugs.forEach(function (emoji) {
            const b = document.createElement("div");
            b.className = "butterfly";
            b.textContent = emoji;
            b.style.left = (4 + Math.random() * 90) + "vw";
            b.style.top = (14 + Math.random() * 70) + "vh";
            b.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
            b.style.setProperty("--dy", (Math.random() * 90 - 45) + "px");
            b.style.animationDuration = (6 + Math.random() * 6) + "s";
            b.style.animationDelay = (-Math.random() * 8) + "s";
            scenery.appendChild(b);
        });

        // parrot flying across the sky
        const parrot = document.createElement("div");
        parrot.className = "flyer";
        parrot.textContent = "🦜";
        scenery.appendChild(parrot);

        document.body.appendChild(scenery);
    }

    // ---------- Animal friend for this game ----------
    // The sign in the second row of the sum tells us which game this is
    const signs = document.querySelectorAll(".sum .row .sign");
    let operator = "";

    signs.forEach(function (s) {
        const text = s.textContent.trim();
        if (text) operator = text;
    });

    const animals = {
        "+": { id: "monkey",   emoji: "🐵" },
        "−": { id: "croc",     emoji: "🐊" },
        "-": { id: "croc",     emoji: "🐊" },
        "×": { id: "elephant", emoji: "🐘" },
        "*": { id: "elephant", emoji: "🐘" },
        "÷": { id: "lion",     emoji: "🦁" },
        "/": { id: "lion",     emoji: "🦁" }
    };

    const main = document.querySelector("main");
    const friend = animals[operator];

    if (main && friend) {
        const buddy = document.createElement("div");
        buddy.className = "buddy";
        buddy.setAttribute("data-animal", friend.id);
        buddy.setAttribute("aria-hidden", "true");
        buddy.innerHTML = '<span class="animal">' + friend.emoji + "</span>";
        main.insertBefore(buddy, main.firstChild);

        // react to the message under the CHECK button
        const message = document.getElementById("message");
        let timer = null;

        function react(type) {
            buddy.classList.remove("cheer", "oops");
            void buddy.offsetWidth;            // restart the animation
            buddy.classList.add(type);
            clearTimeout(timer);
            timer = setTimeout(function () {
                buddy.classList.remove(type);
            }, 1000);
        }

        if (message) {
            new MutationObserver(function () {
                const text = message.textContent;

                if (/Correct|Amazing|Complete|Finished/i.test(text)) {
                    react("cheer");
                } else if (/Try|Please/i.test(text)) {
                    react("oops");
                }
            }).observe(message, { childList: true, characterData: true, subtree: true });
        }
    }

})();
