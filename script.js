// Limpia la consola en cada actualización
console.clear();
// establecer el cuerpo a la altura completa
// document.body.style.height = `${innerHeight}px`

// Propiedades del control deslizante de rango.
// Fill: el color final que ves cuando arrastras el control deslizante.
// background: Fondo del control deslizante de rango predeterminado
const sliderProps = {
	fill: "#fff",
	background: "rgba(255, 255, 255, 0.214)",
};

// Seleccionar el contenedor del control deslizante de rango que afectará la propiedad LONGITUD de la contraseña.
const slider = document.querySelector(".range__slider");

// Texto que mostrará el valor del control deslizante de rango.
const sliderValue = document.querySelector(".length__title");

// Usar Event Listener para aplicar el relleno y también cambiar el valor del texto.
slider.querySelector("input").addEventListener("input", event => {
	sliderValue.setAttribute("data-length", event.target.value);
	applyFill(event.target);
});
// Seleccionar la entrada del rango y pasarla en la función applyFill.
applyFill(slider.querySelector("input"));
// Esta función es responsable de crear el color final y configurar el relleno.
function applyFill(slider) {
	const percentage = (100 * (slider.value - slider.min)) / (slider.max - slider.min);
	const bg = `linear-gradient(90deg, ${sliderProps.fill} ${percentage}%, ${sliderProps.background} ${percentage +
			0.1}%)`;
	slider.style.background = bg;
	sliderValue.setAttribute("data-length", slider.value);
}

// Objeto de todos los nombres de funciones que usaremos para crear letras aleatorias de contraseña
const randomFunc = {
	lower: getRandomLower,
	upper: getRandomUpper,
	number: getRandomNumber,
	symbol: getRandomSymbol,
};

// Valor aleatorio más seguro
function secureMathRandom() {
	return window.crypto.getRandomValues(new Uint32Array(1))[0] / (Math.pow(2, 32) - 1);
}

// Funciones del generador
// Todas las funciones que se encargan de devolver un valor aleatorio que usaremos para crear la contraseña.
function getRandomLower() {
	return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
}
function getRandomUpper() {
	return String.fromCharCode(Math.floor(Math.random() * 26) + 65);
}
function getRandomNumber() {
	return String.fromCharCode(Math.floor(secureMathRandom() * 10) + 48);
}
function getRandomSymbol() {
	const symbols = '~!@#$%^&*()_+{}":?><;.,';
	return symbols[Math.floor(Math.random() * symbols.length)];
}

// Seleccionar todos los elementos DOM que sean necesarios

// El Viewbox donde se mostrará el resultado.
const resultEl = document.getElementById("result");
// El control deslizante de entrada se utilizará para cambiar la longitud de la contraseña.
const lengthEl = document.getElementById("slider");

// Casillas de verificación que representan las opciones responsables de crear diferentes tipos de contraseña según el usuario.
const uppercaseEl = document.getElementById("uppercase");
const lowercaseEl = document.getElementById("lowercase");
const numberEl = document.getElementById("number");
const symbolEl = document.getElementById("symbol");

// Botón para generar la contraseña
const generateBtn = document.getElementById("generate");
// Botón para copiar el texto.
const copyBtn = document.getElementById("copy-btn");
// Contenedor de viewbox resultados
const resultContainer = document.querySelector(".result");
// La información de texto se muestra después de hacer clic en el botón Generar.
const copyInfo = document.querySelector(".result__info.right");
// El texto aparece después de hacer clic en el botón Copiar.
const copiedInfo = document.querySelector(".result__info.left");

// Si esta variable se prueba solo, aparecerá copyBtn, es decir, cuando el usuario haga clic por primera vez en generar, copyBth interactuará.
let generatedPassword = false;

// Actualizar accesorios CSS del botón COPIAR
// Obtener los límites del contenedor del cuadro de visualización de resultados
let resultContainerBound = {
	left: resultContainer.getBoundingClientRect().left,
	top: resultContainer.getBoundingClientRect().top,
};
// Esto actualizará la posición del botón copiar según la posición del mouse.
resultContainer.addEventListener("mousemove", e => {
	resultContainerBound = {
		left: resultContainer.getBoundingClientRect().left,
		top: resultContainer.getBoundingClientRect().top,
	};
	if(generatedPassword){
		copyBtn.style.opacity = '1';
		copyBtn.style.pointerEvents = 'all';
		copyBtn.style.setProperty("--x", `${e.x - resultContainerBound.left}px`);
		copyBtn.style.setProperty("--y", `${e.y - resultContainerBound.top}px`);
	}else{
		copyBtn.style.opacity = '0';
		copyBtn.style.pointerEvents = 'none';
	}
});
window.addEventListener("resize", e => {
	resultContainerBound = {
		left: resultContainer.getBoundingClientRect().left,
		top: resultContainer.getBoundingClientRect().top,
	};
});

// Copiar contraseña en el portapapeles
copyBtn.addEventListener("click", () => {
	const textarea = document.createElement("textarea");
	const password = resultEl.innerText;
	if (!password || password == "CLICK GENERATE") {
		return;
	}
	textarea.value = password;
	document.body.appendChild(textarea);
	textarea.select();
	document.execCommand("copy");
	textarea.remove();

	copyInfo.style.transform = "translateY(200%)";
	copyInfo.style.opacity = "0";
	copiedInfo.style.transform = "translateY(0%)";
	copiedInfo.style.opacity = "0.75";
});

// Cuando se hace clic en Generar ID de contraseña generada.
generateBtn.addEventListener("click", () => {
	const length = +lengthEl.value;
	const hasLower = lowercaseEl.checked;
	const hasUpper = uppercaseEl.checked;
	const hasNumber = numberEl.checked;
	const hasSymbol = symbolEl.checked;
	generatedPassword = true;
	resultEl.innerText = generatePassword(length, hasLower, hasUpper, hasNumber, hasSymbol);
	copyInfo.style.transform = "translateY(0%)";
	copyInfo.style.opacity = "0.75";
	copiedInfo.style.transform = "translateY(200%)";
	copiedInfo.style.opacity = "0";
});

// Función responsable de generar la contraseña y luego devolverla.
function generatePassword(length, lower, upper, number, symbol) {
	let generatedPassword = "";
	const typesCount = lower + upper + number + symbol;
	const typesArr = [{ lower }, { upper }, { number }, { symbol }].filter(item => Object.values(item)[0]);
	if (typesCount === 0) {
		return "";
	}
	for (let i = 0; i < length; i++) {
		typesArr.forEach(type => {
			const funcName = Object.keys(type)[0];
			generatedPassword += randomFunc[funcName]();
		});
	}
	return generatedPassword.slice(0, length)
									.split('').sort(() => Math.random() - 0.5)
									.join('');
}

// función que maneja el estado de las casillas de verificación, por lo que es necesario seleccionar al menos una. La última casilla de verificación estará deshabilitada.
function disableOnlyCheckbox(){
	let totalChecked = [uppercaseEl, lowercaseEl, numberEl, symbolEl].filter(el => el.checked)
	totalChecked.forEach(el => {
		if(totalChecked.length == 1){
			el.disabled = true;
		}else{
			el.disabled = false;
		}
	})
}

[uppercaseEl, lowercaseEl, numberEl, symbolEl].forEach(el => {
	el.addEventListener('click', () => {
		disableOnlyCheckbox()
	})
})