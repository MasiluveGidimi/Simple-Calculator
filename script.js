const resultDisplay = document.getElementById('result');
const buttons = document.querySelectorAll('button');

let currentExpression = '';

buttons.forEach(button => {
    button.addEventListener('click', (e) => {

        const value = e.target.textContent;

        if (value === 'C') {
            currentExpression = '';
        }

        else if (value === 'DEL') {
            currentExpression = currentExpression.slice(0, -1);
        }

        else if (value === '=') {
            try {
                currentExpression = eval(currentExpression);
            } catch {
                currentExpression = 'Error';
            }
        }

        else {
            currentExpression += value;
        }

        resultDisplay.textContent = currentExpression || '0';
    });
});