"use strict"
import * as offerButton from "./offerButton.js";



const regEmail = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
const regPhoneNumber = /^(((((\+)?3)?8)?0)([0-9]{9}))$/;

const formContainerSuccesVisible = document.querySelectorAll('.form-container-success');


//input ofer 1 slide
let inputIndustry = document.querySelector('.input-industry');
let buttonIndustrys = document.querySelectorAll('.button-industry');

//input ofer  slide 2
let inputInterest = document.querySelector('.input-interest');
let buttonInterest = document.querySelectorAll('.button-interest');

//input ofer  slide 3
let inputDevelopment = document.querySelector('.input-development');
let buttonDevelopment = document.querySelectorAll('.button-development');


//input ofer  slide 4
let inputResult = document.querySelector('.input-result');
let buttonResult = document.querySelectorAll('.button-result');

offerButton.offerSlideButton(buttonIndustrys, inputIndustry);
offerButton.offerSlideButton(buttonInterest, inputInterest);
offerButton.offerSlideButton(buttonDevelopment, inputDevelopment);
offerButton.offerSlideButton(buttonResult, inputResult);



for (let i = 0; i < formContainerSuccesVisible.length; i++) {



	const inputEmail = document.querySelectorAll('.input__email');
	const onvalidName = document.querySelectorAll('.onvalid-name');
	const onvalidEmail = document.querySelectorAll('.onvalid-email-phone');
	const inputName = document.querySelectorAll('.input__name');
	const textarea = document.querySelectorAll('.form__textarea');
	const form = document.querySelectorAll('.form');
	const formButton = document.querySelectorAll('.button__input');

	//modal-success************************************************
	const modalSucces = document.querySelectorAll('.modal-success');
	const modalSuccesButton = document.querySelectorAll('.modal-success__button');
	const rocket = document.querySelectorAll('.form__rocket ');
	const closedModal = document.querySelectorAll('.modal-success__closed');

	//input-file


	const inputFile = document.querySelectorAll('.file__input');
	const fileNameNew = document.querySelectorAll('.file__name-new-span');
	const fileNameSize = document.querySelectorAll('.file__name-size');
	const fileNameClosed = document.querySelectorAll('.file__name-closed');
	const fileAddName = document.querySelectorAll('.file__add-name');


	const buuttonNameContacts = document.querySelector('.contacts-form__form-container');


	function submitForm() {
		let formData = new FormData(form[i]);
		let xhr = new XMLHttpRequest();
		xhr.onreadystatechange = function () {

			if (xhr.readyState === 4) {

				if (xhr.status == 200) {
					console.log('otpravleno');

				}
			}
		}


		formData.append('file', inputFile[i].files[0]);
		formData.append('url', window.location);
		xhr.open('POST', 'send.php', true);
		xhr.send(formData);
	}


	form[i].onsubmit = function (e) {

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

			submitForm()

			inputFile[i].value = ''
			fileNameNew[i].innerHTML = '';
			fileNameSize[i].innerHTML = '';
			fileAddName[i].classList.remove('_file-visible');
			inputFile[i].value = ''
			onvalidEmail[i].innerHTML = '';
			inputName[i].classList.remove('_onvalid-border');
			inputEmail[i].classList.remove('_onvalid-border');
			onvalidName[i].innerHTML = '';
			modalSucces[i].classList.add('_modal-success-visibly');
			rocket[i].classList.add('_rocket-top');
			form[i].reset();

		}

	}


	//пр фокусе пояявляеться label
	const inputHeader = document.querySelectorAll('.name__hide');
	const emailHeader = document.querySelectorAll('.email__hide');
	const textareaHeader = document.querySelectorAll('.textarea__hide');

	function onFocus(inputFocus, headerHide) {
		inputFocus.onfocus = function () {
			headerHide.classList.add('_nameh')

		};

		inputFocus.onblur = function () {
			headerHide.classList.remove('_nameh')
		};
	}

	onFocus(inputName[i], inputHeader[i]);
	onFocus(inputEmail[i], emailHeader[i]);
	onFocus(textarea[i], textareaHeader[i]);




	if (closedModal) {

		closedModal[i].addEventListener('click', function () {
			modalSucces[i].classList.remove('_modal-success-visibly');
			rocket[i].classList.remove('_rocket-top');
		})
	}

	if (modalSuccesButton) {
		modalSuccesButton[i].addEventListener('click', function () {

			modalSucces[i].classList.remove('_modal-success-visibly');
			rocket[i].classList.remove('_rocket-top');
		})

	}



	inputFile[i].addEventListener('change', function () {
		fileNameNew[i].innerHTML = inputFile[i].value.replace(/^.*\\/, "");
		fileNameSize[i].innerHTML = (inputFile[i].files[0].size / 10000).toFixed(2) + ' МБ';
		fileAddName[i].classList.add('_file-visible');
	})
	fileNameClosed[i].addEventListener('click', function () {
		inputFile[i].value = ''
		fileNameNew[i].innerHTML = '';
		fileNameSize[i].innerHTML = '';
		fileAddName[i].classList.remove('_file-visible');

	})


	function nameInputLang() {

		let html = document.querySelector('html');

		let careeTextarea = document.querySelector('.career-textarea');
		let constactTextarea = document.querySelector('.contacts-form__form .form__textarea');

		if (html.getAttribute('lang') === 'uk') {
			inputName[i].setAttribute('placeholder', 'Ваше ім’я*');
			inputEmail[i].setAttribute('placeholder', 'Ваш телефон або email*');
			textarea[i].setAttribute('placeholder', 'Розкажіть про Ваш проект');
			if (careeTextarea) {
				careeTextarea.setAttribute('placeholder', 'Розкажіть про свої професіональні якості');
			}
			if (constactTextarea) {
				constactTextarea.setAttribute('placeholder', 'Ваше повідомлення');
			}
		} else if (html.getAttribute('lang') === 'ru') {
			inputName[i].setAttribute('placeholder', 'Ваше имя*');
			inputEmail[i].setAttribute('placeholder', 'Ваш телефон или email*');
			textarea[i].setAttribute('placeholder', 'Расскажите о Вашем проекте');
			if (careeTextarea) {
				careeTextarea.setAttribute('placeholder', 'Расскажите о своих профессиональных качествах');
			}
			if (constactTextarea) {
				constactTextarea.setAttribute('placeholder', 'Ваше сообщение');
			}
		} else if (html.getAttribute('lang') === 'en') {
			inputName[i].setAttribute('placeholder', 'Your name*');
			inputEmail[i].setAttribute('placeholder', 'Your phone or email*');
			textarea[i].setAttribute('placeholder', 'Tell us about your project');
			if (careeTextarea) {
				careeTextarea.setAttribute('placeholder', 'Tell us about your professional qualities');
			}
			if (constactTextarea) {
				constactTextarea.setAttribute('placeholder', 'Your message');
			}
		}
	}

	nameInputLang();

}

