export function offerSlideButton(buttons, input) {
	for (let index = 0; index < buttons.length; index++) {

		let button = buttons[index];

		button.addEventListener('click', function () {
			input.value = button.textContent
			console.log(input.value)
		})
	}
}