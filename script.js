let clientes = [];

async function carregarClientes() {
  try {
    const res = await fetch('clientes.json');
    clientes = await res.json();
    render();
  } catch (err) {
    document.getElementById('lista').innerHTML =
      "<p>Erro ao carregar clientes.json</p>";
  }
}

function render() {
  const div = document.getElementById('lista');
  div.innerHTML = '';

  clientes.forEach(c => {
    div.innerHTML += `
      <div class="card">
        <strong>${c.nome}</strong><br>
        Empresa: ${c.empresa}<br>
        Email: ${c.email}
      </div>
      <hr>
    `;
  });
}

document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();

  clientes.push({
    id: clientes.length + 1,
    nome: nome.value,
    empresa: empresa.value,
    email: email.value
  });

  render();
  form.reset();
});

carregarClientes();
