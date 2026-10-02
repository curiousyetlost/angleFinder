availableModes = ["light", "dark"];

$(window).on("load", function () {
	prepareMode();

	$(document).on("input", "#angle", function () { changeAngle($(this).val()); });
	$(document).on("input", "#thickness", function () { changeThickness($(this).val()); });
	$(document).on("click", ".iconPrint", function () { window.print(); });
	$(document).on("click", "color", function () { changeColor($(this).attr("value")); });
});

function changeAngle(angle) {
	$("#angleNumber").html(angle);
	$("#lineAngle").css("transform", "rotate(-" + angle + "deg)");
}

function changeThickness(thickness) {
	$("line").css("border-width", thickness);
}

function changeColor(color) {
	$(":root").css("--secondaryColor", $("body").css("--" + color + "Secondary"));
	$(":root").css("--primaryColor", $("body").css("--" + color + "Primary"));
}

function prepareMode() {
	const darkModeQuery = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
	if (darkModeQuery && darkModeQuery.matches) {
		currentMode = 1;
	} else {
		currentMode = 0;
	}
	if (Cookies.get("mode")) {
		currentMode = parseInt(Cookies.get("mode"));
	}
	$(".toggleMode").click(function () { toggleMode(); });
	applyMode();
}
function toggleMode() {
	currentMode = (currentMode + 1) % availableModes.length;
	Cookies.set("mode", currentMode);
	applyMode();
}
function applyMode() {
	availableModes.forEach((mode, i) => {
		$("body").removeClass(mode);
	});
	$("body").addClass(availableModes[currentMode]);
}
