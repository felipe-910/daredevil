// perfil.js
document.addEventListener('DOMContentLoaded', function() {
    // Elementos
    const userPhoto = document.getElementById('userPhoto');
    const photoPlaceholder = document.getElementById('photoPlaceholder');
    const photoInput = document.getElementById('photoInput');
    const logoutBtn = document.getElementById('logoutBtn');

    // Carregar foto salva do localStorage
    const savedPhoto = localStorage.getItem('userProfilePhoto');
    if (savedPhoto) {
        userPhoto.src = savedPhoto;
        userPhoto.style.display = 'block';
        photoPlaceholder.style.display = 'none';
    }

    // Trocar foto
    photoInput.addEventListener('change', function(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                userPhoto.src = e.target.result;
                userPhoto.style.display = 'block';
                photoPlaceholder.style.display = 'none';
                
                // Salvar no localStorage
                localStorage.setItem('userProfilePhoto', e.target.result);
            }
            
            reader.readAsDataURL(file);
        }
    });

    // Salvar perfil
    const btnSalvar = document.querySelector('.btn-salvar');
    btnSalvar.addEventListener('click', function() {
        // Salvar dados do formulário (você pode adicionar mais campos aqui)
        const formData = {
            nome: document.querySelector('.campo input[type="text"]').value,
            sobrenome: document.querySelectorAll('.campo input[type="text"]')[1].value,
            cidade: document.querySelectorAll('.campo input[type="text"]')[2].value,
            nascimento: document.querySelectorAll('.campo input[type="text"]')[3].value,
            biografia: document.querySelector('.campo textarea').value,
            profissao: document.querySelectorAll('.campo input[type="text"]')[4].value
        };
        
        localStorage.setItem('userProfileData', JSON.stringify(formData));
        alert('Perfil salvo com sucesso!');
    });

    // Carregar dados salvos
    const savedData = localStorage.getItem('userProfileData');
    if (savedData) {
        const data = JSON.parse(savedData);
        const inputs = document.querySelectorAll('.campo input[type="text"]');
        const textarea = document.querySelector('.campo textarea');
        
        if (inputs[0]) inputs[0].value = data.nome || '';
        if (inputs[1]) inputs[1].value = data.sobrenome || '';
        if (inputs[2]) inputs[2].value = data.cidade || '';
        if (inputs[3]) inputs[3].value = data.nascimento || '';
        if (inputs[4]) inputs[4].value = data.profissao || '';
        if (textarea) textarea.value = data.biografia || '';
    }

    // Logout
    logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Limpar dados de sessão (se houver)
        localStorage.removeItem('userData');
        sessionStorage.removeItem('userData');
        
        // Redirecionar para login
        window.location.href = 'login.html';
    });

    // Verificar se usuário está logado
    const userData = localStorage.getItem('userData');
    if (!userData) {
        window.location.href = 'login.html';
    }
});