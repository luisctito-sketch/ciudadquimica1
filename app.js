const video = document.getElementById('camera');
const startBtn = document.getElementById('startBtn');
const arImage = document.getElementById('arImage');
const hideBtn = document.getElementById('hideBtn');
const zoomIn = document.getElementById('zoomIn');
const zoomOut = document.getElementById('zoomOut');

let scale = 1;
let visible = true;

async function startCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: 'environment' } },
      audio: false
    });
    video.srcObject = stream;
    startBtn.textContent = 'Cámara activa';
  } catch (error) {
    startBtn.textContent = 'Sin cámara';
    alert('No se pudo activar la cámara. La imagen 3D seguirá visible como recurso interactivo.');
  }
}

startBtn.addEventListener('click', startCamera);
hideBtn.addEventListener('click', () => {
  visible = !visible;
  arImage.style.display = visible ? 'block' : 'none';
});
zoomIn.addEventListener('click', () => {
  scale = Math.min(1.65, scale + 0.1);
  arImage.style.transform = `scale(${scale})`;
});
zoomOut.addEventListener('click', () => {
  scale = Math.max(0.52, scale - 0.1);
  arImage.style.transform = `scale(${scale})`;
});

if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
  startCamera();
}
