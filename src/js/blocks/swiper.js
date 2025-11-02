
import Swiper, { Navigation, Pagination, Scrollbar, FreeMode } from 'swiper'
document.addEventListener('DOMContentLoaded', () => {

	const sliderOffer = document.querySelector('.offer__slider');

	if (sliderOffer) {
		new Swiper(sliderOffer, {
			modules: [Navigation, Scrollbar, Pagination],
			navigation: {
				nextEl: '.slide-next-button',
				prevEl: '.slide-prev-button'
			},
			pagination: {
				el: ".swiper-pagination",
				type: 'progressbar',
			},

			simulateTouch: false,

			touchRatio: 0,
			autoHeight: true,
		})
	}

	const sliderMobileReviews = document.querySelector('.slider-mobile-reviews');


	if (sliderMobileReviews) {
		new Swiper(sliderMobileReviews, {
			modules: [Navigation],
			navigation: {
				nextEl: '.slide-next-reviews',
				prevEl: '.slide-prev-reviews'
			},
			simulateTouch: false,
			loop: true,
			spaceBetween: 20,
			autoHeight: true,
		})

	}



	const oferrSlider = document.querySelector('.swiper-wrapper');
	const buttonMewSlide = document.querySelectorAll('.button-new-slide');
	const newSlie = document.querySelector('.new-slide');
	const progressbar = document.querySelector('.swiper-pagination-progressbar');
	const prevSlide = document.querySelector('.prev-slide');

	if (prevSlide) {
		prevSlide.addEventListener('click', () => {
			oferrSlider.classList.remove('_left');
			newSlie.classList.remove('_left');
			progressbar.classList.remove('_left');

			oferrSlider.classList.add('_right');
			newSlie.classList.add('_right');
			progressbar.classList.add('_right');
		})
	}

	for (let i = 0; i < buttonMewSlide.length; i++) {
		if (buttonMewSlide) {
			buttonMewSlide[i].addEventListener('click', () => {
				oferrSlider.classList.add('_left');
				newSlie.classList.add('_left');
				progressbar.classList.add('_left');

				oferrSlider.classList.remove('_right');
				newSlie.classList.remove('_right');
				progressbar.classList.remove('_right');


			})

		}
	}


	// при переключение слайда показываються нужные сылки

	if (sliderOffer) {

		//title
		const nameSlideProcess = document.querySelector('.name-slide-process');

		//клик на кнопки
		const slideNewProduct = document.querySelector('.slide-new-product');//Розробка нового продукту 	компанії
		const slideDevMvp = document.querySelector('.slide-dev-mvp');//Розробка MVP
		const slideModerFuntion = document.querySelector('.slide-modern-function');//Модернізація/допрацювання функціоналу
		const oldIt = document.querySelector('.old-it');//Капітальний ремонт застарілих ІТ систем
		const levelProject = document.querySelector('.level-project');//Підвищитирівень безпеки проєкту
		const hrProcess = document.querySelector('.hr-process');//Автоматизація HRпроцессів
		const consultingSpecialist = document.querySelector('.consulting-specialist');//Консультуванняспеціаліста


		//кнопки которые надо удалять
		const devChatBot = document.querySelector('.dev-chat-bot');//Розробка чат-ботів
		const devMobile = document.querySelector('.dev-mobile');//Розробка мобільних додатків
		const devCrm = document.querySelector('.dev-crm');//Розробка CRM/ERP систем
		const devSupport = document.querySelector('.dev-support');//Розробка систем підтримки
		const devCorporateSite = document.querySelector('.dev-corporate-site');//Розробка корпоративного сайту
		const devInternetShop = document.querySelector('.dev-internet-shop');//Розробка інтернет-магазинів
		const expresRating = document.querySelector('.express-rating');//Експрес оцінка проєкту
		const choiceTechnology = document.querySelector('.choice-technology');//Вибір технології для розробки ІТ 	проєкту
		const completionChatBot = document.querySelector('.completion-chat-bot');//Доопрацювання чат - ботів
		const completionMobile = document.querySelector('.completion-mobile');//Доопрацювання мобільних додатків
		const completionCrm = document.querySelector('.completion-crm');//Доопрацювання CRM/ERP систем
		const completionSupport = document.querySelector('.completion-support');//Доопрацювання систем підтримки
		const completionUi = document.querySelector('.completion-ui');//Доопрацювання UX/UI дизайн
		const completionCorporateSite = document.querySelector('.completion-corporate-site');//Доопрацювання корпоративного сайту
		const completionInternetShop = document.querySelector('.completion-internet-shop');//Доопрацювання інтернет-магазинів


		const techSupport = document.querySelector('.tech-support');//Технічна підтримка
		const softwareAudit = document.querySelector('.software-audit');//Аудит програмного забезпечення
		const devUx = document.querySelector('.dev-ux');//Розробка UX/UI дизайну
		const cloudMigration = document.querySelector('.cloud-migration');//Хмарна міграція


		//удаляет классы(стрелка назад)
		const prevSlide = document.querySelector('.slide-two');


		prevSlide.addEventListener('click', () => {
			devChatBot.classList.remove('_visiblslide');
			devMobile.classList.remove('_visiblslide');
			devCrm.classList.remove('_visiblslide');
			devUx.classList.remove('_visiblslide');
			devSupport.classList.remove('_visiblslide');
			devCorporateSite.classList.remove('_visiblslide');
			devInternetShop.classList.remove('_visiblslide');
			techSupport.classList.remove('_visiblslide');
			softwareAudit.classList.remove('_visiblslide');
			expresRating.classList.remove('_visiblslide');
			cloudMigration.classList.remove('_visiblslide');
			choiceTechnology.classList.remove('_visiblslide');

			completionChatBot.classList.remove('_visiblslide');
			completionMobile.classList.remove('_visiblslide');
			completionCrm.classList.remove('_visiblslide');
			completionSupport.classList.remove('_visiblslide');
			completionUi.classList.remove('_visiblslide');
			completionCorporateSite.classList.remove('_visiblslide');
			completionInternetShop.classList.remove('_visiblslide');

		})


		//события

		//Розробка нового продукту компанії

		slideNewProduct.addEventListener('click', () => {
			devChatBot.classList.add('_visiblslide');
			devMobile.classList.add('_visiblslide');
			devCrm.classList.add('_visiblslide');
			devSupport.classList.add('_visiblslide');
			devUx.classList.add('_visiblslide');
			devCorporateSite.classList.add('_visiblslide');
			devInternetShop.classList.add('_visiblslide');


			nameSlideProcess.innerHTML = slideNewProduct.textContent;

		})

		//Розробка MVP
		slideDevMvp.addEventListener('click', () => {
			devChatBot.classList.add('_visiblslide');
			devMobile.classList.add('_visiblslide');
			devCrm.classList.add('_visiblslide');
			devSupport.classList.add('_visiblslide');
			devUx.classList.add('_visiblslide');
			nameSlideProcess.innerHTML = slideDevMvp.textContent;
		})





		//Модернізація/допрацювання функціоналу
		slideModerFuntion.addEventListener('click', () => {
			completionChatBot.classList.add('_visiblslide');
			completionMobile.classList.add('_visiblslide');
			completionCrm.classList.add('_visiblslide');
			completionSupport.classList.add('_visiblslide');
			completionUi.classList.add('_visiblslide');
			completionCorporateSite.classList.add('_visiblslide');
			completionInternetShop.classList.add('_visiblslide');
			nameSlideProcess.innerHTML = slideModerFuntion.textContent;
		})


		//Капітальний ремонт застарілих ІТ систем
		oldIt.addEventListener('click', () => {
			techSupport.classList.add('_visiblslide');
			softwareAudit.classList.add('_visiblslide');
			devUx.classList.add('_visiblslide');
			cloudMigration.classList.add('_visiblslide');
			nameSlideProcess.innerHTML = oldIt.textContent;
		})

		//Підвищитирівень безпеки проєкту
		levelProject.addEventListener('click', () => {
			softwareAudit.classList.add('_visiblslide');
			devUx.classList.add('_visiblslide');
			cloudMigration.classList.add('_visiblslide');
			nameSlideProcess.innerHTML = levelProject.textContent;
		})


		//Автоматизація HRпроцессів

		hrProcess.addEventListener('click', () => {

			devChatBot.classList.add('_visiblslide');
			devMobile.classList.add('_visiblslide');
			devCrm.classList.add('_visiblslide');

			nameSlideProcess.innerHTML = hrProcess.textContent;
		})


		//Консультування спеціаліста

		consultingSpecialist.addEventListener('click', () => {

			choiceTechnology.classList.add('_visiblslide');
			expresRating.classList.add('_visiblslide');
			nameSlideProcess.innerHTML = consultingSpecialist.textContent;
		})
	}



	//portfolio-swiper***************************

	const portfolioSwiperMobile = document.querySelector('.portfolio-swiper-mobile');


	if (portfolioSwiperMobile) {
		new Swiper(portfolioSwiperMobile, {
			modules: [Scrollbar, FreeMode],
			scrollbar: {
				el: '.swiper-scrollbar',
				draggable: true,
				dragSize: 50,

			},

			breakpoints: {
				400: {
					scrollbar: {
						dragSize: "auto",
					},
				},

			},
			touchReleaseOnEdges: true,
			slidesPerView: 'auto',
			watchOverflow: true,
			spaceBetween: 10,
			freeMode: true,

		})

	}

	const loyaltySlider = document.querySelector('.loyaltySlider');

	if (loyaltySlider) {
		new Swiper(loyaltySlider, {
			modules: [Navigation],
			navigation: {
				nextEl: '.slide-next-loyalty',
				prevEl: '.slide-prev-loyalty'
			},

			simulateTouch: false,
			loop: true,
			spaceBetween: 40,
			autoHeight: true,
			touchReleaseOnEdges: true,
			slidesPerView: '1',
			breakpoints: {
				992: {
					slidesPerView: '3',
				},
				575: {
					slidesPerView: '2',
				},

			},

		})
	}
})