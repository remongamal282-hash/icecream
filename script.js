const slides = [
    {
        id: 0,
        bgColor: '#CD898B',
        circleColor: '#C74248',
        mainImage: 'assets/images/melting-strawberry-ice-cream.png',
        title: "soft ,creamy \nunforgettable",
        description: "indulge in the creamy dremy delight of softy bliss\nwhere every swirl is atste of happiness! Our soft-\nserve ice creams are made with the finest ingredients,\nblending rich flavors and smooth textures for \na melt-in-your-mouth experience.",
        floatingImages: [
            'assets/images/pistachio-ice-cream-cone.png', 
            'assets/images/chocolate-ice-cream-cone.png', 
            'assets/images/strawberry-ice-cream-cone.png'
        ]
    },
    {
        id: 1,
        bgColor: '#789B67',
        circleColor: '#456D4A',
        mainImage: 'assets/images/pistachio-ice-cream-cone.png',
        title: "soft ,creamy \nunforgettable",
        description: "indulge in the creamy dremy delight of softy bliss\nwhere every swirl is atste of happiness! Our soft-\nserve ice creams are made with the finest ingredients,\nblending rich flavors and smooth textures for \na melt-in-your-mouth experience.",
        floatingImages: [
            'assets/images/melting-strawberry-ice-cream.png', 
            'assets/images/chocolate-ice-cream-cone.png', 
            'assets/images/strawberry-ice-cream-cone.png'
        ]
    },
    {
        id: 2,
        bgColor: '#D65E63',
        circleColor: '#B93857',
        mainImage: 'assets/images/strawberry-ice-cream-cone.png',
        title: "soft ,creamy \nunforgettable",
        description: "indulge in the creamy dremy delight of softy bliss\nwhere every swirl is atste of happiness! Our soft-\nserve ice creams are made with the finest ingredients,\nblending rich flavors and smooth textures for \na melt-in-your-mouth experience.",
        floatingImages: [
            'assets/images/melting-strawberry-ice-cream.png', 
            'assets/images/pistachio-ice-cream-cone.png', 
            'assets/images/chocolate-ice-cream-cone.png'
        ]
    },
    {
        id: 3,
        bgColor: '#EC8D55',
        circleColor: '#5C3620',
        mainImage: 'assets/images/chocolate-ice-cream-cone.png',
        title: "soft ,creamy \nunforgettable",
        description: "indulge in the creamy dremy delight of softy bliss\nwhere every swirl is atste of happiness! Our soft-\nserve ice creams are made with the finest ingredients,\nblending rich flavors and smooth textures for \na melt-in-your-mouth experience.",
        floatingImages: [
            'assets/images/melting-strawberry-ice-cream.png', 
            'assets/images/pistachio-ice-cream-cone.png', 
            'assets/images/strawberry-ice-cream-cone.png'
        ]
    }
];

let currentIndex = 0;
let isAnimating = false;

// DOM Elements
const heroSlider = document.getElementById('hero-slider');
const bgCircle = document.getElementById('bg-circle');
const slideTitle = document.getElementById('slide-title');
const slideDesc = document.getElementById('slide-desc');
const slideBtnContainer = document.getElementById('slide-btn-container');
const mainImage = document.getElementById('main-image');
const float1 = document.getElementById('float-1');
const float2 = document.getElementById('float-2');
const float3 = document.getElementById('float-3');
const sliderDots = document.getElementById('slider-dots');
const iceCreamTag = document.querySelector('.ice-cream-tag');

// Initialize
function init() {
    // Create dots
    slides.forEach((slide, index) => {
        const btn = document.createElement('button');
        btn.className = `dot-btn ${index === 0 ? 'active' : ''}`;
        btn.onclick = () => handleDotClick(index);
        
        const img = document.createElement('img');
        img.src = slide.mainImage;
        img.alt = `Slide ${index + 1}`;
        
        btn.appendChild(img);
        
        // Active indicator
        const indicator = document.createElement('div');
        indicator.className = 'active-indicator';
        if (index !== 0) indicator.style.display = 'none';
        btn.appendChild(indicator);
        
        sliderDots.appendChild(btn);
    });

    // Set initial positions for floating images
    setFloatingPositions();

    // Render initial slide
    renderSlide(0, true);
}

function setFloatingPositions() {
    // Slot 0
    float1.style.top = '20%';
    float1.style.right = '10%';
    
    // Slot 1
    float2.style.top = '70%';
    float2.style.right = '20%';
    
    // Slot 2
    float3.style.top = '40%';
    float3.style.left = '10%';
}

function handleDotClick(index) {
    if (index === currentIndex || isAnimating) return;
    transitionSlide(index);
}

function transitionSlide(index) {
    isAnimating = true;
    
    // 1. Update Backgrounds immediately
    heroSlider.style.backgroundColor = slides[index].bgColor;
    bgCircle.style.backgroundColor = slides[index].circleColor;

    // 2. Fade Out Content
    const elementsToAnimate = [slideTitle, slideDesc, slideBtnContainer, mainImage, float1, float2, float3, iceCreamTag];
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.3s ease';
    });

    // 3. Wait for fade out, then swap and fade in
    setTimeout(() => {
        currentIndex = index;
        renderSlide(index, false);
        
        // Reset opacity for fade in (handled by animation classes in renderSlide)
        elementsToAnimate.forEach(el => {
            el.style.opacity = '';
            el.style.transition = '';
        });

        isAnimating = false;
    }, 300);

    // Update Dots
    updateDots(index);
}

function updateDots(index) {
    const dots = document.querySelectorAll('.dot-btn');
    dots.forEach((dot, idx) => {
        const indicator = dot.querySelector('.active-indicator');
        if (idx === index) {
            dot.classList.add('active');
            indicator.style.display = 'block';
        } else {
            dot.classList.remove('active');
            indicator.style.display = 'none';
        }
    });
}

function renderSlide(index, isInitial) {
    const slide = slides[index];

    // Update Content
    slideTitle.textContent = slide.title;
    slideDesc.textContent = slide.description;
    mainImage.src = slide.mainImage;
    float1.src = slide.floatingImages[0];
    float2.src = slide.floatingImages[1];
    float3.src = slide.floatingImages[2];

    if (isInitial) {
        heroSlider.style.backgroundColor = slide.bgColor;
        bgCircle.style.backgroundColor = slide.circleColor;
    }

    // Trigger Animations
    triggerAnimations();
}

function triggerAnimations() {
    // Remove classes
    slideTitle.classList.remove('animate-text');
    slideDesc.classList.remove('animate-text');
    slideBtnContainer.classList.remove('animate-btn');
    mainImage.classList.remove('animate-main-img');
    iceCreamTag.classList.remove('animate-tag');
    
    // Floating anims
    [float1, float2, float3].forEach(el => el.classList.remove('floating-anim'));

    // Force reflow
    void slideTitle.offsetWidth;

    // Add classes
    slideTitle.classList.add('animate-text');
    slideTitle.style.animationDelay = '0.2s';

    slideDesc.classList.add('animate-text');
    slideDesc.style.animationDelay = '0.3s';

    slideBtnContainer.classList.add('animate-btn');
    slideBtnContainer.style.animationDelay = '0.4s';

    mainImage.classList.add('animate-main-img');
    // mainImage delay handled in CSS or here? CSS has 0.2s delay in keyframe? No, let's add inline
    mainImage.style.animationDelay = '0.2s';

    iceCreamTag.classList.add('animate-tag');
    iceCreamTag.style.animationDelay = '0.5s';

    // Floating animations (continuous)
    // We want them to pop in? Or just float?
    // In React: initial opacity 0, then animate y/rotate.
    // Let's just add the float animation class, but maybe fade them in first?
    // For simplicity, let's just add the float animation.
    // But we need them to appear.
    // Let's add a simple fade in for floating images too.
    [float1, float2, float3].forEach((el, idx) => {
        el.style.animation = `popIn 0.8s ease-out forwards, floatAnim 4s ease-in-out infinite`;
        el.style.animationDelay = `${0.2 + idx * 0.1}s, ${1 + idx * 0.1}s`; // Pop in first, then float
    });
}

// Start
init();
