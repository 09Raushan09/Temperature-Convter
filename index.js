const tempInput = document.getElementById('tempValue');
const fromUnit = document.getElementById('fromUnit');
const toUnit = document.getElementById('toUnit');
const convertBtn = document.getElementById('convertBtn');
const resultArea = document.getElementById('resultArea');

function validate() {
    const val = tempInput.value.trim();
    const from = fromUnit.value;
    const to = toUnit.value;
    convertBtn.disabled = !(val !== "" && from !== "" && to !== "");
}

// Ye function options ko hide aur UNHIDE dono karega
function syncDropdowns(source, target) {
    const selectedVal = source.value;
    const targetOptions = target.options;

    for (let i = 0; i < targetOptions.length; i++) {
        // Agar user ne "From Unit" ya "To Unit" wala placeholder chuna (khali kiya)
        if (selectedVal === "") {
            targetOptions[i].style.display = 'block'; // Sab kuch wapas dikhao
        }
        // Agar koi unit chuni hai, toh wahi unit dusri taraf hide karo
        else if (targetOptions[i].value === selectedVal) {
            targetOptions[i].style.display = 'none';
        }
        // Baaki options ko dikhate raho
        else {
            targetOptions[i].style.display = 'block';
        }
    }
    validate();
}

// Event Listeners
tempInput.addEventListener('input', validate);

fromUnit.addEventListener('change', () => {
    syncDropdowns(fromUnit, toUnit);
});

toUnit.addEventListener('change', () => {
    syncDropdowns(toUnit, fromUnit);
});

// Calculation Logic
convertBtn.addEventListener('click', () => {
    let inputNum = parseFloat(tempInput.value);
    let from = fromUnit.value;
    let to = toUnit.value;
    let result;

    let inCelsius;
    if (from === "Celsius") inCelsius = inputNum;
    else if (from === "Fahrenheit") inCelsius = (inputNum - 32) * 5 / 9;
    else if (from === "Kelvin") inCelsius = inputNum - 273.15;

    if (to === "Celsius") result = inCelsius;
    else if (to === "Fahrenheit") result = (inCelsius * 9 / 5) + 32;
    else if (to === "Kelvin") result = inCelsius + 273.15;

    resultArea.textContent = `${inputNum} ${from} is ${result.toFixed(2)} ${to}`;
    resultArea.classList.add('show');
});