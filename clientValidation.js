function validateForm() {
    document.getElementById('arg1Error').innerHTML = '';
    document.getElementById('arg2Error').innerHTML = '';
    document.getElementById('formError').innerHTML = '';

    let isValid = true;

    const arg1Raw = document.getElementById('arg1').value.trim();
    const arg1 = Number(arg1Raw);

    if (arg1Raw === '') {
        let errorText = 'Field is required';
        document.getElementById('arg1Error').innerHTML = errorText;
        isValid = false;
    }
    else if (isNaN(arg1)) {
        let errorText = 'Field must be a number';
        document.getElementById('arg1Error').innerHTML = errorText;
        isValid = false;
    }

    const arg2Raw = document.getElementById('arg2').value.trim();
    const arg2 = Number(arg2Raw);
    const operation = document.getElementById('operation').value;

    if (arg2Raw === '') {
        let errorText = 'Field is required';
        document.getElementById('arg2Error').innerHTML = errorText;
        isValid = false;
    } else if (isNaN(arg2)) {
        let errorText = 'Field must be a number';
        document.getElementById('arg2Error').innerHTML = errorText;
        isValid = false;
    } else if (operation === 'divide' && arg2 === 0) {
        let errorText = 'Division by zero is not allowed';
        document.getElementById('arg2Error').innerHTML = errorText;
        isValid = false;
    }

    if (!isValid) {
        document.getElementById('formError').innerHTML = 'The form has errors.';
        return false;
    }
    return true;
}

