export function submitFormButton(e) {

	e.preventDefault();

	if (!regEmail.test(inputEmail[i].value) && !regPhoneNumber.test(inputEmail[i].value) || !inputName[i].value) {
		onvalidEmail[i].innerHTML = 'Невірний e-mail або телефон';
		inputName[i].classList.add('_onvalid-border');
		inputEmail[i].classList.add('_onvalid-border');
		onvalidName[i].innerHTML = '*обов’язково для заповнення';

		if (inputName[i].value) {
			inputName[i].classList.remove('_onvalid-border');
			onvalidName[i].innerHTML = '';
		} else if (regEmail.test(inputEmail[i].value) || regPhoneNumber.test(inputEmail[i].value)) {

			onvalidEmail[i].innerHTML = '';
			inputEmail[i].classList.remove('_onvalid-border');
		} else if (inputEmail[i].value[0] != 0) {
			inputEmail[i].classList.add('_onvalid-border');
			onvalidEmail[i].innerHTML = 'Невірний e-mail або телефон';

		}

	} else {

		let formData = new FormData(form[i]);
		let xhr = new XMLHttpRequest();
		xhr.onreadystatechange = function () {

			if (xhr.readyState === 4) {

				if (xhr.status == 200) {
					console.log('otpravleno');

				}
			}
		}

		formData.append('inputIndustry', inputIndustry.value);
		formData.append('inputInterest', inputInterest.value);
		formData.append('inputDevelopment', inputDevelopment.value);
		formData.append('inputResult', inputResult.value);
		formData.append('url', window.location);
		/* 		console.log(inputIndustry.value)
	
				console.log(inputInterest.value)
	
				console.log(inputDevelopment.value)
	
				console.log(inputResult.value)
	 */




		formData.append('file', inputFile[i].files[0]);

		xhr.open('POST', 'send.php', true);
		xhr.send(formData);




		inputName[i].classList.remove('_onvalid-border');
		inputEmail[i].classList.remove('_onvalid-border');

		modalSucces[i].classList.add('_modal-success-visibly');
		rocket[i].classList.add('_rocket-top');
		form[i].reset();

	}

}