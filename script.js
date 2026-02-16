// State management
let currentFilter = 'all';
let searchQuery = '';

// DOM Elements
const periodicTable = document.getElementById('periodicTable');
const modal = document.getElementById('modal');
const elementDetails = document.getElementById('elementDetails');
const closeBtn = document.querySelector('.close');
const searchInput = document.getElementById('searchInput');
const darkModeToggle = document.getElementById('darkModeToggle');
const filterButtons = document.querySelectorAll('.filter-btn');

// Initialize the periodic table
function initializeTable() {
    periodicTable.innerHTML = '';

    elements.forEach(element => {
        const elementDiv = createElementCard(element);
        periodicTable.appendChild(elementDiv);
    });
}

// Create element card
function createElementCard(element) {
    const div = document.createElement('div');
    div.className = `element ${element.category}`;
    div.dataset.number = element.number;
    div.dataset.symbol = element.symbol.toLowerCase();
    div.dataset.name = element.name.toLowerCase();
    div.dataset.category = element.category;

    // Set grid position
    div.style.gridRow = element.row;
    div.style.gridColumn = element.col;

    div.innerHTML = `
        <div class="atomic-number">${element.number}</div>
        <div class="symbol">${element.symbol}</div>
        <div class="name">${element.name}</div>
        <div class="atomic-mass">${element.mass}</div>
    `;

    // Add click event
    div.addEventListener('click', () => showElementDetails(element));

    return div;
}

// Show element details in modal
function showElementDetails(element) {
    const categoryNames = {
        'nonmetal': 'Non-métal',
        'noble-gas': 'Gaz noble',
        'alkali-metal': 'Métal alcalin',
        'alkaline-earth': 'Alcalino-terreux',
        'metalloid': 'Métalloïde',
        'halogen': 'Halogène',
        'metal': 'Métal de transition',
        'post-transition': 'Métal pauvre',
        'lanthanide': 'Lanthanide',
        'actinide': 'Actinide',
        'unknown': 'Propriétés inconnues'
    };

    elementDetails.innerHTML = `
        <h2>${element.name} (${element.symbol})</h2>
        <div class="detail-row">
            <span class="detail-label">Numéro atomique:</span>
            <span class="detail-value">${element.number}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Symbole:</span>
            <span class="detail-value">${element.symbol}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Masse atomique:</span>
            <span class="detail-value">${element.mass} u</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Catégorie:</span>
            <span class="detail-value">${categoryNames[element.category]}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Période:</span>
            <span class="detail-value">${element.row <= 7 ? element.row : (element.row === 8 ? '6 (Lanthanide)' : '7 (Actinide)')}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Groupe:</span>
            <span class="detail-value">${element.col}</span>
        </div>
    `;

    modal.classList.add('show');
}

// Close modal
function closeModal() {
    modal.classList.remove('show');
}

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Search functionality
searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    applyFilters();
});

// Filter by category
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(b => b.classList.remove('active'));

        // Add active class to clicked button
        btn.classList.add('active');

        // Update current filter
        currentFilter = btn.dataset.category;

        // Apply filters
        applyFilters();
    });
});

// Apply all filters (search + category)
function applyFilters() {
    const elementCards = document.querySelectorAll('.element');

    elementCards.forEach(card => {
        const symbol = card.dataset.symbol;
        const name = card.dataset.name;
        const category = card.dataset.category;

        // Check search match
        const matchesSearch = !searchQuery ||
            symbol.includes(searchQuery) ||
            name.includes(searchQuery);

        // Check category match
        const matchesCategory = currentFilter === 'all' ||
            category === currentFilter;

        // Show/hide element
        if (matchesSearch && matchesCategory) {
            card.classList.remove('dimmed', 'hidden');
        } else if (matchesSearch && !matchesCategory && currentFilter !== 'all') {
            // If searching, dim non-matching categories instead of hiding
            card.classList.add('dimmed');
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
            card.classList.remove('dimmed');
        }
    });
}

// Dark mode toggle
function initializeDarkMode() {
    // Check for saved preference
    const savedMode = localStorage.getItem('darkMode');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedMode === 'enabled' || (!savedMode && prefersDark)) {
        document.body.classList.add('dark-mode');
        updateDarkModeIcon();
    }
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');

    // Save preference
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
    } else {
        localStorage.setItem('darkMode', 'disabled');
    }

    updateDarkModeIcon();
}

function updateDarkModeIcon() {
    const icon = darkModeToggle.querySelector('.icon');
    if (document.body.classList.contains('dark-mode')) {
        icon.textContent = '☀️';
        darkModeToggle.title = 'Mode clair';
    } else {
        icon.textContent = '🌙';
        darkModeToggle.title = 'Mode sombre';
    }
}

darkModeToggle.addEventListener('click', toggleDarkMode);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Escape to close modal
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        closeModal();
    }

    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeDarkMode();
    initializeTable();
});

// Add some helpful console messages
console.log('🧪 Tableau Périodique des Éléments chargé!');
console.log('💡 Astuce: Utilisez Ctrl+K pour rechercher rapidement un élément');
console.log(`📊 ${elements.length} éléments chargés`);
