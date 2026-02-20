document.addEventListener('DOMContentLoaded', function() {
    const currentImage = document.getElementById('currentImage');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const currentIndexSpan = document.getElementById('currentIndex');
    const totalImagesSpan = document.getElementById('totalImages');
    const thumbnailGrid = document.getElementById('thumbnailGrid');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const closeModal = document.querySelector('.close-modal');

    let images = [];
    let currentIndex = 0;

    async function loadImages() {
        try {
    
            images = [
                'backgrounds/bg1.jpg',
                'backgrounds/bg2.jpg',
                'backgrounds/bg3.jpg',
                'backgrounds/bg4.jpg',
                'backgrounds/bg5.jpg',
                'backgrounds/bg6.jpg',
                'backgrounds/bg7.jpg',
                'backgrounds/bg8.jpg',
                'backgrounds/bg9.jpg',
                'backgrounds/bg10.jpg',
                'backgrounds/bg11.jpg',
                'backgrounds/bg12.jpg',
                'backgrounds/bg13.jpg',
                'backgrounds/bg14.jpg',
                'backgrounds/bg15.jpg',
                'backgrounds/bg16.jpg',
                'backgrounds/bg17.jpg',
                'backgrounds/bg18.jpg',
                'backgrounds/bg19.jpg',
                'backgrounds/bg20.jpg',
                'backgrounds/bg21.jpg',
                'backgrounds/bg22.jpg',
                'backgrounds/bg23.jpg',
                'backgrounds/bg24.jpg',
                'backgrounds/bg25.jpg',
                'backgrounds/bg26.jpg',
                'backgrounds/bg27.jpg',
                'backgrounds/bg28.jpg',
                'backgrounds/bg29.jpg',
                'backgrounds/bg30.jpg',
                'backgrounds/bg31.jpg',
                'backgrounds/bg32.jpg',
                'backgrounds/bg33.jpg',
                'backgrounds/bg34.jpg',
                'backgrounds/bg35.jpg',
                'backgrounds/bg36.jpg',
                'backgrounds/bg37.jpg',
                'backgrounds/bg38.jpg',
                'backgrounds/bg39.jpg',
                'backgrounds/bg40.jpg',
                'backgrounds/bg41.jpg',
                'backgrounds/bg42.jpg',
                'backgrounds/bg43.jpg',
                'backgrounds/bg44.jpg',
                'backgrounds/bg45.jpg',
                'backgrounds/bg46.jpg',
                'backgrounds/bg47.jpg',
            ];

            totalImagesSpan.textContent = images.length;
            if (images.length > 0) {
                showImage(0);
                createThumbnails();
            }
        } catch (error) {
            console.error('Error loading images:', error);
        }
    }

    function showImage(index) {
        if (images.length === 0) return;
        
        currentImage.src = images[index];
        currentIndexSpan.textContent = index + 1;
        
        // Update button states
        prevBtn.disabled = index === 0;
        nextBtn.disabled = index === images.length - 1;
    }

    function createThumbnails() {
        // Clear existing thumbnails
        thumbnailGrid.innerHTML = '';
        
        // Create a thumbnail for each image
        images.forEach((src, index) => {
            const thumbnailDiv = document.createElement('div');
            thumbnailDiv.classList.add('thumbnail');
            
            // Create image thumbnail
            const imgThumb = document.createElement('img');
            imgThumb.src = src;
            imgThumb.alt = `Backdrop ${index + 1}`;
            thumbnailDiv.appendChild(imgThumb);
            
            // Add click handler to show the image in the main view
            thumbnailDiv.addEventListener('click', function() {
                currentIndex = index;
                showImage(index);
                
                // Also open the modal with the full image
                openModal(index);
            });
            
            thumbnailGrid.appendChild(thumbnailDiv);
        });
    }

    function openModal(index) {
        const src = images[index];
        modalImage.src = src;
        modal.style.display = 'block';
    }

    // Close the modal when clicking the X
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    // Close the modal when clicking outside the image
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            showImage(currentIndex);
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentIndex < images.length - 1) {
            currentIndex++;
            showImage(currentIndex);
        }
    });

    // Handle keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevBtn.click();
        } else if (e.key === 'ArrowRight') {
            nextBtn.click();
        } else if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    });

    // Initialize the gallery
    loadImages();
});
