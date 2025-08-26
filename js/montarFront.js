import { produtos } from "./objetos.js";

document.addEventListener('DOMContentLoaded', () => {
    const elMain = document.querySelector('#gridProdutos');
    const elSelectFilter = document.querySelector('#filtroCategoria');
    const elBuscar = document.querySelector('#btnBuscar');
    const elTxtBuscar = document.querySelector('txtBuscar');
    
    function exibirProdutos(produtos){
        produtos.forEach(produto => {
            elMain.innerHTML += `
            <div class="col-md-6 my-3">
                <div class="card mb-3 p-3">
                    <div class="row d-flex align-items-center">
                        <div class="col-md-4 text-center">
                            <img src="${produto.imagem}" class="w-70 rounded-start" alt="${produto.nome}">
                        </div>

                        <div class="col-md-8 text-center text-md-start">
                            <h6>${produto.nome}</h6>
                            <h6>${produto.categoria}</h6>
                            <p>R$ ${produto.preco.toFixed(2)}</p>
                            <a href="" class="btn btn-dark">Comprar Agora</a>
                        </div>
                    </div>
                </div>
            </div>
            `;
        })
    }

    function preencherCategoria(){
        const categoria = [...new Set(produtos.map(p => p.categoria))];
        categoria.sort();

        categoria.forEach(cat => {
            const option = document.createElement('option')
            option.value = cat;
            option.textContent = cat;
            elSelectFilter.appendChild(option)
        })
    }

    preencherCategoria()
    exibirProdutos(produtos)
})