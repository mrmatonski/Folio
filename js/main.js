// ==============================
// Constants
// ==============================
const theme = 'theme';
const dataTheme = 'data-theme';

const themeTab = '.theme-tab';
const switcherBtn = '.switcher-btn';

const dark = 'dark';
const light = 'light';
const open = 'open';
const active = 'active';

const modalOpen = '[data-open]';
const modalClose = '[data-close]';
const isVisible = 'is-visible';

const dataFilter = '[data-filter]';
const dataItem = '[data-item]';

const root = document.documentElement;

// ==============================
// Theme Elements
// ==============================
const toggleTheme = document.querySelector(themeTab);
const switcher = document.querySelectorAll(switcherBtn);
const currentTheme = localStorage.getItem(theme);

// ==============================
// Portfolio Elements
// ==============================
const filterLink = document.querySelectorAll(dataFilter);
const portfolioItems = document.querySelectorAll(dataItem);
const searchBox = document.querySelector('#search');
let currentFilter = 'all';

// ==============================
// Modal Elements
// ==============================
const openModal = document.querySelectorAll(modalOpen);
const closeModal = document.querySelectorAll(modalClose);

// ==============================
// Helpers
// ==============================
const setActive = (elm, selector) => {
    const currentActive = document.querySelector(`${selector}.${active}`);

    if (currentActive) {
        currentActive.classList.remove(active);
    }

    elm.classList.add(active);
};

const setTheme = (val) => {
    const selectedTheme = val === dark ? dark : light;

    root.setAttribute(dataTheme, selectedTheme);
    localStorage.setItem(theme, selectedTheme);
};

const getCardSearchText = (card) => {
    return `${card.dataset.item || ''} ${card.textContent || ''}`.toLowerCase();
};

const updatePortfolio = () => {
    const searchInput = searchBox?.value.toLowerCase().trim() || '';

    portfolioItems.forEach((card) => {
        const item = card.dataset.item;
        const matchesFilter = currentFilter === 'all' || item === currentFilter;
        const matchesSearch = getCardSearchText(card).includes(searchInput);

        card.hidden = !(matchesFilter && matchesSearch);
    });
};

const closeVisibleModal = () => {
    document.querySelectorAll(`.${isVisible}`).forEach((modal) => {
        modal.classList.remove(isVisible);
        modal.setAttribute('aria-hidden', 'true');
    });
};

const showModal = (modalId) => {
    const modal = document.getElementById(modalId);

    if (!modal) {
        return;
    }

    closeVisibleModal();
    modal.classList.add(isVisible);
    modal.setAttribute('aria-hidden', 'false');
};

// ==============================
// Initialize Theme
// ==============================
setTheme(currentTheme || light);

switcher.forEach((btn) => {
    btn.classList.toggle(active, btn.dataset.toggle === (currentTheme || light));
});


// ==============================
// Theme Dropdown Toggle
// ==============================
if (toggleTheme) {
    toggleTheme.addEventListener('click', function () {
        const tab = this.parentElement?.parentElement;

        if (tab) {
            tab.classList.toggle(open);
        }
    });
}

// ==============================
// Theme Switcher Buttons
// ==============================
switcher.forEach((elm) => {
    elm.addEventListener('click', function () {
        const toggle = this.dataset.toggle;

        setActive(elm, switcherBtn);
        setTheme(toggle);
    });
});

// ==============================
// Portfolio Search
// ==============================
if (searchBox) {
    searchBox.addEventListener('input', updatePortfolio);
}

// ==============================
// Portfolio Filter
// ==============================
filterLink.forEach((link) => {
    link.addEventListener('click', function () {
        setActive(link, '.filter-link');

        currentFilter = this.dataset.filter || 'all';
        updatePortfolio();
    });
});

// ==============================
// Open Modals
// ==============================
openModal.forEach((elm) => {
    elm.addEventListener('click', function (e) {
        e.preventDefault();

        showModal(this.dataset.open);
    });

    elm.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            showModal(this.dataset.open);
        }
    });
});

// ==============================
// Close Modals
// ==============================
closeModal.forEach((elm) => {
    elm.addEventListener('click', function () {
        const modal = this.closest(`.${isVisible}`);

        if (modal) {
            modal.classList.remove(isVisible);
            modal.setAttribute('aria-hidden', 'true');
        }
    });
});

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal') || e.target.classList.contains('full-site-modal')) {
        e.target.classList.remove(isVisible);
        e.target.setAttribute('aria-hidden', 'true');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeVisibleModal();
    }
});
