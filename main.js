const header = document.getElementById('header');
const nav = document.getElementById('nav');
const close = document.getElementById('close');
const burger = document.getElementById('burger');

const burgerFunc = () =>{
    if(nav.className.includes('show')){
        nav.className = 'header__nav'
        header.className = 'header'
        document.body.style.overflow = '';
    } else {
        nav.className = 'header__nav header__nav--show'
        header.className = 'header header--show'
        document.body.style.overflow = 'hidden';
    }
}


close.onclick = () =>{
    burgerFunc()
}

burger.onclick = () =>{
    burgerFunc()
}

document.querySelectorAll('.header__nav__link').forEach(item =>{
    item.onclick = () =>{
        burgerFunc()
    }
})