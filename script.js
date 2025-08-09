// Auth Functions
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on login or register page
    if (window.location.pathname.includes('login.html')) {
        setupLogin();
    } else if (window.location.pathname.includes('register.html')) {
        setupRegister();
    }
});

function setupLogin() {
    const loginForm = document.getElementById('login-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            // Simple validation
            if (!email || !password) {
                alert('Silakan isi semua field!');
                return;
            }
            
            // In a real app, you would send this to your server
            console.log('Login attempt:', { email, password });
            
            // Simulate successful login
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);
            
            // Redirect to home page
            window.location.href = '../index.html';
        });
    }
}

function setupRegister() {
    const registerForm = document.getElementById('register-form');
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('register-name').value;
            const email = document.getElementById('register-email').value;
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('register-confirm-password').value;
            
            // Validation
            if (!name || !email || !password || !confirmPassword) {
                alert('Silakan isi semua field!');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Password tidak cocok!');
                return;
            }
            
            // In a real app, you would send this to your server
            console.log('Registration:', { name, email, password });
            
            // Simulate successful registration
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userName', name);
            
            // Redirect to home page
            window.location.href = '../index.html';
        });
    }
}

// Check if user is logged in
function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (isLoggedIn) {
        // Update UI for logged in user
        const authButtons = document.querySelector('.auth-buttons');
        if (authButtons) {
            const userName = localStorage.getItem('userName') || 'User';
            authButtons.innerHTML = `
                <div class="user-profile">
                    <img src="images/user-avatar.jpg" alt="${userName}">
                    <span>${userName}</span>
                </div>
                <button id="logout-btn" class="btn-logout"><i class="fas fa-sign-out-alt"></i> Logout</button>
                <button id="theme-toggle" class="theme-toggle"><i class="fas fa-moon"></i></button>
                <div class="language-selector">
                    <select id="language-select">
                        <option value="id">ID</option>
                        <option value="en">EN</option>
                        <option value="es">ES</option>
                        <option value="fr">FR</option>
                    </select>
                </div>
            `;
            
            document.getElementById('logout-btn').addEventListener('click', logout);
        }
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    window.location.href = '../index.html';
}

// Initialize auth check
checkAuth();// Recipe Detail Page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('recipe-detail.html')) {
        loadRecipeDetail();
        setupRatingSystem();
        setupComments();
    } else if (window.location.pathname.includes('add-recipe.html')) {
        setupAddRecipeForm();
    }
});

function loadRecipeDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const recipeId = urlParams.get('id');
    
    // Find the recipe in our sample data
    const recipe = recipes.find(r => r.id === parseInt(recipeId));
    
    if (recipe) {
        document.title = `${recipe.title} - ResepKu`;
        
        // Generate star rating HTML
        const fullStars = Math.floor(recipe.rating);
        const hasHalfStar = recipe.rating % 1 >= 0.5;
        let starsHTML = '';
        
        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                starsHTML += '<i class="fas fa-star"></i>';
            } else if (i === fullStars + 1 && hasHalfStar) {
                starsHTML += '<i class="fas fa-star-half-alt"></i>';
            } else {
                starsHTML += '<i class="far fa-star"></i>';
            }
        }
        
        // Load recipe details
        document.querySelector('.recipe-detail-header').innerHTML = `
            <div class="recipe-detail-image">
                <img src="../${recipe.image}" alt="${recipe.title}">
            </div>
            <div class="recipe-detail-info">
                <h1>${recipe.title}</h1>
                <div class="recipe-meta">
                    <div class="recipe-author">
                        <img src="../${recipe.authorImage}" alt="${recipe.author}">
                        <span>${recipe.author}</span>
                    </div>
                    <div class="recipe-rating">
                        ${starsHTML}
                        <span>${recipe.rating} (${Math.floor(Math.random() * 100) + 50} ratings)</span>
                    </div>
                    <div class="recipe-time">
                        <i class="far fa-clock"></i>
                        <span>${recipe.time}</span>
                    </div>
                </div>
                <div class="recipe-category-badge">
                    ${recipe.category}
                </div>
            </div>
        `;
        
        // Generate random ingredients and steps
        const ingredients = [
            'Bahan utama',
            'Bahan kedua',
            'Bahan ketiga',
            'Bahan keempat',
            'Bahan tambahan'
        ].map((ing, i) => `${ing} - ${Math.floor(Math.random() * 5) + 1} ${i % 2 === 0 ? 'sdm' : 'buah'}`);
        
        const steps = [
            'Langkah pertama dalam membuat resep ini',
            'Kemudian lakukan langkah kedua yang penting',
            'Jangan lupa langkah ketiga yang krusial',
            'Langkah keempat untuk penyempurnaan',
            'Terakhir, sajikan dengan penuh cinta'
        ];
        
        // Load ingredients
        const ingredientsList = document.querySelector('.recipe-ingredients ul');
        ingredients.forEach(ing => {
            const li = document.createElement('li');
            li.textContent = ing;
            ingredientsList.appendChild(li);
        });
        
        // Load steps
        const stepsList = document.querySelector('.recipe-steps ol');
        steps.forEach((step, i) => {
            const li = document.createElement('li');
            li.innerHTML = `<span>Langkah ${i + 1}</span> ${step}`;
            stepsList.appendChild(li);
        });
        
        // Load rating distribution
        loadRatingDistribution();
    } else {
        // Recipe not found
        document.querySelector('.recipe-detail-container').innerHTML = `
            <div class="not-found">
                <i class="fas fa-utensils"></i>
                <h2>Resep tidak ditemukan</h2>
                <p>Maaf, resep yang Anda cari tidak dapat ditemukan.</p>
                <a href="../index.html" class="btn-primary">Kembali ke Beranda</a>
            </div>
        `;
    }
}

function setupRatingSystem() {
    const ratingStars = document.querySelectorAll('.rating-stars .star');
    
    ratingStars.forEach(star => {
        star.addEventListener('click', function() {
            const value = parseInt(this.getAttribute('data-value'));
            
            // Highlight selected stars
            ratingStars.forEach((s, i) => {
                if (i < value) {
                    s.classList.add('active');
                    s.innerHTML = '<i class="fas fa-star"></i>';
                } else {
                    s.classList.remove('active');
                    s.innerHTML = '<i class="far fa-star"></i>';
                }
            });
            
            // In a real app, you would save this rating to your server
            document.getElementById('rating-value').value = value;
        });
        
        star.addEventListener('mouseover', function() {
            const value = parseInt(this.getAttribute('data-value'));
            
            // Highlight stars on hover
            ratingStars.forEach((s, i) => {
                if (i < value) {
                    s.innerHTML = '<i class="fas fa-star"></i>';
                } else {
                    s.innerHTML = '<i class="far fa-star"></i>';
                }
            });
        });
        
        star.addEventListener('mouseout', function() {
            // Revert to selected rating when mouse leaves
            const selectedRating = parseInt(document.getElementById('rating-value').value) || 0;
            
            ratingStars.forEach((s, i) => {
                if (i < selectedRating) {
                    s.innerHTML = '<i class="fas fa-star"></i>';
                } else {
                    s.innerHTML = '<i class="far fa-star"></i>';
                }
            });
        });
    });
    
    // Rating form submission
    const ratingForm = document.getElementById('rating-form');
    if (ratingForm) {
        ratingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const rating = document.getElementById('rating-value').value;
            const comment = document.getElementById('rating-comment').value;
            
            if (!rating) {
                alert('Silakan beri rating terlebih dahulu!');
                return;
            }
            
            // In a real app, you would send this to your server
            console.log('New rating:', { rating, comment });
            
            // Simulate successful rating
            alert('Terima kasih atas rating dan komentar Anda!');
            ratingForm.reset();
            
            // Reset stars
            document.querySelectorAll('.rating-stars .star').forEach(star => {
                star.classList.remove('active');
                star.innerHTML = '<i class="far fa-star"></i>';
            });
            
            // Reload comments and rating distribution
            loadComments();
            loadRatingDistribution();
        });
    }
}

function setupComments() {
    loadComments();
    
    // Comment form submission
    const commentForm = document.getElementById('comment-form');
    if (commentForm) {
        commentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const comment = document.getElementById('comment-text').value;
            
            if (!comment) {
                alert('Silakan tulis komentar terlebih dahulu!');
                return;
            }
            
            // In a real app, you would send this to your server
            console.log('New comment:', { comment });
            
            // Simulate successful comment
            alert('Terima kasih atas komentar Anda!');
            commentForm.reset();
            
            // Reload comments
            loadComments();
        });
    }
}

function loadComments() {
    // Sample comments data
    const comments = [
        {
            id: 1,
            user: 'User1',
            avatar: '../images/user1.jpg',
            comment: 'Resepnya enak banget! Keluarga saya suka.',
            date: '2 hari yang lalu',
            rating: 5
        },
        {
            id: 2,
            user: 'User2',
            avatar: '../images/user2.jpg',
            comment: 'Coba bikin tapi kurang pas rasanya. Mungkin bumbunya kurang.',
            date: '1 minggu yang lalu',
            rating: 3
        },
        {
            id: 3,
            user: 'User3',
            avatar: '../images/user3.jpg',
            comment: 'Sempurna! Persis seperti yang saya inginkan.',
            date: '2 minggu yang lalu',
            rating: 5
        }
    ];
    
    const commentsContainer = document.querySelector('.recipe-comments .comments-list');
    commentsContainer.innerHTML = '';
    
    comments.forEach(comment => {
        const commentElement = document.createElement('div');
        commentElement.className = 'comment';
        
        // Generate star rating HTML
        let starsHTML = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= comment.rating) {
                starsHTML += '<i class="fas fa-star"></i>';
            } else {
                starsHTML += '<i class="far fa-star"></i>';
            }
        }
        
        commentElement.innerHTML = `
            <div class="comment-user">
                <img src="${comment.avatar}" alt="${comment.user}">
                <div class="comment-user-info">
                    <h4>${comment.user}</h4>
                    <div class="comment-rating">
                        ${starsHTML}
                    </div>
                </div>
                <span class="comment-date">${comment.date}</span>
            </div>
            <div class="comment-text">
                <p>${comment.comment}</p>
            </div>
        `;
        
        commentsContainer.appendChild(commentElement);
    });
}

function loadRatingDistribution() {
    // Sample rating distribution data
    const distribution = {
        5: Math.floor(Math.random() * 50) + 30,
        4: Math.floor(Math.random() * 30) + 10,
        3: Math.floor(Math.random() * 20) + 5,
        2: Math.floor(Math.random() * 10) + 1,
        1: Math.floor(Math.random() * 5) + 1
    };
    
    const totalRatings = Object.values(distribution).reduce((a, b) => a + b, 0);
    
    document.querySelector('.rating-distribution .total-ratings').textContent = totalRatings;
    
    // Update each rating bar
    for (let i = 5; i >= 1; i--) {
        const count = distribution[i];
        const percentage = Math.round((count / totalRatings) * 100);
        
        const ratingElement = document.querySelector(`.rating-distribution .rating-${i}`);
        if (ratingElement) {
            ratingElement.querySelector('.rating-count').textContent = count;
            ratingElement.querySelector('.rating-bar-fill').style.width = `${percentage}%`;
            ratingElement.querySelector('.rating-percentage').textContent = `${percentage}%`;
        }
    }
}

function setupAddRecipeForm() {
    const addRecipeForm = document.getElementById('add-recipe-form');
    
    if (addRecipeForm) {
        // Add ingredient
        document.getElementById('add-ingredient').addEventListener('click', function() {
            const ingredientsList = document.getElementById('ingredients-list');
            const newIngredient = document.createElement('div');
            newIngredient.className = 'ingredient-item';
            newIngredient.innerHTML = `
                <input type="text" placeholder="Nama bahan" required>
                <input type="text" placeholder="Jumlah" required>
                <button type="button" class="remove-ingredient"><i class="fas fa-times"></i></button>
            `;
            ingredientsList.appendChild(newIngredient);
            
            // Add remove event
            newIngredient.querySelector('.remove-ingredient').addEventListener('click', function() {
                ingredientsList.removeChild(newIngredient);
            });
        });
        
        // Add step
        document.getElementById('add-step').addEventListener('click', function() {
            const stepsList = document.getElementById('steps-list');
            const newStep = document.createElement('div');
            newStep.className = 'step-item';
            newStep.innerHTML = `
                <textarea placeholder="Deskripsi langkah" required></textarea>
                <button type="button" class="remove-step"><i class="fas fa-times"></i></button>
            `;
            stepsList.appendChild(newStep);
            
            // Add remove event
            newStep.querySelector('.remove-step').addEventListener('click', function() {
                stepsList.removeChild(newStep);
            });
        });
        
        // Form submission
        addRecipeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const title = document.getElementById('recipe-title').value;
            const category = document.getElementById('recipe-category').value;
            const time = document.getElementById('recipe-time').value;
            const difficulty = document.getElementById('recipe-difficulty').value;
            const description = document.getElementById('recipe-description').value;
            
            // Get ingredients
            const ingredients = [];
            document.querySelectorAll('.ingredient-item').forEach(item => {
                const name = item.querySelector('input[type="text"]:nth-child(1)').value;
                const amount = item.querySelector('input[type="text"]:nth-child(2)').value;
                if (name && amount) {
                    ingredients.push({ name, amount });
                }
            });
            
            // Get steps
            const steps = [];
            document.querySelectorAll('.step-item textarea').forEach((item, i) => {
                if (item.value) {
                    steps.push(item.value);
                }
            });
            
            // Validation
            if (!title || !category || !time || !difficulty || !description || ingredients.length === 0 || steps.length === 0) {
                alert('Silakan isi semua field yang diperlukan!');
                return;
            }
            
            // In a real app, you would send this to your server
            console.log('New recipe:', { 
                title, 
                category, 
                time, 
                difficulty, 
                description, 
                ingredients, 
                steps 
            });
            
            // Simulate successful submission
            alert('Resep Anda berhasil ditambahkan! Terima kasih telah berbagi.');
            addRecipeForm.reset();
            
            // Clear dynamic fields
            document.getElementById('ingredients-list').innerHTML = '';
            document.getElementById('steps-list').innerHTML = '';
            
            // Redirect to home page
            window.location.href = '../index.html';
        });
    }
}// Dark Mode Toggle
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // Set initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
    
    // Toggle theme
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }
});

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        if (theme === 'dark') {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    }
}