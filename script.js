function openHome(){
    window.location.href ="index.html";
}

function openPASARI(){
    window.location.href ="PASARI.html";
}

function openCOLECTARE(){
    window.location.href ="COLECTARE.html";
}
function openLECTURI(){
    window.location.href ="LECTURI.html";
}

function openGradina(){
    window.location.href ="Gradina.html";
}

function openRECICLATE(){
    window.location.href ="RECICLATE.html";
}

function openECOTECH(){
    window.location.href ="ECOTECH.html";
}

// I18n translations
const translations = {
    ro: {
        "menu.home": "HOME",
        "menu.pasari": "PĂSARI FERICITE",
        "menu.colectare": "COLECTARE SELECTIVĂ",
        "menu.lecturi": "LECTURI INSPIRATE",
        "menu.gradina": "GRĂDINA BUCURIEI",
        "menu.reciclate": "RECICLATE SI ÎNAPOI LA LUME DATE",
        "menu.ecotech": "ECOTECH",
        "title.site": "FII ECO",
        "citat.line": "🌿 Activitatile fac parte din proiectul \"Caravana colectarii selective\"♻️",
        "walle.title": "WALLE",
        "walle.text": "Mic, curajos și gata de acțiune, roboțelul nostru eco este aici să salveze planeta! Cu un zâmbet digital și o inimă verde, adună deșeuri, îngrijește natura și ne învață cum să protejăm Pământul, pas cu pas. Ca un mic Wall-E modern, e mereu pregătit să facă lumea un loc mai curat și mai fericit!",
        "despre.title": "Bun venit la „Spiru verde”",
        "despre.text": "Proiectul “FII ECO” iși propune să dezvolte competențe și abilități precum găndirea critică, creativitatea, să încurajeze voluntariatul în rândul tinerilor pentru promovarea sustenabilității șn plan social, economic si de mediu din comunitatile ăn care traiesc.",
        "info.title": "Dezvoltatori proiect:",
        "info.coord": "Coordonator:",
        "info.gradina": "Gradina bucuriei:",
        "info.pasari": "Pasari fericite:",
        "info.lecturi": "Lecturi inspirate:",
        "info.colectare": "Colectare selectiva:",
        "info.reciclate": "Reciclate si inapoi la lume date:",
        "galerie.title": "Imagini proiect",
        "footer.text": "&copy; 2025 Fii Eco. Toate drepturile rezervate.",
        "colectare.title": "Colectare selectivă",
        "colectare.scop.title": "Scop",
        "colectare.scop.text": "🏴Scopul infiintatii aceste zone este sa familiarizeze elevii cu separarea corecta a deseurilor pentru a creste rata de reciclare in liceu, minimizand astfel impactul asupra mediului.",
        "colectare.etape.title": "Etape  de implemenatre :",
        "colectare.etape.1": "✏️Personalizarea recipientelor",
        "colectare.etape.2": "✂️Amenajarea zonei de reciclare, la intrarea in liceu a elevilor",
        "colectare.etape.3": "🤝Implicarea elevilor in activitati de voluntariat eco ",
        "colectare.etape.4": "🏫Campanie de constientizare :<strong>Activitatea concurs de desene cu mesajul caravana reciclarii creative</strong> ",
        "colectare.beneficii.title": "Beneficii Estimate",
        "colectare.beneficii.aspect": "Aspect",
        "colectare.beneficii.impact": "Impact",
        "colectare.beneficii.med": "Mediu",
        "colectare.beneficii.med.impact": "Reducere cu 30% a deșeurilor nereciclate",
        "colectare.beneficii.edu": "Educație",
        "colectare.beneficii.edu.impact": "80% dintre elevi vor ști să separe corect deșeurile după 3 luni",
        "colectare.beneficii.fin": "Financiar",
        "colectare.beneficii.fin.impact": "Posibilitate de fonduri din vânzarea materialelor reciclabile",
        "contact.title": "Contactează-ne",
        "contact.form.title": "Ne-ar plăcea să auzim părerea ta!",
        "contact.form.text": "Ai întrebări sau sugestii? Completează formularul de mai jos sau contactează-ne folosind datele de contact din secțiunea finală.",
        "contact.form.name": "Numele tău:",
        "contact.form.name.placeholder": "Numele tău",
        "contact.form.email": "Adresa ta de email:",
        "contact.form.email.placeholder": "Adresa ta de email",
        "contact.form.message": "Mesajul tău:",
        "contact.form.message.placeholder": "Mesajul tău",
        "contact.form.submit": "Trimite Mesajul",
        "contact.info.title": "Informații de Contact",
        "contact.info.text": "Poți să ne contactezi prin oricare dintre următoarele metode:",
        "contact.info.email": "Email:",
        "contact.info.phone": "Telefon:",
        "contact.info.instagram": "Instagram:",
        "contact.info.facebook": "Facebook:",
        "contact.footer": "&copy; 2025 Pasiune pentru Franța. Toate drepturile rezervate.",
        "ecotech.title": "EcoTech",
        "ecotech.3d.title": "ECO 3D, Reciclare & Inovare",
        "ecotech.3d.text": "În era digitală, abilitățile precum gândirea critică, creativitatea și rezolvarea de probleme sunt cruciale, oferind tinerilor agilitatea și abilitatea de adaptare la probleme noi, dându-i uneltele necesare pentru a găsi soluții diverse.",
        "ecotech.beneficii.title": "Beneficii EcoTech",
        "ecotech.beneficii.med": "Mediu",
        "ecotech.beneficii.edu": "Educațional",
        "ecotech.beneficii.social": "Social",
        "ecotech.beneficii.med.text": "✓ 1kg plastic reciclat = ~50 brelocuri<br>✓ Reducere CO2 vs. plastic nou<br>✓ Promovare economie circulară",
        "ecotech.beneficii.edu.text": "✓ Învățare CAD & prototyping<br>✓ STEM skills (inginerie, ecologie)",
        "ecotech.beneficii.social.text": "✓ Implicare comunității",
        "gradina.title": "Grădina minunată",
        "gradina.eco.title": "Soluții ECO pentru Spații de Socializare:",
        "gradina.eco.colturi": "<strong>⭐„Colțuri Verzi”</strong> cu mobilier din materiale reciclate: bănci din mobilier reciclat, perne din textile refolosite.",
        "gradina.eco.pereți": "<strong>⭐„Pereți vii”</strong>cu plante– Purifică aerul și creează un ambient plăcut.",
        "gradina.beneficii.title": "Beneficii:",
        "gradina.beneficii.social": "<strong> Sociale:</strong>",
        "gradina.beneficii.social.1": "✅Creșterea coeziunii între elevi",
        "gradina.beneficii.social.2": "✅Mai puțin bullying (spații deschise)",
        "gradina.beneficii.edu": "<strong> Educationale :</strong>",
        "gradina.beneficii.edu.1": "✅Îmbunătățirea concentrării",
        "gradina.beneficii.edu.2": "✅Învățare non-formală în aer liber",
        "gradina.beneficii.eco": "<strong> Ecologice:</strong>",
        "gradina.beneficii.eco.1": "✅Reducerea deșeurilor prin reciclare",
        "gradina.beneficii.eco.2": "✅Creșterea biodiversității (plante/păsări)",
        "gradina.before": "Before",
        "gradina.after": "AFTER",
        "lecturi.title": "Lecturi inspirate",
        "lecturi.intro.title": "Ce este coltul verde?",
        "lecturi.intro.text": "Colțul de Lectură ECO” demonstrează că resursele aparent inutile pot deveni spații de inspirație. Prin colaborare și imaginație, elevii au creat un loc unde educația și sustenabilitatea merg mână în mână.",
        "lecturi.obj.title": "Obiective",
        "lecturi.obj.1": "👉Reducerea deșeurilor prin upcycling (cutii, textile, lemn).",
        "lecturi.obj.2": "👉Crearea unui spațiu util din resurse existente.",
        "lecturi.obj.3": "👉Promovarea lecturii și a creativității în rândul elevilor.",
        "lecturi.obj.4": "👉Conștientizarea importanței reciclării prin activități practice.",
        "lecturi.obj.5": "👉Implicarea elevilor în proiecte comunitare.",
        "lecturi.obj.6": "👉Îmbunătățirea atmosferei școlii printr-un loc relaxant și util.",
        "lecturi.beneficii.title": "Beneficiile proiectului:",
        "lecturi.beneficii.1": "📚Un spațiu liniștit pentru studiu și relaxare.",
        "lecturi.beneficii.2": "👩‍💻Dezvoltarea abilităților practice (Learning by doing, lucru în echipă).",
        "lecturi.beneficii.3": "♻️Reducerea deșeurilor prin reutilizare creativă.",
        "lecturi.beneficii.4": "🏫Promovarea economiei circulare în școală.",
        "lecturi.beneficii.5": "💸Valorificarea unui colț neutilizat.",
        "lecturi.beneficii.6": "🌸Imagine modernă și eco-friendly.",
        "parere.title": "Experiența mea cu Breaking Barriers",
        "parere.exp.title": "O experiență extraordinară! 🚀",
        "parere.exp.1": "Am avut ocazia să particip la cursurile <strong>Breaking Barriers</strong>, și pot spune că a fost o experiență extrem de valoroasă și captivantă. De la început până la final, am învățat lucruri noi, am interacționat cu oameni pasionați și am descoperit metode moderne de învățare care mi-au deschis noi perspective.",
        "parere.exp.2": "Ceea ce mi-a plăcut cel mai mult a fost <strong>modul interactiv</strong> în care s-au desfășurat lecțiile. Nu a fost un simplu curs teoretic, ci o combinație de practică, discuții și activități care m-au ajutat să înțeleg mai bine conceptele prezentate.",
        "parere.exp.3": "Recomand acest curs oricui vrea să își depășească limitele și să învețe într-un mod <strong>modern, eficient și distractiv!</strong> 🎯📚",
        "parere.rec.title": "De ce recomand Breaking Barriers?",
        "parere.rec.1": "🧠 Metode de învățare inovatoare",
        "parere.rec.2": "💡 Informații utile și aplicabile",
        "parere.rec.3": "👥 Interacțiune cu oameni faini",
        "parere.rec.4": "🚀 Oportunități de dezvoltare personală",
        "parere.rec.5": "Dacă ai ocazia să participi la un astfel de curs, nu sta pe gânduri! Merită din plin! ⭐⭐⭐⭐⭐",
        "parere.footer": "&copy; 2025 Experiența mea - Breaking Barriers. Toate drepturile rezervate.",
        "pasari.title": "Păsări fericite",
        "pasari.casutetitle": "CĂSUȚE PENTRU PĂSĂRI DIN MATERIALE RECICLABILE",
        "pasari.casutetext": "Construirea de căsuțe pentru păsări din materiale reciclate a fost o modalitate practică de a: proteja biodiversitatea (oferind adăpost păsărilor locale), reduce deșeurile (reutilizând lemn, cutii, plastic) și a educa elevii despre echilibrul natural.",
        "pasari.etape.title": "⚔️ <strong>Etape:</strong>",
        "pasari.etape.1": "<strong>•Cercetare</strong> despre păsările locale și nevoile lor (ex.: diametrul găurii de intrare)",
        "pasari.etape.2": "<strong>•Colectare</strong> materiale (angajarea elevilor să aducă materiale reciclabile)",
        "pasari.etape.3": "<strong>•Workshop 1:</strong> Tăierea și asamblarea lemnului",
        "pasari.etape.4": "<strong>•Workshop 2: </strong>Decorarea căsuțelor (vopsea eco, mesaje inspirate)",
        "pasari.etape.5": "<strong>•Adoptă o căsuță </strong>– Elevii monitorizează ocuparea lor",
        "pasari.etape.6": "<strong>•Concurs</strong> – Cea mai creativă căsuță",
        "pasari.etape.7": "<strong>•10+ căsuțe montate = adăpost pentru 50+ păsări/an</strong>",
        "pasari.beneficii.title": "Beneficii",
        "pasari.beneficii.med": "<strong> Pentru mediu :</strong>",
        "pasari.beneficii.med.1": "✅Sprijinirea polenizatorilor",
        "pasari.beneficii.med.2": "✅Reducerea deseurilor",
        "pasari.beneficii.elevi": "<strong> Pentru elevi :</strong>",
        "pasari.beneficii.elevi.1": "✅Învățare practică despre reciclare",
        "pasari.beneficii.elevi.2": "✅Dezvoltarea abilităților manuale",
        "reciclate.title": "Reciclate si înapoi la lume date",
        "reciclate.obj.title": "Obiective",
        "reciclate.obj.text": "La aceasta activitate, elevii au combinat moda, arta decorativă și responsabilitatea ambientală prin transformarea materialelor reciclate în ținute eco, au explorat moduri creative de a reduce deșeurile și au promovat un stil de viață sustenabil.",
        "reciclate.beneficii.title": "Beneficii",
        "reciclate.beneficii.text": "<strong>„ECO-Moda”</strong> demonstrează că fashion-ul și arta pot fi <strong> waste</strong>! Prin acest proiect,<strong> elevii devin ambasadori</strong> ai sustenabilității într-un mod creativ și practic."
    },
    en: {
        "menu.home": "HOME",
        "menu.pasari": "HAPPY BIRDS",
        "menu.colectare": "SELECTIVE COLLECTION",
        "menu.lecturi": "INSPIRED READINGS",
        "menu.gradina": "GARDEN OF JOY",
        "menu.reciclate": "RECYCLED AND BACK TO THE WORLD",
        "menu.ecotech": "ECOTECH",
        "title.site": "BE ECO",
        "citat.line": "🌿 The activities are part of the project \"Selective Collection Caravan\"♻️",
        "walle.title": "WALLE",
        "walle.text": "Small, brave and ready for action, our eco-robot is here to save the planet! With a digital smile and a green heart, it collects waste, cares for nature and teaches us how to protect Earth, step by step. Like a little modern Wall-E, it's always ready to make the world a cleaner, happier place!",
        "despre.title": "Welcome to 'Green Spiru'",
        "despre.text": "The \"FII ECO\" project aims to develop skills such as critical thinking and creativity, and to encourage youth volunteering to promote sustainability at social, economic and environmental levels in their communities.",
        "info.title": "Project developers:",
        "info.coord": "Coordinator:",
        "info.gradina": "Garden of Joy:",
        "info.pasari": "Happy Birds:",
        "info.lecturi": "Inspired Readings:",
        "info.colectare": "Selective Collection:",
        "info.reciclate": "Recycled and back to the world:",
        "galerie.title": "Project images",
        "footer.text": "&copy; 2025 Fii Eco. All rights reserved.",
        "colectare.title": "Selective Collection",
        "colectare.scop.title": "Purpose",
        "colectare.scop.text": "🏴The purpose of this area is to familiarize students with correct waste separation to increase the recycling rate in the school, thus minimizing environmental impact.",
        "colectare.etape.title": "Implementation steps:",
        "colectare.etape.1": "✏️Personalizing the containers",
        "colectare.etape.2": "✂️Setting up the recycling area at the school entrance",
        "colectare.etape.3": "🤝Involving students in eco-volunteering activities",
        "colectare.etape.4": "🏫Awareness campaign: <strong>Drawing contest activity with the message 'Creative Recycling Caravan'</strong>",
        "colectare.beneficii.title": "Estimated Benefits",
        "colectare.beneficii.aspect": "Aspect",
        "colectare.beneficii.impact": "Impact",
        "colectare.beneficii.med": "Environment",
        "colectare.beneficii.med.impact": "30% reduction in non-recycled waste",
        "colectare.beneficii.edu": "Education",
        "colectare.beneficii.edu.impact": "80% of students will know how to separate waste correctly after 3 months",
        "colectare.beneficii.fin": "Financial",
        "colectare.beneficii.fin.impact": "Possibility of funds from selling recyclable materials",
        "contact.title": "Contact Us",
        "contact.form.title": "We'd love to hear from you!",
        "contact.form.text": "Do you have questions or suggestions? Fill out the form below or contact us using the details in the final section.",
        "contact.form.name": "Your Name:",
        "contact.form.name.placeholder": "Your Name",
        "contact.form.email": "Your Email Address:",
        "contact.form.email.placeholder": "Your Email Address",
        "contact.form.message": "Your Message:",
        "contact.form.message.placeholder": "Your Message",
        "contact.form.submit": "Send Message",
        "contact.info.title": "Contact Information",
        "contact.info.text": "You can contact us by any of the following methods:",
        "contact.info.email": "Email:",
        "contact.info.phone": "Phone:",
        "contact.info.instagram": "Instagram:",
        "contact.info.facebook": "Facebook:",
        "contact.footer": "&copy; 2025 Passion for France. All rights reserved.",
        "ecotech.title": "EcoTech",
        "ecotech.3d.title": "ECO 3D, Recycling & Innovation",
        "ecotech.3d.text": "In the digital age, skills such as critical thinking, creativity and problem solving are crucial, giving young people agility and adaptability to new problems, and the tools needed to find diverse solutions.",
        "ecotech.beneficii.title": "EcoTech Benefits",
        "ecotech.beneficii.med": "Environment",
        "ecotech.beneficii.edu": "Educational",
        "ecotech.beneficii.social": "Social",
        "ecotech.beneficii.med.text": "✓ 1kg recycled plastic = ~50 keychains<br>✓ CO2 reduction vs. new plastic<br>✓ Promoting circular economy",
        "ecotech.beneficii.edu.text": "✓ Learning CAD & prototyping<br>✓ STEM skills (engineering, ecology)",
        "ecotech.beneficii.social.text": "✓ Community involvement",
        "gradina.title": "Wonderful Garden",
        "gradina.eco.title": "ECO Solutions for Social Spaces:",
        "gradina.eco.colturi": "<strong>⭐'Green Corners'</strong> with furniture made from recycled materials: benches from recycled furniture, cushions from reused textiles.",
        "gradina.eco.pereți": "<strong>⭐'Living Walls'</strong> with plants – Purify the air and create a pleasant atmosphere.",
        "gradina.beneficii.title": "Benefits:",
        "gradina.beneficii.social": "<strong> Social:</strong>",
        "gradina.beneficii.social.1": "✅Increasing cohesion among students",
        "gradina.beneficii.social.2": "✅Less bullying (open spaces)",
        "gradina.beneficii.edu": "<strong> Educational:</strong>",
        "gradina.beneficii.edu.1": "✅Improved concentration",
        "gradina.beneficii.edu.2": "✅Non-formal outdoor learning",
        "gradina.beneficii.eco": "<strong> Ecological:</strong>",
        "gradina.beneficii.eco.1": "✅Reducing waste through recycling",
        "gradina.beneficii.eco.2": "✅Increasing biodiversity (plants/birds)",
        "gradina.before": "Before",
        "gradina.after": "AFTER",
        "lecturi.title": "Inspired Readings",
        "lecturi.intro.title": "What is the green corner?",
        "lecturi.intro.text": "The ECO Reading Corner shows that seemingly useless resources can become spaces of inspiration. Through collaboration and imagination, students have created a place where education and sustainability go hand in hand.",
        "lecturi.obj.title": "Objectives",
        "lecturi.obj.1": "👉Reducing waste through upcycling (boxes, textiles, wood).",
        "lecturi.obj.2": "👉Creating a useful space from existing resources.",
        "lecturi.obj.3": "👉Promoting reading and creativity among students.",
        "lecturi.obj.4": "👉Raising awareness of the importance of recycling through practical activities.",
        "lecturi.obj.5": "👉Involving students in community projects.",
        "lecturi.obj.6": "👉Improving the school's atmosphere through a relaxing and useful place.",
        "lecturi.beneficii.title": "Project benefits:",
        "lecturi.beneficii.1": "📚A quiet space for study and relaxation.",
        "lecturi.beneficii.2": "👩‍💻Development of practical skills (Learning by doing, teamwork).",
        "lecturi.beneficii.3": "♻️Reducing waste through creative reuse.",
        "lecturi.beneficii.4": "🏫Promoting the circular economy in school.",
        "lecturi.beneficii.5": "💸Making use of an unused corner.",
        "lecturi.beneficii.6": "🌸Modern and eco-friendly image.",
        "parere.title": "My Experience with Breaking Barriers",
        "parere.exp.title": "An extraordinary experience! 🚀",
        "parere.exp.1": "I had the opportunity to attend <strong>Breaking Barriers</strong> courses, and I can say it was an extremely valuable and captivating experience. From start to finish, I learned new things, interacted with passionate people, and discovered modern learning methods that opened new perspectives for me.",
        "parere.exp.2": "What I liked most was the <strong>interactive way</strong> the lessons were conducted. It was not just a theoretical course, but a combination of practice, discussions, and activities that helped me better understand the concepts presented.",
        "parere.exp.3": "I recommend this course to anyone who wants to push their limits and learn in a <strong>modern, efficient, and fun</strong> way! 🎯📚",
        "parere.rec.title": "Why do I recommend Breaking Barriers?",
        "parere.rec.1": "🧠 Innovative learning methods",
        "parere.rec.2": "💡 Useful and applicable information",
        "parere.rec.3": "👥 Interaction with great people",
        "parere.rec.4": "🚀 Personal development opportunities",
        "parere.rec.5": "If you have the chance to attend such a course, don't hesitate! It's totally worth it! ⭐⭐⭐⭐⭐",
        "parere.footer": "&copy; 2025 My Experience - Breaking Barriers. All rights reserved.",
        "pasari.title": "Happy Birds",
        "pasari.casutetitle": "BIRD HOUSES FROM RECYCLED MATERIALS",
        "pasari.casutetext": "Building bird houses from recycled materials was a practical way to: protect biodiversity (providing shelter for local birds), reduce waste (reusing wood, boxes, plastic), and educate students about natural balance.",
        "pasari.etape.title": "⚔️ <strong>Steps:</strong>",
        "pasari.etape.1": "<strong>•Research</strong> about local birds and their needs (e.g.: entrance hole diameter)",
        "pasari.etape.2": "<strong>•Collecting</strong> materials (students bring recyclable materials)",
        "pasari.etape.3": "<strong>•Workshop 1:</strong> Cutting and assembling wood",
        "pasari.etape.4": "<strong>•Workshop 2: </strong>Decorating the houses (eco paint, inspiring messages)",
        "pasari.etape.5": "<strong>•Adopt a house </strong>– Students monitor their occupancy",
        "pasari.etape.6": "<strong>•Contest</strong> – The most creative house",
        "pasari.etape.7": "<strong>•10+ houses installed = shelter for 50+ birds/year</strong>",
        "pasari.beneficii.title": "Benefits",
        "pasari.beneficii.med": "<strong> For environment:</strong>",
        "pasari.beneficii.med.1": "✅Supporting pollinators",
        "pasari.beneficii.med.2": "✅Reducing waste",
        "pasari.beneficii.elevi": "<strong> For students:</strong>",
        "pasari.beneficii.elevi.1": "✅Practical learning about recycling",
        "pasari.beneficii.elevi.2": "✅Development of manual skills",
        "reciclate.title": "Recycled and Back to the World",
        "reciclate.obj.title": "Objectives",
        "reciclate.obj.text": "In this activity, students combined fashion, decorative art, and environmental responsibility by transforming recycled materials into eco outfits, explored creative ways to reduce waste, and promoted a sustainable lifestyle.",
        "reciclate.beneficii.title": "Benefits",
        "reciclate.beneficii.text": "<strong>‘ECO-Fashion’</strong> shows that fashion and art can be <strong>waste</strong>! Through this project, <strong>students become ambassadors</strong> of sustainability in a creative and practical way."
    }
};

function applyTranslations(lang) {
    const els = document.querySelectorAll('[data-i18n]');
    els.forEach(el => {
        const key = el.getAttribute('data-i18n');
        const text = (translations[lang] && translations[lang][key]) ? translations[lang][key] : null;
        if (text !== null) {
            if (el.tagName.toLowerCase() === 'input' || el.tagName.toLowerCase() === 'textarea') {
                el.placeholder = text;
            } else {
                el.innerHTML = text;
            }
        }
    });
}

function setLanguage(lang) {
    localStorage.setItem('site_lang', lang);
    applyTranslations(lang);
}

function initLanguage() {
    const saved = localStorage.getItem('site_lang') || 'ro';
    applyTranslations(saved);
    const btnRo = document.getElementById('lang-ro');
    const btnEn = document.getElementById('lang-en');
    if (btnRo) btnRo.addEventListener('click', () => setLanguage('ro'));
    if (btnEn) btnEn.addEventListener('click', () => setLanguage('en'));
}

document.addEventListener('DOMContentLoaded', initLanguage);

document.addEventListener("DOMContentLoaded", function () {
    const fadeElements = document.querySelectorAll(".fade-in");

    function checkScroll() {
        fadeElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                el.classList.add("show");
            }
        });
    }

    window.addEventListener("scroll", checkScroll);
    checkScroll();
});

function opengalerie() {
    window.location.href = "galerie.html";
}
