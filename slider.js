document.addEventListener('DOMContentLoaded', () => {
    const sliderContainer = document.querySelector('.hero-slider');
    const imagePathBase = 'assets/hero-slider/Tessen_Image_DreamField';
    const imageExtension = '.jpg';
    const validImages = [];
    const maxProbe = 20; // Safety limit
    let activeIndices = [0, 1, 2, 3]; // Start with first 4

    const modal = document.getElementById('fullscreen-modal');
    const modalImg = document.getElementById('fullscreen-image');
    const closeBtn = document.getElementById('close-modal');
    const prevBtn = document.getElementById('prev-modal');
    const nextBtn = document.getElementById('next-modal');
    let sliderInterval;
    let isPaused = false;
    let currentModalIndex = 0;

    // 1. Probe for images
    function probeImage(index) {
        if (index > maxProbe) {
            initSlider();
            return;
        }

        const img = new Image();
        const src = `${imagePathBase}_${index}${imageExtension}`;

        img.onload = () => {
            validImages.push(src);
            probeImage(index + 1);
        };

        img.onerror = () => {
            initSlider();
        };

        img.src = src;
    }

    // Start probing from 1
    probeImage(1);


    function initSlider() {
        if (validImages.length === 0) {
            console.error("No images found for slider.");
            return;
        }

        renderSlider();

        if (validImages.length > 4) {
            startCycle();
        }
    }

    function startCycle() {
        sliderInterval = setInterval(() => {
            if (!isPaused) cycleImages();
        }, 4000);
    }

    function renderSlider() {
        sliderContainer.innerHTML = '';

        for (let i = 0; i < 4; i++) {
            const imgIndex = activeIndices[i] % validImages.length;
            const imgSrc = validImages[imgIndex];

            const item = document.createElement('div');
            item.className = 'slider-item fade-enter';
            item.style.cursor = 'pointer'; // Indicate clickable

            const img = document.createElement('img');
            img.src = imgSrc;
            img.alt = `Tessen Visual ${imgIndex + 1}`;

            // Click to open modal at specific index
            item.onclick = () => openModal(imgIndex);

            item.appendChild(img);
            sliderContainer.appendChild(item);
        }
    }

    function cycleImages() {
        activeIndices = activeIndices.map(idx => (idx + 1) % validImages.length);
        renderSlider();
    }

    // Modal Logic
    function openModal(index) {
        currentModalIndex = index;
        updateModalImage();
        modal.classList.remove('hidden');
        modal.classList.add('active');
        isPaused = true;
    }

    function updateModalImage() {
        modalImg.src = validImages[currentModalIndex];
    }

    function nextModalImage(e) {
        if (e) e.stopPropagation();
        currentModalIndex = (currentModalIndex + 1) % validImages.length;
        updateModalImage();
    }

    function prevModalImage(e) {
        if (e) e.stopPropagation();
        currentModalIndex = (currentModalIndex - 1 + validImages.length) % validImages.length;
        updateModalImage();
    }

    function closeModal() {
        modal.classList.remove('active');
        setTimeout(() => modal.classList.add('hidden'), 300);
        isPaused = false;
        modalImg.src = '';
    }

    closeBtn.onclick = closeModal;
    nextBtn.onclick = nextModalImage;
    prevBtn.onclick = prevModalImage;

    modal.onclick = (e) => {
        if (e.target === modal) closeModal();
    };

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        // Image Modal
        if (modal.classList.contains('active')) {
            if (e.key === 'ArrowRight') nextModalImage();
            if (e.key === 'ArrowLeft') prevModalImage();
            if (e.key === 'Escape') closeModal();
        }

        // Video Modal
        if (videoModal && videoModal.classList.contains('active')) {
            if (e.key === 'ArrowRight') nextVideoItem();
            if (e.key === 'ArrowLeft') prevVideoItem();
            if (e.key === 'Escape') closeVideo();
        }
    });




});
