/* import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger"; */


if (document.documentElement.clientWidth > 1024.98) {
	let container = document.querySelector(".horizontal-scroll__inner");

	if (container) {
		gsap.registerPlugin(ScrollTrigger);



		gsap.to(".horizontal-scroll__inner", {
			x: () =>
				-(container.scrollWidth - document.documentElement.clientWidth) + "px",
			ease: "none",
			scrollTrigger: {
				trigger: ".horizontal-scroll",
				invalidateOnRefresh: true,
				pin: true,
				scrub: 1,
				end: () => "+=" + container.offsetWidth * 1.5,

			}
		});
	}
}