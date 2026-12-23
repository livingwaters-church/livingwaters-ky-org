(() => {
    function initEventScrollRows() {
        const rows = document.querySelectorAll(".events-scroll-row");
        rows.forEach((row) => {
            if (row.dataset.scrollInitialized === "true") return;

            const items = Array.from(row.children);
            if (!items.length) return;

            const track = document.createElement("div");
            track.className = "events-scroll-track";

            const duration = row.dataset.scrollDuration;
            if (duration) {
                track.style.setProperty("--scroll-duration", duration);
            }

            items.forEach((item) => track.appendChild(item));

            items.forEach((item) => {
                const clone = item.cloneNode(true);
                clone.setAttribute("aria-hidden", "true");
                clone.querySelectorAll("a, button, [tabindex]").forEach((el) => {
                    el.setAttribute("tabindex", "-1");
                });
                track.appendChild(clone);
            });

            row.replaceChildren(track);
            row.dataset.scrollInitialized = "true";
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initEventScrollRows);
    } else {
        initEventScrollRows();
    }
})();
