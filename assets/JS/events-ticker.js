// ==========================================
// 1. EDIT YOUR FLYERS HERE EACH MONTH
// ==========================================
const thisMonthFlyers = [
    { src: "assets/images/events/abiding-room.png", alt: "Women's Fellowship Christmas Party - Dec 14, 2026 at 5:30 PM" },
    { src: "assets/images/events/gladiator.png", alt: "Gladiator Training - Starts again Jan 2027" },
    { src: "assets/images/events/awana-resumes-Jan-6th.jpg", alt: "Awana - Final Wed 13 Dec 2026 at 6:00 PM" },
    { src: "assets/images/events/Elishas-Closet-Christmas.png", alt: "Elisha's Closet Christmas Pantry - Dec 18, 2026, 9:00 AM - 12:00 PM" },
    { src: "assets/images/events/Christmas Eve Service.jpg", alt: "Christmas Eve Service - Dec 24, 2026 at 4:30 PM" },
    { src: "assets/images/events/crimson-curtains-big-reveal-2.jpg", alt: "Crimson Curtains Big Reveal" },
    { src: "assets/images/events/sunday-bible-study-schedule-update.jpg", alt: "Sunday Bible Study Schedule Update" },
    { src: "assets/images/events/winter-bible-study-announcement.jpg", alt: "Winter Bible Study Announcement" },
    { src: "assets/images/events/Neon Youth Game Night Karaoke Poster.png", alt: "Neon Youth Game Night Karaoke" }
];

const nextMonthFlyers = [
    { src: "assets/images/events/Big Reveal Highway Billboard.jpg", alt: "Big Reveal Highway Billboard" },
    { src: "assets/images/events/abiding-room.png", alt: "Women's Fellowship - TBD 2027 at 5:30 PM" },
    { src: "assets/images/events/gladiator.png", alt: "Men's Fellowship - January 9, 2027 at 9:00 PM" },
    { src: "assets/images/events/august_grad_1.jpg", alt: "Singles Ministry - Jan TBD, 2027" },
    { src: "assets/images/events/awana-resumes-Jan-6th.jpg", alt: "Awana - Every Wed starting 6 Jan 2027 at 6:00 PM" },
    { src: "assets/images/events/winter-bible-study-announcement.jpg", alt: "Winter Bible Study Announcement" },
    { src: "assets/images/a mission of hope/a-mission-of-hope.jpg", alt: "Elisha's Closet - Jan 22, 2027, 9:00 AM - 12:00 PM" }
];

// ==========================================
// 2. AUTOMATICALLY BUILDS THE TICKER
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("events-ticker-root");
    if (!container) return;

    // Automatically detects if the page is in a subfolder (like /about/) and adds "../"
    const prefix = container.dataset.root || "";

    const buildItems = (items) =>
        items.map(item => `
            <div class="event-flyer-item">
                <img src="${prefix}${item.src}" alt="${item.alt}">
            </div>
        `).join("");

    container.innerHTML = `
        <!-- This Month SECTION -->
        <section class="about-section" style="margin-bottom: 60px;">
            <div style="text-align: center; margin-bottom: 30px;">
                <span style="background: #e0f2fe; color: #0369a1; font-weight: 700; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1.5px; padding: 4px 10px; border-radius: 4px;">Sneak Peek</span>
                <h2 style="margin-top: 10px; margin-bottom: 5px;">This Month</h2>
                <p style="color: #64748b; font-size: 0.95rem;">A quick glance at what's coming up this month</p>
            </div>
            <div class="events-flex-row events-scroll-row" data-scroll-duration="34s">
                ${buildItems(thisMonthFlyers)}
            </div>
        </section>

        <!-- Next Month EVENTS SECTION -->
        <section class="about-section" style="margin-bottom: 60px;">
            <h2 style="text-align: center; margin-bottom: 40px;">Next Month</h2>
            <div class="events-flex-row events-scroll-row" data-scroll-duration="38s">
                ${buildItems(nextMonthFlyers)}
            </div>
        </section>
    `;
});
