document.addEventListener('DOMContentLoaded', () => {
	const nav = document.querySelector('nav');
	const links = nav?.querySelector('.nav-links');
	if (!nav || !links) return;

	const toggle = document.createElement('button');
	toggle.type = 'button';
	toggle.className = 'nav-menu-toggle';
	toggle.setAttribute('aria-label', '메뉴 열기');
	toggle.setAttribute('aria-expanded', 'false');
	toggle.innerHTML = '<span></span><span></span><span></span>';
	nav.insertBefore(toggle, links);

	const style = document.createElement('style');
	style.textContent = `
		.nav-menu-toggle { display: none; }
		@media (max-width: 768px) {
			nav .nav-menu-toggle { display: flex; flex-direction: column; gap: 5px; justify-content: center; padding: 10px; border: 0; background: transparent; color: inherit; cursor: pointer; }
			nav .nav-menu-toggle span { display: block; width: 24px; height: 2px; background: currentColor; }
			nav .nav-links { display: none; }
			nav .nav-links.is-open { display: flex; flex-direction: column; }
		}
	`;
	document.head.appendChild(style);

	toggle.addEventListener('click', () => {
		const open = toggle.getAttribute('aria-expanded') !== 'true';
		toggle.setAttribute('aria-expanded', String(open));
		toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
		links.classList.toggle('is-open', open);
	});
});
