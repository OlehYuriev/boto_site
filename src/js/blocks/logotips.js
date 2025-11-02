
const clientsItem = document.querySelectorAll('.clients-item');

if (clientsItem) {
	for (let i = 0; i < clientsItem.length; i++) {
		const timer = i * 700
		const portfolioImages = clientsItem[i].querySelectorAll('.img-wrap')

		const togglerAnimate = setTimeout(() => {
			let i = 0;
			setInterval(() => {
				const element = portfolioImages[i];
				const nextElement = i + 1 > portfolioImages.length - 1 ? portfolioImages[0] : portfolioImages[i + 1];
				element.classList.contains("in")
					? (element.classList.remove("in"), element.classList.add("out"))
					: (element.classList.remove("out"), element.classList.add("in"));

				nextElement.classList.contains("out")
					? (nextElement.classList.remove("out"), nextElement.classList.add("in"))
					: (nextElement.classList.remove("in"), nextElement.classList.add("out"));

				return i = i > portfolioImages.length - 1 ? i = 0 : i++

			}, 5e3)




			clearTimeout(togglerAnimate)
		}, timer)
	}
} 