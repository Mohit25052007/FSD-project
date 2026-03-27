/* Simple JavaScript for Student Portal */

// 1. Navigation Functions
function openPage(pageName) {
    // Hide all pages
    document.getElementById('page-dashboard').style.display = 'none';
    document.getElementById('page-profile').style.display = 'none';
    document.getElementById('page-timetable').style.display = 'none';
    document.getElementById('page-tools').style.display = 'none';
    document.getElementById('page-gallery').style.display = 'none';

    // Show the selected page
    var pageId = 'page-' + pageName;
    document.getElementById(pageId).style.display = 'block';

    // Update Title
    var titleText = pageName.charAt(0).toUpperCase() + pageName.slice(1);
    document.getElementById('page-title').innerHTML = titleText;
}

// 2. Authentication Functions
function showRegister() {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('register-form').style.display = 'block';
    document.getElementById('auth-message').innerHTML = '';
}

function showLogin() {
    document.getElementById('register-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('auth-message').innerHTML = '';
}

function registerUser() {
    var name = document.getElementById('reg-name').value;
    var email = document.getElementById('reg-email').value;
    var phone = document.getElementById('reg-phone').value;
    var dept = document.getElementById('reg-dept').value;
    var roll = document.getElementById('reg-roll').value;
    var pass = document.getElementById('reg-password').value;

    if (name == "" || email == "" || pass == "") {
        document.getElementById('auth-message').innerHTML = "Name, Email, and Password are required!";
        return;
    }

    // Save to local storage
    localStorage.setItem('ssp_name', name);
    localStorage.setItem('ssp_email', email);
    localStorage.setItem('ssp_phone', phone);
    localStorage.setItem('ssp_dept', dept);
    localStorage.setItem('ssp_roll', roll);

    document.getElementById('auth-message').innerHTML = "Registration Successful! Please login.";
    showLogin();
}

function loginUser() {
    var email = document.getElementById('login-email').value;
    var pass = document.getElementById('login-password').value;

    if (email == "" || pass == "") {
        document.getElementById('auth-message').innerHTML = "Email and Password are required!";
        return;
    }

    var savedEmail = localStorage.getItem('ssp_email');
    var savedName = localStorage.getItem('ssp_name');

    if (savedEmail == email || savedEmail == null) {
        // Direct push to app page for simplicity if null
        if (savedEmail == null) {
            savedName = email.split('@')[0];
            localStorage.setItem('ssp_name', savedName);
            localStorage.setItem('ssp_email', email);
            localStorage.setItem('ssp_phone', 'Not provided');
            localStorage.setItem('ssp_dept', 'Not provided');
            localStorage.setItem('ssp_roll', 'Not provided');
        }

        document.getElementById('auth-page').style.display = 'none';
        document.getElementById('app-page').style.display = 'block';
        loadUserData();
    } else {
        document.getElementById('auth-message').innerHTML = "Incorrect email. Try again!";
    }
}

function logoutUser() {
    document.getElementById('app-page').style.display = 'none';
    document.getElementById('auth-page').style.display = 'block';
    document.getElementById('auth-message').innerHTML = "Logged out successfully.";
    document.getElementById('login-email').value = "";
    document.getElementById('login-password').value = "";
}

function loadUserData() {
    var name = localStorage.getItem('ssp_name') || "Student";
    var email = localStorage.getItem('ssp_email') || "None";
    var phone = localStorage.getItem('ssp_phone') || "None";
    var dept = localStorage.getItem('ssp_dept') || "None";
    var roll = localStorage.getItem('ssp_roll') || "None";

    // Set greeting
    document.getElementById('dash-name').innerHTML = name;

    // Set profile table
    document.getElementById('prof-name').innerHTML = name;
    document.getElementById('prof-email').innerHTML = email;
    document.getElementById('prof-phone').innerHTML = phone;
    document.getElementById('prof-dept').innerHTML = dept;
    document.getElementById('prof-roll').innerHTML = roll;
}

// 3. Tools Functions
function calculateMath() {
    var input = document.getElementById('calc-input').value;
    try {
        var answer = eval(input);
        document.getElementById('calc-result').innerHTML = answer;
    } catch (error) {
        document.getElementById('calc-result').innerHTML = "Error in math!";
    }
}

function checkNumber() {
    var num = document.getElementById('num-input').value;
    var resultText = "";

    if (num == "") {
        resultText = "Please enter a number.";
    } else {
        var n = Number(num);
        
        // Check Positive / Negative
        if (n > 0) resultText += "Positive, ";
        else if (n < 0) resultText += "Negative, ";
        else resultText += "Zero, ";

        // Check Even / Odd
        if (n % 2 == 0) resultText += "Even, ";
        else resultText += "Odd, ";

        // Check Prime Simple Loop
        var isPrime = true;
        if (n <= 1) {
            isPrime = false;
        } else {
            for (var i = 2; i < n; i++) {
                if (n % i == 0) {
                    isPrime = false;
                    break;
                }
            }
        }

        if (isPrime == true) {
            resultText += "and it is a Prime number.";
        } else {
            resultText += "and it is Not a Prime number.";
        }
    }

    document.getElementById('num-result').innerHTML = resultText;
}

function convertKmToMiles() {
    var km = document.getElementById('km-input').value;
    var miles = Number(km) * 0.621371;
    document.getElementById('miles-result').innerHTML = miles.toFixed(2);
}

function calculateGpa() {
    var s1 = Number(document.getElementById('sub1').value);
    var s2 = Number(document.getElementById('sub2').value);
    var s3 = Number(document.getElementById('sub3').value);

    var total = s1 + s2 + s3;
    var average = total / 3;

    document.getElementById('gpa-result').innerHTML = average.toFixed(2);
}

// 4. Gallery Functions
function filterImages(category) {
    var images = document.getElementsByClassName('gallery-img');

    // Loop through all images and hide/show them based on category
    for (var i = 0; i < images.length; i++) {
        var imgDiv = images[i];

        if (category == 'all') {
            imgDiv.style.display = 'block';
        } else {
            if (imgDiv.className.indexOf(category) > -1) {
                imgDiv.style.display = 'block';
            } else {
                imgDiv.style.display = 'none';
            }
        }
    }
}

// Check logged in state on load
window.onload = function() {
    var savedEmail = localStorage.getItem('ssp_email');
    if (savedEmail != null) {
        document.getElementById('auth-page').style.display = 'none';
        document.getElementById('app-page').style.display = 'block';
        loadUserData();
    }
};
