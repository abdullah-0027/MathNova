
const elements = document.querySelectorAll('.hidden');

window.addEventListener('scroll', () => {
    elements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if(top < window.innerHeight - 50){
            el.classList.add('show');
        }
    });
});


function animate(id, max){
    let i = 0;
    let el = document.getElementById(id);

    let interval = setInterval(()=>{
        i += Math.ceil(max / 50);
        if(i >= max){
            el.innerText = max;
            clearInterval(interval);
        } else {
            el.innerText = i;
        }
    },30);
}

window.onload = () => {
    animate("c1", 1200);
    animate("c2", 350);
    animate("c3", 21);
}