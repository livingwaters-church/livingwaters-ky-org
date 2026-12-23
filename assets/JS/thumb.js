document.addEventListener("DOMContentLoaded", () => {
    const ticker = document.getElementById("global-ticker");
    if (!ticker) return;

    // Automatically figure out path prefix ("../" for subfolders, "" for root)
    const scriptTag = document.querySelector('script[src*="thumb.js"]');
    const scriptSrc = scriptTag ? scriptTag.getAttribute("src") : "assets/JS/thumb.js";
    const basePath = scriptSrc.replace(/assets\/JS\/thumb\.js.*$/i, "");

    const events = [
        {
            img: "assets/images/events/abiding-room.png",
            alt: "The Abiding Room - Women's Fellowship",
            label: "The Abiding Room",
            href: "index.html#gathering-times"
        },
        {
            img: "assets/images/events/awana-resumes-Jan-6th.jpg",
            alt: "Awana resumes January 6th at 6:00 PM",
            label: "Awana • Resumes Jan 6",
            href: "index.html#gathering-times"
        },
        {
            // Verify full filename (it was truncated in the screenshot)
            img: "assets/images/events/christmas-eve-service-announcement.jpg",
            alt: "Christmas Eve Service - Dec 24, 2026 at 4:30 PM",
            label: "Christmas Eve • Dec 24, 4:30 PM",
            href: "index.html#gathering-times"
        },
        {
            img: "assets/images/events/crimson-curtains-big-reveal-2.jpg",
            alt: "The Big Reveal",
            label: "The Big Reveal",
            href: "index.html#gathering-times"
        },
        {
            img: "assets/images/events/mens-minstry.JPG",
            alt: "Men's Ministry",
            label: "Men's Ministry • Jan 9, 2027",
            href: "index.html#gathering-times"
        }
    ];

    function escapeAttr(value) {
        return String(value)
            .replace(/&/g, "&")
            .replace(/"/g, """)
            .replace(/</g, "<")
            .replace(/>/g, ">");
    }

    function buildSet(isDuplicate) {
        return events.map(ev => `
            <a href="${escapeAttr(basePath + ev.href)}" class="thumb-card"${isDuplicate ? ' aria-hidden="true" tabindex="-1"' : ""}>
                <img src="${escapeAttr(basePath + ev.img)}" alt="${isDuplicate ? "" : escapeAttr(ev.alt)}">
                <span>${escapeAttr(ev.label)}</span>
            </a>
        `).join("");
    }

    ticker.innerHTML = `
        <section class="thumb-ticker" aria-label="Upcoming Events">
            <div class="thumb-ticker-track">
                ${buildSet(false)}
                ${buildSet(true)}
            </div>
        </section>
    `;
});
