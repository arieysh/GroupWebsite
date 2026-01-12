document.addEventListener('DOMContentLoaded', () => {
    const sliderTrack = document.querySelector('.course-slider-track');
    const progressBarFill = document.getElementById('progressBarFill');
    
    // Configuration for the auto-scroll
    const SCROLL_SPEED = 1; // Pixels to scroll per interval (lower = slower)
    const INTERVAL_DELAY = 20; // Milliseconds between scroll updates (lower = smoother/faster updates)
    let scrollInterval;

    // --- 1. Progress Bar Update Function (from previous code) ---

    const updateProgressBar = () => {
        // totalScrollWidth: The maximum distance the user can scroll
        const totalScrollWidth = sliderTrack.scrollWidth - sliderTrack.clientWidth;
        
        // currentScrollPosition: The current scroll distance from the left
        const currentScrollPosition = sliderTrack.scrollLeft;

        if (totalScrollWidth > 0) {
            const scrollPercentage = (currentScrollPosition / totalScrollWidth) * 100;
            progressBarFill.style.width = `${scrollPercentage}%`;
        } else {
            progressBarFill.style.width = '0%'; 
        }
    };

    // --- 2. Auto-Scroll Logic ---

    const startAutoScroll = () => {
        // Clear any existing interval to prevent multiple loops
        clearInterval(scrollInterval); 

        scrollInterval = setInterval(() => {
            // Get the current scroll position
            let currentScrollLeft = sliderTrack.scrollLeft;
            
            // Calculate the maximum scrollable width
            const maxScrollLeft = sliderTrack.scrollWidth - sliderTrack.clientWidth;

            // Check if we've reached the end
            if (currentScrollLeft >= maxScrollLeft) {
                // If at the end, jump back to the beginning to create a loop illusion
                sliderTrack.scrollLeft = 0;
            } else {
                // Otherwise, scroll forward by the defined speed
                sliderTrack.scrollLeft += SCROLL_SPEED;
            }
            
            // Update the progress bar on every scroll movement
            updateProgressBar();
            
        }, INTERVAL_DELAY);
    };

    // --- 3. Interaction Handling (Pause on Hover) ---
    
    // Pause auto-scroll when the mouse hovers over the slider
    sliderTrack.addEventListener('mouseenter', () => {
        clearInterval(scrollInterval);
    });

    // Resume auto-scroll when the mouse leaves the slider
    sliderTrack.addEventListener('mouseleave', () => {
        startAutoScroll();
    });

    // --- 4. Initialization ---

    // Initial progress bar update and start the loop
    updateProgressBar();
    startAutoScroll();
});

 // --- 5. Log In button ---
document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Select Elements ---
    const modal = document.getElementById("authModal");
    const closeBtn = document.querySelector(".close-btn");
    const signInBtns = document.querySelectorAll(".signin, .get-started");
    const authForm = document.getElementById("authForm");
    const loggedOutUI = document.getElementById("logged-out-UI");
    const loggedInUI = document.getElementById("logged-in-UI");
    const userNameDisplay = document.getElementById("user-display-name");
    const logoutBtn = document.getElementById("logout-btn");

    // --- 2. Shared Login Function ---
    function showLoggedInState(name) {
        localStorage.setItem("userName", name);
        if (userNameDisplay) userNameDisplay.innerText = "Hello, " + name;
        if (loggedOutUI) loggedOutUI.style.display = "none";
        if (loggedInUI) loggedInUI.style.display = "flex";
        if (modal) modal.style.display = "none";
    }

    // Check if user was already logged in
    const savedUser = localStorage.getItem("userName");
    if (savedUser) showLoggedInState(savedUser);

    // --- 3. Modal Controls ---
    signInBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = "block";
        });
    });

    if (closeBtn) closeBtn.onclick = () => modal.style.display = "none";
    window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; };

    // --- 4. Manual Email Login ---
    if (authForm) {
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = authForm.querySelector('input[type="email"]').value;
            const name = email.split('@')[0]; 
            showLoggedInState(name);
            authForm.reset();
        });
    }

    // --- 5. Logout ---
    if (logoutBtn) {
        logoutBtn.onclick = () => {
            localStorage.removeItem("userName");
            window.location.reload();
        };
    }

    // --- 6. Google Login Logic (with Safety Check) ---
    function handleGoogleLogin(response) {
        // Decode the Google JWT token
        const payload = JSON.parse(atob(response.credential.split('.')[1]));
        showLoggedInState(payload.given_name);
    }

    // Use window.onload to ensure Google library is fully loaded
    window.onload = function () {
        const GOOGLE_ID = "YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com";

        // Only try to initialize if 'google' exists and ID is set
        if (typeof google !== 'undefined' && !GOOGLE_ID.includes("YOUR_GOOGLE_ID")) {
            google.accounts.id.initialize({
                client_id: GOOGLE_ID,
                callback: handleGoogleLogin
            });

            const googleBtn = document.getElementById('customGoogleBtn');
            if (googleBtn) {
                googleBtn.onclick = () => {
                    google.accounts.id.prompt();
                };
            }
        } else {
            // Fallback for testing: if ID is missing, just make the button do a fake login
            const googleBtn = document.getElementById('customGoogleBtn');
            if (googleBtn) {
                googleBtn.onclick = () => {
                    console.warn("Using fake login: Replace YOUR_GOOGLE_CLIENT_ID to use real Google accounts.");
                    showLoggedInState("Guest User");
                };
            }
        }
    };
});



