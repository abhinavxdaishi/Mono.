(function() {
    'use strict';

    // --- State & Constants ---
    let posts = [];
    let currentTheme = 'dark';
    let currentFilter = 'All';
    let searchQuery = '';
    let activeArticleId = null;

    const DEFAULT_POSTS = [
        {
            id: "post-1",
            title: "The Poetics of Space & Brutalist Forms",
            category: "Architecture",
            author: "Elena Rostova",
            date: "June 24, 2026",
            readTime: 6,
            excerpt: "An exploration of how concrete, light, and shadow interact in brutalist design to create emotional resonance and monumental sanctuary.",
            content: "Brutalist architecture is often misunderstood as cold and imposing. Yet, when observed through the lens of light and materiality, it reveals a profound poetic character. Concrete, in its rawest form, acts as a canvas for the sun. The textured surfaces capture shadows in ways that polished materials never can.\n\n> 'Brutalism is not concerned with the polish of things, but with the presence of raw structural honesty.'\n\nIn our modern design studies, we look at the monumental works of Le Corbusier and Louis Kahn. Their spaces do not beg for attention; they command it through heavy, sculptural silence. When we step inside a brutalist structure, the weight of the concrete frames a singular focus on space itself. Every line, every seam left by the timber casting board, tells a story of construction.\n\nTo live minimalistically is to appreciate this raw structural honesty. By stripping away decorative clutter, we allow the spatial envelope—the light, the volume, the shadows—to become the primary experience. In this essay, we examine three iconic brutalist structures and analyze how their spatial volumes evoke feelings of shelter, introspection, and timelessness.",
            image: "featured",
            liked: false,
            likes: 42,
            comments: [
                { name: "Julian V.", date: "June 25, 2026", text: "This piece perfectly articulates why brutalism feels so spiritual. The interaction with natural light is everything." },
                { name: "S. Tanaka", date: "June 26, 2026", text: "Excellent point about the timber casting board textures. It's the human imprint on an otherwise monolithic medium." }
            ]
        },
        {
            id: "post-2",
            title: "Form Follows Feeling: Designing for the Senses",
            category: "Design",
            author: "Arthur Pendelton",
            date: "June 21, 2026",
            readTime: 4,
            excerpt: "Shifting our focus from purely functional aesthetics to emotional design. How tactile materials and negative space shape user experience.",
            content: "For decades, the design world was governed by Louis Sullivan's famous maxim: 'form follows function.' While functional integrity remains paramount, we must ask ourselves: is function alone enough? In an era dominated by flat digital screens, we are starved for tactile, sensory-rich experiences. Form must also follow feeling.\n\nTactile feedback, the subtle resistance of a physical button, the texture of heavy-grain paper, the acoustic dampening of felt—these are not superficial details. They are the language of human emotion. When we design spaces or objects, we are scripting a sequence of sensory interactions.\n\nConsider the concept of negative space. In typography, it is the spacing between characters and margins that creates legibility and elegance. In interior architecture, negative space provides breathing room, allowing the mind to rest. By intentionally leaving portions of our canvas empty, we amplify the importance of what remains. Designing for feelings means cultivating these moments of pause.",
            image: "art",
            liked: false,
            likes: 28,
            comments: [
                { name: "Maria K.", date: "June 22, 2026", text: "Negative space is indeed the secret ingredient. Most designs today are too noisy." }
            ]
        },
        {
            id: "post-3",
            title: "The Minimalist Mindset in a Hyper-Connected World",
            category: "Philosophy",
            author: "Takahiro Sato",
            date: "June 18, 2026",
            readTime: 5,
            excerpt: "How radical simplicity and intentional constraints can protect our focus, creativity, and inner peace in the digital age.",
            content: "We live in an age of cognitive surplus. Information flows continuously, notifications interrupt our trains of thought, and the constant urge to consume fragmentizes our attention. In this hyper-connected landscape, minimalism is no longer just a design style; it is a vital survival mechanism for the mind.\n\nImplementing mental minimalism starts with the practice of intentional constraints. By limiting the inputs we receive, we create the essential quietude needed for deep work and creative breakthroughs. \n\n> 'Simplicity is not the lack of clutter, but the presence of clarity.'\n\nWhen we clear our digital and physical desks, we aren't just cleaning. We are declaring what matters. A single notepad, a fountain pen, a quiet room—these constraints force us to confront our thoughts directly, without the buffer of endless tabs. The minimalist mindset does not reject technology; it merely demands that technology serves our focus, not our distraction.",
            image: "desk",
            liked: false,
            likes: 65,
            comments: []
        }
    ];

    // --- Helper Functions ---

    // Generate beautiful abstract inline SVGs for generative post covers (fallback)
    function getSvgPattern(id) {
        let sum = 0;
        for (let i = 0; i < id.length; i++) sum += id.charCodeAt(i);
        
        const lines = (sum % 8) + 6;
        const circles = (sum % 4) + 2;
        const angle = (sum % 4) * 45;
        
        let svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">`;
        svgContent += `
        <style>
            .bg { fill: var(--bg-color, #0a0a0a); transition: fill 0.4s ease; }
            .grid { stroke: var(--border-color, #262626); stroke-width: 1; opacity: 0.5; }
            .accent { stroke: var(--text-color, #ffffff); stroke-width: 1.5; fill: none; opacity: 0.8; }
            .accent-filled { fill: var(--text-color, #ffffff); opacity: 0.15; }
            .accent-bold { stroke: var(--text-color, #ffffff); stroke-width: 3; fill: none; }
        </style>`;
        
        svgContent += `<rect class="bg" width="800" height="450" />`;
        
        for (let i = 0; i <= 800; i += 50) {
            svgContent += `<line class="grid" x1="${i}" y1="0" x2="${i}" y2="450" />`;
        }
        for (let j = 0; j <= 450; j += 50) {
            svgContent += `<line class="grid" x1="0" y1="${j}" x2="800" y2="${j}" />`;
        }
        
        if (angle % 90 === 45) {
            for (let i = -450; i < 800; i += 100) {
                svgContent += `<line class="accent" x1="${i}" y1="0" x2="${i + 450}" y2="450" />`;
            }
        } else {
            for (let i = 0; i < lines; i++) {
                const y = 50 + (i * (350 / lines));
                svgContent += `<line class="accent" x1="50" y1="${y}" x2="750" y2="${y}" />`;
            }
        }
        
        for (let i = 0; i < circles; i++) {
            const cx = 150 + ((sum + i * 170) % 500);
            const cy = 100 + ((sum + i * 90) % 250);
            const r = 40 + ((sum * i) % 120);
            svgContent += `<circle class="accent-filled" cx="${cx}" cy="${cy}" r="${r}" />`;
            svgContent += `<circle class="accent" cx="${cx}" cy="${cy}" r="${r}" />`;
            if (i === 0) {
                svgContent += `<circle class="accent-bold" cx="${cx}" cy="${cy}" r="${r * 0.5}" />`;
            }
        }
        
        svgContent += `</svg>`;
        return `data:image/svg+xml;utf8,${encodeURIComponent(svgContent)}`;
    }

    // Get image source path
    function getPostImgSrc(post) {
        if (post.image === 'featured') return './featured_cover.jpg';
        if (post.image === 'art') return './art_cover.jpg';
        if (post.image === 'desk') return './desk_cover.jpg';
        return getSvgPattern(post.id);
    }

    // Toast notification controller
    function showToast(message) {
        const toast = document.getElementById('toast-notification');
        const toastMsg = document.getElementById('toast-message');
        if (!toast || !toastMsg) return;

        toastMsg.textContent = message;
        toast.classList.add('active');
        
        setTimeout(() => {
            toast.classList.remove('active');
        }, 3000);
    }

    // Save current posts state to localStorage
    function savePosts() {
        localStorage.setItem('mono-posts', JSON.stringify(posts));
    }

    // Format body content with paragraph separation and blockquotes
    function formatArticleContent(content) {
        return content.split('\n\n').map(p => {
            const trimmed = p.trim();
            if (trimmed.startsWith('>')) {
                const quoteText = trimmed.replace(/^>\s*/, '');
                return `<blockquote><p>${quoteText}</p></blockquote>`;
            }
            if (trimmed.startsWith('```')) {
                const codeText = trimmed.replace(/```/g, '');
                return `<pre><code>${codeText}</code></pre>`;
            }
            return `<p>${trimmed}</p>`;
        }).join('');
    }

    // --- Core Operations ---

    // Initialize Posts from LocalStorage or seed defaults
    function initPosts() {
        const local = localStorage.getItem('mono-posts');
        if (local) {
            try {
                posts = JSON.parse(local);
            } catch (e) {
                posts = DEFAULT_POSTS;
                savePosts();
            }
        } else {
            posts = DEFAULT_POSTS;
            savePosts();
        }
    }

    // Initialize theme based on preference or system settings
    function initTheme() {
        const localTheme = localStorage.getItem('mono-theme');
        if (localTheme) {
            currentTheme = localTheme;
        } else {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            currentTheme = prefersDark ? 'dark' : 'light';
        }
        document.documentElement.setAttribute('data-theme', currentTheme);
        saveTheme();
    }

    function saveTheme() {
        localStorage.setItem('mono-theme', currentTheme);
    }

    // --- Page Routing Logic ---

    function detectAndRunPageLogic() {
        // 1. Home Page / Blogs Page (has posts-grid-root)
        if (document.getElementById('posts-grid-root')) {
            runHomePageLogic();
        }
        
        // 2. Post Details Page (post.html)
        if (document.getElementById('full-article-root')) {
            runPostPageLogic();
        }

        // 3. About Page (about.html)
        if (document.getElementById('newsletter-form') && !document.getElementById('contact-form')) {
            runAboutPageLogic();
        }

        // 4. Contact Page (contact.html)
        if (document.getElementById('contact-form')) {
            runContactPageLogic();
        }
    }

    // --- Home / Blogs Feed Engine ---

    function runHomePageLogic() {
        renderFilters();
        renderFeed();

        // Search Input listener
        const searchInput = document.getElementById('search-posts');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                searchQuery = e.target.value;
                renderFeed();
            });
        }
    }

    // Render Filter Buttons dynamically
    function renderFilters() {
        const filterRoot = document.getElementById('tag-filters-root');
        if (!filterRoot) return;

        const categories = ['All', ...new Set(posts.map(p => p.category))];
        
        filterRoot.innerHTML = '';
        categories.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = `filter-tag ${currentFilter === cat ? 'active' : ''}`;
            btn.textContent = cat;
            btn.addEventListener('click', () => {
                currentFilter = cat;
                renderFeed();
                renderFilters();
            });
            filterRoot.appendChild(btn);
        });
    }

    // Render Home Feed (Featured post + Grid posts)
    function renderFeed() {
        const featuredRoot = document.getElementById('featured-post-root');
        const gridRoot = document.getElementById('posts-grid-root');
        const noPostsMsg = document.getElementById('no-posts-msg');
        const heroSection = document.getElementById('hero-section');
        
        if (!gridRoot) return;

        let filtered = posts;

        if (currentFilter !== 'All') {
            filtered = posts.filter(p => p.category === currentFilter);
        }

        if (searchQuery.trim() !== '') {
            const q = searchQuery.toLowerCase();
            filtered = filtered.filter(p => 
                p.title.toLowerCase().includes(q) || 
                p.excerpt.toLowerCase().includes(q) ||
                p.category.toLowerCase().includes(q)
            );
        }

        if (filtered.length === 0) {
            gridRoot.innerHTML = '';
            if (featuredRoot) featuredRoot.innerHTML = '';
            if (noPostsMsg) noPostsMsg.style.display = 'block';
            if (heroSection) heroSection.style.display = 'none';
            return;
        }

        if (noPostsMsg) noPostsMsg.style.display = 'none';

        // Check if we are on the Home page (has featured post root)
        const isHomePage = !!featuredRoot;

        if (isHomePage) {
            let featuredPost = null;
            let gridPosts = [];

            // If we are filtering, we do not show featured hero block
            const isFiltering = currentFilter !== 'All' || searchQuery.trim() !== '';

            if (isFiltering) {
                if (heroSection) heroSection.style.display = 'none';
                gridPosts = filtered;
            } else {
                if (heroSection) heroSection.style.display = 'block';
                featuredPost = filtered[0];
                gridPosts = filtered.slice(1, 3); // Limit to 2 recent articles on Home grid
            }

            // Render Featured Post
            if (featuredPost) {
                featuredRoot.innerHTML = `
                    <a href="post.html?id=${featuredPost.id}" class="featured-img-link">
                        <img src="${getPostImgSrc(featuredPost)}" alt="${featuredPost.title}" class="featured-img" loading="lazy">
                    </a>
                    <div class="featured-content">
                        <div class="meta-group">
                            <span class="meta-category">${featuredPost.category}</span>
                            <div class="meta-dot"></div>
                            <span class="meta-readtime">${featuredPost.readTime} min read</span>
                        </div>
                        <h2 class="featured-title">
                            <a href="post.html?id=${featuredPost.id}">${featuredPost.title}</a>
                        </h2>
                        <p class="featured-excerpt">${featuredPost.excerpt}</p>
                        <a href="post.html?id=${featuredPost.id}" class="read-more-btn">Read Article <i class="fas fa-arrow-right"></i></a>
                    </div>
                `;
            } else {
                featuredRoot.innerHTML = '';
            }

            // Render limited Grid
            renderGridHtml(gridRoot, gridPosts);
        } else {
            // We are on Blogs Archive page
            if (heroSection) heroSection.style.display = 'none';
            // Show all filtered posts in the grid
            renderGridHtml(gridRoot, filtered);
        }

        attachFeedEventListeners();
    }

    function renderGridHtml(container, items) {
        container.innerHTML = '';
        items.forEach(post => {
            const card = document.createElement('article');
            card.className = 'post-card';
            card.innerHTML = `
                <a href="post.html?id=${post.id}" class="card-img-link">
                    <img src="${getPostImgSrc(post)}" alt="${post.title}" class="card-img" loading="lazy">
                </a>
                <div class="card-content">
                    <div class="meta-group">
                        <span class="meta-category">${post.category}</span>
                        <div class="meta-dot"></div>
                        <span class="meta-readtime">${post.readTime} min read</span>
                    </div>
                    <h3 class="card-title">
                        <a href="post.html?id=${post.id}">${post.title}</a>
                    </h3>
                    <p class="card-excerpt">${post.excerpt}</p>
                    <div class="card-footer">
                        <a href="post.html?id=${post.id}" class="read-more-btn">Read More <i class="fas fa-arrow-right"></i></a>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });
    }

    function attachFeedEventListeners() {
        // Safe stub, multipage links point directly to URLs now
    }

    // --- Post Page Engine (post.html) ---

    function runPostPageLogic() {
        const params = new URLSearchParams(window.location.search);
        let id = params.get('id');
        
        if (!id && window.location.hash) {
            id = window.location.hash.substring(1);
        }

        if (!id) {
            displayPostNotFound();
            return;
        }

        activeArticleId = id;
        const post = posts.find(p => p.id === id);
        
        if (!post) {
            displayPostNotFound();
            return;
        }

        renderFullArticle(post);
        renderComments(post);
        updateArticleControls(post);

        const likeBtn = document.getElementById('btn-like-article');
        if (likeBtn) {
            likeBtn.addEventListener('click', () => {
                toggleLike(post);
            });
        }

        const shareBtn = document.getElementById('btn-share-article');
        if (shareBtn) {
            shareBtn.addEventListener('click', shareArticle);
        }

        const commentForm = document.getElementById('comment-form');
        if (commentForm) {
            commentForm.addEventListener('submit', (e) => {
                addComment(e, post);
            });
        }

        window.addEventListener('scroll', updateReadingProgressBar);
    }

    function displayPostNotFound() {
        const root = document.getElementById('full-article-root');
        const comments = document.getElementById('comments-section-root');
        
        if (root) {
            root.innerHTML = `
                <div class="article-container" style="padding: 8rem 0; text-align: center;">
                    <h1 class="article-title" style="font-size: 2.2rem; margin-bottom: 1.5rem;">Article Not Found</h1>
                    <p class="about-text" style="margin-bottom: 2.5rem;">The editorial entry you are looking for does not exist or has been archived.</p>
                    <a href="blogs.html" class="read-more-btn"><i class="fas fa-arrow-left"></i> Back to Archive</a>
                </div>
            `;
        }

        if (comments) {
            comments.style.display = 'none';
        }
    }

    function renderFullArticle(post) {
        const root = document.getElementById('full-article-root');
        if (!root) return;

        document.title = `${post.title} — MONO.`;

        root.innerHTML = `
            <header class="article-header">
                <div class="meta-group">
                    <span class="meta-category">${post.category}</span>
                    <div class="meta-dot"></div>
                    <span class="meta-readtime">${post.readTime} min read</span>
                </div>
                <h1 class="article-title">${post.title}</h1>
                <div class="article-meta-bottom">
                    Written by <strong>${post.author}</strong> &bull; Published on ${post.date}
                </div>
            </header>
            
            <div class="article-cover-wrapper">
                <div class="editorial-container">
                    <img src="${getPostImgSrc(post)}" alt="${post.title}" class="article-cover" loading="lazy">
                </div>
            </div>

            <div class="article-container">
                <div class="article-body">
                    ${formatArticleContent(post.content)}
                </div>
            </div>
        `;
    }

    function updateArticleControls(post) {
        const likeBtn = document.getElementById('btn-like-article');
        const likeCount = document.getElementById('like-count');

        if (likeBtn) {
            likeBtn.className = `icon-btn ${post.liked ? 'active' : ''}`;
            likeBtn.querySelector('i').className = post.liked ? 'fas fa-heart' : 'far fa-heart';
        }

        if (likeCount) {
            likeCount.textContent = post.likes;
        }
    }

    function toggleLike(post) {
        post.liked = !post.liked;
        if (post.liked) {
            post.likes += 1;
            showToast("Liked article");
        } else {
            post.likes -= 1;
        }
        
        savePosts();
        updateArticleControls(post);
    }

    function shareArticle() {
        const currentUrl = window.location.href;
        navigator.clipboard.writeText(currentUrl).then(() => {
            showToast("Article link copied to clipboard");
        }).catch(() => {
            showToast("Unable to copy. Copy URL directly from address bar.");
        });
    }

    function updateReadingProgressBar() {
        const indicator = document.getElementById('scroll-indicator');
        if (!indicator) return;

        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (docHeight <= 0) {
            indicator.style.width = '0%';
            return;
        }

        const percentage = (window.scrollY / docHeight) * 100;
        indicator.style.width = `${percentage}%`;
    }

    function renderComments(post) {
        const listRoot = document.getElementById('comments-list-root');
        const countSpan = document.getElementById('comments-count');

        if (!listRoot || !countSpan) return;

        countSpan.textContent = post.comments.length;
        listRoot.innerHTML = '';

        if (post.comments.length === 0) {
            listRoot.innerHTML = `<p class="no-posts-msg" style="padding: 1.5rem 0; font-size: 1rem;">No discussions yet. Share your perspective below.</p>`;
            return;
        }

        post.comments.forEach(comment => {
            const item = document.createElement('div');
            item.className = 'comment-item';
            item.innerHTML = `
                <div class="comment-meta">
                    <span class="comment-name">${comment.name}</span>
                    <span class="comment-date">${comment.date}</span>
                </div>
                <div class="comment-body">${comment.text}</div>
            `;
            listRoot.appendChild(item);
        });
    }

    function addComment(e, post) {
        e.preventDefault();

        const authorInput = document.getElementById('comment-author');
        const textInput = document.getElementById('comment-text');

        if (!authorInput || !textInput) return;

        const name = authorInput.value.trim();
        const text = textInput.value.trim();

        if (!name || !text) return;

        const now = new Date();
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const formattedDate = `${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;

        const newComment = { name, date: formattedDate, text };
        post.comments.push(newComment);
        savePosts();

        renderComments(post);
        
        authorInput.value = '';
        textInput.value = '';

        showToast("Comment posted");
    }

    // --- About Page Logic (about.html) ---

    function runAboutPageLogic() {
        const newsletterForm = document.getElementById('newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const emailInput = document.getElementById('newsletter-email');
                if (emailInput && emailInput.value.trim()) {
                    emailInput.style.display = 'none';
                    newsletterForm.querySelector('.newsletter-btn').style.display = 'none';
                    document.getElementById('newsletter-success').style.display = 'flex';
                    emailInput.value = '';
                    showToast("Newsletter subscription successful");
                }
            });
        }
    }

    // --- Contact Page Logic (contact.html) ---

    function runContactPageLogic() {
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('contact-name').value.trim();
                const email = document.getElementById('contact-email').value.trim();
                const message = document.getElementById('contact-message').value.trim();
                
                if (!name || !email || !message) return;

                // Save message locally
                const contacts = JSON.parse(localStorage.getItem('mono-contacts') || '[]');
                contacts.push({ name, email, message, date: new Date().toISOString() });
                localStorage.setItem('mono-contacts', JSON.stringify(contacts));

                // UI adjustments
                contactForm.style.display = 'none';
                document.getElementById('contact-success').style.display = 'flex';
                showToast("Message sent successfully");
            });
        }
    }

    // --- Universal Events ---

    function initEvents() {
        // Theme toggler
        const themeBtn = document.getElementById('theme-toggle');
        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                currentTheme = currentTheme === 'light' ? 'dark' : 'light';
                document.documentElement.setAttribute('data-theme', currentTheme);
                saveTheme();
            });
        }

        // Back to top button
        const backToTop = document.getElementById('btn-back-to-top');
        if (backToTop) {
            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        // Mobile burger menu toggle
        const burger = document.getElementById('mobile-toggle');
        const nav = document.getElementById('main-nav');
        if (burger && nav) {
            burger.addEventListener('click', () => {
                burger.classList.toggle('active');
                nav.classList.toggle('active');
            });
        }
    }

    // --- Bootstrapping ---
    function init() {
        initTheme();
        initPosts();
        detectAndRunPageLogic();
        initEvents();
    }

    // Document Ready trigger
    if (document.readyState !== 'loading') {
        init();
    } else {
        document.addEventListener('DOMContentLoaded', init);
    }

})();
