
document.addEventListener("DOMContentLoaded", () => {

    const menuGrids = document.querySelectorAll(
        ".menu-category .food-grid"
    );

    menuGrids.forEach((grid) => {

        const originalCards = Array.from(grid.children);

        if (originalCards.length < 2) return;

       
        originalCards.forEach((card) => {
            const clone = card.cloneNode(true);
            clone.setAttribute("aria-hidden", "true");

            // Avoid duplicate IDs if any exist
            clone.removeAttribute("id");

            grid.appendChild(clone);
        });

        let animationFrame;
        let lastTime = 0;
        let paused = false;

        const speed = 25; 

        function autoScroll(time) {

            if (!lastTime) lastTime = time;

            const delta = Math.min((time - lastTime) / 1000, 0.05);
            lastTime = time;

            if (!paused) {
                grid.scrollLeft += speed * delta;

                const originalWidth = grid.scrollWidth / 2;

                if (grid.scrollLeft >= originalWidth) {
                    grid.scrollLeft -= originalWidth;
                }
            }

            animationFrame = requestAnimationFrame(autoScroll);
        }

        // Pause when mouse enters
        grid.addEventListener("mouseenter", () => {
            paused = true;
        });

        // Resume when mouse leaves
        grid.addEventListener("mouseleave", () => {
            paused = false;
        });

        // Pause when user touches the carousel
        grid.addEventListener("touchstart", () => {
            paused = true;
        }, { passive: true });

        grid.addEventListener("touchend", () => {
            paused = false;
        }, { passive: true });

        // Pause when keyboard navigation is used
        grid.addEventListener("focusin", () => {
            paused = true;
        });

        grid.addEventListener("focusout", () => {
            paused = false;
        });

        animationFrame = requestAnimationFrame(autoScroll);

    });

});
