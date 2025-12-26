const form = document.getElementById('loginForm');

form.addEventListener('submit', async (e) => {
  e.preventDefault(); // evita reload da página

  const login = document.getElementById('login').value.trim();
  const senha = document.getElementById('senha').value.trim();

  try {
    const response = await fetch('http://localhost:3000/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ login, senha }),
    credentials: 'include' // necessário para enviar cookie
  });

    const data = await response.json();

    if (!response.ok) {
     console.log('erro ao realizar login')
      return;
    }

    console.log(`Login bem-sucedido! Empresa ID: ${data.empresa_id}`);
    window.location.href = 'home-test.html'

  } catch (error) {
    console.error('Erro na requisição:', error);
    console.log('Erro na comunicação com o servidor');
  }
});
