//paralax-result


if (document.documentElement.clientWidth > 991.98) {


	const shadowPanel = document.querySelector(".paralax-shadow");

	if (shadowPanel) {
		const shadowSubpanelOne = document.querySelector(".panel-container-one");
		const shadowSubpaneTwo = document.querySelector(".panel-container-two");
		const shadowSubpaneThree = document.querySelector(".panel-container-three");
		const shadowSubpaneFour = document.querySelector(".panel-container-four");
		const shadowSubpaneFive = document.querySelector(".panel-container-five");


		shadowPanel.onmousemove = transformPanel;
		shadowPanel.onmouseenter = handleMouseEnter;
		shadowPanel.onmouseleave = handleMouseLeave;

		let mouseX, mouseY;

		let transformAmount = 5;

		function transformPanel(mouseEvent) {
			mouseX = mouseEvent.pageX;
			mouseY = mouseEvent.pageY;

			const centerX = shadowPanel.offsetLeft + shadowPanel.clientWidth / 4;
			const centerY = shadowPanel.offsetTop + shadowPanel.clientHeight / 4;

			const percentX = (mouseX - centerX) / (shadowPanel.clientWidth / 4);
			const percentY = ((mouseY - centerY) / (shadowPanel.clientHeight / 4));

			shadowSubpanelOne.style.transform = "perspective(400px) translateX(" + percentX * transformAmount + "px) translateY(" + percentY * transformAmount + "px)";
			shadowSubpaneTwo.style.transform = "perspective(400px) translateX(" + percentX * transformAmount + "px) translateY(" + percentY * transformAmount + "px)";
			shadowSubpaneThree.style.transform = "perspective(400px) translateX(" + percentX * transformAmount + "px) translateY(" + percentY * transformAmount + "px)";
			shadowSubpaneFour.style.transform = "perspective(400px) translateX(" + percentX * transformAmount + "px) translateY(" + percentY * transformAmount + "px)";
			shadowSubpaneFive.style.transform = "perspective(400px) translateX(" + percentX * transformAmount + "px) translateY(" + percentY * transformAmount + "px)";

		}

		function handleMouseEnter() {
			setTimeout(() => {
				shadowSubpanelOne.style.transition = "";
				shadowSubpaneTwo.style.transition = "";
				shadowSubpaneThree.style.transition = "";
				shadowSubpaneFour.style.transition = "";
				shadowSubpaneFive.style.transition = "";
			}, 100);
			shadowSubpanelOne.style.transition = "transform 0.1s";
			shadowSubpaneTwo.style.transition = "transform 0.1s";
			shadowSubpaneThree.style.transition = "transform 0.1s";
			shadowSubpaneFour.style.transition = "transform 0.1s";
			shadowSubpaneFive.style.transition = "transform 0.1s";
		}

		function handleMouseLeave() {
			shadowSubpanelOne.style.transition = "transform 0.1s";
			shadowSubpaneTwo.style.transition = "transform 0.1s";
			shadowSubpaneThree.style.transition = "transform 0.1s";
			shadowSubpaneFour.style.transition = "transform 0.1s";
			shadowSubpaneFive.style.transition = "transform 0.1s";
			setTimeout(() => {
				shadowSubpanelOne.style.transition = "";
				shadowSubpaneTwo.style.transition = "";
				shadowSubpaneThree.style.transition = "";
				shadowSubpaneFour.style.transition = "";
				shadowSubpaneFive.style.transition = "";
			}, 100);

			shadowSubpanelOne.style.transform = "perspective(400px) translateY(0px) translateX(0px)";
			shadowSubpaneTwo.style.transform = "perspective(400px) translateY(0px) translateX(0px)";
			shadowSubpaneThree.style.transform = "perspective(400px) translateY(0px) translateX(0px)";
			shadowSubpaneFour.style.transform = "perspective(400px) translateY(0px) translateX(0px)";
			shadowSubpaneFive.style.transform = "perspective(400px) translateY(0px) translateX(0px)";

		}

	}
}


