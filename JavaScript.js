document.addEventListener('DOMContentLoaded', function() {
    console.log('Страница загружена!');
    changeBackgroundColor();
});

function changeBackgroundColor() {
    const changeColorBtn = document.getElementById('changeColorBtn');
    const body = document.body;
    
  
    const colors = [
        'linear-gradient(135deg, #dc92e6 0%, #9c619c 100%)',
        'linear-gradient(135deg, #a3cf8e 0%, #658155 100%)',
        'linear-gradient(135deg, #e7596c 0%, #832b2f 100%)',
        'linear-gradient(135deg, #ffffff 0%, #bfd1ce 100%)'
    ];
    
    let currentColor = 0;
    
    changeColorBtn.addEventListener('click', function() {
        currentColor = (currentColor + 1) % colors.length;
        body.style.background = colors[currentColor];
        console.log('Цвет изменен!');
    });
}