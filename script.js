document.addEventListener('DOMContentLoaded', () => {

    // Mobile navigation toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close mobile nav when a link is clicked
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            });
        });
    }

    // Fade-in on scroll animation
    const faders = document.querySelectorAll('.fade-in');
    if (faders.length > 0) {
        const appearOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };

        const appearOnScroll = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    return;
                }
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            });
        }, appearOptions);

        faders.forEach(fader => {
            appearOnScroll.observe(fader);
        });
    }

    // Signup Form Validation
    const signupForm = document.getElementById('signupForm');

    if (signupForm) {
        const fullName = document.getElementById('fullName');
        const email = document.getElementById('email');
        const password = document.getElementById('password');
        const confirmPassword = document.getElementById('confirmPassword');

        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (validateInputs()) {
                // Here you would normally submit the form
                alert('Sign up successful!');
                signupForm.reset();
            }
        });

        const setError = (element, message) => {
            const formGroup = element.parentElement;
            const errorDisplay = formGroup.querySelector('.error-message');

            errorDisplay.innerText = message;
            formGroup.classList.add('error');
            formGroup.classList.remove('success');
        }

        const setSuccess = element => {
            const formGroup = element.parentElement;
            const errorDisplay = formGroup.querySelector('.error-message');

            errorDisplay.innerText = '';
            formGroup.classList.add('success');
            formGroup.classList.remove('error');
        };

        const isValidEmail = email => {
            const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
            return re.test(String(email).toLowerCase());
        }

        const validateInputs = () => {
            const fullNameValue = fullName.value.trim();
            const emailValue = email.value.trim();
            const passwordValue = password.value.trim();
            const confirmPasswordValue = confirmPassword.value.trim();
            let isValid = true;

            if(fullNameValue === '') {
                setError(fullName, 'Full name is required');
                isValid = false;
            } else {
                setSuccess(fullName);
            }

            if(emailValue === '') {
                setError(email, 'Email is required');
                isValid = false;
            } else if (!isValidEmail(emailValue)) {
                setError(email, 'Provide a valid email address');
                isValid = false;
            } else {
                setSuccess(email);
            }

            if(passwordValue === '') {
                setError(password, 'Password is required');
                isValid = false;
            } else if (passwordValue.length < 8 ) {
                setError(password, 'Password must be at least 8 characters.');
                isValid = false;
            } else {
                setSuccess(password);
            }

            if(confirmPasswordValue === '') {
                setError(confirmPassword, 'Please confirm your password');
                isValid = false;
            } else if (passwordValue !== confirmPasswordValue) {
                setError(confirmPassword, "Passwords don't match");
                isValid = false;
            } else {
                setSuccess(confirmPassword);
            }
            
            return isValid;
        };
    }
});