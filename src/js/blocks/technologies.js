


try {

	const itemTechnologies = document.querySelectorAll('.heigtitem');
	const itemBlockTechnologies = document.querySelectorAll('.heightcontainer');
	const sparowContainer = document.querySelectorAll('.sparowcontainer');
	const sparowImgages = document.querySelectorAll('.spar');
	const technologiesSparowText = document.querySelectorAll('.block-technologies__sparow-text');


	if (itemTechnologies) {

		for (let i = 0; i < itemTechnologies.length; i++) {

			sparowContainer[i].onclick = function () {


				sparowImgages[i].classList.toggle('_sparowrotate');
				itemTechnologies[i].classList.toggle('_height');
				itemBlockTechnologies[i].classList.toggle('_addblocktechnologies');
				if (sparowImgages[i].classList.contains('_sparowrotate')) {
					technologiesSparowText[i].innerHTML = 'Згорнути';
				} else {
					technologiesSparowText[i].innerHTML = 'Дивитись більше';
				}
			}
		}



	}


} catch (err) {



}