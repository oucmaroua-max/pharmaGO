/* ==========================================================================
   PharmaGo — Logique Scan d'Ordonnance
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { mountShell, toast } = window.PharmaGo;

  mountShell({ active: 'scan', hideBottomNav: true });

  const captureBtn = document.getElementById('scan-capture-btn');
  const fileInput = document.getElementById('scan-file-input');
  const previewImg = document.getElementById('scanner-preview');
  const scanLine = document.getElementById('scanner-line');
  const titleEl = document.getElementById('scanner-title');
  const descEl = document.getElementById('scanner-desc');
  const iconEl = document.getElementById('scanner-icon');

  function runAnalysis() {
    scanLine.hidden = false;
    captureBtn.disabled = true;
    iconEl.textContent = 'hourglass_top';
    titleEl.textContent = 'Analyse de l’ordonnance…';
    descEl.textContent = 'Détection des médicaments prescrits en cours.';

    setTimeout(() => {
      toast('4 médicaments détectés avec succès', 'success');
      window.location.href = 'verification-ordonnance.html';
    }, 1150);
  }

  captureBtn.addEventListener('click', runAnalysis);

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      previewImg.src = reader.result;
      previewImg.hidden = false;
      runAnalysis();
    };
    reader.readAsDataURL(file);
  });
});
