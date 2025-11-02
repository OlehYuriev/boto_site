const copyContainer = document.querySelectorAll('.copy-container');

for (let i = 0; i < copyContainer.length; i++) {
	const copy = document.querySelectorAll('.copy');
	const copyText = document.querySelectorAll('.copy-text');



	copy[i].onclick = () => {
		navigator.clipboard.writeText(copyText[i].innerHTML)
	}

	copy[i].addEventListener('click', function () {
		copy[i].classList.add('_copy-background');
		setTimeout(removeCopy, 500);
		function removeCopy() {
			copy[i].classList.remove('_copy-background');
		}
	})

}


