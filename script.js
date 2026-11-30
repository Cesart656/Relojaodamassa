
const url = 'https://fkzugicolalxbunzyram.supabase.co';
const key = 'sb_publishable_XyrbWDmI2VJTOb3J87fQsQ_QjFWpfDX';

const banco = supabase.createClient(url, key);

const botoes = document.querySelectorAll('.btn-comprar');
const tabela = document.getElementById('tabelaCompras');
const pesquisa = document.getElementById('pesquisa');

async function carregarCompras() {
    const { data, error } = await banco
        .from('compras')
        .select('*')
        .order('id', { ascending: false });

    if (error) {
        tabela.innerHTML = '<tr><td colspan="3">Erro ao carregar compras.</td></tr>';
        console.log(error.message);
        return;
    }

    tabela.innerHTML = '';

    if (data.length === 0) {
        tabela.innerHTML = '<tr><td colspan="3">Nenhuma compra registrada.</td></tr>';
        return;
    }

    for (const compra of data) {
        const linha = document.createElement('tr');

        const produto = document.createElement('td');
        produto.textContent = compra.produto;

        const preco = document.createElement('td');
        preco.textContent = Number(compra.preco).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });

        const dataCompra = document.createElement('td');
        dataCompra.textContent = new Date(compra.data_compra).toLocaleString('pt-BR');

        linha.appendChild(produto);
        linha.appendChild(preco);
        linha.appendChild(dataCompra);

        tabela.appendChild(linha);
    }
}

botoes.forEach(function(botao) {
    botao.addEventListener('click', async function() {
        const produto = botao.closest('.produto');

        const nome = produto.dataset.nome;
        const preco = Number(produto.dataset.preco);

        botao.disabled = true;
        botao.textContent = 'AGUARDE...';

        const { error } = await banco
            .from('compras')
            .insert({
                produto: nome,
                preco: preco
            });

        botao.disabled = false;
        botao.textContent = 'COMPRAR';

        if (error) {
            alert('Erro ao registrar compra: ' + error.message);
            return;
        }

        alert('Compra registrada com sucesso!');

        carregarCompras();
    });
});

pesquisa.addEventListener('input', function() {
    const termo = pesquisa.value.toLowerCase();

    document.querySelectorAll('.produto').forEach(function(produto) {
        const nome = produto.dataset.nome.toLowerCase();

        produto.style.display = nome.includes(termo) ? '' : 'none';
    });
});

carregarCompras();
