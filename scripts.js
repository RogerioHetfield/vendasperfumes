function filtrar(categoria) {
    const produtos = document.querySelectorAll('.produto');
    produtos.forEach(prod => {
        prod.style.display = (prod.dataset.category === categoria || categoria === 'todos') ? 'block' : 'none';
    });
}

const swiper = new Swiper('.swiper', {
    loop: true,
    pagination: {
        el: '.swiper-pagination',
    },
});

window.onload = function () {
    setTimeout(() => {
        document.getElementById("popup").style.display = "block";
    }, 5000);
};

function fecharPopup() {
    document.getElementById("popup").style.display = "none";
}

document.getElementById("titulo").addEventListener("click", function () {
    location.reload();
});

document.querySelectorAll('.produto img').forEach(img => {
    img.onload = () => {
        img.classList.add('loaded'); // Adiciona a classe quando a imagem é carregada
    };
});