
document.addEventListener("DOMContentLoaded", function () {
	const prelouderLogo = document.querySelector('.prelouder__logo');
	const prelouder = document.querySelector('.prelouder');
	if (prelouder) {
		function prelouderHide() {
			prelouder.classList.add('_prelouder-hide');
			prelouderLogo.classList.add('_prelouder-hide-logo');
		}


		setTimeout(prelouderHide, 2000);

		prelouderLogo.classList.add('_prelouder-vis-logo')
	}
})



