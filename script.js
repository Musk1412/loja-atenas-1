'use strict';

const products = [
    { id: 1, name: 'Vestido Satin Midi', price: 259.90, img: 'https://http2.mlstatic.com/D_NQ_NP_917037-MLM84245900342_052025-O.webp', badge: 'Novo', category: 'Vestidos' },
    { id: 12, name: 'Vestido Longo Estampado', price: 289.00, img: 'https://th.bing.com/th/id/R.077d01a4bf8a0bec3a3abbf2efe9862c?rik=7rm2ewTGBEnJkA&pid=ImgRaw&r=0', category: 'Vestidos' },
    { id: 20, name: 'Vestido Tubinho Preto', price: 199.90, img: 'https://tse3.mm.bing.net/th/id/OIP.KRAkjbRAADT_QzPQXAAc-AHaKQ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', category: 'Vestidos' },
    { id: 21, name: 'Vestido Floral Verão', price: 175.00, img: 'https://images.tcdn.com.br/img/img_prod/1238606/vestido_curto_farm_floral_de_verao_40114_1_84a0f3256cae6d3c9f55d5a45fdf65f9.jpg', category: 'Vestidos' },
    { id: 2, name: 'Blazer Alfaiataria Cream', price: 389.00, img: 'https://mamo.vtexassets.com/arquivos/ids/458205/9036355LP006_1.jpg?v=638772120683370000', category: 'Blazers & Casacos' },
    { id: 6, name: 'Jaqueta Jeans Preta', price: 450.00, img: 'https://www.revanche.com.br/media/catalog/product/cache/8e5872966dd88cc0e998d2d2c4eec43a/j/a/jaqueta-jeans-black-atacado-feminina-revanche-brianzaimg_2981.jpg', category: 'Blazers & Casacos' },
    { id: 14, name: 'Cardigan Alongado', price: 145.00, img: 'https://a-static.mlcdn.com.br/undefinedxundefined/cardigan-alongado-plus-size-feminino-lunender/grippon/1860622-1860628/396c15a04549f209d3a52fee2dd234a5.jpeg', category: 'Blazers & Casacos' },
    { id: 16, name: 'Blazer Tweed', price: 410.00, img: 'https://mulherinova.com/cdn/shop/products/Blazertweedfeminino_1080x.webp?v=1680202318', badge: 'Novo', category: 'Blazers & Casacos' },
    { id: 4, name: 'Calça Pantalona Linho', price: 220.00, img: 'https://bivik.vtexassets.com/arquivos/ids/266694/0207826_068_2.jpg?v=638316106222730000', category: 'Calças & Bottons' },
    { id: 8, name: 'Saia Plissada Midi', price: 159.00, img: 'https://www.dicasdemulher.com.br/wp-content/uploads/2020/04/saia-plissada-midi-35.jpg', badge: 'Novo', category: 'Calças & Bottons' },
    { id: 9, name: 'Macacão Alfaiataria', price: 320.00, img: 'https://tse3.mm.bing.net/th/id/OIP.865FMtgl15QMoLwHVXrXugHaJl?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', category: 'Calças & Bottons' },
    { id: 13, name: 'Shorts Jeans Cintura Alta', price: 110.00, img: 'https://calvinklein.vtexassets.com/arquivos/ids/748207/CF4OC14SJ524_0598_1-SHORTS-JEANS-CINTURA-ALTA-CADARCO-CALVIN.jpg?v=638416382450370000', badge: 'Sale', category: 'Calças & Bottons' },
    { id: 17, name: 'Calça Mom Jeans', price: 179.90, img: 'https://tse2.mm.bing.net/th/id/OIP.wXE60_RyIOBZaNQW1NQxWwHaJO?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', category: 'Calças & Bottons' },
    { id: 5, name: 'Cropped Tricot', price: 129.90, img: 'https://images.tcdn.com.br/img/img_prod/610417/cropped_tricot_luiza_17233_1_5b4490b8dc7f7830293ed7de9e1d5f44.jpg', badge: 'Sale', category: 'Blusas & Tops' },
    { id: 7, name: 'Camisa Seda Off-White', price: 189.90, img: 'https://shoulder.fbitsstatic.net/img/p/camisa-de-seda-ampla-off-white-155880/353179-14.jpg', category: 'Blusas & Tops' },
    { id: 10, name: 'Blusa Gola Alta Canelada', price: 89.90, img: 'https://cea.vtexassets.com/arquivos/ids/57428595/blusa-canelada-gola-alta-manga-longa-marrom-1046580-Marrom_1.jpg?v=638191612251470000', category: 'Blusas & Tops' },
    { id: 15, name: 'Top Faixa Estruturado', price: 65.00, img: 'https://www.useglowsfitness.com.br/app-glows/assets/images/dinamica/produto/600/cor_0/original/tpglw031pt-top-faixa-feminino-preto-300724-b27525.jpg', category: 'Blusas & Tops' },
    { id: 3, name: 'Bolsa Couro Minimal', price: 195.00, img: 'https://tse3.mm.bing.net/th/id/OIP.nALdFWuCk6dcI-gmiCe-5gHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', category: 'Acessórios & Calçados' },
    { id: 11, name: 'Cinto Couro Fivela Dourada', price: 75.00, img: 'https://cdnv2.moovin.com.br/studiom/imagens/produtos/det/cinto-medio-em-couro-legitimo-com-fivela-dourada-c215b2066df1c969e2261cee5de6bada.webp', category: 'Acessórios & Calçados' },
    { id: 18, name: 'Bota Cano Curto Couro', price: 299.00, img: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=300&h=400&fit=crop', category: 'Acessórios & Calçados' },
    { id: 19, name: 'Óculos de Sol Vintage', price: 120.00, img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=300&h=400&fit=crop', badge: 'Sale', category: 'Acessórios & Calçados' }
];

let cart = JSON.parse(localStorage.getItem('cartAtenas')) || [];
let loggedIn = sessionStorage.getItem('activeUserAtenas') || false;

function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
}

let currentFontSize = 16;
document.getElementById('btnIncreaseFont').addEventListener('click', () => {
    if (currentFontSize < 24) currentFontSize += 2;
    document.documentElement.style.setProperty('--font-base', currentFontSize + 'px');
});

document.getElementById('btnDecreaseFont').addEventListener('click', () => {
    if (currentFontSize > 12) currentFontSize -= 2;
    document.documentElement.style.setProperty('--font-base', currentFontSize + 'px');
});

document.getElementById('btnToggleTheme').addEventListener('click', () => {
    const html = document.documentElement;
    if (html.getAttribute('data-theme') === 'dark') {
        html.removeAttribute('data-theme');
    } else {
        html.setAttribute('data-theme', 'dark');
    }
});

// FUNÇÃO DE RENDERIZAÇÃO COM FILTRO
window.filterProducts = function(filterType = 'all', filterValue = '') {
    const mainContainer = document.getElementById('produtos');
    let htmlContent = '';
    
    // Filtra os produtos com base na escolha do usuário
    let filteredProducts = products;
    if (filterType === 'badge') {
        filteredProducts = products.filter(p => p.badge === filterValue);
    } else if (filterType === 'category') {
        filteredProducts = products.filter(p => p.category === filterValue);
    }

    // Se não tiver produtos na categoria/filtro escolhido
    if (filteredProducts.length === 0) {
        mainContainer.innerHTML = '<p style="text-align:center; padding: 50px;">Nenhum produto encontrado nesta categoria.</p>';
        return;
    }

    const categorias = [];
    filteredProducts.forEach(p => {
        if (!categorias.includes(p.category)) categorias.push(p.category);
    });

    categorias.forEach(categoria => {
        htmlContent += `<h2 class="section-title" style="margin-top: 50px;">${categoria}</h2><div class="product-grid">`;
        filteredProducts.filter(p => p.category === categoria).forEach(p => {
            const badgeHTML = p.badge ? `<div class="badge">${p.badge}</div>` : '';
            htmlContent += `
                <div class="product-card">
                    ${badgeHTML}
                    <div class="product-img">
                        <img src="${p.img}" alt="${p.name}" onerror="this.onerror=null; this.src='https://placehold.co/300x400/eeeeee/333333?text=Foto+Indisponível';">
                    </div>
                    <h3>${p.name}</h3>
                    <p class="price">R$ ${p.price.toFixed(2).replace('.', ',')}</p>
                    <button class="btn-add" onclick="window.addToCart(${p.id})">Adicionar ao Carrinho</button>
                </div>
            `;
        });
        htmlContent += '</div>';
    });
    mainContainer.innerHTML = htmlContent;
};

// Renderiza tudo por padrão ao carregar a página
filterProducts('all', '');

window.addToCart = function(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCart();
    showToast(`🛒 ${product.name} adicionado!`);
};

window.removeFromCart = function(index) {
    cart.splice(index, 1);
    updateCart();
};

function updateCart() {
    localStorage.setItem('cartAtenas', JSON.stringify(cart));
    document.getElementById('cartCount').textContent = cart.length;
    
    const cartItemsDiv = document.getElementById('cartItems');
    cartItemsDiv.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="text-align:center; color:#666;">Seu carrinho está vazio.</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            cartItemsDiv.innerHTML += `
                <div class="cart-item">
                    <span>${item.name}</span>
                    <div>
                        <span style="margin-right: 15px;">R$ ${item.price.toFixed(2).replace('.', ',')}</span>
                        <button onclick="window.removeFromCart(${index})">X</button>
                    </div>
                </div>
            `;
        });
    }
    document.getElementById('totalPrice').textContent = total.toFixed(2).replace('.', ',');
}

function checkAuth() {
    const userArea = document.getElementById('userArea');
    if (loggedIn) {
        userArea.textContent = `👤 Olá, ${loggedIn} (Sair)`;
    } else {
        userArea.textContent = '👤 Login';
    }
}

document.getElementById('userArea').addEventListener('click', () => {
    if (loggedIn) {
        sessionStorage.removeItem('activeUserAtenas');
        loggedIn = false;
        checkAuth();
        showToast("Você saiu da sua conta.");
    } else {
        document.getElementById('loginModal').style.display = 'flex';
    }
});

document.getElementById('tabLogin').addEventListener('click', () => {
    document.getElementById('formLogin').style.display = 'block';
    document.getElementById('formRegister').style.display = 'none';
    document.getElementById('tabLogin').classList.add('active');
    document.getElementById('tabRegister').classList.remove('active');
});

document.getElementById('tabRegister').addEventListener('click', () => {
    document.getElementById('formLogin').style.display = 'none';
    document.getElementById('formRegister').style.display = 'block';
    document.getElementById('tabLogin').classList.remove('active');
    document.getElementById('tabRegister').classList.add('active');
});

function limparCamposAuth() {
    document.querySelectorAll('#formLogin input, #formRegister input').forEach(input => {
        input.value = '';
    });
}

document.getElementById('regCPF').addEventListener('input', e => {
    let val = e.target.value.replace(/\D/g, ''); 
    let formatted = val;

    if (val.length > 3) {
        formatted = val.substring(0, 3) + '.' + val.substring(3);
    }
    if (val.length > 6) {
        formatted = formatted.substring(0, 7) + '.' + formatted.substring(7);
    }
    if (val.length > 9) {
        formatted = formatted.substring(0, 11) + '-' + formatted.substring(11, 13);
    }

    e.target.value = formatted;
});

document.getElementById('regPhone').addEventListener('input', e => {
    let val = e.target.value.replace(/\D/g, ''); 
    let formatted = '';
    
    if (val.length > 0) {
        formatted = '(+' + val.substring(0, 2);
    }
    if (val.length > 2) {
        formatted += ') ' + val.substring(2, 4);
    }
    if (val.length > 4) {
        formatted += ' ' + val.substring(4, 9);
    }
    if (val.length > 9) {
        formatted += '-' + val.substring(9, 13);
    }
    
    e.target.value = formatted;
});

document.getElementById('regCEP').addEventListener('input', e => {
    let val = e.target.value.replace(/\D/g, '');
    e.target.value = val.length > 5 ? `${val.substring(0,5)}-${val.substring(5,8)}` : val;

    if (val.length === 8) {
        fetch(`https://viacep.com.br/ws/${val}/json/`)
            .then(res => res.json())
            .then(data => {
                if (!data.erro) {
                    document.getElementById('regRua').value = data.logradouro;
                    document.getElementById('regBairro').value = data.bairro;
                    document.getElementById('regCidade').value = data.localidade;
                    document.getElementById('regUF').value = data.uf;
                    showToast("📍 Endereço preenchido!");
                }
            }).catch(() => showToast("⚠️ Erro ao buscar CEP."));
    }
});

function validaCPF(cpfInput) {
    let cpf = cpfInput.replace(/\D/g, '');
    if (cpf.length !== 11 || /^(.)\1+$/.test(cpf)) return false;
    let soma = 0, resto;
    for (let i = 1; i <= 9; i++) soma += parseInt(cpf.substring(i-1, i)) * (11 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(9, 10))) return false;
    soma = 0;
    for (let i = 1; i <= 10; i++) soma += parseInt(cpf.substring(i-1, i)) * (12 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    return resto === parseInt(cpf.substring(10, 11));
}

document.getElementById('doRegister').addEventListener('click', () => {
    const nome = document.getElementById('regNome').value.trim();
    const cpf = document.getElementById('regCPF').value;
    const user = document.getElementById('regUser').value.trim();
    const pass = document.getElementById('regPass').value;
    const passConfirm = document.getElementById('regPassConfirm').value;

    const regexLetras = /^[a-zA-ZáàâãéèêíïóôõöúçñÁÀÂÃÉÈÊÍÏÓÔÕÖÚÇÑ\s]+$/;

    if (nome.length < 15 || nome.length > 80 || !regexLetras.test(nome)) return showToast("⚠️ Nome deve ter entre 15 e 80 letras.");
    if (!validaCPF(cpf)) return showToast("⚠️ CPF inválido.");
    if (user.length < 6) return showToast("⚠️ Login mínimo de 6 letras.");
    if (pass.length < 8) return showToast("⚠️ Senha mínima de 8 caracteres.");
    if (pass !== passConfirm) return showToast("⚠️ Senhas não coincidem.");

    localStorage.setItem('userAtenas', user);
    localStorage.setItem('userPassAtenas', pass); 
    
    showToast(`✅ Cadastro realizado! Faça o login para entrar.`);
    
    limparCamposAuth();
    document.getElementById('tabLogin').click();
});

document.getElementById('doLogin').addEventListener('click', () => {
    const user = document.getElementById('loginUser').value.trim();
    const pass = document.getElementById('loginPass').value.trim();
    
    if (user === localStorage.getItem('userAtenas') && pass === localStorage.getItem('userPassAtenas')) {
        loggedIn = user;
        
        sessionStorage.setItem('activeUserAtenas', user);
        
        checkAuth();
        document.getElementById('loginModal').style.display = 'none';
        showToast(`✅ Acesso liberado!`);
        limparCamposAuth();
    } else {
        showToast("⚠️ Credenciais incorretas.");
    }
});

document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) return showToast("⚠️ Adicione produtos ao carrinho primeiro!");
    if (!loggedIn) {
        showToast("⚠️ Faça login para continuar.");
        document.getElementById('cartModal').style.display = 'none';
        document.getElementById('loginModal').style.display = 'flex';
        return;
    }
    document.getElementById('checkoutBtn').style.display = 'none';
    document.getElementById('pixArea').style.display = 'block';
});

document.getElementById('confirmPix').addEventListener('click', () => {
    cart = []; 
    updateCart(); 
    document.getElementById('cartModal').style.display = 'none';
    document.getElementById('pixArea').style.display = 'none';
    document.getElementById('checkoutBtn').style.display = 'block';
    showToast("✅ Pagamento aprovado! Pedido em preparação.");
});

document.getElementById('cartIcon').addEventListener('click', () => document.getElementById('cartModal').style.display = 'flex');
document.getElementById('closeCart').addEventListener('click', () => {
    document.getElementById('cartModal').style.display = 'none';
    document.getElementById('pixArea').style.display = 'none';
    document.getElementById('checkoutBtn').style.display = 'block';
});

document.getElementById('closeLogin').addEventListener('click', () => {
    document.getElementById('loginModal').style.display = 'none';
    limparCamposAuth();
});

updateCart();
checkAuth();