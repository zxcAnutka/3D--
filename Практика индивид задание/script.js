const viewer = document.getElementById('viewer');
const toggleBtn = document.getElementById('toggleRotate');
const resetBtn = document.getElementById('resetView');

let rotating = true;
toggleBtn.addEventListener('click', () => {
  rotating = !rotating;
  if (rotating) {
    viewer.setAttribute('auto-rotate', '');
    toggleBtn.textContent = '⏸ Остановить вращение';
  } else {
    viewer.removeAttribute('auto-rotate');
    toggleBtn.textContent = '▶ Включить вращение';
  }
});

const INITIAL_ORBIT = '45deg 65deg 2m';
resetBtn.addEventListener('click', () => {
  viewer.cameraOrbit = INITIAL_ORBIT;
  viewer.cameraTarget = 'auto auto auto';
  viewer.jumpCameraToGoal?.();
});

document.querySelectorAll('.views .btn-ghost').forEach(btn => {
  btn.addEventListener('click', () => {
    viewer.cameraOrbit = btn.dataset.orbit;
    viewer.jumpCameraToGoal?.();
  });
});

viewer.addEventListener('load', () => console.log('Модель загружена'));
viewer.addEventListener('error', () => {
  console.error('Ошибка загрузки models/object.glb — проверь путь/файл');
});