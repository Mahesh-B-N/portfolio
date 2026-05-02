// 1. Preloader Logic
let count = 0;
const percent = document.getElementById('percent');
const loader = document.getElementById('loader');
const app = document.getElementById('app-interface');

const loadingInterval = setInterval(() => {
    count += Math.floor(Math.random() * 5) + 1;
    if (count >= 100) {
        count = 100;
        clearInterval(loadingInterval);
        setTimeout(exitLoader, 500);
    }
    percent.innerText = count;
}, 50);

function exitLoader() {
    loader.style.opacity = '0';
    setTimeout(() => {
        loader.style.display = 'none';
        app.classList.remove('hidden');
    }, 1000);
}

// 2. Reveal Elements on Scroll
const observerOptions = { threshold: 0.1 };
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('[data-reveal]').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "1s ease-out";
    revealObserver.observe(el);
});

// 3. Glitch Effect Logic
const glitchImg = document.querySelector('.glitch-container');
// Random "System Spikes"
setInterval(() => {
    glitchImg.style.setProperty('--glitch-intensity', Math.random() > 0.8 ? '5px' : '0px');
    
    // Briefly add a class for a sudden shake
    if(Math.random() > 0.95) {
        glitchImg.classList.add('system-error');
        setTimeout(() => glitchImg.classList.remove('system-error'), 200);
    }
}, 1000);



const roles = [
    "Java Full Stack Developer",
    "Frontend Developer (React)",
    "Backend Developer (Spring Boot)",
    "Web Application Developer"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const roleTextElement = document.getElementById('role-text');

function typeRole() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        // Remove characters
        roleTextElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        // Add characters
        roleTextElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    // Speed control
    let typeSpeed = isDeleting ? 50 : 100;

    // Logic for switching roles
    if (!isDeleting && charIndex === currentRole.length) {
        // Pause at the end
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500;
    }

    setTimeout(typeRole, typeSpeed);
}

// Start the effect
document.addEventListener('DOMContentLoaded', typeRole);


// about section text decoding effect
const bioText = document.querySelector('.bio-text');
const originalHTML = bioText.innerHTML; // Store HTML to keep highlights
const plainText = bioText.textContent; // Store text for calculations

let hasAnimated = false;

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Trigger only when section is in view and hasn't animated yet
        if (entry.isIntersecting && !hasAnimated) {
            decodeText();
            hasAnimated = true;
        }
    });
}, { threshold: 0.5 });

observer.observe(bioText);

function decodeText() {
    let iteration = 0;
    const specialChars = "01$#%&@*?><{}[]";
    
    // Temporarily hide the content but keep the space
    bioText.style.visibility = "visible"; 

    const interval = setInterval(() => {
        bioText.innerText = plainText
            .split("")
            .map((letter, index) => {
                if(index < iteration) {
                    return plainText[index];
                }
                if (letter === " ") return " "; // Don't scramble spaces
                return specialChars[Math.floor(Math.random() * specialChars.length)];
            })
            .join("");
        
        if(iteration >= plainText.length) {
            clearInterval(interval);
            // Put back the original HTML so the <span class="highlight"> works
            bioText.innerHTML = originalHTML; 
        }
        
        iteration += plainText.length / 60; // Adjust speed here
    }, 30);
}

// 4. Skill Bars Animation
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bars = entry.target.querySelectorAll('.fill');
            bars.forEach(bar => {
                // Get the target width from the CSS variable we set in HTML
                const targetWidth = bar.getAttribute('style').split(': ')[1];
                bar.style.width = targetWidth;
            });
            // Power-up sound effect (optional)
            // playPowerUpSound(); 
        }
    });
}, { threshold: 0.3 });

// Observe each category
document.querySelectorAll('.skill-category').forEach(cat => {
    skillObserver.observe(cat);
});


// 5. Experience Log Reveal
// Add this to your existing scroll observer logic
const logEntries = document.querySelectorAll('.log-entry');

const entryObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateX(0)";
            // Optional: add a class to trigger the line drawing animation
            entry.target.classList.add('active-entry');
        }
    });
}, { threshold: 0.5 });

logEntries.forEach(entry => {
    entry.style.opacity = "0";
    entry.style.transform = "translateX(-20px)";
    entry.style.transition = "all 0.6s ease-out";
    entryObserver.observe(entry);
});


// 6. Project Showcase Hover Effects
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ_";

document.querySelectorAll('.project-title').forEach(title => {
    title.onmouseover = event => {
        let iteration = 0;
        const interval = setInterval(() => {
            event.target.innerText = event.target.innerText
                .split("")
                .map((letter, index) => {
                    if (index < iteration) {
                        return event.target.dataset.value[index];
                    }
                    return letters[Math.floor(Math.random() * 27)];
                })
                .join("");

            if (iteration >= event.target.dataset.value.length) {
                clearInterval(interval);
            }
            iteration += 1 / 3;
        }, 30);
    };
});

// 7. Education Section Animation
const scoreObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const scoreElement = entry.target.querySelector('.score-value');
            const targetScore = parseFloat(scoreElement.innerText);
            animateScore(scoreElement, targetScore);
            scoreObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.edu-card').forEach(card => scoreObserver.observe(card));

function animateScore(element, target) {
    let current = 0;
    const increment = target / 50;
    const isPercentage = element.innerText.includes('%');
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.innerText = target + (isPercentage ? "%" : " CGPA");
            clearInterval(timer);
        } else {
            element.innerText = current.toFixed(1) + (isPercentage ? "%" : "");
        }
    }, 20);
}

// 7. Contact Form Validation
const contactForm = document.getElementById('contact-form');
const statusContainer = document.getElementById('status-container');
const progressFill = document.getElementById('progress-fill');
const uploadPct = document.getElementById('upload-pct');
const submitBtn = document.getElementById('submit-btn');
const btnText = submitBtn.querySelector('.btn-text');

contactForm.addEventListener('submit', async function(event) {
    event.preventDefault(); // Stop page from refreshing

    // Start Movie Animation
    btnText.innerText = "TRANSMITTING...";
    statusContainer.classList.remove('hidden');
    submitBtn.style.pointerEvents = "none"; // Disable button

    let progress = 0;
    const loadAnim = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        
        progressFill.style.width = progress + "%";
        uploadPct.innerText = Math.floor(progress) + "%";

        if (progress === 100) {
            clearInterval(loadAnim);
            submitData(); // Send the actual email
        }
    }, 200);

    async function submitData() {
        const formData = new FormData(contactForm);
        
        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                btnText.innerText = "UPLINK_SUCCESSFUL";
                contactForm.reset();
                setTimeout(() => {
                    statusContainer.classList.add('hidden');
                    btnText.innerText = "INITIATE_UPLINK";
                    submitBtn.style.pointerEvents = "all";
                    progressFill.style.width = "0%";
                }, 4000);
            } else {
                throw new Error();
            }
        } catch (error) {
            btnText.innerText = "CONNECTION_ERROR";
            submitBtn.style.borderColor = "red";
            setTimeout(() => {
                location.reload(); // Reset system on error
            }, 3000);
        }
    }
});


// Mobile Menu Toggle
const mobileMenu = document.querySelector('#mobile-menu');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-link');

// 1. Toggle Mobile Menu
mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('is-active');
    navLinks.classList.toggle('active');
});

// 2. Close menu when clicking a link
navItems.forEach(item => {
    item.addEventListener('click', () => {
        mobileMenu.classList.remove('is-active');
        navLinks.classList.remove('active');
    });
});

// 3. Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});



// 8. Navbar Link Animation
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('nav');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 9. Project Demo Playback
const vModal = document.getElementById('video-modal');
const vPlayer = document.getElementById('project-video');
const vClose = document.getElementById('close-modal');
const vTitle = document.getElementById('modal-project-name');

// 1. Trigger for ALL play buttons
document.querySelectorAll('.play-demo').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Get the specific video path and title for THIS project
        const source = this.getAttribute('data-video');
        const name = this.closest('.project-info').querySelector('.project-title').innerText;

        // Inject them into the Global Modal
        vPlayer.src = source;
        vTitle.innerText = `SYSTEM_REPLAY: ${name}.exe`;

        // Reveal and Play
        vModal.classList.remove('hidden');
        vPlayer.load();
        vPlayer.play();
    });
});

// 2. Cleanup function
function closeSystemModal() {
    vModal.classList.add('hidden');
    vPlayer.pause();
    vPlayer.src = ""; // Hard reset to stop loading
}

vClose.onclick = closeSystemModal;

// Close if user clicks the dark background
vModal.onclick = (e) => {
    if (e.target === vModal) closeSystemModal();
};