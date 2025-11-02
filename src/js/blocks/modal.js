

const headerMobileMenu = document.querySelector('.main-mobile-menu');
const headerMobileOurSevices = document.querySelector('.our-sevices');
const expertiseMobile = document.querySelector('.expertise');
const mobileProject = document.querySelector('.mobile-project');
const mobileCompany = document.querySelector('.mobile-company');



//buttoms-back
const headerMobileBack = document.querySelectorAll('.header-mobile__back');

//buttoms
const headerMobileIcon = document.querySelector('.header-mobile__icon span');
const buttomsOurService = document.querySelector('.button-our-service');
const buttomExpertise = document.querySelector('.buttom-expertise');
const buttonMobileProject = document.querySelector('.button-mobile-project');
const buttonMobileCompany = document.querySelector('.button-mobile-company');
//menu
const mainMenu = document.querySelector('.main-menu');


//burger-icon
if (headerMobileIcon) {
	headerMobileIcon.addEventListener('click', () => {
		headerMobileMenu.classList.toggle('_mobile-menu-active');
		headerMobileIcon.classList.toggle('_rotate');
		document.body.classList.add('_lock');
		if (!headerMobileMenu.classList.contains('_mobile-menu-active') && !headerModal.classList.contains('_active-modal')) {
			document.body.classList.remove('_lock');
		}
		mainMenu.classList.toggle('_mobile-menu-active');
		headerMobileOurSevices.classList.remove('_mobile-menu-active');
		expertiseMobile.classList.remove('_mobile-menu-active');
		mobileProject.classList.remove('_mobile-menu-active');
		mobileCompany.classList.remove('_mobile-menu-active');
	})
}


//back-buttom
if (headerMobileBack) {

	headerMobileBack.forEach(e => {
		e.addEventListener('click', () => {
			expertiseMobile.classList.remove('_mobile-menu-active');
			headerMobileOurSevices.classList.remove('_mobile-menu-active');
			mobileProject.classList.remove('_mobile-menu-active');
			mobileCompany.classList.remove('_mobile-menu-active');
		})
	})
}


//menu-service

if (buttomsOurService) {
	buttomsOurService.addEventListener('click', (e) => {
		e.preventDefault();
		headerMobileOurSevices.classList.add('_mobile-menu-active');
	})
}

//expertiseMobile

if (buttomExpertise) {
	buttomExpertise.addEventListener('click', (e) => {
		e.preventDefault();
		expertiseMobile.classList.add('_mobile-menu-active');
	})
}

//mobile-project

if (buttonMobileProject) {
	buttonMobileProject.addEventListener('click', (e) => {
		e.preventDefault();
		mobileProject.classList.add('_mobile-menu-active');
	})
}
//mobile-company

if (buttonMobileCompany) {
	buttonMobileCompany.addEventListener('click', (e) => {
		e.preventDefault();
		mobileCompany.classList.add('_mobile-menu-active');
	})
}


/*-----------------------------------------------------------------------------------------------*/
//content-modal
const ContentModal = document.querySelector('.modal-form__container');
const modalHeaderContent = document.querySelector('.modal__container');
const modaCaseContent = document.querySelector('.modal-qr__container');



//header-modal

const headerModal = document.querySelector('.header__modal');
const openModal = document.querySelector('.project__img');
const closeModal = document.querySelector('.modal__close');
/* const headerMobileMenu = document.querySelector('') */

if (openModal) {
	openModal.addEventListener('click', function () {
		headerModal.classList.toggle('_active-modal');

		document.body.classList.add('_lock');
		modalHeaderContent.classList.toggle('_anim-container');
		if (!headerModal.classList.contains('_active-modal')) {
			document.body.classList.remove('_lock');
		}
		headerMobileMenu.classList.remove('_mobile-menu-active');
		expertiseMobile.classList.remove('_mobile-menu-active');
		headerMobileOurSevices.classList.remove('_mobile-menu-active');
		mobileProject.classList.remove('_mobile-menu-active');
		mobileCompany.classList.remove('_mobile-menu-active');
		headerMobileIcon.classList.remove('_rotate');
	})
}

if (closeModal) {
	closeModal.addEventListener('click', function () {
		headerModal.classList.remove('_active-modal');

		document.body.classList.remove('_lock');
		modalHeaderContent.classList.remove('_anim-container');
	})
}

//modal-form
const buttomOpenForm = document.querySelectorAll('.open-form');
const modalForm = document.querySelector('.modal-form');
const buttomModalFormClosed = document.querySelector('.modal-form__header-closed');


for (let i = 0; i < buttomOpenForm.length; i++) {

	buttomOpenForm[i].addEventListener('click', () => {
		modalForm.classList.add('_form-open');
		document.body.classList.add('_lock');
		ContentModal.classList.add('_anim-container');

		modalHeaderContent.classList.remove('_anim-container');
		headerModal.classList.remove('_active-modal')
	})
}


if (buttomModalFormClosed) {
	buttomModalFormClosed.addEventListener('click', () => {
		//sub menu.js
		if (!headerMobileMenu.classList.contains('_mobile-menu-active') && !headerModal.classList.contains('_active-modal')) {
			document.body.classList.remove('_lock');

		}
		modalForm.classList.remove('_form-open');
		ContentModal.classList.remove('_anim-container');

	})
}




//modal-case****************************************************************************************

const modalQr = document.querySelector('.modal-qr');

if (modalQr) {


	const kleiberitModalOpen = document.querySelector('.case-clients__modal');

	const kleiberitModalclose = document.querySelector('.modal-qr__title .modal__close');
	const kleiberitModalcloseMobile = document.querySelector('.modal-ar__mobile .modal__close');
	const kleiberitModalBack = document.querySelector('.modal-qr__mobile-back');


	kleiberitModalOpen.addEventListener('click', () => {
		modalQr.classList.add('_qr-open');
		document.body.classList.add('_lock');

		modaCaseContent.classList.add('_anim-container');
	})

	kleiberitModalclose.addEventListener('click', () => {
		modalQr.classList.remove('_qr-open');
		modaCaseContent.classList.remove('_anim-container');
		if (!headerMobileMenu.classList.contains('_mobile-menu-active') && !headerModal.classList.contains('_active-modal')) {
			document.body.classList.remove('_lock');

		}


	})

	kleiberitModalcloseMobile.addEventListener('click', () => {
		modalQr.classList.remove('_qr-open');
		modaCaseContent.classList.remove('_anim-container');
		if (!headerMobileMenu.classList.contains('_mobile-menu-active') && !headerModal.classList.contains('_active-modal')) {
			document.body.classList.remove('_lock');

		}

	})
	kleiberitModalBack.addEventListener('click', () => {
		modalQr.classList.remove('_qr-open');
		modaCaseContent.classList.remove('_anim-container');
		if (!headerMobileMenu.classList.contains('_mobile-menu-active') && !headerModal.classList.contains('_active-modal')) {
			document.body.classList.remove('_lock');

		}

	})
}