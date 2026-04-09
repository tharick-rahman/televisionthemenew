document.addEventListener('DOMContentLoaded', () => {

    // --- MOCK DATABASE ---
    const showsData = [
        { id: 1, title: 'Neon Genesis', cat: 'Sci-Fi', rating: '9.8', year: 2026, img: 'assets/images/onre.webp' },
        { id: 2, title: 'Street Fighters', cat: 'Action', rating: '8.5', year: 2025, img: 'assets/images/slide2.svg' },
        { id: 3, title: 'The Last Laugh', cat: 'Comedy', rating: '7.9', year: 2026, img: 'assets/images/slide3.svg' },
        { id: 4, title: 'Dark Chronicles', cat: 'Horror', rating: '8.1', year: 2024, img: 'assets/images/twoo.webp' },
        { id: 5, title: 'Cyber Hearts', cat: 'Romance', rating: '9.0', year: 2026, img: 'assets/images/slide5.svg' },
        { id: 6, title: 'Galactic Wars', cat: 'Sci-Fi', rating: '9.5', year: 2025, img: 'assets/images/slide6.svg' },
        { id: 7, title: 'City of Shadows', cat: 'Drama', rating: '8.8', year: 2023, img: 'assets/images/slide7.svg' }
    ];

    // --- DOM INITIALIZE ---
    let originalMainHtml = '';
    const initApp = () => {
        const globalLoader = document.getElementById('global-loader');
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        const navbar = document.getElementById('navbar');

        // Nav Scroll
        window.addEventListener('scroll', () => {
            if(window.scrollY > 50) navbar.classList.add('scrolled');
            else navbar.classList.remove('scrolled');
        });

        // Hamburger
        if(hamburger) {
            // override previous listeners by cloning
            const newHamburger = hamburger.cloneNode(true);
            hamburger.parentNode.replaceChild(newHamburger, hamburger);
            newHamburger.addEventListener('click', () => {
                newHamburger.classList.toggle('active');
                if(navMenu) navMenu.classList.toggle('active');
            });
        }
        
        // Scroll Animations
        const initScrollAnimations = () => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if(entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            }, { threshold: 0.1 });
            document.querySelectorAll('.reveal:not(.active)').forEach(el => observer.observe(el));
        };
        initScrollAnimations();

        // Check Auth State
        const profileMenu = document.getElementById('user-profile-menu');
        const loginBtnNav = document.getElementById('login-nav-btn');
        const signupBtnNav = document.getElementById('signup-nav-btn');
        const dashAdminLink = document.getElementById('dash-link-admin');
        const currentUser = localStorage.getItem('tv_user');
        const currRole = localStorage.getItem('tv_role');
        
        if(currentUser && profileMenu) {
            profileMenu.classList.remove('hidden');
            if(loginBtnNav) loginBtnNav.style.display = 'none';
            if(signupBtnNav) signupBtnNav.style.display = 'none';
            if(currRole === 'admin' && dashAdminLink) {
                dashAdminLink.style.display = 'block';
            }
        }

        // --- VIEWS COMPONENTS INITIALIZATION ---

        // Helper: Create Show Card
        const createShowCard = (show) => {
            const card = document.createElement('div');
            card.className = 'show-card';
            card.innerHTML = `
                <img src="${show.img || 'assets/images/placeholder.webp'}" alt="${show.title}">
                <div class="show-info">
                    <button class="play-btn" aria-label="Play">&#x25B6;</button>
                    <h3 style="color:#fff;text-align:center;font-size:1.1rem">${show.title}</h3>
                    <span class="badge" style="margin-top:5px;">${show.cat}</span>
                </div>
            `;
            // Fake Modal Trigger
            card.addEventListener('click', () => {
                const existingModal = document.getElementById('video-modal');
                if(existingModal) {
                    document.getElementById('modal-title').textContent = show.title;
                    document.getElementById('modal-meta').textContent = `${show.year} • ${show.cat} • HD`;
                    existingModal.classList.add('active');
                } else {
                    alert(`Playing ${show.title}`);
                }
            });
            return card;
        };

        // 1. Home Sliders
        const featuredWrapper = document.querySelector('#featured-slider .slider-wrapper');
        if(featuredWrapper && featuredWrapper.children.length === 0) {
            showsData.slice(0, 5).forEach(show => {
                const slide = document.createElement('div');
                slide.className = 'slide-card';
                slide.innerHTML = `<img src="${show.img || 'assets/images/onre.webp'}" alt="${show.title}"><div class="info"><span class="badge">${show.cat} • ${show.rating}</span><h3 style="color:#fff; margin:10px 0;">${show.title}</h3><a href="shows.html" class="btn btn-primary pjax-link">Watch Now</a></div>`;
                
                featuredWrapper.appendChild(slide);
            });
            let currentSlide = 0;
            const updateSlider = () => {
                featuredWrapper.style.transform = `translateX(${-currentSlide * 315}px)`;
            };
            document.querySelector('.next-btn')?.addEventListener('click', () => {
                if(currentSlide < 4) currentSlide++; updateSlider();
            });
            document.querySelector('.prev-btn')?.addEventListener('click', () => {
                if(currentSlide > 0) currentSlide--; updateSlider();
            });
        }

        const trendingScroll = document.getElementById('trending-scroll');
        if(trendingScroll && trendingScroll.children.length === 0) {
            showsData.forEach(show => trendingScroll.appendChild(createShowCard(show)));
        }
        
        const cwList = document.getElementById('cw-list');
        if(cwList && cwList.children.length === 0) {
            showsData.slice(0, 3).forEach((show, index) => {
                const card = document.createElement('div'); card.className = 'cw-card';
                card.innerHTML = `<img src="${show.img || 'assets/images/placeholder.webp'}" alt="${show.title}"><div class="progress-bar-container"><div class="progress-bar" style="width: ${30 + index*20}%"></div></div>`;
                cwList.appendChild(card);
            });
        }

        const picksList = document.getElementById('picks-list');
        if(picksList && picksList.children.length === 0) {
            showsData.slice(3, 7).forEach(show => picksList.appendChild(createShowCard(show)));
        }

        // FAQ Toggle
        document.querySelectorAll('.faq-item').forEach(item => {
            const btn = item.querySelector('.faq-question');
            if(btn) {
                btn.addEventListener('click', () => {
                    item.classList.toggle('active');
                });
            }
        });

        // 2. Shows Page Filter
        const mainShowsGrid = document.getElementById('main-shows-grid');
        const searchInput = document.getElementById('search-input');
        const categoryFilter = document.getElementById('category-filter');
        const renderShows = () => {
            if(!mainShowsGrid) return;
            mainShowsGrid.innerHTML = '';
            let q = searchInput ? searchInput.value.toLowerCase() : '';
            let c = categoryFilter ? categoryFilter.value : 'All';
            let filtered = showsData.filter(s => (s.title.toLowerCase().includes(q) && (c === 'All' || s.cat === c)));
            if(filtered.length === 0) {
                 mainShowsGrid.innerHTML = '<p class="text-center w-100 mt-4">No shows found.</p>';
            } else {
                 const extendedData = [...filtered, ...filtered, ...filtered].slice(0, Math.max(filtered.length, 12));
                 extendedData.forEach(show => mainShowsGrid.appendChild(createShowCard(show)));
            }
        };
        if(mainShowsGrid) {
            renderShows();
            searchInput?.addEventListener('input', renderShows);
            categoryFilter?.addEventListener('change', renderShows);
        }

        // 3. Modals Close Custom Binding
        const modal = document.getElementById('video-modal');
        const modalClose = document.querySelector('.modal-close');
        if(modal && modalClose) {
            modalClose.addEventListener('click', () => modal.classList.remove('active'));
        }

        // 4. Auth Formatting
        const loginForm = document.getElementById('login-form');
        if(loginForm) {
            loginForm.onsubmit = (e) => {
                e.preventDefault();
                const role = document.getElementById('login-role').value;
                const email = document.getElementById('login-email').value;
                localStorage.setItem('tv_user', email.split('@')[0]);
                localStorage.setItem('tv_role', role);
                pjaxNavigate(role === 'admin' ? 'dashboard-admin.html' : 'dashboard-user.html');
            };
        }
        const signupForm = document.getElementById('signup-form');
        if(signupForm) {
            signupForm.onsubmit = (e) => {
                e.preventDefault();
                const pass = document.getElementById('reg-pass').value;
                const passConf = document.getElementById('reg-pass-confirm').value;
                if(pass !== passConf) {
                    document.getElementById('signup-error').textContent = 'Passwords do not match!'; return;
                }
                const name = document.getElementById('reg-name').value;
                localStorage.setItem('tv_user', name);
                localStorage.setItem('tv_role', 'user');
                pjaxNavigate('dashboard-user.html');
            }
        }
        const logoutBtn = document.getElementById('logout-btn');
        if(logoutBtn) {
            logoutBtn.onclick = (e) => {
                e.preventDefault();
                localStorage.removeItem('tv_user');
                localStorage.removeItem('tv_role');
                pjaxNavigate('index.html');
            };
        }

        // 5. Dashboard Setup
        const dashUser = document.getElementById('dash-user-name');
        if(dashUser && currentUser) dashUser.textContent = currentUser;

        const dashWatch = document.getElementById('dash-watchlist');
        if(dashWatch && dashWatch.children.length===0) showsData.slice(0,2).forEach(s => dashWatch.appendChild(createShowCard(s)));
        const dashRec = document.getElementById('dash-recommend');
        if(dashRec && dashRec.children.length===0) showsData.slice(3,6).forEach(s => dashRec.appendChild(createShowCard(s)));

        // --- BIND PJAX LINKS ---
        bindPjaxLinks();
    };

    // --- PJAX IMPLEMENTATION ---
    const bindPjaxLinks = () => {
        document.querySelectorAll('a').forEach(a => {
            const href = a.getAttribute('href');
            // Ignore external anchors, hash links within current view, and non-html links
            if(!href || href.startsWith('http') || href.startsWith('#')) return;
            
            // Check if it's pointing to another page locally
            if(href.includes('.html')) {
                // remove existing listener
                const clone = a.cloneNode(true);
                a.parentNode.replaceChild(clone, a);
                clone.addEventListener('click', (e) => {
                    e.preventDefault();
                    pjaxNavigate(href);
                });
            }
        });
    };

    const pjaxNavigate = async (url) => {
        const globalLoader = document.getElementById('global-loader');
        if(globalLoader) globalLoader.classList.remove('hidden');
        
        // Mobile Menu close
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        if(hamburger) hamburger.classList.remove('active');
        if(navMenu) navMenu.classList.remove('active');

        try {
            // Actual fetch
            const pureUrl = url.split('#')[0];
            const hash = url.split('#')[1];

            const res = await fetch(pureUrl);
            const html = await res.text();
            
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            
            // Replace Main Content
            const newContent = doc.getElementById('app-content');
            const currentContent = document.getElementById('app-content');
            if(newContent && currentContent) {
                currentContent.innerHTML = newContent.innerHTML;
            }

            // Sync Nav Links active state
            document.querySelectorAll('.nav-link').forEach(l => {
                const lHref = l.getAttribute('href');
                if(lHref === pureUrl) l.classList.add('active');
                else l.classList.remove('active');
            });

            // Re-init the scripts for new view
            initApp();
            
            // Push State
            window.history.pushState({}, '', pureUrl);
            
            // Handle Hash scroll
            if(hash) {
                const target = document.getElementById(hash);
                if(target) setTimeout(() => target.scrollIntoView(), 100);
            } else {
                window.scrollTo({ top: 0, behavior: 'instant' });
            }

        } catch (err) {
            console.error("PJAX load failed, falling back to basic navigation.", err);
            window.location.href = url; // fallback
        } finally {
            if(globalLoader) {
                setTimeout(() => globalLoader.classList.add('hidden'), 500);
            }
        }
    };

    // Also support browser back/forward buttons
    window.addEventListener('popstate', () => {
        pjaxNavigate(window.location.pathname.split('/').pop() || 'index.html');
    });

    // Boot Up
    initApp();
    setTimeout(() => {
        const loader = document.getElementById('global-loader');
        if(loader) loader.classList.add('hidden');
    }, 800);
});
