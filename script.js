document.addEventListener('DOMContentLoaded', () => {
    const imageLoader = document.getElementById('imageLoader');
    const fileNameSpan = document.getElementById('fileName');
    const generateBtn = document.getElementById('generateBtn');
    const saveBtn = document.getElementById('saveBtn');
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');

    const subtitleHeightInput = document.getElementById('subtitleHeight');
    const fontSizeInput = document.getElementById('fontSize');
    const fontColorInput = document.getElementById('fontColor');
    const strokeColorInput = document.getElementById('strokeColor');
    const subtitleTextInput = document.getElementById('subtitleText');

    let currentImage = null;

    imageLoader.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) {
            return;
        }
        fileNameSpan.textContent = file.name;
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                currentImage = img;
                canvas.width = img.width;
                canvas.height = img.height;
                ctx.drawImage(img, 0, 0);
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    });

    generateBtn.addEventListener('click', () => {
        if (!currentImage) {
            alert('请先选择一张图片！');
            return;
        }

        // Redraw the original image
        ctx.drawImage(currentImage, 0, 0);

        const subtitles = subtitleTextInput.value.split('\n').filter(line => line.trim() !== '');
        const subtitleHeight = parseInt(subtitleHeightInput.value, 10);
        const fontSize = parseInt(fontSizeInput.value, 10);
        const fontColor = fontColorInput.value;
        const strokeColor = strokeColorInput.value;

        const totalSubtitleHeight = subtitles.length * subtitleHeight;

        ctx.font = `${fontSize}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        subtitles.reverse().forEach((text, index) => {
            const y = canvas.height - (index * subtitleHeight);
            
            // Draw subtitle background
            ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            ctx.fillRect(0, y - subtitleHeight, canvas.width, subtitleHeight);

            // Draw text
            ctx.fillStyle = fontColor;
            ctx.strokeStyle = strokeColor;
            ctx.lineWidth = 2; // Fixed stroke width

            const textY = y - subtitleHeight / 2;
            
            // Stroke and fill text for outline effect
            ctx.strokeText(text, canvas.width / 2, textY);
            ctx.fillText(text, canvas.width / 2, textY);
        });
        
        // Draw watermarks
        drawWatermarks();
    });

    function drawWatermarks() {
        // Top-right watermark
        ctx.font = '24px sans-serif';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.textAlign = 'right';
        ctx.fillText('初来', canvas.width - 20, 30);
    }

    saveBtn.addEventListener('click', () => {
        if (!currentImage) {
            alert('没有可保存的图片！');
            return;
        }
        const link = document.createElement('a');
        link.download = 'subtitle_image.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    });
});
