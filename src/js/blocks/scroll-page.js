

//header__Scroll
if (document.documentElement.clientWidth < 991.98) {


	let lastScrol = 0;
	const defaultOffset = 50;
	const header = document.querySelector('.header');


	const scrollPosition = () => Window.pageYOffset || document.documentElement.scrollTop;
	const containHide = () => header.classList.contains('hide');

	window.addEventListener('scroll', () => {

		if (scrollPosition() > lastScrol && !containHide() && scrollPosition() > defaultOffset) {
			header.classList.add('hide');
		}
		else if (scrollPosition() < lastScrol && containHide()) {
			header.classList.remove('hide');
		}

		lastScrol = scrollPosition();
	})
}

//scroll site-bar
const smoothLinks = document.querySelectorAll('a[href^="#"]');
for (let smoothLink of smoothLinks) {
	smoothLink.addEventListener('click', function (e) {
		e.preventDefault();
		const id = smoothLink.getAttribute('href');

		document.querySelector(id).scrollIntoView({
			behavior: 'smooth',
			block: 'start'
		});
	});
}; 