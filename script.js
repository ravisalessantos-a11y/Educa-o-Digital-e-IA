const btn = document.getElementById('btn-tema');
btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

function verificarConhecimento() {
    document.getElementById('resultado').innerText = "Dica: Sempre cheque fontes oficiais e não confie apenas em vídeos virais!";
}
