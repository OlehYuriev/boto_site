


window.addEventListener("load", function () {
	const elem = document.querySelector('#history-button');
	const elemMain = document.querySelector('#history-main');
	if (elem) {
		if (window.history.length > 2) {
			elem.addEventListener('click', () => {
				history.back();
			})

			elem.classList.remove("history-hide");
		} else {
			elemMain.classList.remove("history-hide");
		}
	}
});