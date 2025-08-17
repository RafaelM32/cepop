function toTop(){
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};

function toCursos(){
    window.scrollTo({
        top: document.querySelector('.quadro').offsetTop,
        behavior: 'smooth'
    });
};

function toMetodo(){
    window.scrollTo({
        top: document.querySelector('.metodo').offsetTop,
        behavior: 'smooth'
    });
};