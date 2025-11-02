import * as lang from "./languages.js";
import * as langImg from "./lang-img.js";

let hash = 'en';
for (let key in lang.langArr) {
	let elem = document.querySelectorAll(`[data-lng-${key}]`);
	for (let i = 0; i < elem.length; i++) {
		if (elem[i]) {
			elem[i].innerHTML = lang.langArr[key][hash];
		}
	}
}

//lang images************************************

for (let key in langImg.langArrImg) {
	let elem = document.querySelectorAll(`[data-lngimg-${key}]`);
	for (let i = 0; i < elem.length; i++) {
		if (elem[i].hasAttribute('src')) {
			elem[i].setAttribute('src', langImg.langArrImg[key][hash])
		} else if (elem[i].hasAttribute('srcset')) {
			elem[i].setAttribute('srcset', langImg.langArrImg[key][hash])
		}
	}

}


function htmlLang() {
	let html = document.querySelector('html');
	html.setAttribute('lang', hash);

	let lanMain = document.querySelector('.language__main');

	if (hash == 'uk') {
		lanMain.innerHTML = 'ua'
	} else {
		lanMain.innerHTML = hash;
	}
}
htmlLang()




function desctopLangActive() {
	let lanUaSpan = document.querySelector('.lan-ua .item__link');
	let lanEnSpan = document.querySelector('.lan-en .item__link');
	let lanRuSpan = document.querySelector('.lan-ru .item__link');

	if (hash == "uk") {
		lanUaSpan.classList.add('active-language');
	} else if (hash == "ru") {
		lanRuSpan.classList.add('active-language');
	} else {
		lanEnSpan.classList.add('active-language');
	}

}

desctopLangActive();



function language() {
	let windowLocal = window.location.pathname;
	let winLock = windowLocal.split('/');
	if (winLock.length > 2) {
		winLock.splice(0, 2);
	} else {
		winLock.splice(0, 1);
	}
	winLock.join('');



	let lanUa = document.querySelector('.lan-ua');
	let lanEn = document.querySelector('.lan-en');
	let lanRu = document.querySelector('.lan-ru');



	let lanUaMobile = document.querySelector('.mobile-lang-ua');
	let lanEnMobile = document.querySelector('.mobile-lang-en');
	let lanRuMobile = document.querySelector('.mobile-lang-ru');
	if (hash == 'en') {
		lanEnMobile.classList.add('mobile-language__active');
	} else if (hash == 'ru') {
		lanRuMobile.classList.add('mobile-language__active');
	} else {
		lanUaMobile.classList.add('mobile-language__active');
	}


	lanUa.setAttribute('href', 'https://go.boto.agency/ua/' + winLock);
	lanEn.setAttribute('href', `https://go.boto.agency/${winLock}`);
	lanRu.setAttribute('href', `https://go.boto.agency/ru/${winLock}`);


	lanUaMobile.setAttribute('href', 'https://go.boto.agency/ua/' + winLock);
	lanEnMobile.setAttribute('href', `https://go.boto.agency/${winLock}`);
	lanRuMobile.setAttribute('href', `https://go.boto.agency/ru/${winLock}`);

}

language();

