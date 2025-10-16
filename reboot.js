const body = document.body;
const numBlocks = 20;

for (let i = 0; i < numBlocks; i++) {
    const block = document.createElement('div');
    block.classList.add("bg-block");
    block.style.left = `${Math.random() * 100}vw`;
    block.style.top = `${Math.random() * 100}vh`;
    block.style.animationDuration = `${5 + Math.random() * 10}s`;
    block.style.animationDelay = `${Math.random() * 5}s`;
    body.appendChild(block);
}

window.addEventListener('scroll', () => {
    const header = document.querySelector('header.hd');
    const scrollY = window.scrollY;
    header.style.opacity = Math.max(1 - scrollY / 200, 0.5);
})