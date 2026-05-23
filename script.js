const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const snap = document.getElementById('snap');
const downloadLink = document.getElementById('download');
const switchBtn = document.getElementById('switch-camera');

let currentStream;
let useFrontCamera = true;

// Kamerani ishga tushirish
async function startCamera() {
    if (currentStream) {
        currentStream.getTracks().forEach(track => track.stop());
    }

    const constraints = {
        video: {
            facingMode: useFrontCamera ? "user" : "environment",
            width: { ideal: 1920 },
            height: { ideal: 1080 }
        }
    };

    try {
        currentStream = await navigator.mediaDevices.getUserMedia(constraints);
        video.srcObject = currentStream;
    } catch (err) {
        console.error("Kameraga ruxsat berilmadi: ", err);
        alert("Kamerani yoqishda xatolik yuz berdi.");
    }
}

// Filtrlarni qo'llash
function applyFilter(filter) {
    video.style.filter = filter;
}

// Rasmga tushirish
snap.addEventListener('click', () => {
    const context = canvas.getContext('2d');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    // Video filtrini canvasga ham qo'llaymiz
    context.filter = getComputedStyle(video).filter;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    const dataURL = canvas.toDataURL('image/png');
    downloadLink.href = dataURL;
    downloadLink.download = `photo_${new Date().getTime()}.png`;
    downloadLink.style.display = 'inline-block';
    downloadLink.innerText = "Rasmni saqlash";
});

// Kamerani almashtirish (Oldi/Orqa)
switchBtn.addEventListener('click', () => {
    useFrontCamera = !useFrontCamera;
    startCamera();
});

// Boshlash
startCamera();