

let scrollTop,
	windowH = window.innerHeight,
	dataScrollSpy = document.querySelectorAll(' .index [data-scrollspy]'),
	navItem = document.querySelectorAll('.js-nav [data-scroll]');

if (dataScrollSpy) {
	document.onscroll = function () {
		scrollTop = window.scrollY;
		scrollSpy(scrollTop);
	}

	function scrollSpy(scrollTop) {
		dataScrollSpy.forEach(function (scrollspyEl) {
			let sectionId = scrollspyEl.getAttribute('data-scrollspy'),
				sectionOffset = scrollspyEl.offsetTop;
			sectionOffset = sectionOffset - (windowH * 0.33333);

			if (scrollTop >= sectionOffset) {
				navItem.forEach(function (node) {
					node.classList.remove('active-site-bar');
				});
				document.querySelector('.js-nav [data-scroll="' + sectionId + '"]').classList.add('active-site-bar');


			}

			let blockForm = document.querySelector('#block-form').scrollY;

			if (scrollTop == blockForm) {
				navItem.forEach(function (node) {
					node.classList.remove('active-site-bar');
				});
			}
		});
	}

} 