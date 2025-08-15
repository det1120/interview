// app.js — small helpers for printing, compact toggle, and copy-all
(function () {
  const byId = (id) => document.getElementById(id);
  const btnPrint = byId('btnPrint');
  const btnCompact = byId('btnCompact');
  const btnCopy = byId('btnCopy');

  btnPrint?.addEventListener('click', () => window.print());

  btnCompact?.addEventListener('click', () => {
    document.body.classList.toggle('compact');
    btnCompact.textContent = document.body.classList.contains('compact') ? 'Comfort' : 'Compact';
  });

  btnCopy?.addEventListener('click', async () => {
    try {
      const text = getAllText();
      await navigator.clipboard.writeText(text);
      toast('Copied all text to clipboard');
    } catch (e) {
      toast('Copy failed. Select and copy manually.');
    }
  });

  function getAllText() {
    const sel = ['.section h2', '.qa .q', '.qa .a', '.bullets li', '.stories li'];
    const parts = [];
    document.querySelectorAll(sel.join(',')).forEach(node => {
      parts.push(node.textContent.trim());
    });
    return parts.join('\n');
  }

  function toast(message) {
    let t = document.querySelector('.toast');
    if (!t) {
      t = document.createElement('div');
      t.className = 'toast';
      Object.assign(t.style, {
        position: 'fixed',
        left: '50%',
        bottom: '24px',
        transform: 'translateX(-50%)',
        padding: '10px 14px',
        borderRadius: '10px',
        border: '1px solid #253041',
        background: '#0f1520',
        color: '#e8eef6',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
        zIndex: 9999,
        fontSize: '13px'
      });
      document.body.appendChild(t);
    }
    t.textContent = message;
    t.style.opacity = '1';
    setTimeout(() => (t.style.opacity = '0'), 1500);
  }
})();