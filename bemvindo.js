const usuario = JSON.parse(sessionStorage.getItem('usuario'));
const senhaDigitada = sessionStorage.getItem('senhaDigitada');

if (!usuario) {
  window.location.href = 'index.html';
} else {
  document.getElementById('titulo').textContent = `Bem-vindo, ${usuario.login}!`;
  document.getElementById('infoId').textContent = usuario.id;
  document.getElementById('infoLogin').textContent = usuario.login;
  document.getElementById('infoSenha').textContent = senhaDigitada;
  document.getElementById('infoHash').textContent = usuario.senhaHash;
  document.getElementById('infoData').textContent = new Date(usuario.criado_em).toLocaleString('pt-BR');
}

document.getElementById('btnSair').addEventListener('click', () => {
  sessionStorage.clear();
  window.location.href = 'index.html';
});
