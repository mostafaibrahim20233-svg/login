var enterName = document.getElementById('enterName');
var userName = localStorage.getItem('userName');
var enterEmail = document.getElementById('enterEmail');
var enterPass = document.getElementById('enterPass');
var message = document.getElementById('message');
var welcomeMessage = document.getElementById('welcomeMessage');
var emails = [];

if (localStorage.getItem('email')) {
    emails = JSON.parse(localStorage.getItem('email'))
}

function signupEmail() {

    if (!isValidSignUp()) return;

    for (var i = 0; i < emails.length; i++) {
        if (emails[i].p_email === enterEmail.value) {
            message.textContent = 'Email already exists'
            message.style.color = 'red'
            return;
        }
    }



    var email = {
        p_name: enterName.value,
        p_email: enterEmail.value,
        p_pass: enterPass.value,
    }

    emails.push(email)
    console.log(emails);
    localStorage.setItem('email', JSON.stringify(emails))
    clearInput()
}
function clearInput() {
    enterName.value = '';
    enterEmail.value = '';
    enterPass.value = '';
}
function isValidSignUp() {
    let valid = true;
    if (enterName.value === '' || enterEmail.value === '' || enterPass.value === '') {
        message.textContent = 'All inputs are required';
        message.style.color = 'red';
        valid = false;
    } else {
        message.textContent = 'Success';
        message.style.color = 'green';
        valid = true;
    }

    return valid;
}

function loginEmail() {

    if(!isVaildLogIn()) return;

    for (var i = 0; i < emails.length; i++) {
        if (emails[i].p_email === enterEmail.value && emails[i].p_pass === enterPass.value) {
            localStorage.setItem('userName', emails[i].p_name)
            document.location = './../welcome.html'
            
            return;
        }

        
    }
}

function isVaildLogIn(){

    var valid = true

    if(enterEmail.value === '' || enterPass.value === ''){
        message.textContent = 'All inputs is required'
        valid = false
    }

    return valid ; 
    
}


(function () {
    if (userName) {
        welcomeMessage.textContent = 'Welcome ' + userName;
    }else {
        welcomeMessage.textContent = 'Welcome';
    }
})();



function logoutEmail() {

    document.location = './../index.html'
}

