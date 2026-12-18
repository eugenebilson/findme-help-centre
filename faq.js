
// ==========================
// FAQ QUESTIONS AND ANSWERS
// ==========================

const faqs = [
    {
        category: "getting-started",
        question: "What is Find Me?",
        answer: "Find Me is an app designed to help users discover and connect with people around them, build connections and interact with others"
    },
    {
        category: "getting-started",
        question: "How do I create a Find Me account?",
        answer: "Download the Find Me app, open it and select Get Started. Follow the registration steps and provide the required information to create your account"
    },
    {
        category: "getting-started",
        question: "How do I verify my account?",
        answer: "Follow the verification instructions provided during registration. If you are asked to enter a verification code, use the code sent to your registered email address"
    },
    {
        category: "account",
        question: "How do I update my profile?",
        answer: "Open your profile section in the app to view and update the profile information available to you"
    },
    {
        category: "account",
        question: "Can I change my profile picture?",
        answer: "Yes. Go to your profile and use the profile picture option to upload or change your picture"
    },
    {
        category: "account",
        question: "What should I do if I forget my password?",
        answer: "On the login screen, select Forgot Password and follow the instructions to recover access to your account"
    },
    {
        category: "discoverability",
        question: "How do I discover people around me?",
        answer: "Open the Nearby section of Find Me to explore other users around you. Your discoverability and relevant permissions may affect what you can see"
    },
    {
        category: "discoverability",
        question: "How does a user check to see if other users are available?",
        answer: "Check your internet connection, discoverability settings and the permissions requested by the app. You may also need to check whether other users are available in your discovery area"
    },
    {
        category: "connections",
        question: "How do I connect with another user?",
        answer: "Explore the available users in the app and use the connection options provided on their profiles"
    },
    {
        category: "connections",
        question: "How can I manage my connections?",
        answer: "Visit the relevant connections section in the app to view and manage your existing connections"
    },
    {
        category: "messaging",
        question: "How do I send a message?",
        answer: "Open a user's conversation or chat section and use the message field to type and send your message"
    },
    {
        category: "messaging",
        question: "What should I do if my message fails to send?",
        answer: "Check your internet connection and try again. If the problem continues, contact our support team"
    },
    {
        category: "notifications",
        question: "Why am I receiving notifications about nearby users?",
        answer: "Find Me uses nearby-user notifications to help you discover people around you. You can review your notification preferences and device notification settings"
    },
    {
        category: "notifications",
        question: "How do I manage notifications?",
        answer: "You can review the notification settings available in the app and your phone's device settings to manage the notifications you receive"
    },
    {
        category: "privacy",
        question: "How do I block another user?",
        answer: "Open the relevant user's profile or conversation and use the Block option to prevent them from contacting you or viewing your profile"
    },
    {
        category: "privacy",
        question: "How do I report inappropriate behaviour?",
        answer: "If you experience inappropriate behaviour, use the reporting options available in the app or contact the support team for assistance"
    },
    {
        category: "troubleshooting",
        question: "What should I do if the app is not working?",
        answer: "Check your internet connection, close and reopen the app, and make sure you are using the latest available version. If the problem continues, contact support"
    },
    {
        category: "troubleshooting",
        question: "I cannot log into my account. What should I do?",
        answer: "Check that your login details are correct. If you have forgotten your password, use the Forgot Password option on the login screen"
    }
];

// ==========================
// SELECT HTML ELEMENTS
// ==========================

const faqList = document.getElementById("faqList");
const faqSearch = document.getElementById("faqSearch");
const searchBtn = document.getElementById("searchBtn");
const categoryButtons = document.querySelectorAll(".category-btn");
const noResults = document.getElementById("noResults");
const faqResults = document.getElementById("faqResults");
const faqContent = document.querySelector(".faq-content");
const faqCategories = document.getElementById("faqCategories");

const mobileLayout = window.matchMedia("(max-width: 800px)");

let activeCategory = "all";
let categoryIsOpen = true;

// ==========================
// POSITION FAQ RESULTS
// ==========================

function positionFAQResults() {

    if (mobileLayout.matches) {

        const selectedButton = document.querySelector(".category-btn.active");

        if (selectedButton) {
            selectedButton.insertAdjacentElement("afterend", faqResults);
        } else {
            faqContent.appendChild(faqResults);
        }

    } else {

        faqContent.appendChild(faqResults);

    }
}

// ==========================
// DISPLAY FAQ QUESTIONS
// ==========================

function displayFAQs() {

    const searchTerm = faqSearch.value.toLowerCase().trim();

    const filteredFAQs = faqs.filter(faq => {

        const matchesCategory =
            activeCategory === "all" ||
            faq.category === activeCategory;

        const matchesSearch =
            faq.question.toLowerCase().includes(searchTerm) ||
            faq.answer.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    faqList.innerHTML = "";

    noResults.hidden = filteredFAQs.length > 0;

    filteredFAQs.forEach(faq => {

        const faqItem = document.createElement("div");
        faqItem.className = "faq-item";

        faqItem.innerHTML = `
            <button class="faq-question" type="button" aria-expanded="false">
                <span>${faq.question}</span>
            </button>

            <div class="faq-answer" hidden>
                <p>${faq.answer}</p>
            </div>
        `;

        const questionButton = faqItem.querySelector(".faq-question");

        questionButton.addEventListener("click", () => {

            const wasOpen = faqItem.classList.contains("open");

            document.querySelectorAll(".faq-item").forEach(item => {

                item.classList.remove("open");

                item.querySelector(".faq-question")
                    .setAttribute("aria-expanded", "false");

                item.querySelector(".faq-answer").hidden = true;

            });

            if (!wasOpen) {

                faqItem.classList.add("open");

                questionButton.setAttribute("aria-expanded", "true");

                faqItem.querySelector(".faq-answer").hidden = false;

            }

        });

        faqList.appendChild(faqItem);

    });
}

// ==========================
// CATEGORY FILTERING
// ==========================

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        const isSameCategory = button.classList.contains("active");

        // DESKTOP: Preserve original behaviour
        if (!mobileLayout.matches) {

            categoryButtons.forEach(btn => btn.classList.remove("active"));

            button.classList.add("active");

            activeCategory = button.dataset.category;

            faqSearch.value = "";

            categoryIsOpen = true;

            faqResults.hidden = false;

            displayFAQs();
            positionFAQResults();

            return;
        }

        // MOBILE: Toggle the selected category

        categoryButtons.forEach(btn => btn.classList.remove("active"));

        faqSearch.value = "";

        if (isSameCategory && categoryIsOpen) {

            categoryIsOpen = false;

            activeCategory = "none";

            faqResults.hidden = true;

            return;
        }

        categoryIsOpen = true;

        button.classList.add("active");

        activeCategory = button.dataset.category;

        faqResults.hidden = false;

        displayFAQs();
        positionFAQResults();

    });

});

// ==========================
// SEARCH FUNCTIONALITY
// ==========================

function performSearch() {

    activeCategory = "all";

    categoryIsOpen = true;

    faqResults.hidden = false;

    categoryButtons.forEach(btn => {

        btn.classList.remove("active");

        if (btn.dataset.category === "all") {
            btn.classList.add("active");
        }

    });

    displayFAQs();
    positionFAQResults();

}

// Search automatically as the user types
faqSearch.addEventListener("input", performSearch);

// Search button
searchBtn.addEventListener("click", performSearch);

// Enter key
faqSearch.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        event.preventDefault();

        performSearch();

    }

});

// ==========================
// INITIAL DISPLAY
// ==========================

displayFAQs();

positionFAQResults();

mobileLayout.addEventListener("change", () => {

    positionFAQResults();

});
