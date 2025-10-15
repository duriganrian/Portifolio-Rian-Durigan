// === Menu responsivo ===
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu");

  if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => {
      menu.classList.toggle("show");
      menuToggle.classList.toggle("active");
    });
  }
});

// === Navbar transparente que ganha fundo no scroll ===
window.addEventListener("scroll", function() {
  const navbar = document.querySelector(".Navegacao");
  if (window.scrollY > 100) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const barras = entry.target.querySelectorAll('.nivel');
        barras.forEach(barra => {
          barra.style.width = barra.getAttribute('data-porcentagem');
        });
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.habilidade-card').forEach(card => observer.observe(card));


document.addEventListener("DOMContentLoaded", () => {
  const niveis = document.querySelectorAll(".nivel");
  niveis.forEach(nivel => {
    const porcentagem = nivel.getAttribute("data-porcentagem");
    nivel.style.setProperty("--porcentagem", porcentagem);
    nivel.parentElement.setAttribute("data-label", porcentagem);
  });
});

// === DEPOIMENTOS ===
const depoimentos = [
  {
    nome: "Brian Cassez",
    cargo: "CEO - K6G Soluções Industriais",
    foto: "img/k6g.png",
    estrelas: 5,
    mensagem: "Trabalhar com o Rian foi excepcional. Ele entregou um projeto complexo com qualidade impressionante e dentro do prazo. Profissionalismo e competência técnica de alto nível."
  },
  {
    nome: "Bruno de Oliveira",
    cargo: "CEO - Thesmartestbuysofyourday",
    foto: "img/thesmar.png",
    estrelas: 5,
    mensagem: "Excelente comunicação e entrega no prazo. O design ficou incrível e superou nossas expectativas!"
  }
];

let indice = 0;

function renderEstrelas(qtd) {
  const estrelasDiv = document.getElementById("estrelas");
  estrelasDiv.innerHTML = "";
  for (let i = 0; i < 5; i++) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    svg.setAttribute("width", "20");
    svg.setAttribute("height", "20");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", i < qtd ? "currentColor" : "none");
    svg.setAttribute("stroke", "currentColor");
    svg.innerHTML = `<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 
      18.18 21.02 12 17.77 5.82 21.02 7 14.14 
      2 9.27 8.91 8.26 12 2"/>`;
    estrelasDiv.appendChild(svg);
  }
}

function mudarDepoimento(direcao) {
  indice += direcao;
  if (indice < 0) indice = depoimentos.length - 1;
  if (indice >= depoimentos.length) indice = 0;
  atualizarDepoimento();
}

function irParaDepoimento(i) {
  indice = i;
  atualizarDepoimento();
}

function atualizarDepoimento() {
  const d = depoimentos[indice];
  document.getElementById("foto").src = d.foto;
  document.getElementById("nome").textContent = d.nome;
  document.getElementById("cargo").textContent = d.cargo;
  document.getElementById("mensagem").textContent = `“${d.mensagem}”`;
  renderEstrelas(d.estrelas);

  const dots = document.querySelectorAll(".dot");
  dots.forEach((dot, i) => dot.classList.toggle("ativo", i === indice));
}

atualizarDepoimento();


// === PROJETOS + MODAL COM IMAGEM ===
const projetos = {
  1: {
    titulo: "K6G - Soluções Industriais",
    imagem: "img/imagek6g.png",
    descricao: "Sistema completo para gestão industrial, com controle de estoque, relatórios automatizados e painel administrativo. Desenvolvido para otimizar a produtividade de indústrias metalúrgicas.",
    tecnologias: ["PHP", "Laravel", "MySQL", "JavaScript", "Bootstrap"],
    demo: "#",
    codigo: "#"
  },
  2: {
    titulo: "Thesmartestbuysofyourday",
    imagem: "./img/imagesmar.png",
    descricao: "Site desenvolvido do zero, com foco em UI/UX moderna, animações suaves e layout responsivo. Para uma loja de produtos internacional.",
    tecnologias: ["ReactJS", "JavaScript", "Bootstrap", "CSS"],
    demo: "#",
    codigo: "https://github.com/duriganrian/Thesmartestbuysofyourday.git"
  },
  3: {
    titulo: "Treino Total - Academia",
    imagem: "img/imagetreinototal.png",
    descricao: "Plataforma web para academias e personal trainers, permitindo criação de treinos personalizados, acompanhamento de progresso e integração com APIs de saúde.",
    tecnologias: ["React", "Node.js", "MongoDB", "Express"],
    demo: "https://prosaude-academia.vercel.app/",
    codigo: "https://github.com/duriganrian/prosaude-academia.git"
  }
};

// Elementos do modal
const modal = document.getElementById("modal-projeto");
const fechar = document.querySelector(".fechar");
const modalImagem = document.getElementById("modal-imagem");
const modalTitulo = document.getElementById("modal-titulo");
const modalDescricao = document.getElementById("modal-descricao");
const modalTecnologias = document.getElementById("modal-tecnologias");
const verDemo = document.getElementById("ver-demo");
const verCodigo = document.getElementById("ver-codigo");

// Clique nos cards
document.querySelectorAll(".projetos-card").forEach(card => {
  card.addEventListener("click", () => {
    const id = card.getAttribute("data-projeto");
    const projeto = projetos[id];

    modalImagem.src = projeto.imagem;
    modalTitulo.textContent = projeto.titulo;
    modalDescricao.textContent = projeto.descricao;

    modalTecnologias.innerHTML = projeto.tecnologias
      .map(tec => `<span>${tec}</span>`)
      .join("");

    verDemo.href = projeto.demo;
    verCodigo.href = projeto.codigo;

    modal.style.display = "flex";
    modal.classList.add("show");
  });
});

// Fechar modal
if (fechar) {
  fechar.onclick = () => modal.style.display = "none";
}
window.onclick = e => {
  if (e.target === modal) modal.style.display = "none";
};

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const menu = document.querySelector(".menu");

  menuToggle.addEventListener("click", () => {
    menu.classList.toggle("show");
    menuToggle.classList.toggle("active");
  });

  // Fechar menu ao clicar em um link
  document.querySelectorAll(".menu-link").forEach(link => {
    link.addEventListener("click", () => {
      if (menu.classList.contains("show")) {
        menu.classList.remove("show");
        menuToggle.classList.remove("active");
      }
    });
  });
});
