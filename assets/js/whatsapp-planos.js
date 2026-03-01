/* ==================== WHATSAPP HANDLERS ==================== */

const whatsappNumber = '5511957609740';

function openWhatsApp(message) {
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
}

document.addEventListener('DOMContentLoaded', function() {
    const defaultMessage = 'Olá, tudo bem? Vim pelo site e gostaria de mais informações sobre a SymphonyCraft e seus serviços.';

    document.addEventListener('click', function(event) {
        const target = event.target.closest('.cta-btn-whatsapp, .whatsapp-button-large, .plan-button');
        if (!target) {
            return;
        }

        event.preventDefault();

        if (target.classList.contains('plan-button')) {
            const planButtons = Array.from(document.querySelectorAll('.plan-button'));
            const index = planButtons.indexOf(target);
            let message = defaultMessage;

            if (index === 0) {
                message = 'Olá! Tenho interesse no plano SymphonyCraft Basic. Pode me informar valores, prazos e como funciona a contratação?';
            } else if (index === 1) {
                message = 'Olá! Tenho interesse no plano SymphonyCraft Premium. Pode me informar valores, prazos e como funciona a contratação?';
            } else if (index === 2) {
                message = 'Olá! Tenho interesse no plano SymphonyCraft Black. Pode me informar valores, prazos e como funciona a contratação?';
            }

            openWhatsApp(message);
            return;
        }

        openWhatsApp(defaultMessage);
    });
});
