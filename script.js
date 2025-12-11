document.getElementById('removeBgBtn').addEventListener('click', function() {
    const fileInput = document.getElementById('imageUpload');
    const beforeImage = document.getElementById('beforeImage');
    const afterImage = document.getElementById('afterImage');
    const downloadBtn = document.getElementById('downloadBtn');

    if (fileInput.files.length === 0) {
        alert('Please upload an image first.');
        return;
    }

    const file = fileInput.files[0];
    const reader = new FileReader();

    reader.onload = function(event) {
        beforeImage.src = event.target.result;
        const img = new Image();
        img.src = event.target.result;

        img.onload = function() {
            try {
                const backgroundRemoval = new BackgroundRemoval();
                backgroundRemoval.process(img).then(result => {
                    afterImage.src = result;
                    downloadBtn.style.display = 'block';
                    downloadBtn.onclick = function() {
                        const link = document.createElement('a');
                        link.href = result;
                        link.download = 'processed_image.png';
                        link.click();
                    };
                }).catch(error => {
                    console.error('Error during background removal:', error);
                    alert('An error occurred while processing the image. Please try again.');
                });
            } catch (error) {
                console.error('Error:', error);
                alert('An unexpected error occurred. Please try again.');
            }
        };
    };

    reader.readAsDataURL(file);
});
