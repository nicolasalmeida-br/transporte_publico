// Dados simulados
const transportData = {
    metro: [
        { line: "Linha 1 - Azul", status: "available", details: "Todos os elevadores operando normalmente" },
        { line: "Linha 2 - Verde", status: "available", details: "Acessibilidade completa em todas as estações" },
        { line: "Linha 3 - Vermelha", status: "unavailable", details: "Elevador na estação Sé em manutenção" }
    ],
    bus: [
        { line: "107A - Centro-Pinheiros", status: "available", details: "Frota 100% acessível" },
        { line: "875T - Term. João Dias", status: "available", details: "70% da frota adaptada" },
        { line: "5109 - Jd. Paulista", status: "unavailable", details: "Veículos em manutenção até 20/08" }
    ],
    train: [
        { line: "Linha 7 - Rubi", status: "available", details: "Vagões adaptados com rampas" },
        { line: "Linha 8 - Diamante", status: "available", details: "Acessibilidade em todas as estações" },
        { line: "Linha 9 - Esmeralda", status: "unavailable", details: "Reformas nas plataformas até 30/08" }
    ]
};

// Botões de acessibilidade
document.getElementById('increase-font').addEventListener('click', () => changeFontSize(1));
document.getElementById('decrease-font').addEventListener('click', () => changeFontSize(-1));

document.getElementById('high-contrast').addEventListener('click', function () {
    document.body.classList.toggle('high-contrast');
    const icon = this.querySelector('i');
    if (document.body.classList.contains('high-contrast')) {
        icon.classList.replace('fa-adjust', 'fa-sun');
        this.setAttribute('title', 'Modo normal');
    } else {
        icon.classList.replace('fa-sun', 'fa-adjust');
        this.setAttribute('title', 'Alto contraste');
    }
});

function changeFontSize(direction) {
    const currentSize = parseFloat(getComputedStyle(document.body).fontSize);
    document.body.style.fontSize = (currentSize + (direction * 2)) + 'px';
}

// Atualização de status
function updateStatus() {
    const statusElements = document.querySelectorAll('.status');
    statusElements.forEach(el => {
        if (Math.random() > 0.7) {
            if (el.classList.contains('available')) {
                el.classList.replace('available', 'unavailable');
                el.textContent = 'Indisponível';
                el.parentElement.nextElementSibling.textContent = 'Problema detectado. Em manutenção.';
            } else {
                el.classList.replace('unavailable', 'available');
                el.textContent = 'Disponível';
                el.parentElement.nextElementSibling.textContent = 'Operando normalmente.';
            }
        }
    });
}
setInterval(updateStatus, 30000);

// Scroll suave
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        window.scrollTo({
            top: target.offsetTop - 70,
            behavior: 'smooth'
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    console.log('Aplicativo Transporte Acessível carregado!');
    console.log('Dados disponíveis:', transportData);
});