import './style.css'

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('imc-form');
    const weightInput = document.getElementById('weight');
    const heightInput = document.getElementById('height');

    const inputSection = document.getElementById('input-section');
    const resultSection = document.getElementById('result-section');

    const imcValueEl = document.getElementById('imc-value');
    const imcStatusEl = document.getElementById('imc-status');
    const healthTipEl = document.getElementById('health-tip-text');
    const healthTipsContainer = document.querySelector('.health-tips');

    const backBtn = document.getElementById('back-btn');

    const TIPS = {
        underweight: {
            status: 'Abaixo do Peso',
            color: '#eab308', // Yellow
            tip: 'É importante procurar um nutricionista para avaliar sua alimentação. Focar em alimentos ricos em nutrientes pode ajudar a alcançar um peso saudável.'
        },
        normal: {
            status: 'Peso Normal',
            color: '#10b981', // Green
            tip: 'Ótimo trabalho! Mantenha uma dieta equilibrada e pratique exercícios regularmente para continuar saudável.'
        },
        overweight: {
            status: 'Sobrepeso',
            color: '#f97316', // Orange
            tip: 'Pequenas mudanças na dieta e aumento na atividade física podem ajudar. Considere reduzir açúcares e alimentos ultraprocessados.'
        },
        obese: {
            status: 'Obesidade',
            color: '#ef4444', // Red
            tip: 'A saúde vem em primeiro lugar. Consultar um médico ou nutricionista é fundamental para um plano seguro e eficaz de perda de peso.'
        }
    };

    const calculateIMC = (weight, height) => {
        return weight / (height * height);
    };

    const getCategory = (imc) => {
        if (imc < 18.5) return 'underweight';
        if (imc < 24.9) return 'normal';
        if (imc < 29.9) return 'overweight';
        return 'obese';
    };

    const validateInput = (input) => {
        if (!input.value || input.value <= 0) {
            input.classList.add('input-error');
            setTimeout(() => input.classList.remove('input-error'), 500);
            return false;
        }
        return true;
    };

    const switchSection = (toResult) => {
        if (toResult) {
            inputSection.classList.remove('active');
            inputSection.classList.add('hidden');

            // Delay visual transition slightly for smoother effect
            setTimeout(() => {
                resultSection.classList.remove('hidden');
                resultSection.classList.add('active');
                // Reset absolute positioning logic via CSS classes
            }, 300);
        } else {
            resultSection.classList.remove('active');
            resultSection.classList.add('hidden');

            setTimeout(() => {
                inputSection.classList.remove('hidden');
                inputSection.classList.add('active');
            }, 300);
        }
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const isWeightValid = validateInput(weightInput);
        const isHeightValid = validateInput(heightInput);

        if (!isWeightValid || !isHeightValid) return;

        const weight = parseFloat(weightInput.value);
        const height = parseFloat(heightInput.value);

        const imc = calculateIMC(weight, height);
        const categoryKey = getCategory(imc);
        const data = TIPS[categoryKey];

        // Update UI
        imcValueEl.textContent = imc.toFixed(1);
        imcStatusEl.textContent = data.status;
        imcStatusEl.style.color = data.color;
        imcValueEl.style.color = data.color;

        healthTipEl.textContent = data.tip;

        // Dynamic styling for tip box
        // Reset to base green then override if needed (could extend this logic)
        // For now keeping simple green theme for tips as positive reinforcement

        switchSection(true);
    });

    backBtn.addEventListener('click', () => {
        // Clear inputs (optional - maybe user wants to tweak?)
        // User asked to "restart", implying a clean slate usually.
        weightInput.value = '';
        heightInput.value = '';
        switchSection(false);
    });
});
