$(document).ready( function () {   // Cuando el documento HTML esté totalmente cargado
    $(".menu-toggle").click( function () { // Cuando haga click sobre el elemento con clase .menu-toggle
        $(".nav-list").toggleClass("show");
        $(".bar:nth-child(1)").toggleClass("rotate-45");
        $(".bar:nth-child(2)").toggleClass("hide");
        $(".bar:nth-child(3)").toggleClass("rotate45");
    });

    $(".botonUno").click( function () {
        $(".imagenUno").toggleClass("show");
    });

    $(".botonDos").click( function () {
        $(".imagenDos").toggleClass("showDos");
    });

    $(".botonTres").click( function () {
        $(".imagenTres").toggleClass("showDos");
    });

    $(".botonCuatro").click( function () {
        $(".imagenCuatro").toggleClass("show");
    });



    $(".hist").click( function () {
        $(".historia").toggleClass("show");
    });
    $(".cos").click( function () {
        $(".costas").toggleClass("show");
    });

    $(".park").click( function () {
        $(".nature").toggleClass("show");
    });






    $(".avion").click( function () {
        $(".infoAvion").toggleClass("show");
    });
    $(".coche").click( function () {
        $(".infoCoche").toggleClass("show");
    });
    $(".tren").click( function () {
        $(".infoTren").toggleClass("show");
    });
    $(".barco").click( function () {
        $(".infoBarco").toggleClass("show");
    });
});


// Just added bootstrap v4.5 css
// You don't need any other library to run this counter
const animationDuration = 3000;

const frameDuration = 1000 / 60;

const totalFrames = Math.round( animationDuration / frameDuration );

const easeOutQuad = t => t * ( 2 - t );

const animateCountUp = el => {
	let frame = 0;
	const countTo = parseInt( el.innerHTML, 10 );
	
	const counter = setInterval( () => {
		frame++;

		const progress = easeOutQuad( frame / totalFrames );

		const currentCount = Math.round( countTo * progress );


		if ( parseInt( el.innerHTML, 10 ) !== currentCount ) {
			el.innerHTML = currentCount;
		}

		if ( frame === totalFrames ) {
			clearInterval( counter );
		}
	}, frameDuration );
};

	const countupEls = document.querySelectorAll( '.timer' );
	countupEls.forEach( animateCountUp );
