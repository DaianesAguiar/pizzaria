document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const navList = document.getElementById('navList');
    const mainNav = navList.closest('nav');

    // Função para alternar a visibilidade do menu
    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        // Opcional: Adicionar animação ao ícone hambúrguer
        menuToggle.classList.toggle('is-open'); 
    });

    // Fechar o menu ao clicar em um link (útil em mobile)
    navList.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                menuToggle.classList.remove('is-open');
            }
        });
    });
});