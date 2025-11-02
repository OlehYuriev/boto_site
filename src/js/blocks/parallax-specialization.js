//paralax specialization
if (document.documentElement.clientWidth > 991.98) {


	const myPanel = document.querySelectorAll(".panel-paralax");
	const subpanel = document.querySelectorAll(".panel-container");;
	for (let i = 0; i < myPanel.length; i++) {

		myPanel[i].onmousemove = transformPanel;
		myPanel[i].onmouseenter = handleMouseEnter;
		myPanel[i].onmouseleave = handleMouseLeave;

		let mouseX, mouseY;

		let transformAmount = 1.5;

		function transformPanel(mouseEvent) {
			mouseX = mouseEvent.pageX;
			mouseY = mouseEvent.pageY;

			const centerX = myPanel[i].offsetLeft + myPanel[i].clientWidth / 2;
			const centerY = myPanel[i].offsetTop + myPanel[i].clientHeight / 2;

			const percentX = (mouseX - centerX) / (myPanel[i].clientWidth / 2);
			const percentY = -((mouseY - centerY) / (myPanel[i].clientHeight / 2));

			subpanel[i].style.transform = "perspective(400px) rotateY(" + percentX * transformAmount + "deg) rotateX(" + percentY * transformAmount + "deg)";
		}

		function handleMouseEnter() {
			setTimeout(() => {
				subpanel[i].style.transition = "";
			}, 100);
			subpanel[i].style.transition = "transform 0.1s";
		}

		function handleMouseLeave() {
			subpanel[i].style.transition = "transform 0.1s";
			setTimeout(() => {
				subpanel[i].style.transition = "";
			}, 100);

			subpanel[i].style.transform = "perspective(400px) rotateY(0deg) rotateX(0deg)";
		}

	}
}

