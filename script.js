// Portfolio Data
const portfolioData = {
    science: [
        {
            title: "Cellular Mitosis",
            description: "Detailed illustration of the stages of cell division, from prophase through telophase. Shows chromosome condensation, spindle fiber formation, and cytokinesis.",
            image: "images/science/piece-1.jpg"
        },
        {
            title: "DNA Double Helix",
            description: "Three-dimensional visualization of DNA structure showing the characteristic double helix, base pairs, and sugar-phosphate backbone.",
            image: "images/science/piece-2.jpg"
        },
        {
            title: "Neural Synapse",
            description: "Detailed cross-section of a neural synapse showing neurotransmitter release, synaptic vesicles, and receptor binding.",
            image: "images/science/piece-3.jpg"
        },
        {
            title: "Protein Folding",
            description: "Visualization of protein tertiary structure showing alpha helices, beta sheets, and the complex 3D folding patterns.",
            image: "images/science/piece-4.jpg"
        },
        {
            title: "Immune Response",
            description: "Comprehensive illustration of T-cell and antibody interactions during immune response activation.",
            image: "images/science/piece-5.jpg"
        },
        {
            title: "Blood Cell Types",
            description: "Detailed anatomical comparison of red blood cells, white blood cells, and platelets with their unique morphologies.",
            image: "images/science/piece-6.jpg"
        },
        {
            title: "Virus Structure",
            description: "Detailed cross-section of viral particle structure showing capsid, envelope proteins, and genetic material.",
            image: "images/science/piece-7.jpg"
        },
        {
            title: "Heart Anatomy",
            description: "Comprehensive illustration of cardiac anatomy showing chambers, valves, and major blood vessels.",
            image: "images/science/piece-8.jpg"
        },
        {
            title: "Lung Alveoli",
            description: "Detailed visualization of pulmonary alveoli showing gas exchange mechanism and capillary networks.",
            image: "images/science/piece-9.jpg"
        },
        {
            title: "Molecular Biology",
            description: "Complex illustration of cellular processes including transcription, translation, and protein synthesis.",
            image: "images/science/piece-10.jpg"
        }
    ],
    art: [
        {
            title: "Chromatic Waves",
            description: "Abstract visualization of light waves and color theory through flowing, dynamic forms.",
            image: "images/art/piece-1.jpg"
        },
        {
            title: "Geometric Harmony",
            description: "Exploration of mathematical patterns and sacred geometry through artistic interpretation.",
            image: "images/art/piece-2.jpg"
        },
        {
            title: "Organic Patterns",
            description: "Nature-inspired digital art celebrating fractals, spirals, and natural symmetries found in nature.",
            image: "images/art/piece-3.jpg"
        },
        {
            title: "Digital Landscape",
            description: "Surreal digital landscape combining traditional landscape elements with contemporary digital art techniques.",
            image: "images/art/piece-4.jpg"
        },
        {
            title: "Color Study",
            description: "Exploration of color relationships, contrast, and harmony through abstract composition.",
            image: "images/art/piece-5.jpg"
        },
        {
            title: "Ethereal Forms",
            description: "Experimental piece exploring transparency, layering, and the interplay of light and shadow.",
            image: "images/art/piece-6.jpg"
        },
        {
            title: "Kinetic Motion",
            description: "Dynamic visualization of movement and energy captured in still form.",
            image: "images/art/piece-7.jpg"
        },
        {
            title: "Texture Exploration",
            description: "Deep dive into surface textures, materials, and tactile qualities in digital medium.",
            image: "images/art/piece-8.jpg"
        },
        {
            title: "Dimensional Space",
            description: "3D exploration of perspective, depth, and spatial relationships in digital environment.",
            image: "images/art/piece-9.jpg"
        },
        {
            title: "Artistic Vision",
            description: "Personal artistic expression combining multiple techniques and conceptual themes.",
            image: "images/art/piece-10.jpg"
        }
    ]
};

// Initialize Gallery
function initializeGallery() {
    const scienceGallery = document.getElementById('scienceGallery');
    const artGallery = document.getElementById('artGallery');

    portfolioData.science.forEach(piece => {
        scienceGallery.appendChild(createGalleryItem(piece));
    });

    portfolioData.art.forEach(piece => {
        artGallery.appendChild(createGalleryItem(piece));
    });
}

// Create Gallery Item
function createGalleryItem(piece) {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.innerHTML = `
        <img src="${piece.image}" alt="${piece.title}" class="gallery-item-image">
        <div class="gallery-item-info">
            <h3 class="gallery-item-title">${piece.title}</h3>
            <p class="gallery-item-category">Click to view details</p>
        </div>
    `;
    
    item.addEventListener('click', () => openModal(piece));
    return item;
}

// Modal Functions
const modal = document.getElementById('modal');
const modalClose = document.querySelector('.modal-close');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');

function openModal(piece) {
    modalImage.src = piece.image;
    modalTitle.textContent = piece.title;
    modalDescription.textContent = piece.description;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeGallery);