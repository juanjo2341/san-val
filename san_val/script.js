document.addEventListener('DOMContentLoaded', function() {
    const startBtn = document.getElementById('startButton');
    const initialScreen = document.getElementById('initialScreen');
    const mainCard = document.getElementById('mainCard');
    const mosaicFrame = document.querySelector('.mosaic-frame');
    const typedMessage = document.getElementById('typedMessage');
    const timerDisplay = document.getElementById('timer');

    // CONFIGURACIÓN DE FECHA: 12 de Septiembre, 10:00 PM
    const startDate = new Date(2024, 8, 12, 22, 0, 0); 
    
    // Tu mensaje romántico
    const loveText = "Eres el latido de mi corazón y la razón de mis sonrisas. Gracias por estos momentos maravillosos a tu lado. ¡Te amo muchísimo!";

    startBtn.onclick = function() {
        // Ocultar pantalla inicial
        initialScreen.style.display = 'none';
        
        // Mostrar la carta principal con animación suave
        mainCard.classList.remove('hidden');
        // Un pequeño retraso para que la transición CSS funcione
        setTimeout(() => {
            mainCard.classList.add('show-card');
            mosaicFrame.classList.add('show-mosaic');
        }, 50);


        // Iniciar el texto letra por letra (fluido) después de que aparece la carta
        setTimeout(function() {
            startTyping(loveText);
        }, 1000);

        // Iniciar contador
        setInterval(updateTimer, 1000);
        updateTimer();
    };

    // Función mejorada para escribir letra por letra
    function startTyping(text) {
        let i = 0;
        typedMessage.innerHTML = ""; // Limpiar mensaje anterior
        function type() {
            if (i < text.length) {
                typedMessage.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, 50); // Velocidad más rápida para que sea fluido (50ms por letra)
            }
        }
        type();
    }

    function updateTimer() {
        const now = new Date();
        const diff = now - startDate;
        
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);
        
        timerDisplay.innerHTML = d + " días " + h + "h " + m + "m " + s + "s";
    }
});