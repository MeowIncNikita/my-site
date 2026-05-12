const btn = document.getElementById('colorBtn');
       
        function getRandomColor() {
            const r = Math.floor(Math.random() * 256);
            const g = Math.floor(Math.random() * 256);
            const b = Math.floor(Math.random() * 256);
            return `rgb(${r}, ${g}, ${b})`;
        }
        
        btn.addEventListener('click', () => {
            const newColor = getRandomColor();          
            document.body.style.backgroundColor = newColor;          
            console.log(`Новый цвет: ${newColor}, Тип данных: ${typeof newColor}`)})