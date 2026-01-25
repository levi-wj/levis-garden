document.querySelectorAll('.diggable').forEach(ele => {
    ele.addEventListener('click', e => {
        e.preventDefault(); // Stop the user from following a link when clicking to uncover it
        ele.classList.add('dug');
        spawnDirt(e.clientX, e.clientY);
    }, { once: true });
});

function spawnDirt(x, y) {
    const particleCount = 15;
    const scatterAmt = 80;

    for (let i = 0; i < particleCount; i++) {
        const destinationX = (Math.random() - 0.5) * scatterAmt;
        const destinationY = (Math.random() - 0.5) * scatterAmt;
        const rotation = Math.random() * 420;

        const p = document.createElement('div');
        p.classList.add('dirt-particle');
        document.body.appendChild(p);
        // Position at mouse click
        p.style.left = `${x - 5}px`;
        p.style.top = `${y - 5}px`;

        const anim = p.animate([
            {
                transform: 'translate(0, 0) rotate(0deg)',
                opacity: 1,
            },
            {
                transform: `translate(${destinationX}px, ${destinationY}px) rotate(${rotation}deg)`,
                opacity: .25,
            },
        ], {
            duration: 750 + Math.random() * 500,
            easing: 'cubic-bezier(0, .9, .57, 1)', // "Explosion" ease-out feel
        });

        anim.onfinish = () => {
            p.remove();
        }
    }
}