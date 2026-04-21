const PET_DATABASE = [
    { id: 1, name: "Whisper", species: "Feline Phantasm", temperament: "Aloof", glow: "Ethereal Blue", quirk: "Knocks over vases from the astral plane." },
    { id: 2, name: "Barnaby", species: "Spectral Hound", temperament: "Loyal", glow: "Pale Amber", quirk: "Howls at mirrors during the full moon." },
    { id: 3, name: "Mist", species: "Vaporous Rabbit", temperament: "Skittish", glow: "Soft Violet", quirk: "Leaves frosty paw prints on the ceiling." },
    { id: 4, name: "Echo", species: "Shadow Parrot", temperament: "Mischievous", glow: "Emerald Mist", quirk: "Repeats conversations held 50 years ago." },
    { id: 5, name: "Cinder", species: "Ember Fox", temperament: "Playful", glow: "Crimson Haze", quirk: "Warm to the touch, despite having no pulse." }
];

document.addEventListener('DOMContentLoaded', () => {
    const petGrid = document.getElementById('pet-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const adoptionModal = document.getElementById('adoption-modal');
    const ectoplasmTrail = document.createElement('div');
    
    ectoplasmTrail.id = 'ectoplasm-trail';
    document.body.appendChild(ectoplasmTrail);

    initPetGrid(PET_DATABASE);
    initEtherealEffects();
    initFilters();
    checkExistingAdoptions();
});

function initPetGrid(pets) {
    const grid = document.getElementById('pet-grid');
    if (!grid) return;

    grid.innerHTML = '';
    pets.forEach(pet => {
        const card = document.createElement('div');
        card.className = 'spectral-card';
        card.setAttribute('data-id', pet.id);
        card.style.setProperty('--glow-color', getGlowHex(pet.glow));

        card.innerHTML = `
            <div class="spirit-visual" style="box-shadow: 0 0 20px ${getGlowHex(pet.glow)}"></div>
            <h3>${pet.name}</h3>
            <p class="species">${pet.species}</p>
            <div class="stats">
                <span><strong>Temperament:</strong> ${pet.temperament}</span>
                <span><strong>Aura:</strong> ${pet.glow}</span>
            </div>
            <p class="quirk"><em>"${pet.quirk}"</em></p>
            <button class="summon-btn" onclick="communeWithSpirit(${pet.id})">Commune</button>
        `;
        grid.appendChild(card);
    });
}

function initFilters() {
    const container = document.querySelector('.filter-container');
    if (!container) return;

    container.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            const filter = e.target.dataset.filter;
            const filtered = filter === 'all' 
                ? PET_DATABASE 
                : PET_DATABASE.filter(p => p.species.toLowerCase().includes(filter));
            
            initPetGrid(filtered);
            
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
        }
    });
}

function initEtherealEffects() {
    const trail = document.getElementById('ectoplasm-trail');
    
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        
        trail.style.left = `${x}px`;
        trail.style.top = `${y}px`;
        
        createParticle(x, y);
    });

    // Haunting interaction: Shift UI elements away from cursor slightly
    document.querySelectorAll('.spectral-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.transform = `perspective(1000px) rotateX(${(y - rect.height/2) / 10}deg) rotateY(${-(x - rect.width/2) / 10}deg) translateZ(10px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}

function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'spirit-particle';
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    
    const size = Math.random() * 8 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        particle.style.opacity = '0';
        particle.style.transform = `translate(${(Math.random() - 0.5) * 50}px, ${(Math.random() - 0.5) * 50}px)`;
        setTimeout(() => particle.remove(), 1000);
    }, 10);
}

function communeWithSpirit(id) {
    const pet = PET_DATABASE.find(p => p.id === id);
    const overlay = document.getElementById('ritual-overlay');
    const ritualText = document.getElementById('ritual-text');
    
    if (!overlay) return;

    overlay.style.display = 'flex';
    ritualText.innerHTML = `Attempting to bind with ${pet.name}...<br><span class="latin">Anima vestra coniungitur.</span>`;

    setTimeout(() => {
        ritualText.innerText = `${pet.name} has accepted your resonance.`;
        setTimeout(() => {
            completeAdoption(pet);
            overlay.style.display = 'none';
        }, 2000);
    }, 2500);
}

function completeAdoption(pet) {
    const adoptions = JSON.parse(localStorage.getItem('spectral_adoptions') || '[]');
    if (!adoptions.some(a => a.id === pet.id)) {
        adoptions.push({ ...pet, adoptedAt: new Date().toISOString() });
        localStorage.setItem('spectral_adoptions', JSON.stringify(adoptions));
    }
    
    alert(`${pet.name} has faded into your home. Watch for cold spots.`);
    checkExistingAdoptions();
}

function checkExistingAdoptions() {
    const adoptions = JSON.parse(localStorage.getItem('spectral_adoptions') || '[]');
    const statusContainer = document.getElementById('adoption-status');
    
    if (statusContainer && adoptions.length > 0) {
        statusContainer.innerHTML = `Your Sanctuary currently hosts ${adoptions.length} spirits.`;
        
        adoptions.forEach(pet => {
            const card = document.querySelector(`.spectral-card[data-id="${pet.id}"]`);
            if (card) {
                card.classList.add('adopted');
                const btn = card.querySelector('.summon-btn');
                if (btn) {
                    btn.disabled = true;
                    btn.innerText = "Bound";
                }
            }
        });
    }
}

function getGlowHex(glowName) {
    const colors = {
        'Ethereal Blue': '#a0d8ef77',
        'Pale Amber': '#f9d06a77',
        'Soft Violet': '#c3a6ff77',
        'Emerald Mist': '#50c87877',
        'Crimson Haze': '#ff4d4d77'
    };
    return colors[glowName] || '#ffffff22';
}

// Add CSS injection for the interactive elements
const style = document.createElement('style');
style.textContent = `
    #ectoplasm-trail {
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, rgba(150,255,255,0.4) 0%, rgba(255,255,255,0) 70%);
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        transition: width 0.3s, height 0.3s;
    }
    .spirit-particle {
        position: fixed;
        background: rgba(200, 255, 255, 0.3);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9998;
        transition: all 1s ease-out;
    }
    .spectral-card.adopted {
        filter: grayscale(0.5);
        opacity: 0.8;
        border: 1px solid rgba(255,255,255,0.1);
    }
    .latin {
        font-family: 'Crimson Text', serif;
        font-style: italic;
        opacity: 0.6;
        font-size: 0.9em;
    }
`;
document.head.appendChild(style);