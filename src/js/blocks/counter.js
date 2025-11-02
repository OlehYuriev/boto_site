

let counter = document.querySelectorAll('.counter');
let counterMin = document.querySelectorAll('.counter-min');
let counterMiddle = document.querySelectorAll('.counter-middle');
let counterBig = document.querySelectorAll('.counter-big');


function counterResult(counter, time, number) {
	for (let i = 0; i < counter.length; i++) {
		let numberTop = offset(counter[i]).top,
			start = +counter[i].innerHTML,
			end = +counter[i].dataset.max;
		window.addEventListener('scroll', function onScroll() {
			if (window.pageYOffset > numberTop - window.innerHeight || numberTop < 0) {
				this.removeEventListener('scroll', onScroll);
				let interval = setInterval(function () {
					start = start + number;
					counter[i].innerHTML = start;
					if (start == end) {
						clearInterval(interval);
					}
				}, time);
			}
		});
	}
	function offset(el) {
		const rect = el.getBoundingClientRect(),
			scrollLeft = window.pageXOffset || document.documentElement.scrollLeft,
			scrollTop = window.pageYOffset || document.documentElement.scrollTop;
		return { top: rect.top + scrollTop, left: rect.left + scrollLeft }
	}
}


counterResult(counter, 10, 1);
counterResult(counterMin, 70, 1);
counterResult(counterMiddle, 25, 1);
counterResult(counterBig, 30, 10);

