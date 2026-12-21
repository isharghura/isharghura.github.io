// Copy email to clipboard instead of opening a mail app
document.querySelectorAll('.email').forEach(button => {
    const hint = button.querySelector('.email-hint');
    button.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(button.dataset.email);
            hint.textContent = 'Copied!';
        } catch {
            // Clipboard blocked: select the text so it can be copied manually
            window.getSelection().selectAllChildren(button.querySelector('.email-text'));
            hint.textContent = 'Press ⌘C';
        }
        button.classList.add('copied');
        setTimeout(() => {
            hint.textContent = 'Copy';
            button.classList.remove('copied');
        }, 1800);
    });
});

// Fade cards in as they scroll into view
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, { rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.card, .jobs, .also, .guitar').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

// Play demo videos only while they're on screen, so they load lazily and
// don't all run at once. With reduced motion, the posters stay still.
const demos = document.querySelectorAll('video.preview');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const play = video => video.play().catch(() => {});
    if ('IntersectionObserver' in window) {
        const watcher = new IntersectionObserver(entries => {
            entries.forEach(({ target, isIntersecting }) => {
                if (isIntersecting) play(target);
                else target.pause();
            });
        }, { rootMargin: '200px 0px', threshold: 0.01 });
        demos.forEach(video => watcher.observe(video));
    } else {
        demos.forEach(play);
    }
}
