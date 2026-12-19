/* ============================================
   BnFConsulting — Interactions
   ============================================ */

/* --- i18n : les pages /en/ ont <html lang="en">. bnfT('texte FR') renvoie la version anglaise si elle existe. --- */
var BNF_EN = (document.documentElement.getAttribute('lang') || 'fr').toLowerCase().indexOf('en') === 0;
var BNF_P  = BNF_EN ? '/en' : '';   // préfixe des liens internes
var BNF_I18N = {
    // chatbot
    'Bonjour.<br>Dites-nous ce qui vous amène :': 'Hello.<br>Tell us what brings you here:',
    'Y voir clair dans mon entreprise': 'Get a clear view of my business',
    'De l\'image : photo, vidéo, drone': 'Visuals: photo, video, drone',
    'Comment vous travaillez': 'How you work',
    'Prendre rendez-vous tout de suite': 'Book a call right now',
    '← Revenir au menu': '← Back to menu',
    'Laissez vos coordonnées, nous vous recontactons sous 24h.': 'Leave your details and we will get back to you within 24 hours.',
    'Votre nom': 'Your name',
    'Votre email': 'Your email',
    'Téléphone': 'Phone',
    'Votre besoin en quelques mots…': 'What can we do for you?',
    'Demande de rappel — Chatbot BNF CONSULTING': 'Callback request — Chatbot BNF CONSULTING (EN)',
    'Envoyer': 'Send',
    'Merci ! Nous avons bien reçu votre demande et vous recontacterons très vite.': 'Thank you! We have received your request and will get back to you very soon.',
    'Une erreur est survenue. Réessayez ou contactez-nous par email.': 'Something went wrong. Please try again or contact us by email.',
    'Vous avez sûrement les bons éléments. Ce qui manque, c\'est une lecture claire de l\'ensemble.': 'You most likely have the right pieces. What is missing is a clear reading of the whole.',
    'On commence par <b>30 minutes de diagnostic stratégique</b>, gratuit. On identifie vos 3 priorités. Vous repartez avec un plan d\'action — pas un devis.': 'We start with a free <b>30-minute strategic diagnosis</b>. We identify your 3 priorities. You leave with an action plan — not a quote.',
    'Réserver le diagnostic — 30 min': 'Book the diagnosis — 30 min',
    'Je préfère être rappelé': 'I would rather be called back',
    'Dans quel secteur intervenons-nous pour vous ?': 'Which sector are we working in for you?',
    'Immobilier': 'Real estate',
    'Automobile': 'Automotive',
    'Châteaux & Domaines': 'Châteaux & Estates',
    'Hôtellerie & Restaurants': 'Hospitality & Restaurants',
    'Événementiel': 'Events',
    'Architecture & Lieux d\'exception': 'Architecture & Exceptional venues',
    'Un autre secteur': 'Another sector',
    'Vous valorisez des biens. Vue aérienne 5.1K, captation cinématique, retouche pro — la différence se joue sur la première image.': 'You showcase properties. 5.1K aerial views, cinematic capture, professional retouching — the difference is made on the first image.',
    'Vous vendez des véhicules. Mise en scène premium, captation contextuelle — chaque voiture devient une pièce de caractère.': 'You sell vehicles. Premium staging, contextual capture — every car becomes a piece with character.',
    'Vous avez un patrimoine d\'exception. Captation de la grandeur, narration visuelle sobre et prestigieuse.': 'You own an exceptional estate. Capturing its grandeur with a restrained, prestigious visual narrative.',
    'Restaurant, hôtel, rooftop. Drone FPV indoor pour traverser vos espaces, plonger sur les plats, capter l\'ambiance — une signature cinéma rare.': 'Restaurant, hotel, rooftop. Indoor FPV drone to fly through your spaces, dive onto the dishes, capture the atmosphere — a rare cinematic signature.',
    'Mariage, lancement, soirée privée. Plan-séquence FPV qui transforme l\'instant en moment de cinéma — partagé bien après l\'événement.': 'Wedding, launch, private party. An FPV one-shot sequence that turns the moment into cinema — shared long after the event.',
    'Showroom, galerie, boutique flagship. Drone FPV indoor qui révèle les volumes, la lumière, le geste architectural — comme on les ressent.': 'Showroom, gallery, flagship store. Indoor FPV drone that reveals the volumes, the light, the architectural gesture — the way you feel them.',
    'Voir nos réalisations ': 'See our work in ',
    'immobilier': 'real estate', 'automobile': 'automotive', 'domaines': 'châteaux & estates', 'hôtellerie': 'hospitality', 'événementiel': 'events', 'architecture': 'architecture',
    'Réserver un pré-diagnostic — 30 min': 'Book a pre-diagnosis — 30 min',
    'Être rappelé': 'Get a callback',
    'On intervient aussi sur d\'autres secteurs : patrimoine, commerce, agence d\'architecture, marque de luxe.': 'We also work in other sectors: heritage, retail, architecture firms, luxury brands.',
    'Décrivez votre projet en un message, on revient vers vous sous 24h.': 'Describe your project in a message and we will get back to you within 24 hours.',
    'BNFConsulting ne vend pas une prestation. Nous <b>coordonnons les expertises</b> de votre développement.': 'BNFConsulting does not sell a service. We <b>coordinate the expertise</b> behind your growth.',
    '<b>1. Comprendre</b> — on rencontre le dirigeant, on identifie ce qui freine et ce qui peut accélérer.<br><br><b>2. Construire</b> — on définit quoi faire, dans quel ordre, avec quels moyens.<br><br><b>3. Mobiliser et piloter</b> — on fait intervenir les bons spécialistes et on garde la vision d\'ensemble.<br><br>Nous ne prétendons pas tout faire. <i style="color:#549ba2;">Nous savons qui le fait.</i>': '<b>1. Understand</b> — we meet the business leader and identify what holds back and what can accelerate.<br><br><b>2. Build</b> — we define what to do, in what order, with which resources.<br><br><b>3. Mobilise and steer</b> — we bring in the right specialists and keep the overall vision.<br><br>We don\'t claim to do everything. <i style="color:#549ba2;">We know who does.</i>',
    'Voir toutes nos expertises': 'See all our expertise',
    'Réserver un diagnostic — 30 min': 'Book a diagnosis — 30 min',
    'Deux options selon votre préférence :': 'Two options, whichever you prefer:',
    'Ouvrir le calendrier — 30 min': 'Open the calendar — 30 min',
    'Me faire rappeler par téléphone': 'Call me back by phone',
    'Prendre rendez-vous': 'Book a call',
    // formulaire de contact
    'Envoi en cours…': 'Sending…',
    'Envoyer ma demande': 'Send my request',
    '✓ Merci ! Nous avons bien reçu votre demande et vous recontacterons sous 24h.': '✓ Thank you! We have received your request and will get back to you within 24 hours.',
    'Une erreur est survenue. Veuillez réessayer.': 'Something went wrong. Please try again.',
    // menu rapide injecté
    'Retour en haut': 'Back to top', 'Menu rapide': 'Quick menu', 'Navigation': 'Navigation', 'Accueil': 'Home',
    'Nos experts': 'Our experts', 'Imagerie': 'Imagery', 'Nos domaines d\'intervention': 'Who do we work for',
    'Articles': 'Articles', 'Contact': 'Contact', 'Ce que vous recevez': 'What you receive', 'Notre méthode': 'Our method', 'Notre approche': 'Our approach', 'Études de cas': 'Case studies', '📅 Prendre rendez-vous': '📅 Book a call', '✉️ Email': '✉️ Email',
    'Poser une question': 'Ask a question'
};
function bnfT(s) { return (BNF_EN && Object.prototype.hasOwnProperty.call(BNF_I18N, s)) ? BNF_I18N[s] : s; }

document.addEventListener('DOMContentLoaded', () => {

    // --- Navigation scroll effect ---
    const nav = document.getElementById('nav');

    const handleNavScroll = () => {
        if (!nav) return;
        if (window.scrollY > 60) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleNavScroll, { passive: true });

    // --- Mobile menu toggle ---
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            navToggle.classList.remove('active');
        });
    });
    }

    // --- Pillar hover → open and stay open ---
    const pillarCards = document.querySelectorAll('.pillar-card');

    pillarCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.classList.add('open');
        });
    });

    // --- Scroll reveal animations ---
    const revealElements = document.querySelectorAll(
        '.problem-card, .pillar-card, .target-card, .journey-step, .service-item, .data-bar, .section-label, .section-title, .section-intro, .speciale-card, .methode-step, .pilier-card'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));

    // --- Partner cards scroll reveal ---
    const partnerCards = document.querySelectorAll('.partner-card');
    if (partnerCards.length) {
        const partnerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    partnerObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -30px 0px'
        });
        partnerCards.forEach(card => partnerObserver.observe(card));
    }

    // --- Drone showcase scroll reveal ---
    const droneRevealEls = document.querySelectorAll(
        '.drone-showcase__header, .drone-showcase__media, .drone-feature-card'
    );
    if (droneRevealEls.length) {
        const droneObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    droneObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });
        droneRevealEls.forEach(el => droneObserver.observe(el));
    }

    // --- Manifeste blocs fade-in ---
    const manifesteBlocs = document.querySelectorAll('.manifeste-bloc');
    if (manifesteBlocs.length) {
        const manifesteObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    manifesteObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });
        manifesteBlocs.forEach(bloc => manifesteObserver.observe(bloc));
    }

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = nav.offsetHeight + 20;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // =============================================
    // DIAGNOSTIC EXPRESS — Inline Quiz Bubble
    // =============================================
    const diagBubble = document.getElementById('diagBubble');
    const diagStart = document.getElementById('diagStart');
    const diagBody = document.getElementById('diagBody');
    const diagArrow = document.getElementById('diagArrow');

    if (diagBubble && diagStart && diagBody) {

        const diagQuestions = [
            {
                text: 'Quel est votre problème le plus visible aujourd\'hui ?',
                answers: [
                    { text: 'Je manque de visibilité', cat: 'A' },
                    { text: 'Mon image ne reflète pas mon niveau', cat: 'B' },
                    { text: 'Mon organisation interne est floue', cat: 'C' },
                    { text: 'Je perds du temps sur des tâches répétitives', cat: 'D' },
                    { text: 'Je ne sais pas où sont mes vrais leviers', cat: 'E' }
                ]
            },
            {
                text: 'Votre priorité immédiate serait :',
                answers: [
                    { text: 'Attirer plus de clients', cat: 'A' },
                    { text: 'Améliorer mon image et ma crédibilité', cat: 'B' },
                    { text: 'Structurer mon entreprise', cat: 'C' },
                    { text: 'Gagner du temps grâce à des systèmes', cat: 'D' },
                    { text: 'Clarifier ma stratégie', cat: 'E' }
                ]
            },
            {
                text: 'Aujourd\'hui, votre présence digitale est :',
                answers: [
                    { text: 'Faible ou inexistante', cat: 'A' },
                    { text: 'Présente mais peu performante', cat: 'E' },
                    { text: 'Visuellement moyenne', cat: 'B' },
                    { text: 'Dispersée et incohérente', cat: 'C' },
                    { text: 'Je ne sais pas comment elle performe', cat: 'E' }
                ]
            },
            {
                text: 'Un expert découvrirait probablement :',
                answers: [
                    { text: 'Un manque de référencement', cat: 'A' },
                    { text: 'Un manque de contenu visuel impactant', cat: 'B' },
                    { text: 'Un manque de structure stratégique', cat: 'C' },
                    { text: 'Un manque d\'automatisation', cat: 'D' },
                    { text: 'Un manque d\'indicateurs fiables', cat: 'E' }
                ]
            },
            {
                text: 'Ce que vous voulez vraiment :',
                answers: [
                    { text: 'Être plus visible en ligne', cat: 'A' },
                    { text: 'Avoir une image forte et pro', cat: 'B' },
                    { text: 'Mettre en place des systèmes efficaces', cat: 'D' },
                    { text: 'Savoir quoi faire et dans quel ordre', cat: 'C' },
                    { text: 'Piloter ma croissance par la donnée', cat: 'E' }
                ]
            }
        ];

        const diagScenarios = {
            A: {
                icon: '🔍',
                title: 'Votre priorité : renforcer votre visibilité.',
                text: 'Un audit digital complet permettra d\'identifier vos leviers SEO et vos axes d\'optimisation.',
                ctaText: 'Réserver un diagnostic stratégique',
                ctaUrl: 'https://calendar.app.google/owbWjVDz11BNwd2V6'
            },
            B: {
                icon: '🎯',
                title: 'Votre priorité : renforcer votre image.',
                text: 'Direction artistique, visuels professionnels et plan drone peuvent transformer votre perception.',
                ctaText: 'Prendre rendez-vous',
                ctaUrl: 'https://calendar.app.google/owbWjVDz11BNwd2V6'
            },
            C: {
                icon: '🧭',
                title: 'Votre priorité : clarifier votre trajectoire.',
                text: 'Un diagnostic stratégique complet permettra de structurer vos priorités et indicateurs.',
                ctaText: 'Réserver un diagnostic stratégique',
                ctaUrl: 'https://calendar.app.google/owbWjVDz11BNwd2V6'
            },
            D: {
                icon: '⚙️',
                title: 'Votre priorité : structurer vos systèmes.',
                text: 'L\'automatisation et l\'IA peuvent vous faire gagner du temps et optimiser vos processus.',
                ctaText: 'Prendre rendez-vous',
                ctaUrl: 'https://calendar.app.google/owbWjVDz11BNwd2V6'
            },
            E: {
                icon: '📊',
                title: 'Votre priorité : piloter par la donnée.',
                text: 'Des indicateurs clairs et des dashboards vous permettront de reprendre le contrôle.',
                ctaText: 'Réserver un diagnostic stratégique',
                ctaUrl: 'https://calendar.app.google/owbWjVDz11BNwd2V6'
            }
        };

        let diagCurrent = 0;
        let diagStarted = false;
        const diagScores = { A: 0, B: 0, C: 0, D: 0, E: 0 };
        const letters = ['A', 'B', 'C', 'D', 'E'];

        // Toggle bubble open
        diagStart.addEventListener('click', () => {
            if (!diagStarted) {
                diagStarted = true;
                diagBubble.classList.add('active');
                renderDiagQuestion();
            } else {
                diagBubble.classList.toggle('active');
            }
        });

        // Render dots
        function renderDots() {
            let dots = '';
            for (let i = 0; i < 5; i++) {
                let cls = 'diag-dot';
                if (i < diagCurrent) cls += ' done';
                else if (i === diagCurrent) cls += ' current';
                dots += `<span class="${cls}"></span>`;
            }
            return `
                <div class="diag-progress">
                    <div class="diag-progress-dots">${dots}</div>
                    <span class="diag-progress-label">${diagCurrent + 1}/5</span>
                </div>
            `;
        }

        // Render question
        function renderDiagQuestion() {
            const q = diagQuestions[diagCurrent];
            const answersHTML = q.answers.map((a, i) => `
                <button class="diag-answer-btn" data-cat="${a.cat}" data-idx="${i}">
                    <span class="diag-answer-idx">${letters[i]}</span>
                    <span class="diag-answer-text">${a.text}</span>
                </button>
            `).join('');

            diagBody.innerHTML = `
                ${renderDots()}
                <div class="diag-question">
                    <p class="diag-question-text">${q.text}</p>
                    <div class="diag-answers">${answersHTML}</div>
                </div>
            `;

            // Bind clicks
            diagBody.querySelectorAll('.diag-answer-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    handleDiagAnswer(btn);
                });
            });
        }

        // Handle answer
        function handleDiagAnswer(btn) {
            const cat = btn.dataset.cat;

            // Visual feedback
            diagBody.querySelectorAll('.diag-answer-btn').forEach(b => {
                b.style.pointerEvents = 'none';
                b.classList.remove('selected');
            });
            btn.classList.add('selected');

            // Score
            diagScores[cat]++;

            // Advance
            setTimeout(() => {
                diagCurrent++;
                if (diagCurrent < diagQuestions.length) {
                    renderDiagQuestion();
                } else {
                    showDiagResult();
                }
            }, 400);
        }

        // Get winner
        function getDiagWinner() {
            let max = 0, winner = 'C';
            for (const [cat, score] of Object.entries(diagScores)) {
                if (score > max) { max = score; winner = cat; }
            }
            return winner;
        }

        // Show result
        function showDiagResult() {
            const s = diagScenarios[getDiagWinner()];
            const isExternal = s.ctaUrl.startsWith('http');
            const target = isExternal ? ' target="_blank" rel="noopener"' : '';

            diagBody.innerHTML = `
                <div class="diag-result">
                    <div class="diag-result-icon">${s.icon}</div>
                    <h3 class="diag-result-title">${s.title}</h3>
                    <p class="diag-result-text">${s.text}</p>
                    <a href="${s.ctaUrl}"${target} class="diag-result-cta">${s.ctaText}</a>
                    <button class="diag-restart" id="diagRestart">↻ Recommencer</button>
                </div>
            `;

            document.getElementById('diagRestart').addEventListener('click', (e) => {
                e.stopPropagation();
                diagCurrent = 0;
                Object.keys(diagScores).forEach(k => diagScores[k] = 0);
                renderDiagQuestion();
            });
        }
    }

    // --- FAB Menu (burger bas gauche) ---
    const fabMenu = document.getElementById('fabMenu');
    const fabTrigger = document.getElementById('fabTrigger');

    if (fabTrigger && fabMenu) {
        fabTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            fabMenu.classList.toggle('open');
        });

        // Fermer en cliquant ailleurs
        document.addEventListener('click', (e) => {
            if (!fabMenu.contains(e.target)) {
                fabMenu.classList.remove('open');
            }
        });

        // Fermer quand on clique sur un lien du menu
        fabMenu.querySelectorAll('.fab-link').forEach(link => {
            link.addEventListener('click', () => {
                fabMenu.classList.remove('open');
            });
        });
    }

    // --- Bouton retour en haut ---
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }, { passive: true });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- Stack Viewer (Dossier cartes paginées) ---
    const stackTrack = document.getElementById('stackTrack');
    const stackPrev = document.getElementById('stackPrev');
    const stackNext = document.getElementById('stackNext');
    const stackCounter = document.getElementById('stackCounter');
    const stackHint = document.getElementById('stackHint');

    if (stackTrack) {
        const cards = stackTrack.querySelectorAll('.stack-card');
        const total = cards.length;
        let current = 0;
        let direction = 'next'; // track animation direction

        function updateStack() {
            cards.forEach((card, i) => {
                card.classList.remove('active', 'exit-left', 'exit-right');
                if (i === current) {
                    card.classList.add('active');
                }
            });

            // Counter
            const num = String(current + 1).padStart(2, '0');
            const tot = String(total).padStart(2, '0');
            stackCounter.textContent = `${num} / ${tot}`;

            // Disable arrows at edges
            stackPrev.disabled = current === 0;
            stackNext.disabled = current === total - 1;

            // Hide hint after first interaction
            if (current > 0 && stackHint) {
                stackHint.classList.add('hidden');
            }
        }

        function goTo(index, dir) {
            if (index < 0 || index >= total || index === current) return;

            const exitClass = dir === 'next' ? 'exit-left' : 'exit-right';
            cards[current].classList.remove('active');
            cards[current].classList.add(exitClass);

            current = index;
            direction = dir;
            updateStack();
        }

        // Init
        updateStack();

        // Arrow navigation
        stackPrev.addEventListener('click', () => goTo(current - 1, 'prev'));
        stackNext.addEventListener('click', () => goTo(current + 1, 'next'));

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            // Only if stack is in viewport
            const rect = stackTrack.getBoundingClientRect();
            const inView = rect.top < window.innerHeight && rect.bottom > 0;
            if (!inView) return;

            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                goTo(current + 1, 'next');
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                goTo(current - 1, 'prev');
            }
        });

        // Swipe mobile
        let touchStartX = 0;
        let touchEndX = 0;

        stackTrack.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        stackTrack.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    goTo(current + 1, 'next');
                } else {
                    goTo(current - 1, 'prev');
                }
            }
        }, { passive: true });
    }

    // --- Chatbot scénarisé ---
    const chatbotTrigger = document.getElementById('chatbotTrigger');
    const chatbotPanel = document.getElementById('chatbotPanel');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotTooltip = document.getElementById('chatbotTooltip');
    const chatbotMessages = document.getElementById('chatbotMessages');

    if (chatbotTrigger && chatbotPanel && chatbotMessages) {

        const CAL = 'https://calendar.app.google/owbWjVDz11BNwd2V6';

        function addBubble(text) {
            var b = document.createElement('div');
            b.className = 'cb-bubble';
            b.innerHTML = text;
            chatbotMessages.appendChild(b);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        function addButtons(btns) {
            var wrap = document.createElement('div');
            wrap.className = 'cb-buttons';
            btns.forEach(function(item) {
                var btn = document.createElement('button');
                btn.className = 'cb-btn';
                btn.textContent = item.label;
                btn.addEventListener('click', function() { item.action(); });
                wrap.appendChild(btn);
            });
            chatbotMessages.appendChild(wrap);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        function addCTAs(ctas) {
            var wrap = document.createElement('div');
            wrap.style.cssText = 'animation:cbFadeIn 0.3s ease;';
            ctas.forEach(function(c) {
                var a = document.createElement('a');
                a.className = 'cb-cta';
                a.textContent = c.label;
                a.href = c.url;
                if (c.url.indexOf('http') === 0) { a.target = '_blank'; a.rel = 'noopener'; }
                wrap.appendChild(a);
            });
            chatbotMessages.appendChild(wrap);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        function addActionBtn(label, action) {
            var wrap = document.createElement('div');
            wrap.style.cssText = 'text-align:center; animation:cbFadeIn 0.3s ease;';
            var btn = document.createElement('button');
            btn.className = 'cb-cta';
            btn.textContent = label;
            btn.style.cursor = 'pointer';
            btn.addEventListener('click', function() { action(); });
            wrap.appendChild(btn);
            chatbotMessages.appendChild(wrap);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        function addBack() {
            var btn = document.createElement('button');
            btn.className = 'cb-back';
            btn.textContent = bnfT('← Revenir au menu');
            btn.addEventListener('click', function() { showWelcome(); });
            chatbotMessages.appendChild(btn);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        function clear() { chatbotMessages.innerHTML = ''; }

        // --- FORMULAIRE RAPPEL DANS LE CHATBOT ---
        function showRecallForm() {
            clear();
            addBubble(bnfT('Laissez vos coordonnées, nous vous recontactons sous 24h.'));
            var form = document.createElement('form');
            form.className = 'cb-form';
            form.innerHTML = '<input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">' +
                '<input type="text" name="name" placeholder="' + bnfT('Votre nom') + '" required>' +
                '<input type="email" name="email" placeholder="' + bnfT('Votre email') + '" required>' +
                '<input type="tel" name="phone" placeholder="' + bnfT('Téléphone') + '">' +
                '<textarea name="message" rows="2" placeholder="' + bnfT('Votre besoin en quelques mots…') + '"></textarea>' +
                '<input type="hidden" name="_subject" value="' + bnfT('Demande de rappel — Chatbot BNF CONSULTING') + '">' +
                '<button type="submit" class="cb-cta" style="border:none;cursor:pointer;text-align:center;display:block;width:100%;padding:10px;">' + bnfT('Envoyer') + '</button>';
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                var data = new FormData(form);
                fetch('https://formspree.io/f/mbdaboon', { method: 'POST', body: data, headers: { 'Accept': 'application/json' } })
                .then(function(r) {
                    if (r.ok) {
                        clear();
                        addBubble(bnfT('Merci ! Nous avons bien reçu votre demande et vous recontacterons très vite.'));
                        addBack();
                    } else {
                        addBubble(bnfT('Une erreur est survenue. Réessayez ou contactez-nous par email.'));
                    }
                })
                .catch(function() {
                    addBubble(bnfT('Une erreur est survenue. Réessayez ou contactez-nous par email.'));
                });
            });
            chatbotMessages.appendChild(form);
            addBack();
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        // --- PATH 1 : STRATÉGIE ---
        function showStrategie() {
            clear();
            addBubble(bnfT('Vous avez sûrement les bons éléments. Ce qui manque, c\'est une lecture claire de l\'ensemble.'));
            setTimeout(function() {
                addBubble(bnfT('On commence par <b>30 minutes de diagnostic stratégique</b>, gratuit. On identifie vos 3 priorités. Vous repartez avec un plan d\'action — pas un devis.'));
                addCTAs([
                    { label: bnfT('Réserver le diagnostic — 30 min'), url: CAL }
                ]);
                addActionBtn(bnfT('Je préfère être rappelé'), showRecallForm);
                addBack();
            }, 300);
        }

        // --- PATH 2 : DRONE / CONTENU VISUEL ---
        function showDrone() {
            clear();
            addBubble(bnfT('Dans quel secteur intervenons-nous pour vous ?'));
            addButtons([
                { label: bnfT('Immobilier'), action: function() { showSector(bnfT('immobilier'), BNF_P + '/immobilier/', bnfT('Vous valorisez des biens. Vue aérienne 5.1K, captation cinématique, retouche pro — la différence se joue sur la première image.')); } },
                { label: bnfT('Automobile'), action: function() { showSector(bnfT('automobile'), BNF_P + '/automobile/', bnfT('Vous vendez des véhicules. Mise en scène premium, captation contextuelle — chaque voiture devient une pièce de caractère.')); } },
                { label: bnfT('Châteaux & Domaines'), action: function() { showSector(bnfT('domaines'), BNF_P + '/domaines/', bnfT('Vous avez un patrimoine d\'exception. Captation de la grandeur, narration visuelle sobre et prestigieuse.')); } },
                { label: bnfT('Hôtellerie & Restaurants'), action: function() { showSector(bnfT('hôtellerie'), BNF_P + '/hotellerie/', bnfT('Restaurant, hôtel, rooftop. Drone FPV indoor pour traverser vos espaces, plonger sur les plats, capter l\'ambiance — une signature cinéma rare.')); } },
                { label: bnfT('Événementiel'), action: function() { showSector(bnfT('événementiel'), BNF_P + '/evenementiel/', bnfT('Mariage, lancement, soirée privée. Plan-séquence FPV qui transforme l\'instant en moment de cinéma — partagé bien après l\'événement.')); } },
                { label: bnfT('Architecture & Lieux d\'exception'), action: function() { showSector(bnfT('architecture'), BNF_P + '/architecture/', bnfT('Showroom, galerie, boutique flagship. Drone FPV indoor qui révèle les volumes, la lumière, le geste architectural — comme on les ressent.')); } },
                { label: bnfT('Un autre secteur'), action: showAutreSecteur }
            ]);
            addBack();
        }

        function showSector(slug, url, blurb) {
            clear();
            addBubble(blurb);
            setTimeout(function() {
                addCTAs([
                    { label: bnfT('Voir nos réalisations ') + slug, url: url },
                    { label: bnfT('Réserver un pré-diagnostic — 30 min'), url: CAL }
                ]);
                addActionBtn(bnfT('Être rappelé'), showRecallForm);
                addBack();
            }, 250);
        }

        function showAutreSecteur() {
            clear();
            addBubble(bnfT('On intervient aussi sur d\'autres secteurs : patrimoine, commerce, agence d\'architecture, marque de luxe.'));
            setTimeout(function() {
                addBubble(bnfT('Décrivez votre projet en un message, on revient vers vous sous 24h.'));
                addActionBtn(bnfT('Être rappelé'), showRecallForm);
                addBack();
            }, 250);
        }

        // --- PATH 3 : COMPRENDRE L'APPROCHE ---
        function showApproche() {
            clear();
            addBubble(bnfT('BNFConsulting ne vend pas une prestation. Nous <b>coordonnons les expertises</b> de votre développement.'));
            setTimeout(function() {
                addBubble(bnfT('<b>1. Comprendre</b> — on rencontre le dirigeant, on identifie ce qui freine et ce qui peut accélérer.<br><br><b>2. Construire</b> — on définit quoi faire, dans quel ordre, avec quels moyens.<br><br><b>3. Mobiliser et piloter</b> — on fait intervenir les bons spécialistes et on garde la vision d\'ensemble.<br><br>Nous ne prétendons pas tout faire. <i style="color:#549ba2;">Nous savons qui le fait.</i>'));
                addCTAs([
                    { label: bnfT('Voir toutes nos expertises'), url: BNF_P + '/expertises/' },
                    { label: bnfT('Réserver un diagnostic — 30 min'), url: CAL }
                ]);
                addActionBtn(bnfT('Être rappelé'), showRecallForm);
                addBack();
            }, 400);
        }

        // --- PATH 4 : RDV DIRECT ---
        function showRDV() {
            clear();
            addBubble(bnfT('Deux options selon votre préférence :'));
            setTimeout(function() {
                addCTAs([
                    { label: bnfT('Ouvrir le calendrier — 30 min'), url: CAL }
                ]);
                addActionBtn(bnfT('Me faire rappeler par téléphone'), showRecallForm);
                addBack();
            }, 200);
        }

        // --- MESSAGE D'ACCUEIL ---
        function showWelcome() {
            clear();
            addBubble(bnfT('Bonjour.<br>Dites-nous ce qui vous amène :'));
            setTimeout(function() {
                addButtons([
                    { label: bnfT('Y voir clair dans mon entreprise'), action: showStrategie },
                    { label: bnfT('De l\'image : photo, vidéo, drone'), action: showDrone },
                    { label: bnfT('Comment vous travaillez'), action: showApproche },
                    { label: bnfT('Prendre rendez-vous tout de suite'), action: showRDV }
                ]);
            }, 300);
        }

        // Init
        showWelcome();

        // Toggle panel
        chatbotTrigger.addEventListener('click', function(e) {
            e.stopPropagation();
            chatbotPanel.classList.toggle('open');
            if (chatbotTooltip) chatbotTooltip.classList.remove('visible');
        });

        if (chatbotClose) {
            chatbotClose.addEventListener('click', function() {
                chatbotPanel.classList.remove('open');
            });
        }

        chatbotPanel.addEventListener('click', function(e) {
            e.stopPropagation();
        });

        document.addEventListener('click', function(e) {
            if (!chatbotTrigger.contains(e.target)) {
                chatbotPanel.classList.remove('open');
            }
        });

        // Tooltip chatbot on #cibles (Cas d'usage — index.html only)
        var ciblesSection = document.getElementById('cibles');
        if (ciblesSection && chatbotTooltip) {
            var tooltipObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        chatbotTooltip.classList.add('visible');
                        setTimeout(function() {
                            chatbotTooltip.classList.remove('visible');
                        }, 4000);
                        tooltipObserver.unobserve(ciblesSection);
                    }
                });
            }, { threshold: 0.2 });
            tooltipObserver.observe(ciblesSection);
        }

        // Tooltip téléphone on #modele (Trois piliers — index.html only)
        var phoneFab = document.querySelector('.phone-fab');
        var modeleSection = document.getElementById('modele');
        if (modeleSection && phoneFab) {
            // Créer le tooltip
            var phoneTooltip = document.createElement('span');
            phoneTooltip.className = 'phone-tooltip';
            phoneTooltip.textContent = bnfT('Prendre rendez-vous');
            phoneFab.appendChild(phoneTooltip);

            var phoneObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        phoneTooltip.classList.add('visible');
                        setTimeout(function() {
                            phoneTooltip.classList.remove('visible');
                        }, 4000);
                        phoneObserver.unobserve(modeleSection);
                    }
                });
            }, { threshold: 0.2 });
            phoneObserver.observe(modeleSection);
        }
    }

    /* ── Dossiers Spéciales BnF ── */
    document.querySelectorAll('.dossier-toggle').forEach(function(toggle) {
        toggle.addEventListener('click', function() {
            var dossierId = toggle.getAttribute('data-dossier');
            var expand = document.getElementById('dossier-expand-' + dossierId);
            if (!expand) return;

            var isOpen = toggle.classList.contains('open');
            if (isOpen) {
                toggle.classList.remove('open');
                expand.classList.remove('open');
                expand.style.maxHeight = '0';
            } else {
                toggle.classList.add('open');
                expand.classList.add('open');
                expand.style.maxHeight = expand.scrollHeight + 'px';
            }
        });
    });

    // Set flip card height based on active face
    function updateFlipHeight(dossierId) {
        var flipCard = document.getElementById('dossier-flip-' + dossierId);
        if (!flipCard) return;
        var front = flipCard.querySelector('.dossier-flip-front');
        var back = flipCard.querySelector('.dossier-flip-back');
        var isFlipped = flipCard.classList.contains('flipped');
        if (isFlipped) {
            // Article mode — measure back
            back.style.position = 'static';
            back.style.transform = 'none';
            var activeH = back.offsetHeight;
            back.style.position = '';
            back.style.transform = '';
        } else {
            // Infographie mode — measure front
            var activeH = front.offsetHeight;
        }
        flipCard.style.minHeight = activeH + 'px';
    }

    document.querySelectorAll('.dossier-tab').forEach(function(tab) {
        tab.addEventListener('click', function() {
            var dossierId = tab.getAttribute('data-dossier');
            var tabType = tab.getAttribute('data-tab');
            var flipCard = document.getElementById('dossier-flip-' + dossierId);
            var expand = document.getElementById('dossier-expand-' + dossierId);
            if (!flipCard) return;

            // Update active tab
            tab.closest('.dossier-tabs').querySelectorAll('.dossier-tab').forEach(function(t) {
                t.classList.remove('active');
            });
            tab.classList.add('active');

            // Flip the card
            if (tabType === 'article') {
                flipCard.classList.add('flipped');
            } else {
                flipCard.classList.remove('flipped');
            }

            // Recalculate heights after flip transition
            setTimeout(function() {
                updateFlipHeight(dossierId);
                if (expand && expand.classList.contains('open')) {
                    expand.style.maxHeight = expand.scrollHeight + 'px';
                }
            }, 750);
        });
    });

    // Init flip card heights on image load
    document.querySelectorAll('.dossier-infographie').forEach(function(img) {
        var wrapper = img.closest('.dossier-wrapper');
        if (!wrapper) return;
        var dossierId = wrapper.id.replace('dossier-', '');
        img.addEventListener('load', function() { updateFlipHeight(dossierId); });
        if (img.complete) updateFlipHeight(dossierId);
    });

    /* ── Formulaire rappel page (AJAX, pas de redirection) ── */
    var recallForm = document.getElementById('recallForm');
    if (recallForm) {
        recallForm.addEventListener('submit', function(e) {
            e.preventDefault();
            var data = new FormData(recallForm);
            var btn = recallForm.querySelector('button[type="submit"]');
            btn.textContent = bnfT('Envoi en cours…');
            btn.disabled = true;
            fetch(recallForm.action, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } })
            .then(function(r) {
                if (r.ok) {
                    recallForm.innerHTML = '<p style="text-align:center;color:var(--accent);font-size:1.1rem;padding:30px 0;">' + bnfT('✓ Merci ! Nous avons bien reçu votre demande et vous recontacterons sous 24h.') + '</p>';
                } else {
                    btn.textContent = bnfT('Envoyer ma demande');
                    btn.disabled = false;
                    alert(bnfT('Une erreur est survenue. Veuillez réessayer.'));
                }
            })
            .catch(function() {
                btn.textContent = bnfT('Envoyer ma demande');
                btn.disabled = false;
                alert(bnfT('Une erreur est survenue. Veuillez réessayer.'));
            });
        });
    }

});
/* ============================================
   Chic cursor (ring + dot) — global
   ============================================ */
(function(){
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    if (document.getElementById('cursorRing')) return; // déjà présent (page avec cursor inline)
    var ring = document.createElement('div');
    ring.className = 'cursor-ring';
    ring.id = 'cursorRing';
    var dot = document.createElement('div');
    dot.className = 'cursor-dot';
    dot.id = 'cursorDot';
    document.body.appendChild(ring);
    document.body.appendChild(dot);

    var x = 0, y = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', function(e){
        x = e.clientX; y = e.clientY;
        dot.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%)';
    });
    function loop(){
        rx += (x - rx) * 0.4;
        ry += (y - ry) * 0.4;
        ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px) translate(-50%,-50%)';
        requestAnimationFrame(loop);
    }
    loop();

    function bindHover(){
        document.querySelectorAll('a, button, .pricing-card, .secteur-teaser-card, input, textarea, select').forEach(function(el){
            if (el.dataset.cursorBound) return;
            el.dataset.cursorBound = '1';
            el.addEventListener('mouseenter', function(){ ring.classList.add('hover'); dot.classList.add('hover'); });
            el.addEventListener('mouseleave', function(){ ring.classList.remove('hover'); dot.classList.remove('hover'); });
        });
    }
    bindHover();
    // Re-bind si du contenu est ajouté dynamiquement
    var mo = new MutationObserver(bindHover);
    mo.observe(document.body, { childList: true, subtree: true });
})();

/* ============================================
   FAB buttons (burger + chatbot + back-to-top + lang) — injection auto sur toutes les pages
   ============================================ */
(function(){
    if (document.getElementById('fabMenu') || document.getElementById('chatbot')) return; // homepage les a deja inline
    var html = `
    <button class="back-to-top" id="backToTop" aria-label="${bnfT('Retour en haut')}">↑</button>
    <div class="fab-menu" id="fabMenu">
        <button class="fab-trigger" id="fabTrigger" aria-label="${bnfT('Menu rapide')}">
            <span class="fab-bar"></span>
            <span class="fab-bar"></span>
            <span class="fab-bar"></span>
        </button>
        <div class="fab-panel" id="fabPanel">
        <div class="fab-section">
            <p class="fab-label">${bnfT('Navigation')}</p>
            <a href="${BNF_P}/#proposition" class="fab-link">${bnfT('Notre approche')}</a>
            <a href="${BNF_P}/expertises/" class="fab-link">${bnfT('Nos experts')}</a>
            <a href="${BNF_P}/#etudes-de-cas" class="fab-link">${bnfT('Études de cas')}</a>
            <p class="fab-label" style="margin-top:10px;">${bnfT('Nos domaines d\'intervention')}</p>
            <div class="fab-axes-group">
                <a href="${BNF_P}/immobilier/" class="fab-link">${bnfT('Immobilier')}</a>
                <a href="${BNF_P}/automobile/" class="fab-link">${bnfT('Automobile')}</a>
                <a href="${BNF_P}/domaines/" class="fab-link">${bnfT('Châteaux & Domaines')}</a>
                <a href="${BNF_P}/hotellerie/" class="fab-link">${bnfT('Hôtellerie & Restaurants')}</a>
                <a href="${BNF_P}/evenementiel/" class="fab-link">${bnfT('Événementiel')}</a>
                <a href="${BNF_P}/architecture/" class="fab-link">${bnfT('Architecture')}</a>
            </div>
        </div>
        <div class="fab-divider"></div>
        <div class="fab-section">
            <p class="fab-label">${bnfT('Contact')}</p>
            <a href="https://calendar.app.google/owbWjVDz11BNwd2V6" target="_blank" rel="noopener" class="fab-link">${bnfT('📅 Prendre rendez-vous')}</a>
            <a href="mailto:contact@bnf-consulting.fr" class="fab-link">${bnfT('✉️ Email')}</a>
        </div>
    </div>
    </div>
    <div class="chatbot" id="chatbot">
        <button class="chatbot-trigger" id="chatbotTrigger" aria-label="Chat">
            <span class="chatbot-tooltip" id="chatbotTooltip">${bnfT('Poser une question')}</span>
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.2L4 17.2V4h16v12z"/></svg>
        </button>
        <div class="chatbot-panel" id="chatbotPanel">
            <div class="chatbot-header">
                <span>BNFConsulting</span>
                <button class="chatbot-close" id="chatbotClose">&#10005;</button>
            </div>
            <div class="chatbot-messages" id="chatbotMessages"></div>
        </div>
    </div>`;
    var wrap = document.createElement('div');
    wrap.innerHTML = html;
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);

    // FAB toggle (avec inline style forcé pour bypasser tout pb CSS spec/cache)
    var fabTrigger = document.getElementById('fabTrigger');
    var fabMenu = document.getElementById('fabMenu');
    var fabPanel = document.getElementById('fabPanel');
    function setFabOpen(open){
        if (!fabMenu || !fabPanel) return;
        if (open) {
            fabMenu.classList.add('open');
            fabPanel.style.opacity = '1';
            fabPanel.style.visibility = 'visible';
            fabPanel.style.transform = 'translateY(0) scale(1)';
            fabPanel.style.pointerEvents = 'auto';
        } else {
            fabMenu.classList.remove('open');
            fabPanel.style.opacity = '';
            fabPanel.style.visibility = '';
            fabPanel.style.transform = '';
            fabPanel.style.pointerEvents = '';
        }
    }
    if (fabTrigger && fabMenu) {
        fabTrigger.addEventListener('click', function(e){
            e.stopPropagation();
            e.preventDefault();
            setFabOpen(!fabMenu.classList.contains('open'));
        });
        document.addEventListener('click', function(e){
            if (!fabMenu.contains(e.target)) setFabOpen(false);
        });
    }

    // Chatbot toggle (idem inline force)
    var chatTrigger = document.getElementById('chatbotTrigger');
    var chatbot = document.getElementById('chatbot');
    var chatPanel = document.getElementById('chatbotPanel');
    var chatClose = document.getElementById('chatbotClose');
    function setChatOpen(open){
        if (!chatbot || !chatPanel) return;
        if (open) {
            chatbot.classList.add('open');
            chatPanel.style.opacity = '1';
            chatPanel.style.visibility = 'visible';
            chatPanel.style.transform = 'translateY(0) scale(1)';
            chatPanel.style.pointerEvents = 'auto';
        } else {
            chatbot.classList.remove('open');
            chatPanel.style.opacity = '';
            chatPanel.style.visibility = '';
            chatPanel.style.transform = '';
            chatPanel.style.pointerEvents = '';
        }
    }
    if (chatTrigger && chatbot) {
        chatTrigger.addEventListener('click', function(e){
            e.stopPropagation();
            e.preventDefault();
            setChatOpen(!chatbot.classList.contains('open'));
        });
        if (chatClose) chatClose.addEventListener('click', function(){ setChatOpen(false); });
    }

    // Back to top
    var btt = document.getElementById('backToTop');
    if (btt) {
        window.addEventListener('scroll', function(){ btt.classList.toggle('visible', window.scrollY > 400); }, { passive:true });
        btt.addEventListener('click', function(){ window.scrollTo({top:0, behavior:'smooth'}); });
    }
})();

/* ============================================
   Parcours "Secteurs" — hero video → section secteurs
   Intercepte le clic "Secteurs" dans la navbar
   ============================================ */
(function(){
    function doSecteurJourney(){
        // 1. instant top (montre la video hero)
        window.scrollTo({ top: 0, behavior: 'instant' });
        // 2. apres 2.5s, smooth scroll vers #secteurs
        setTimeout(function(){
            var target = document.getElementById('secteurs');
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 2500);
    }

    function alreadyPlayed(){ return sessionStorage.getItem('bnf_journey_done') === '1'; }
    function markPlayed(){ sessionStorage.setItem('bnf_journey_done', '1'); }
    function jumpToSecteurs(){
        var target = document.getElementById('secteurs');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Au chargement : si flag "demande journey" present, on l'execute (1 seule fois max par session)
    if (sessionStorage.getItem('bnf_journey_request') === '1' && document.getElementById('secteurs')) {
        sessionStorage.removeItem('bnf_journey_request');
        if (alreadyPlayed()) {
            setTimeout(jumpToSecteurs, 150);
        } else {
            markPlayed();
            setTimeout(doSecteurJourney, 150);
        }
    }

    // Intercepte tous les clics sur le lien "Secteurs" de la navbar (top-level)
    function bindSecteurClick(){
        document.querySelectorAll('.nav-dropdown-toggle').forEach(function(link){
            if (link.dataset.journeyBound) return;
            link.dataset.journeyBound = '1';
            link.addEventListener('click', function(e){
                e.preventDefault();
                e.stopPropagation();
                var onHome = window.location.pathname === '/' || window.location.pathname === '/index.html';
                if (onHome) {
                    if (alreadyPlayed()) {
                        jumpToSecteurs();
                    } else {
                        markPlayed();
                        doSecteurJourney();
                    }
                } else {
                    sessionStorage.setItem('bnf_journey_request', '1');
                    window.location.href = '/';
                }
            });
        });
    }
    bindSecteurClick();
    // Re-bind si du contenu est ajoute dynamiquement (au cas ou)
    var moBind = new MutationObserver(bindSecteurClick);
    moBind.observe(document.body, { childList: true, subtree: true });
})();

/* ============================================
   Auto-revelation des articles programmes (data-publish-date)
   Le 1er du mois 00:00 heure du visiteur, les elements caches apparaissent automatiquement.
   ============================================ */
(function(){
    function checkScheduledArticles(){
        var now = new Date();
        document.querySelectorAll('[data-publish-date]').forEach(function(el){
            var publishStr = el.getAttribute('data-publish-date');
            if (!publishStr) return;
            var publishDate = new Date(publishStr + 'T00:00:00');
            if (now >= publishDate) {
                el.style.display = '';
                // une fois publie, on retire le badge "Nouveau" de l'article precedent
                // convention : data-publish-date="2026-07-01" => on retire data-nouveau-badge="juin2026"
                var month = publishDate.getMonth();   // 0=jan, 6=juillet
                var prevMonthNames = ['decembre','janvier','fevrier','mars','avril','mai','juin','juillet','aout','septembre','octobre','novembre'];
                var prevYear = publishDate.getFullYear() - (month === 0 ? 1 : 0);
                var prevSlug = prevMonthNames[month] + prevYear;
                document.querySelectorAll('[data-nouveau-badge="' + prevSlug + '"]').forEach(function(b){ b.remove(); });
            }
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', checkScheduledArticles);
    } else {
        checkScheduledArticles();
    }
})();
