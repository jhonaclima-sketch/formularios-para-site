var CATEGORIAS = {
  contato: "Contato",
  login: "Login e cadastro",
  busca: "Busca e newsletter",
  campos: "Campos",
  escolhas: "Escolhas"
};

/* __C__ é trocado pela classe do modelo: na prévia vira um nome único,
   no código copiado vira o nome bonito (ex.: form-contato). */
var MODELOS = [
{
  nome:"Contato clássico", cat:"contato", classe:"form-contato",
  desc:"Nome, e-mail e mensagem com rótulos acima dos campos. O curinga de qualquer site.",
  tags:["nome","email","mensagem","label"],
  html:`<form class="__C__" action="#" method="post">
  <h3>Fale com a gente</h3>
  <label for="__C__-nome">Seu nome</label>
  <input id="__C__-nome" name="nome" type="text" placeholder="Como podemos te chamar?" autocomplete="name" required>
  <label for="__C__-email">Seu e-mail</label>
  <input id="__C__-email" name="email" type="email" placeholder="voce@exemplo.com" autocomplete="email" required>
  <label for="__C__-msg">Mensagem</label>
  <textarea id="__C__-msg" name="mensagem" rows="4" placeholder="Conte o que você precisa…" required></textarea>
  <button type="submit">Enviar mensagem</button>
</form>`,
  css:`.__C__{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:26px;font-family:Arial,sans-serif;box-shadow:0 10px 30px rgba(15,23,42,.08)}
.__C__ h3{margin:0 0 18px;font-size:20px;color:#0f172a}
.__C__ label{display:block;font-size:14px;font-weight:bold;color:#334155;margin:14px 0 6px}
.__C__ input,.__C__ textarea{width:100%;box-sizing:border-box;padding:12px 14px;border:1.5px solid #cbd5e1;border-radius:10px;font-size:16px;font-family:inherit;outline:none;transition:.2s}
.__C__ input:focus,.__C__ textarea:focus{border-color:#2563eb;box-shadow:0 0 0 4px #dbeafe}
.__C__ textarea{resize:vertical}
.__C__ button{width:100%;margin-top:20px;padding:14px;border:0;border-radius:10px;background:#2563eb;color:#fff;font-size:16px;font-weight:bold;cursor:pointer;transition:.2s}
.__C__ button:hover{background:#1d4ed8}`
},
{
  nome:"Contato com rótulo flutuante", cat:"contato", classe:"form-flutuante",
  desc:"O rótulo sobe quando você clica ou digita no campo — só com CSS, sem JavaScript.",
  tags:["floating label","animação","moderno"],
  html:`<form class="__C__" action="#" method="post">
  <h3>Peça um orçamento</h3>
  <div class="campo">
    <input id="__C__-nome" name="nome" type="text" placeholder=" " required>
    <label for="__C__-nome">Seu nome</label>
  </div>
  <div class="campo">
    <input id="__C__-tel" name="telefone" type="tel" placeholder=" " required>
    <label for="__C__-tel">WhatsApp</label>
  </div>
  <div class="campo">
    <textarea id="__C__-msg" name="mensagem" rows="3" placeholder=" " required></textarea>
    <label for="__C__-msg">O que você precisa?</label>
  </div>
  <button type="submit">Solicitar orçamento</button>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:26px;font-family:Arial,sans-serif;box-shadow:0 10px 30px rgba(15,23,42,.10)}
.__C__ h3{margin:0 0 20px;font-size:20px;color:#0f172a}
.__C__ .campo{position:relative;margin-bottom:16px}
.__C__ input,.__C__ textarea{width:100%;box-sizing:border-box;padding:16px 14px 8px;border:1.5px solid #cbd5e1;border-radius:10px;font-size:16px;font-family:inherit;outline:none;transition:.2s;background:#fff}
.__C__ label{position:absolute;left:12px;top:14px;padding:0 4px;color:#64748b;font-size:15px;pointer-events:none;transition:.18s;background:#fff}
.__C__ input:focus,.__C__ textarea:focus{border-color:#7c3aed;box-shadow:0 0 0 4px #ede9fe}
.__C__ input:focus+label,.__C__ input:not(:placeholder-shown)+label,
.__C__ textarea:focus+label,.__C__ textarea:not(:placeholder-shown)+label{top:-8px;font-size:12px;font-weight:bold;color:#7c3aed}
.__C__ button{width:100%;padding:14px;border:0;border-radius:10px;background:#7c3aed;color:#fff;font-size:16px;font-weight:bold;cursor:pointer}
.__C__ button:hover{background:#6d28d9}`
},
{
  nome:"Contato com ícones", cat:"contato", classe:"form-icones",
  desc:"Ícone dentro de cada campo para a pessoa entender de relance o que preencher.",
  tags:["ícone","svg","email","telefone"],
  html:`<form class="__C__" action="#" method="post">
  <h3>Entre em contato</h3>
  <div class="campo">
    <span>👤</span>
    <input name="nome" type="text" placeholder="Seu nome" autocomplete="name" required>
  </div>
  <div class="campo">
    <span>✉️</span>
    <input name="email" type="email" placeholder="Seu e-mail" autocomplete="email" required>
  </div>
  <div class="campo">
    <span>📱</span>
    <input name="telefone" type="tel" placeholder="(00) 00000-0000" autocomplete="tel">
  </div>
  <textarea name="mensagem" rows="3" placeholder="Sua mensagem…" required></textarea>
  <button type="submit">Enviar</button>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:26px;font-family:Arial,sans-serif;box-shadow:0 10px 30px rgba(15,23,42,.10)}
.__C__ h3{margin:0 0 18px;font-size:20px;color:#0f172a}
.__C__ .campo{position:relative;margin-bottom:12px}
.__C__ .campo span{position:absolute;left:13px;top:50%;transform:translateY(-50%);font-size:17px}
.__C__ input{width:100%;box-sizing:border-box;padding:13px 14px 13px 44px;border:1.5px solid #e2e8f0;border-radius:12px;background:#f8fafc;font-size:16px;outline:none;transition:.2s}
.__C__ textarea{width:100%;box-sizing:border-box;padding:13px 14px;border:1.5px solid #e2e8f0;border-radius:12px;background:#f8fafc;font-size:16px;font-family:inherit;outline:none;resize:vertical}
.__C__ input:focus,.__C__ textarea:focus{background:#fff;border-color:#0e9f6e;box-shadow:0 0 0 4px #d3f8e3}
.__C__ button{width:100%;margin-top:14px;padding:14px;border:0;border-radius:12px;background:#0e9f6e;color:#fff;font-size:16px;font-weight:bold;cursor:pointer}
.__C__ button:hover{background:#0b8457}`
},
{
  nome:"Contato minimalista", cat:"contato", classe:"form-minimal",
  desc:"Sem caixas: só uma linha embaixo de cada campo, que ganha cor ao clicar.",
  tags:["minimalista","linha","underline","elegante"],
  html:`<form class="__C__" action="#" method="post">
  <h3>Vamos conversar?</h3>
  <input name="nome" type="text" placeholder="Nome" autocomplete="name" required>
  <input name="email" type="email" placeholder="E-mail" autocomplete="email" required>
  <textarea name="mensagem" rows="3" placeholder="Mensagem" required></textarea>
  <button type="submit">Enviar →</button>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:28px;font-family:Georgia,serif;box-shadow:0 10px 30px rgba(15,23,42,.08)}
.__C__ h3{margin:0 0 8px;font-size:24px;font-weight:normal;color:#1c1917}
.__C__ input,.__C__ textarea{width:100%;box-sizing:border-box;padding:14px 2px;border:0;border-bottom:1.5px solid #d6d3d1;background:transparent;font-size:16px;font-family:inherit;outline:none;transition:.25s;color:#1c1917}
.__C__ input:focus,.__C__ textarea:focus{border-bottom-color:#b45309}
.__C__ textarea{resize:vertical}
.__C__ button{margin-top:22px;padding:12px 30px;border:1.5px solid #1c1917;border-radius:999px;background:transparent;color:#1c1917;font-size:15px;font-weight:bold;cursor:pointer;transition:.25s}
.__C__ button:hover{background:#1c1917;color:#fff}`
},
{
  nome:"Pedido de orçamento", cat:"contato", classe:"form-orcamento",
  desc:"Serviço em lista, faixa de investimento com controle deslizante e prazo.",
  tags:["orçamento","select","range","serviço"],
  html:`<form class="__C__" action="#" method="post">
  <h3>Monte seu pedido</h3>
  <label for="__C__-servico">Qual serviço você procura?</label>
  <select id="__C__-servico" name="servico" required>
    <option value="">Selecione…</option>
    <option>Site institucional</option>
    <option>Loja virtual</option>
    <option>Landing page</option>
    <option>Manutenção</option>
  </select>
  <label for="__C__-valor">Investimento previsto: <strong data-range-out>R$ 2.000</strong></label>
  <input id="__C__-valor" name="investimento" type="range" min="500" max="10000" step="500" value="2000">
  <label for="__C__-prazo">Para quando você precisa?</label>
  <input id="__C__-prazo" name="prazo" type="date">
  <button type="submit">Receber proposta</button>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:26px;font-family:Arial,sans-serif;box-shadow:0 10px 30px rgba(15,23,42,.10)}
.__C__ h3{margin:0 0 6px;font-size:20px;color:#0f172a}
.__C__ label{display:block;font-size:14px;font-weight:bold;color:#334155;margin:18px 0 7px}
.__C__ label strong{color:#ea580c}
.__C__ select,.__C__ input[type="date"]{width:100%;box-sizing:border-box;padding:12px 14px;border:1.5px solid #cbd5e1;border-radius:10px;font-size:16px;font-family:inherit;background:#fff;outline:none}
.__C__ select:focus,.__C__ input[type="date"]:focus{border-color:#ea580c;box-shadow:0 0 0 4px #ffedd5}
.__C__ input[type="range"]{width:100%;accent-color:#ea580c;height:28px}
.__C__ button{width:100%;margin-top:22px;padding:14px;border:0;border-radius:10px;background:#ea580c;color:#fff;font-size:16px;font-weight:bold;cursor:pointer}
.__C__ button:hover{background:#c2410c}`,
  js:`// Atualiza o valor mostrado ao arrastar o controle
var faixa = document.querySelector('.__C__ input[type="range"]');
var saida = document.querySelector('.__C__ [data-range-out]');
faixa.addEventListener('input', function () {
  saida.textContent = 'R$ ' + Number(faixa.value).toLocaleString('pt-BR');
});`
},
{
  nome:"Login simples", cat:"login", classe:"form-login",
  desc:"E-mail, senha, lembrar de mim e link de recuperação. Direto ao ponto.",
  tags:["entrar","senha","lembrar","acesso"],
  html:`<form class="__C__" action="#" method="post">
  <h3>Bem-vindo de volta</h3>
  <p>Entre para continuar.</p>
  <label for="__C__-email">E-mail</label>
  <input id="__C__-email" name="email" type="email" placeholder="voce@exemplo.com" autocomplete="email" required>
  <label for="__C__-senha">Senha</label>
  <input id="__C__-senha" name="senha" type="password" placeholder="••••••••" autocomplete="current-password" required>
  <div class="linha">
    <label class="lembrar"><input type="checkbox" name="lembrar"> Lembrar de mim</label>
    <a href="#">Esqueci a senha</a>
  </div>
  <button type="submit">Entrar</button>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:28px;font-family:Arial,sans-serif;box-shadow:0 10px 30px rgba(15,23,42,.10)}
.__C__ h3{margin:0;font-size:22px;color:#0f172a}
.__C__ p{margin:5px 0 8px;color:#64748b;font-size:14px}
.__C__ label{display:block;font-size:14px;font-weight:bold;color:#334155;margin:16px 0 6px}
.__C__ input[type="email"],.__C__ input[type="password"]{width:100%;box-sizing:border-box;padding:12px 14px;border:1.5px solid #cbd5e1;border-radius:10px;font-size:16px;outline:none;transition:.2s}
.__C__ input:focus{border-color:#2563eb;box-shadow:0 0 0 4px #dbeafe}
.__C__ .linha{display:flex;justify-content:space-between;align-items:center;margin:16px 0 4px;font-size:14px}
.__C__ .lembrar{display:flex;align-items:center;gap:7px;margin:0;font-weight:normal;cursor:pointer}
.__C__ .lembrar input{width:17px;height:17px;accent-color:#2563eb}
.__C__ a{color:#2563eb;text-decoration:none;font-weight:bold}
.__C__ button{width:100%;margin-top:18px;padding:14px;border:0;border-radius:10px;background:#2563eb;color:#fff;font-size:16px;font-weight:bold;cursor:pointer}
.__C__ button:hover{background:#1d4ed8}`
},
{
  nome:"Login com olhinho na senha", cat:"login", classe:"form-login-olho",
  desc:"Botão de mostrar/ocultar a senha com um JavaScript bem curtinho.",
  tags:["senha","mostrar senha","olho","js"],
  html:`<form class="__C__" action="#" method="post">
  <h3>Acesse sua conta</h3>
  <label for="__C__-email">E-mail</label>
  <input id="__C__-email" name="email" type="email" placeholder="voce@exemplo.com" autocomplete="email" required>
  <label for="__C__-senha">Senha</label>
  <div class="senha">
    <input id="__C__-senha" name="senha" type="password" placeholder="Sua senha" autocomplete="current-password" required>
    <button type="button" data-eye aria-label="Mostrar senha">👁️</button>
  </div>
  <button class="entrar" type="submit">Entrar</button>
  <p class="trocar">Ainda não tem conta? <a href="#">Cadastre-se</a></p>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:28px;font-family:Arial,sans-serif;box-shadow:0 10px 30px rgba(15,23,42,.10)}
.__C__ h3{margin:0 0 8px;font-size:22px;color:#0f172a}
.__C__ label{display:block;font-size:14px;font-weight:bold;color:#334155;margin:16px 0 6px}
.__C__ input{width:100%;box-sizing:border-box;padding:12px 14px;border:1.5px solid #cbd5e1;border-radius:10px;font-size:16px;outline:none;transition:.2s}
.__C__ input:focus{border-color:#db2777;box-shadow:0 0 0 4px #fce7f3}
.__C__ .senha{position:relative}
.__C__ .senha input{padding-right:50px}
.__C__ .senha button{position:absolute;right:6px;top:50%;transform:translateY(-50%);width:40px;height:40px;border:0;background:transparent;font-size:18px;cursor:pointer;border-radius:8px}
.__C__ .entrar{width:100%;margin-top:22px;padding:14px;border:0;border-radius:10px;background:#db2777;color:#fff;font-size:16px;font-weight:bold;cursor:pointer}
.__C__ .entrar:hover{background:#be185d}
.__C__ .trocar{text-align:center;color:#64748b;font-size:14px;margin:16px 0 0}
.__C__ .trocar a{color:#db2777;font-weight:bold;text-decoration:none}`,
  js:`// Olhinho: alterna entre mostrar e ocultar a senha
var botaoOlho = document.querySelector('.__C__ [data-eye]');
var campoSenha = document.querySelector('.__C__ input[name="senha"]');
botaoOlho.addEventListener('click', function () {
  var mostrando = campoSenha.type === 'text';
  campoSenha.type = mostrando ? 'password' : 'text';
  botaoOlho.textContent = mostrando ? '👁️' : '🙈';
});`
},
{
  nome:"Cadastro completo", cat:"login", classe:"form-cadastro",
  desc:"Nome e sobrenome lado a lado, e-mail, senha e aceite dos termos.",
  tags:["cadastro","criar conta","termos","registro"],
  html:`<form class="__C__" action="#" method="post">
  <h3>Crie sua conta</h3>
  <div class="dupla">
    <div>
      <label for="__C__-nome">Nome</label>
      <input id="__C__-nome" name="nome" type="text" placeholder="Ana" autocomplete="given-name" required>
    </div>
    <div>
      <label for="__C__-sobrenome">Sobrenome</label>
      <input id="__C__-sobrenome" name="sobrenome" type="text" placeholder="Silva" autocomplete="family-name" required>
    </div>
  </div>
  <label for="__C__-email">E-mail</label>
  <input id="__C__-email" name="email" type="email" placeholder="voce@exemplo.com" autocomplete="email" required>
  <label for="__C__-senha">Crie uma senha</label>
  <input id="__C__-senha" name="senha" type="password" placeholder="Mínimo de 8 caracteres" minlength="8" autocomplete="new-password" required>
  <label class="termos"><input type="checkbox" required> Aceito os <a href="#">termos de uso</a></label>
  <button type="submit">Criar conta grátis</button>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:28px;font-family:Arial,sans-serif;box-shadow:0 10px 30px rgba(15,23,42,.10)}
.__C__ h3{margin:0 0 8px;font-size:22px;color:#0f172a}
.__C__ label{display:block;font-size:14px;font-weight:bold;color:#334155;margin:16px 0 6px}
.__C__ input[type="text"],.__C__ input[type="email"],.__C__ input[type="password"]{width:100%;box-sizing:border-box;padding:12px 14px;border:1.5px solid #cbd5e1;border-radius:10px;font-size:16px;outline:none;transition:.2s}
.__C__ input:focus{border-color:#0891b2;box-shadow:0 0 0 4px #cffafe}
.__C__ .dupla{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.__C__ .termos{display:flex;align-items:center;gap:8px;font-weight:normal;font-size:14px;cursor:pointer}
.__C__ .termos input{width:17px;height:17px;accent-color:#0891b2}
.__C__ .termos a{color:#0891b2;font-weight:bold}
.__C__ button{width:100%;margin-top:20px;padding:14px;border:0;border-radius:10px;background:#0891b2;color:#fff;font-size:16px;font-weight:bold;cursor:pointer}
.__C__ button:hover{background:#0e7490}
@media (max-width:480px){.__C__ .dupla{grid-template-columns:1fr}}`
},
{
  nome:"Login escuro com degradê", cat:"login", classe:"form-login-dark",
  desc:"Cartão escuro sobre degradê, campos translúcidos — cara de app moderno.",
  tags:["dark","escuro","degradê","glass"],
  html:`<div class="__C__-fundo">
  <form class="__C__" action="#" method="post">
    <h3>Área do cliente</h3>
    <input name="email" type="email" placeholder="Seu e-mail" autocomplete="email" required>
    <input name="senha" type="password" placeholder="Sua senha" autocomplete="current-password" required>
    <button type="submit">Entrar</button>
    <a href="#">Esqueci minha senha</a>
  </form>
</div>`,
  css:`.__C__-fundo{background:linear-gradient(135deg,#312e81,#7c3aed 55%,#db2777);border-radius:18px;padding:26px}
.__C__{background:rgba(15,23,42,.55);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.25);border-radius:16px;padding:26px;font-family:Arial,sans-serif}
.__C__ h3{margin:0 0 18px;color:#fff;font-size:21px;text-align:center}
.__C__ input{width:100%;box-sizing:border-box;padding:13px 15px;margin-bottom:12px;border:1px solid rgba(255,255,255,.35);border-radius:11px;background:rgba(255,255,255,.12);color:#fff;font-size:16px;outline:none}
.__C__ input::placeholder{color:rgba(255,255,255,.75)}
.__C__ input:focus{border-color:#fff;background:rgba(255,255,255,.2)}
.__C__ button{width:100%;padding:14px;border:0;border-radius:11px;background:#fff;color:#4c1d95;font-size:16px;font-weight:bold;cursor:pointer;transition:.2s}
.__C__ button:hover{transform:translateY(-1px)}
.__C__ a{display:block;text-align:center;margin-top:14px;color:#e9d5ff;font-size:14px;text-decoration:none}`
},
{
  nome:"Código de verificação", cat:"login", classe:"form-codigo",
  desc:"Quatro caixinhas que pulam sozinhas para a próxima ao digitar o código.",
  tags:["otp","código","verificação","sms","js"],
  html:`<form class="__C__" action="#" method="post">
  <h3>Digite o código</h3>
  <p>Enviamos um código de 4 dígitos para o seu WhatsApp.</p>
  <div class="caixas" data-otp>
    <input type="text" inputmode="numeric" maxlength="1" aria-label="Primeiro dígito">
    <input type="text" inputmode="numeric" maxlength="1" aria-label="Segundo dígito">
    <input type="text" inputmode="numeric" maxlength="1" aria-label="Terceiro dígito">
    <input type="text" inputmode="numeric" maxlength="1" aria-label="Quarto dígito">
  </div>
  <button type="submit">Confirmar código</button>
  <p class="reenviar">Não recebeu? <a href="#">Reenviar código</a></p>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:28px;font-family:Arial,sans-serif;text-align:center;box-shadow:0 10px 30px rgba(15,23,42,.10)}
.__C__ h3{margin:0;font-size:22px;color:#0f172a}
.__C__ p{color:#64748b;font-size:14px;margin:8px 0 20px}
.__C__ .caixas{display:flex;gap:10px;justify-content:center}
.__C__ .caixas input{width:58px;height:66px;text-align:center;font-size:28px;font-weight:bold;border:2px solid #cbd5e1;border-radius:14px;outline:none;transition:.2s;color:#0f172a}
.__C__ .caixas input:focus{border-color:#16a34a;box-shadow:0 0 0 4px #dcfce7}
.__C__ button{width:100%;margin-top:22px;padding:14px;border:0;border-radius:11px;background:#16a34a;color:#fff;font-size:16px;font-weight:bold;cursor:pointer}
.__C__ button:hover{background:#15803d}
.__C__ .reenviar{margin:16px 0 0}
.__C__ .reenviar a{color:#16a34a;font-weight:bold;text-decoration:none}`,
  js:`// Pula para a próxima caixinha ao digitar; volta com Backspace
var caixas = document.querySelectorAll('.__C__ [data-otp] input');
caixas.forEach(function (caixa, i) {
  caixa.addEventListener('input', function () {
    caixa.value = caixa.value.replace(/[^0-9]/g, '');
    if (caixa.value && i < caixas.length - 1) caixas[i + 1].focus();
  });
  caixa.addEventListener('keydown', function (e) {
    if (e.key === 'Backspace' && !caixa.value && i > 0) caixas[i - 1].focus();
  });
});`
},
{
  nome:"Barra de busca", cat:"busca", classe:"form-busca",
  desc:"Campo arredondado com lupa e botão colado — para topo de site ou loja.",
  tags:["pesquisar","lupa","search","loja"],
  html:`<form class="__C__" action="#" method="get" role="search">
  <span class="lupa">🔍</span>
  <input name="q" type="search" placeholder="Buscar produtos, serviços…" aria-label="Buscar">
  <button type="submit">Buscar</button>
</form>`,
  css:`.__C__{display:flex;align-items:center;gap:8px;background:#fff;border:2px solid #e2e8f0;border-radius:999px;padding:5px 5px 5px 18px;font-family:Arial,sans-serif;transition:.2s}
.__C__{box-shadow:0 8px 24px rgba(15,23,42,.07)}
.__C__:focus-within{border-color:#2563eb;box-shadow:0 0 0 4px #dbeafe}
.__C__ .lupa{font-size:17px}
.__C__ input{flex:1;min-width:0;border:0;outline:none;font-size:16px;background:transparent;color:#0f172a}
.__C__ button{flex:none;padding:11px 24px;border:0;border-radius:999px;background:#2563eb;color:#fff;font-size:15px;font-weight:bold;cursor:pointer}
.__C__ button:hover{background:#1d4ed8}`
},
{
  nome:"Newsletter em linha", cat:"busca", classe:"form-news-linha",
  desc:"E-mail e botão na mesma linha — perfeita para o rodapé do site.",
  tags:["newsletter","email","rodapé","assinar"],
  html:`<form class="__C__" action="#" method="post">
  <div class="texto">
    <strong>Receba nossas novidades</strong>
    <span>Uma vez por semana, sem spam.</span>
  </div>
  <div class="linha">
    <input name="email" type="email" placeholder="Seu melhor e-mail" autocomplete="email" required aria-label="Seu e-mail">
    <button type="submit">Assinar</button>
  </div>
</form>`,
  css:`.__C__{background:#0f172a;border-radius:16px;padding:24px;font-family:Arial,sans-serif}
.__C__ .texto strong{display:block;color:#fff;font-size:18px}
.__C__ .texto span{color:#94a3b8;font-size:14px}
.__C__ .linha{display:flex;gap:8px;margin-top:16px}
.__C__ input{flex:1;min-width:0;box-sizing:border-box;padding:13px 15px;border:1.5px solid #334155;border-radius:11px;background:#1e293b;color:#fff;font-size:16px;outline:none}
.__C__ input::placeholder{color:#94a3b8}
.__C__ input:focus{border-color:#f59e0b}
.__C__ button{flex:none;padding:13px 22px;border:0;border-radius:11px;background:#f59e0b;color:#1c1005;font-size:15px;font-weight:bold;cursor:pointer}
.__C__ button:hover{background:#d97706}
@media (max-width:480px){.__C__ .linha{flex-direction:column}}`
},
{
  nome:"Newsletter em cartão degradê", cat:"busca", classe:"form-news-card",
  desc:"Cartão chamativo com degradê para captar e-mails no meio da página.",
  tags:["newsletter","degradê","captura","leads"],
  html:`<form class="__C__" action="#" method="post">
  <span class="selo">🎁 Grátis</span>
  <h3>Baixe o guia completo</h3>
  <p>Deixe seu e-mail e receba o material agora mesmo.</p>
  <input name="nome" type="text" placeholder="Seu nome" autocomplete="name" required>
  <input name="email" type="email" placeholder="Seu e-mail" autocomplete="email" required>
  <button type="submit">Quero receber →</button>
  <small>Seus dados estão seguros. Cancele quando quiser.</small>
</form>`,
  css:`.__C__{background:linear-gradient(140deg,#0ea5e9,#2563eb 60%,#7c3aed);border-radius:18px;padding:28px;font-family:Arial,sans-serif;text-align:center;box-shadow:0 16px 36px rgba(37,99,235,.35)}
.__C__ .selo{display:inline-block;background:rgba(255,255,255,.22);color:#fff;font-size:13px;font-weight:bold;padding:5px 13px;border-radius:999px}
.__C__ h3{margin:14px 0 6px;color:#fff;font-size:24px}
.__C__ p{margin:0 0 18px;color:#dbeafe;font-size:15px}
.__C__ input{width:100%;box-sizing:border-box;padding:13px 15px;margin-bottom:10px;border:0;border-radius:11px;font-size:16px;outline:none}
.__C__ input:focus{box-shadow:0 0 0 4px rgba(255,255,255,.45)}
.__C__ button{width:100%;padding:15px;border:0;border-radius:11px;background:#facc15;color:#422006;font-size:16px;font-weight:bold;cursor:pointer;transition:.2s}
.__C__ button:hover{transform:translateY(-1px);background:#eab308}
.__C__ small{display:block;margin-top:13px;color:#bfdbfe;font-size:12.5px}`
},
{
  nome:"Busca com filtro", cat:"busca", classe:"form-busca-filtro",
  desc:"Categoria + palavra-chave + botão, no estilo dos sites de imóveis e vagas.",
  tags:["filtro","categoria","select","busca"],
  html:`<form class="__C__" action="#" method="get">
  <select name="categoria" aria-label="Categoria">
    <option>Todas as categorias</option>
    <option>Eletrônicos</option>
    <option>Casa e jardim</option>
    <option>Beleza</option>
    <option>Esporte</option>
  </select>
  <input name="q" type="search" placeholder="O que você procura?" aria-label="Termo de busca">
  <button type="submit">Procurar</button>
</form>`,
  css:`.__C__{display:flex;gap:0;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:5px;font-family:Arial,sans-serif;box-shadow:0 10px 28px rgba(15,23,42,.09)}
.__C__ select{flex:none;max-width:42%;border:0;border-right:1.5px solid #e2e8f0;background:transparent;font-size:15px;font-weight:bold;color:#334155;padding:10px;outline:none;cursor:pointer}
.__C__ input{flex:1;min-width:0;border:0;outline:none;font-size:16px;padding:10px 12px;color:#0f172a}
.__C__ button{flex:none;padding:12px 22px;border:0;border-radius:10px;background:#0f766e;color:#fff;font-size:15px;font-weight:bold;cursor:pointer}
.__C__ button:hover{background:#115e59}
@media (max-width:520px){.__C__{flex-wrap:wrap}.__C__ select{max-width:none;width:100%;border-right:0;border-bottom:1.5px solid #e2e8f0}.__C__ button{width:100%}}`
},
{
  nome:"Campo com estados de validação", cat:"campos", classe:"campo-estados",
  desc:"Normal, sucesso e erro — com texto de ajuda embaixo de cada campo.",
  tags:["validação","erro","sucesso","ajuda"],
  html:`<form class="__C__" action="#" method="post">
  <label for="__C__-usuario">Nome de usuário</label>
  <input id="__C__-usuario" name="usuario" type="text" placeholder="ex.: ana.silva">
  <small class="ajuda">Use letras, números e ponto.</small>

  <label for="__C__-email">E-mail</label>
  <input id="__C__-email" class="ok" name="email" type="email" value="ana@exemplo.com">
  <small class="ajuda sucesso">✓ E-mail válido.</small>

  <label for="__C__-senha">Senha</label>
  <input id="__C__-senha" class="erro" name="senha" type="password" value="123">
  <small class="ajuda falha">✕ A senha precisa de pelo menos 8 caracteres.</small>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:26px;font-family:Arial,sans-serif;box-shadow:0 10px 30px rgba(15,23,42,.10)}
.__C__ label{display:block;font-size:14px;font-weight:bold;color:#334155;margin:16px 0 6px}
.__C__ label:first-child{margin-top:0}
.__C__ input{width:100%;box-sizing:border-box;padding:12px 14px;border:1.5px solid #cbd5e1;border-radius:10px;font-size:16px;outline:none;transition:.2s}
.__C__ input:focus{border-color:#2563eb;box-shadow:0 0 0 4px #dbeafe}
.__C__ input.ok{border-color:#16a34a;background:#f0fdf4}
.__C__ input.erro{border-color:#dc2626;background:#fef2f2}
.__C__ .ajuda{display:block;font-size:13px;color:#64748b;margin-top:6px}
.__C__ .ajuda.sucesso{color:#16a34a;font-weight:bold}
.__C__ .ajuda.falha{color:#dc2626;font-weight:bold}`
},
{
  nome:"Mensagem com contador", cat:"campos", classe:"campo-contador",
  desc:"Textarea que conta os caracteres e avisa quando chega perto do limite.",
  tags:["textarea","contador","limite","js"],
  html:`<form class="__C__" action="#" method="post">
  <label for="__C__-msg">Sua avaliação</label>
  <textarea id="__C__-msg" name="avaliacao" rows="4" maxlength="200" placeholder="Conte como foi sua experiência…" data-count></textarea>
  <div class="rodape">
    <span>Seja breve e sincero 💬</span>
    <strong data-count-out>0 / 200</strong>
  </div>
  <button type="submit">Publicar avaliação</button>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:26px;font-family:Arial,sans-serif;box-shadow:0 10px 30px rgba(15,23,42,.10)}
.__C__ label{display:block;font-size:15px;font-weight:bold;color:#0f172a;margin-bottom:8px}
.__C__ textarea{width:100%;box-sizing:border-box;padding:13px 15px;border:1.5px solid #cbd5e1;border-radius:12px;font-size:16px;font-family:inherit;outline:none;resize:vertical;transition:.2s}
.__C__ textarea:focus{border-color:#9333ea;box-shadow:0 0 0 4px #f3e8ff}
.__C__ .rodape{display:flex;justify-content:space-between;font-size:13px;color:#64748b;margin-top:7px}
.__C__ .rodape strong{color:#9333ea}
.__C__ .rodape strong.perto{color:#dc2626}
.__C__ button{width:100%;margin-top:16px;padding:13px;border:0;border-radius:11px;background:#9333ea;color:#fff;font-size:15.5px;font-weight:bold;cursor:pointer}
.__C__ button:hover{background:#7e22ce}`,
  js:`// Contador de caracteres da caixa de texto
var caixa = document.querySelector('.__C__ [data-count]');
var contador = document.querySelector('.__C__ [data-count-out]');
caixa.addEventListener('input', function () {
  contador.textContent = caixa.value.length + ' / ' + caixa.maxLength;
  contador.classList.toggle('perto', caixa.value.length > caixa.maxLength - 20);
});`
},
{
  nome:"Campo de preço com prefixo", cat:"campos", classe:"campo-preco",
  desc:"R$ fixo dentro do campo e ,00 no final — ideal para cadastro de produto.",
  tags:["preço","dinheiro","prefixo","produto"],
  html:`<form class="__C__" action="#" method="post">
  <label for="__C__-produto">Nome do produto</label>
  <input id="__C__-produto" name="produto" type="text" placeholder="Ex.: Camiseta básica">
  <label for="__C__-preco">Preço de venda</label>
  <div class="preco">
    <span class="prefixo">R$</span>
    <input id="__C__-preco" name="preco" type="number" min="0" step="0.01" placeholder="0">
    <span class="sufixo">,00</span>
  </div>
  <label for="__C__-estoque">Quantidade em estoque</label>
  <input id="__C__-estoque" name="estoque" type="number" min="0" placeholder="0">
  <button type="submit">Salvar produto</button>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:26px;font-family:Arial,sans-serif;box-shadow:0 10px 30px rgba(15,23,42,.10)}
.__C__ label{display:block;font-size:14px;font-weight:bold;color:#334155;margin:16px 0 6px}
.__C__ label:first-child{margin-top:0}
.__C__ input{width:100%;box-sizing:border-box;padding:12px 14px;border:1.5px solid #cbd5e1;border-radius:10px;font-size:16px;outline:none;transition:.2s}
.__C__ input:focus{border-color:#16a34a;box-shadow:0 0 0 4px #dcfce7}
.__C__ .preco{display:flex;align-items:stretch;border:1.5px solid #cbd5e1;border-radius:10px;overflow:hidden;transition:.2s}
.__C__ .preco:focus-within{border-color:#16a34a;box-shadow:0 0 0 4px #dcfce7}
.__C__ .preco span{display:flex;align-items:center;padding:0 14px;background:#f0fdf4;color:#15803d;font-weight:bold}
.__C__ .preco input{border:0;border-radius:0;box-shadow:none!important;text-align:right;font-weight:bold}
.__C__ button{width:100%;margin-top:20px;padding:14px;border:0;border-radius:10px;background:#16a34a;color:#fff;font-size:16px;font-weight:bold;cursor:pointer}
.__C__ button:hover{background:#15803d}`
},
{
  nome:"Envio de arquivo", cat:"campos", classe:"campo-upload",
  desc:"Área tracejada para clicar e escolher foto ou documento, mostrando o nome do arquivo.",
  tags:["upload","arquivo","foto","anexo","js"],
  html:`<form class="__C__" action="#" method="post" enctype="multipart/form-data">
  <label class="area" for="__C__-arquivo">
    <span class="icone">📎</span>
    <strong>Clique para escolher um arquivo</strong>
    <small>Foto, PDF ou documento — até 10 MB</small>
    <span class="nome" data-file-name>Nenhum arquivo selecionado</span>
  </label>
  <input id="__C__-arquivo" name="arquivo" type="file" data-file hidden>
  <button type="submit">Enviar arquivo</button>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:26px;font-family:Arial,sans-serif;box-shadow:0 10px 30px rgba(15,23,42,.10)}
.__C__ .area{display:block;text-align:center;border:2px dashed #93c5fd;border-radius:14px;background:#eff6ff;padding:28px 18px;cursor:pointer;transition:.2s}
.__C__ .area:hover{border-color:#2563eb;background:#dbeafe}
.__C__ .icone{font-size:34px;display:block}
.__C__ .area strong{display:block;color:#1e3a8a;margin:8px 0 3px;font-size:16px}
.__C__ .area small{color:#64748b;font-size:13px}
.__C__ .nome{display:block;margin-top:14px;font-size:13.5px;font-weight:bold;color:#2563eb;word-break:break-all}
.__C__ button{width:100%;margin-top:16px;padding:14px;border:0;border-radius:11px;background:#2563eb;color:#fff;font-size:16px;font-weight:bold;cursor:pointer}
.__C__ button:hover{background:#1d4ed8}`,
  js:`// Mostra o nome do arquivo escolhido
var entrada = document.querySelector('.__C__ [data-file]');
var nomeArquivo = document.querySelector('.__C__ [data-file-name]');
entrada.addEventListener('change', function () {
  nomeArquivo.textContent = entrada.files.length
    ? '📄 ' + entrada.files[0].name
    : 'Nenhum arquivo selecionado';
});`
},
{
  nome:"Quantidade com botões + e −", cat:"campos", classe:"campo-quantidade",
  desc:"Seletor de quantidade de loja, com limite mínimo de 1.",
  tags:["quantidade","carrinho","loja","stepper","js"],
  html:`<form class="__C__" action="#" method="post">
  <div class="produto">
    <span class="foto">👕</span>
    <div>
      <strong>Camiseta básica</strong>
      <small>R$ 49,90 cada</small>
    </div>
  </div>
  <div class="linha">
    <span>Quantidade</span>
    <div class="seletor" data-stepper>
      <button type="button" data-step="-1" aria-label="Diminuir">−</button>
      <input name="quantidade" type="number" value="1" min="1" max="99" aria-label="Quantidade">
      <button type="button" data-step="1" aria-label="Aumentar">+</button>
    </div>
  </div>
  <button class="comprar" type="submit">Adicionar ao carrinho</button>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:26px;font-family:Arial,sans-serif;box-shadow:0 10px 30px rgba(15,23,42,.10)}
.__C__ .produto{display:flex;align-items:center;gap:14px}
.__C__ .foto{font-size:34px;background:#f1f5f9;border-radius:14px;width:64px;height:64px;display:flex;align-items:center;justify-content:center}
.__C__ .produto strong{display:block;color:#0f172a;font-size:17px}
.__C__ .produto small{color:#16a34a;font-weight:bold;font-size:14px}
.__C__ .linha{display:flex;justify-content:space-between;align-items:center;margin:22px 0;font-weight:bold;color:#334155}
.__C__ .seletor{display:flex;align-items:center;border:1.5px solid #cbd5e1;border-radius:999px;overflow:hidden}
.__C__ .seletor button{width:42px;height:42px;border:0;background:#f8fafc;font-size:20px;font-weight:bold;cursor:pointer;color:#0f172a}
.__C__ .seletor button:hover{background:#e2e8f0}
.__C__ .seletor input{width:52px;border:0;text-align:center;font-size:17px;font-weight:bold;outline:none;-moz-appearance:textfield}
.__C__ .comprar{width:100%;padding:14px;border:0;border-radius:11px;background:#f97316;color:#fff;font-size:16px;font-weight:bold;cursor:pointer}
.__C__ .comprar:hover{background:#ea580c}`,
  js:`// Botões + e − da quantidade (mínimo 1, máximo 99)
var campoQtd = document.querySelector('.__C__ [data-stepper] input');
document.querySelectorAll('.__C__ [data-step]').forEach(function (botao) {
  botao.addEventListener('click', function () {
    var novo = Number(campoQtd.value || 1) + Number(botao.dataset.step);
    campoQtd.value = Math.min(99, Math.max(1, novo));
  });
});`
},
{
  nome:"Checkbox personalizado", cat:"escolhas", classe:"escolha-checkbox",
  desc:"Caixinhas grandes e coloridas para escolher vários interesses de uma vez.",
  tags:["checkbox","múltipla escolha","interesses"],
  html:`<form class="__C__" action="#" method="post">
  <h3>O que você quer receber?</h3>
  <label><input type="checkbox" name="interesse" value="promocoes" checked><span class="caixa"></span> Promoções e cupons 🏷️</label>
  <label><input type="checkbox" name="interesse" value="novidades"><span class="caixa"></span> Novidades e lançamentos ✨</label>
  <label><input type="checkbox" name="interesse" value="dicas"><span class="caixa"></span> Dicas e tutoriais 💡</label>
  <label><input type="checkbox" name="interesse" value="eventos"><span class="caixa"></span> Eventos e lives 🎥</label>
  <button type="submit">Salvar preferências</button>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:26px;font-family:Arial,sans-serif;box-shadow:0 10px 30px rgba(15,23,42,.10)}
.__C__ h3{margin:0 0 16px;font-size:19px;color:#0f172a}
.__C__ label{display:flex;align-items:center;gap:12px;padding:13px 15px;margin-bottom:9px;border:1.5px solid #e2e8f0;border-radius:12px;cursor:pointer;font-size:15.5px;color:#1e293b;transition:.2s}
.__C__ label:hover{border-color:#7c3aed}
.__C__ input{position:absolute;opacity:0}
.__C__ .caixa{flex:none;width:24px;height:24px;border:2px solid #cbd5e1;border-radius:7px;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:bold;transition:.2s}
.__C__ input:checked+.caixa{background:#7c3aed;border-color:#7c3aed}
.__C__ input:checked+.caixa::after{content:"✓"}
.__C__ label:has(input:checked){border-color:#7c3aed;background:#f5f3ff;font-weight:bold}
.__C__ button{width:100%;margin-top:12px;padding:14px;border:0;border-radius:11px;background:#7c3aed;color:#fff;font-size:16px;font-weight:bold;cursor:pointer}
.__C__ button:hover{background:#6d28d9}`
},
{
  nome:"Planos em cartões (radio)", cat:"escolhas", classe:"escolha-planos",
  desc:"Escolha única em cartões que acendem — ótimo para planos e tamanhos.",
  tags:["radio","planos","preço","assinatura"],
  html:`<form class="__C__" action="#" method="post">
  <h3>Escolha seu plano</h3>
  <label>
    <input type="radio" name="plano" value="basico">
    <span class="cartao"><strong>Básico</strong><small>Para começar</small><b>R$ 19<small>/mês</small></b></span>
  </label>
  <label>
    <input type="radio" name="plano" value="pro" checked>
    <span class="cartao destaque"><em>Mais escolhido</em><strong>Profissional</strong><small>Para crescer</small><b>R$ 49<small>/mês</small></b></span>
  </label>
  <label>
    <input type="radio" name="plano" value="premium">
    <span class="cartao"><strong>Premium</strong><small>Sem limites</small><b>R$ 99<small>/mês</small></b></span>
  </label>
  <button type="submit">Assinar agora</button>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:26px;font-family:Arial,sans-serif;box-shadow:0 10px 30px rgba(15,23,42,.10)}
.__C__ h3{margin:0 0 16px;font-size:19px;color:#0f172a}
.__C__ label{display:block;margin-bottom:10px;cursor:pointer}
.__C__ input{position:absolute;opacity:0}
.__C__ .cartao{position:relative;display:flex;flex-direction:column;gap:2px;border:2px solid #e2e8f0;border-radius:14px;padding:16px 18px;transition:.2s}
.__C__ .cartao strong{font-size:17px;color:#0f172a}
.__C__ .cartao small{color:#64748b;font-size:13.5px}
.__C__ .cartao b{font-size:24px;color:#2563eb;margin-top:6px}
.__C__ .cartao b small{font-size:14px;color:#64748b}
.__C__ .cartao em{position:absolute;top:-11px;right:14px;background:#f59e0b;color:#451a03;font-style:normal;font-size:12px;font-weight:bold;padding:3px 11px;border-radius:999px}
.__C__ input:checked+.cartao{border-color:#2563eb;background:#eff6ff;box-shadow:0 0 0 4px #dbeafe}
.__C__ button{width:100%;margin-top:10px;padding:14px;border:0;border-radius:11px;background:#2563eb;color:#fff;font-size:16px;font-weight:bold;cursor:pointer}
.__C__ button:hover{background:#1d4ed8}`
},
{
  nome:"Select estilizado", cat:"escolhas", classe:"escolha-select",
  desc:"Lista de opções com seta própria, sem aquele visual padrão do navegador.",
  tags:["select","lista","dropdown","opções"],
  html:`<form class="__C__" action="#" method="post">
  <label for="__C__-cidade">Sua cidade</label>
  <div class="lista">
    <select id="__C__-cidade" name="cidade" required>
      <option value="">Selecione a cidade…</option>
      <option>Ponta Grossa</option>
      <option>Curitiba</option>
      <option>São Paulo</option>
      <option>Outra cidade</option>
    </select>
  </div>
  <label for="__C__-horario">Horário preferido</label>
  <div class="lista">
    <select id="__C__-horario" name="horario">
      <option>Manhã (8h às 12h)</option>
      <option>Tarde (13h às 18h)</option>
      <option>Noite (18h às 21h)</option>
    </select>
  </div>
  <button type="submit">Confirmar agendamento</button>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:26px;font-family:Arial,sans-serif;box-shadow:0 10px 30px rgba(15,23,42,.10)}
.__C__ label{display:block;font-size:14px;font-weight:bold;color:#334155;margin:16px 0 7px}
.__C__ label:first-child{margin-top:0}
.__C__ .lista{position:relative}
.__C__ .lista::after{content:"▾";position:absolute;right:16px;top:50%;transform:translateY(-50%);color:#0f766e;font-size:19px;pointer-events:none}
.__C__ select{width:100%;box-sizing:border-box;appearance:none;-webkit-appearance:none;padding:13px 44px 13px 15px;border:1.5px solid #cbd5e1;border-radius:11px;background:#f0fdfa;font-size:16px;font-family:inherit;color:#0f172a;outline:none;cursor:pointer;transition:.2s}
.__C__ select:focus{border-color:#0f766e;box-shadow:0 0 0 4px #ccfbf1;background:#fff}
.__C__ button{width:100%;margin-top:22px;padding:14px;border:0;border-radius:11px;background:#0f766e;color:#fff;font-size:16px;font-weight:bold;cursor:pointer}
.__C__ button:hover{background:#115e59}`
},
{
  nome:"Interruptores de preferência", cat:"escolhas", classe:"escolha-switch",
  desc:"Chavinhas liga/desliga para notificações e configurações da conta.",
  tags:["switch","toggle","notificações","configuração"],
  html:`<form class="__C__" action="#" method="post">
  <h3>Notificações</h3>
  <label>
    <span><strong>Novos pedidos</strong><small>Avisar a cada venda</small></span>
    <input type="checkbox" name="pedidos" checked><span class="chave"></span>
  </label>
  <label>
    <span><strong>Promoções</strong><small>Ofertas e cupons</small></span>
    <input type="checkbox" name="promocoes"><span class="chave"></span>
  </label>
  <label>
    <span><strong>Resumo semanal</strong><small>Toda segunda-feira</small></span>
    <input type="checkbox" name="resumo" checked><span class="chave"></span>
  </label>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:26px;font-family:Arial,sans-serif;box-shadow:0 10px 30px rgba(15,23,42,.10)}
.__C__ h3{margin:0 0 8px;font-size:19px;color:#0f172a}
.__C__ label{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:15px 2px;border-bottom:1px solid #f1f5f9;cursor:pointer}
.__C__ label:last-child{border-bottom:0}
.__C__ label strong{display:block;color:#1e293b;font-size:15.5px}
.__C__ label small{color:#64748b;font-size:13px}
.__C__ input{position:absolute;opacity:0}
.__C__ .chave{flex:none;width:52px;height:30px;border-radius:999px;background:#cbd5e1;position:relative;transition:.25s}
.__C__ .chave::after{content:"";position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.25);transition:.25s}
.__C__ input:checked+.chave{background:#16a34a}
.__C__ input:checked+.chave::after{left:25px}`
},
{
  nome:"Avaliação com estrelas", cat:"escolhas", classe:"escolha-estrelas",
  desc:"Cinco estrelas clicáveis que guardam a nota num campo escondido.",
  tags:["estrelas","avaliação","nota","rating","js"],
  html:`<form class="__C__" action="#" method="post">
  <h3>Como foi seu atendimento?</h3>
  <div class="estrelas" data-stars>
    <button type="button" data-star="1" aria-label="1 estrela">★</button>
    <button type="button" data-star="2" aria-label="2 estrelas">★</button>
    <button type="button" data-star="3" aria-label="3 estrelas">★</button>
    <button type="button" data-star="4" aria-label="4 estrelas">★</button>
    <button type="button" data-star="5" aria-label="5 estrelas">★</button>
  </div>
  <p class="legenda" data-stars-out>Toque numa estrela para avaliar</p>
  <input type="hidden" name="nota" value="0">
  <button class="enviar" type="submit">Enviar avaliação</button>
</form>`,
  css:`.__C__{background:#fff;border-radius:16px;padding:28px;font-family:Arial,sans-serif;text-align:center;box-shadow:0 10px 30px rgba(15,23,42,.10)}
.__C__ h3{margin:0 0 14px;font-size:19px;color:#0f172a}
.__C__ .estrelas{display:flex;justify-content:center;gap:4px}
.__C__ .estrelas button{border:0;background:transparent;font-size:42px;line-height:1;color:#e2e8f0;cursor:pointer;padding:4px;transition:.15s}
.__C__ .estrelas button:hover{transform:scale(1.15)}
.__C__ .estrelas button.acesa{color:#f59e0b}
.__C__ .legenda{color:#64748b;font-size:14px;margin:10px 0 18px;min-height:20px}
.__C__ .enviar{width:100%;padding:14px;border:0;border-radius:11px;background:#f59e0b;color:#451a03;font-size:16px;font-weight:bold;cursor:pointer}
.__C__ .enviar:hover{background:#d97706}`,
  js:`// Estrelas: pinta até a clicada e guarda a nota no campo escondido
var textos = ['Toque numa estrela para avaliar','Ruim 😞','Regular 😐','Bom 🙂','Muito bom 😊','Excelente! 🤩'];
var estrelas = document.querySelectorAll('.__C__ [data-star]');
var legenda = document.querySelector('.__C__ [data-stars-out]');
var campoNota = document.querySelector('.__C__ input[name="nota"]');
estrelas.forEach(function (estrela) {
  estrela.addEventListener('click', function () {
    var nota = Number(estrela.dataset.star);
    campoNota.value = nota;
    legenda.textContent = textos[nota];
    estrelas.forEach(function (e) {
      e.classList.toggle('acesa', Number(e.dataset.star) <= nota);
    });
  });
});`
}
];

/* ---------- lógica da vitrine ---------- */
function trocar(texto, de, para){ return texto.split(de).join(para); }
function normalizar(s){ return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""); }
function escapar(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

/* tema */
var temaBtn = document.getElementById("tema");
function aplicarTema(escuro){
  document.documentElement.setAttribute("data-theme", escuro ? "dark" : "light");
  temaBtn.textContent = escuro ? "☀️ Claro" : "🌙 Escuro";
}
aplicarTema(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
temaBtn.addEventListener("click", function(){
  aplicarTema(document.documentElement.getAttribute("data-theme") !== "dark");
});

/* injeta o CSS de cada modelo com classe única para a prévia */
document.getElementById("estilos-modelos").textContent = MODELOS.map(function(m, i){
  return trocar(m.css, "__C__", "fm" + i);
}).join("\n");

var grid = document.getElementById("grid");
var chipsEl = document.getElementById("chips");
var buscaEl = document.getElementById("busca");
var contadorEl = document.getElementById("contador");
var vazioEl = document.getElementById("vazio");
var filtro = "todos";

function montarChips(){
  var html = '<button class="chip' + (filtro==="todos" ? " active" : "") + '" data-filtro="todos" type="button">Todos<span class="n">' + MODELOS.length + '</span></button>';
  Object.keys(CATEGORIAS).forEach(function(cat){
    var n = MODELOS.filter(function(m){ return m.cat === cat; }).length;
    html += '<button class="chip' + (filtro===cat ? " active" : "") + '" data-filtro="' + cat + '" type="button">' + CATEGORIAS[cat] + '<span class="n">' + n + '</span></button>';
  });
  chipsEl.innerHTML = html;
}

function renderizar(){
  var termo = normalizar(buscaEl.value.trim());
  var visiveis = MODELOS.map(function(m, i){ return {m:m, i:i}; }).filter(function(item){
    if (filtro !== "todos" && item.m.cat !== filtro) return false;
    if (!termo) return true;
    var texto = normalizar(item.m.nome + " " + item.m.desc + " " + CATEGORIAS[item.m.cat] + " " + item.m.tags.join(" "));
    return termo.split(/\s+/).every(function(p){ return texto.indexOf(p) !== -1; });
  });
  contadorEl.textContent = visiveis.length === MODELOS.length
    ? "Mostrando os " + MODELOS.length + " modelos — todos funcionando, pode testar."
    : "Mostrando " + visiveis.length + " de " + MODELOS.length + " modelos.";
  vazioEl.style.display = visiveis.length ? "none" : "block";
  grid.innerHTML = visiveis.map(function(item){
    var m = item.m;
    return '<article class="card">' +
      '<div class="preview">' + trocar(m.html, "__C__", "fm" + item.i) + '</div>' +
      '<div class="card-body">' +
        '<div class="card-top"><h3>' + escapar(m.nome) + '</h3><span class="cat">' + CATEGORIAS[m.cat] + '</span></div>' +
        '<p class="desc">' + escapar(m.desc) + '</p>' +
        '<div class="tags">' + m.tags.map(function(t){ return '<span class="tag">' + escapar(t) + '</span>'; }).join("") +
          (m.js ? '<span class="tag">+ JavaScript</span>' : '<span class="tag">só HTML+CSS</span>') + '</div>' +
        '<div class="card-actions">' +
          '<button class="btn primary" type="button" data-ver="' + item.i + '">Ver código</button>' +
          '<button class="btn" type="button" data-copiar="' + item.i + '">Copiar tudo</button>' +
        '</div>' +
      '</div></article>';
  }).join("");
}

chipsEl.addEventListener("click", function(e){
  var btn = e.target.closest("[data-filtro]");
  if (!btn) return;
  filtro = btn.getAttribute("data-filtro");
  montarChips(); renderizar();
});
buscaEl.addEventListener("input", renderizar);

/* copiar */
var toastEl = document.getElementById("toast");
var toastTimer = null;
function toast(msg){
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toastEl.classList.remove("show"); }, 2600);
}
function copiar(texto, msg){
  function ok(){ toast(msg); }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(texto).then(ok, function(){ copiarReserva(texto); ok(); });
  } else { copiarReserva(texto); ok(); }
}
function copiarReserva(texto){
  var ta = document.createElement("textarea");
  ta.value = texto; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); } catch(e){}
  document.body.removeChild(ta);
}
function codigoDe(m, parte){
  if (parte === "html") return trocar(m.html, "__C__", m.classe);
  if (parte === "css") return trocar(m.css, "__C__", m.classe);
  return m.js ? trocar(m.js, "__C__", m.classe) : "";
}
function tudoJunto(m){
  var texto = "<!-- ===== HTML: cole no index.html ===== -->\n" + codigoDe(m, "html") +
    "\n\n/* ===== CSS: cole no style.css ===== */\n" + codigoDe(m, "css");
  if (m.js) texto += "\n\n// ===== JavaScript: cole no script.js =====\n" + codigoDe(m, "js");
  return texto;
}

/* modal */
var overlay = document.getElementById("overlay");
var atual = null, abaAtual = "html";
function abrirModal(i){
  atual = MODELOS[i]; abaAtual = "html";
  document.getElementById("modal-titulo").textContent = atual.nome;
  document.getElementById("modal-desc").textContent = atual.desc;
  document.getElementById("modal-preview").innerHTML =
    "<style>" + trocar(atual.css, "__C__", "fm" + i + "m") + "</style>" +
    trocar(atual.html, "__C__", "fm" + i + "m");
  document.getElementById("tab-js").style.display = atual.js ? "" : "none";
  document.getElementById("sem-js").style.display = atual.js ? "none" : "block";
  mostrarAba("html");
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}
function fecharModal(){
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}
function mostrarAba(aba){
  abaAtual = aba;
  document.querySelectorAll("#tabs .tab").forEach(function(t){
    t.classList.toggle("active", t.getAttribute("data-tab") === aba);
  });
  document.getElementById("codigo").textContent = codigoDe(atual, aba);
}
document.getElementById("tabs").addEventListener("click", function(e){
  var t = e.target.closest("[data-tab]");
  if (t) mostrarAba(t.getAttribute("data-tab"));
});
document.getElementById("fechar").addEventListener("click", fecharModal);
overlay.addEventListener("click", function(e){ if (e.target === overlay) fecharModal(); });
document.addEventListener("keydown", function(e){ if (e.key === "Escape") fecharModal(); });
document.getElementById("copiar-aba").addEventListener("click", function(){
  var nomes = {html:"HTML", css:"CSS", js:"JavaScript"};
  copiar(codigoDe(atual, abaAtual), nomes[abaAtual] + " de “" + atual.nome + "” copiado!");
});
document.getElementById("copiar-tudo").addEventListener("click", function(){
  copiar(tudoJunto(atual), "Código completo de “" + atual.nome + "” copiado!");
});
grid.addEventListener("click", function(e){
  var ver = e.target.closest("[data-ver]");
  var cop = e.target.closest("[data-copiar]");
  if (ver) abrirModal(Number(ver.getAttribute("data-ver")));
  if (cop) {
    var m = MODELOS[Number(cop.getAttribute("data-copiar"))];
    copiar(tudoJunto(m), "Código completo de “" + m.nome + "” copiado!");
  }
});

/* comportamentos das prévias (o mesmo que o JS copiável faz) */
document.addEventListener("submit", function(e){
  e.preventDefault();
  toast("Demonstração: nada foi enviado. Copie o código para usar no seu site 😉");
});
document.addEventListener("click", function(e){
  var link = e.target.closest('a[href="#"]');
  if (link && link.closest(".preview, .modal-preview")) e.preventDefault();

  var olho = e.target.closest("[data-eye]");
  if (olho) {
    var campo = olho.closest("form").querySelector('input[name="senha"]');
    var mostrando = campo.type === "text";
    campo.type = mostrando ? "password" : "text";
    olho.textContent = mostrando ? "👁️" : "🙈";
  }
  var passo = e.target.closest("[data-step]");
  if (passo) {
    var qtd = passo.closest("[data-stepper]").querySelector("input");
    qtd.value = Math.min(99, Math.max(1, Number(qtd.value || 1) + Number(passo.getAttribute("data-step"))));
  }
  var estrela = e.target.closest("[data-star]");
  if (estrela) {
    var form = estrela.closest("form");
    var nota = Number(estrela.getAttribute("data-star"));
    var textos = ["Toque numa estrela para avaliar","Ruim 😞","Regular 😐","Bom 🙂","Muito bom 😊","Excelente! 🤩"];
    form.querySelector("[data-stars-out]").textContent = textos[nota];
    form.querySelector('input[name="nota"]').value = nota;
    form.querySelectorAll("[data-star]").forEach(function(s){
      s.classList.toggle("acesa", Number(s.getAttribute("data-star")) <= nota);
    });
  }
});
document.addEventListener("input", function(e){
  var el = e.target;
  if (el.closest("[data-otp]")) {
    el.value = el.value.replace(/[^0-9]/g, "");
    var caixas = Array.prototype.slice.call(el.closest("[data-otp]").querySelectorAll("input"));
    var i = caixas.indexOf(el);
    if (el.value && i < caixas.length - 1) caixas[i + 1].focus();
  }
  if (el.type === "range") {
    var saida = el.closest("form").querySelector("[data-range-out]");
    if (saida) saida.textContent = "R$ " + Number(el.value).toLocaleString("pt-BR");
  }
  if (el.hasAttribute && el.hasAttribute("data-count")) {
    var contador = el.closest("form").querySelector("[data-count-out]");
    contador.textContent = el.value.length + " / " + el.maxLength;
    contador.classList.toggle("perto", el.value.length > el.maxLength - 20);
  }
});
document.addEventListener("keydown", function(e){
  var el = e.target;
  if (el.closest && el.closest("[data-otp]") && e.key === "Backspace" && !el.value) {
    var caixas = Array.prototype.slice.call(el.closest("[data-otp]").querySelectorAll("input"));
    var i = caixas.indexOf(el);
    if (i > 0) caixas[i - 1].focus();
  }
});
document.addEventListener("change", function(e){
  var el = e.target;
  if (el.hasAttribute && el.hasAttribute("data-file")) {
    el.closest("form").querySelector("[data-file-name]").textContent =
      el.files.length ? "📄 " + el.files[0].name : "Nenhum arquivo selecionado";
  }
});

montarChips();
renderizar();
