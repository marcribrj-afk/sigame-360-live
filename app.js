const perfis = {
  automotivo: {
    empresa: "REcar Auto Center • Operação Especializada",
    decisoes: new Array(
      { id: 1, titulo: "Retorno Preventivo Semestral (9 Clientes)", impacto: 8650, lucro: 2940, desc: "Acionamento personalizado para clientes na janela de revisão preventiva com disponibilidade de leva-e-traz.", aprovada: false },
      { id: 2, titulo: "Recuperação de Orçamentos Pendentes (5 Propostas)", impacto: 9750, lucro: 3315, desc: "Propostas técnicas aguardando resposta há mais de 72 horas com peças disponíveis em estoque interno.", aprovada: false }
    ),
    radar: new Array(
      { cliente: "Carlos Eduardo Mendes", escopo: "Revisão Preventiva 60.000 km", valor: 2850, tempo: "Vencida há 12 dias" },
      { cliente: "Fernanda Albuquerque", escopo: "Sistema de Freios e Suspensão", valor: 3400, tempo: "Parada há 4 dias" },
      { cliente: "Roberto Vasconcelos", escopo: "Troca de Fluido de Transmissão", valor: 2150, tempo: "Parada há 5 dias" },
      { cliente: "Mariana Costa Siqueira", escopo: "Diagnóstico Eletrônico Completo", valor: 1600, tempo: "Retorno pendente" }
    ),
    equipe: new Array(
      { nome: "Atendimento & Controle de Pátio", meta: 85, bonus: 150, cor: "#00A8E8" },
      { nome: "Equipe Técnica Especializada", meta: 79, bonus: 100, cor: "#10B981" },
      { nome: "Consultoria de Autopeças", meta: 72, bonus: 100, cor: "#F59E0B" }
    )
  },
  seguranca: {
    empresa: "FortSecurity • Proteção Patrimonial",
    decisoes: new Array(
      { id: 1, titulo: "Fechamento de Projetos de CFTV e Acesso (6 Propostas)", impacto: 11200, lucro: 3920, desc: "Propostas comerciais enviadas esta semana aguardando validação final do cliente.", aprovada: false },
      { id: 2, titulo: "Renovação e Manutenção Preventiva de Contratos", impacto: 7200, lucro: 2520, desc: "Clientes com sistemas instalados há mais de 12 meses elegíveis para revisão e expansão.", aprovada: false }
    ),
    radar: new Array(
      { cliente: "Condomínio Reserva Imperial", escopo: "Controle de Acesso Biométrico", valor: 4800, tempo: "Parada há 3 dias" },
      { cliente: "Logística Expressa RJ", escopo: "Expansão Monitoramento 24h", valor: 3600, tempo: "Parada há 5 dias" },
      { cliente: "Clínica Médica São Lucas", escopo: "Manutenção Preventiva CFTV", valor: 2800, tempo: "Janela de renovação" }
    ),
    equipe: new Array(
      { nome: "Consultoria Comercial", meta: 82, bonus: 225, cor: "#00A8E8" },
      { nome: "Técnicos de Implantação", meta: 76, bonus: 150, cor: "#10B981" },
      { nome: "Central de Monitoramento", meta: 88, bonus: 90, cor: "#F59E0B" }
    )
  },
  servicos: {
    empresa: "Operação Corporativa • Serviços Especializados",
    decisoes: new Array(
      { id: 1, titulo: "Reativação de Carteira Ativa (8 Clientes)", impacto: 9600, lucro: 3360, desc: "Clientes com ciclo de retorno vencido prontos para agendamento prioritário.", aprovada: false },
      { id: 2, titulo: "Conversão de Planos e Propostas em Aberto", impacto: 8800, lucro: 3080, desc: "Propostas apresentadas nos últimos 5 dias sem retorno definitivo.", aprovada: false }
    ),
    radar: new Array(
      { cliente: "Instituto Horizonte", escopo: "Pacote Trimestral Especializado", valor: 3200, tempo: "Parada há 4 dias" },
      { cliente: "Dr. Henrique Vasconcelos", escopo: "Renovação de Acompanhamento", valor: 2400, tempo: "Vencida há 7 dias" },
      { cliente: "Grupo Empresarial Atlântico", escopo: "Atendimento Corporativo", valor: 4000, tempo: "Parada há 6 dias" }
    ),
    equipe: new Array(
      { nome: "Relacionamento & Agenda", meta: 86, bonus: 200, cor: "#00A8E8" },
      { nome: "Especialistas de Atendimento", meta: 80, bonus: 150, cor: "#10B981" },
      { nome: "Expansão Comercial", meta: 74, bonus: 130, cor: "#F59E0B" }
    )
  }
};

let segAtual = localStorage.getItem('sigame_segmento') || 'automotivo';
if (!perfis[segAtual]) segAtual = 'automotivo';

let fatAtual = 92000;
let retidoAtual = 18400;
let lucroAtual = 0;
let horizonteAtual = '30d';
let pulso = 0;

const seriesHorizonte = {
  '30d': { labels: new Array('Sem 1', 'Sem 2', 'Sem 3', 'Projeção'), vals: new Array(28000, 59000, 92000, 118500), meta: 115000 },
  '7d':  { labels: new Array('Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'), vals: new Array(14200, 16800, 15900, 18400, 21200, 24500), meta: 19000 },
  'hoje':{ labels: new Array('08h', '10h', '12h', '14h', '16h', '18h'), vals: new Array(1800, 4200, 6900, 9400, 12800, 15600), meta: 14000 }
};
function fmtMoeda(v) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
}

function animarNumero(elId, inicio, fim, duracao) {
  const el = document.getElementById(elId);
  if (!el) return;
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duracao, 1);
    const val = Math.round(inicio + (fim - inicio) * (1 - Math.pow(1 - p, 3)));
    el.innerText = fmtMoeda(val);
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function mudarVisao(nome, btn) {
  new Array('comando', 'radar', 'equipe', 'calibragem').forEach(v => {
    const el = document.getElementById('visao-' + v);
    if (el) el.style.display = v === nome ? (v === 'comando' ? 'grid' : 'block') : 'none';
  });
  document.querySelectorAll('.nav-pills .pill-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

function trocarHorizonte(h, btn) {
  horizonteAtual = h;
  btn.parentElement.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function aplicarSegmento(seg) {
  segAtual = seg;
  localStorage.setItem('sigame_segmento', seg);
  renderTudo();
  mudarVisao('comando', document.querySelectorAll('.nav-pills .pill-btn')[0]);
}

function autorizarDecisao(id) {
  const p = perfis[segAtual];
  const item = p.decisoes.find(d => d.id === id);
  if (!item || item.aprovada) return;
  item.aprovada = true;

  const fatAnt = fatAtual;
  const retAnt = retidoAtual;
  const lucAnt = lucroAtual;

  fatAtual += item.impacto;
  retidoAtual = Math.max(0, retidoAtual - item.impacto);
  lucroAtual += item.lucro;

  animarNumero('kpi-fat', fatAnt, fatAtual, 700);
  animarNumero('kpi-parado', retAnt, retidoAtual, 700);
  animarNumero('kpi-lucro', lucAnt, lucroAtual, 700);
  document.getElementById('proj-fechamento').innerText = fmtMoeda(118500 + lucroAtual);
  renderDecisoes();
}

function simularFluxoAoVivo() {
  const fatAnt = fatAtual;
  const lucAnt = lucroAtual;
  fatAtual += 2450;
  lucroAtual += 840;
  animarNumero('kpi-fat', fatAnt, fatAtual, 600);
  animarNumero('kpi-lucro', lucAnt, lucroAtual, 600);
  document.getElementById('proj-fechamento').innerText = fmtMoeda(118500 + lucroAtual);
}

function renderDecisoes() {
  const p = perfis[segAtual];
  document.getElementById('lista-decisoes').innerHTML = p.decisoes.map(d => `
    <div class="decision-card ${d.aprovada ? 'done' : ''}">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
        <div style="font-size:14.5px; font-weight:700; color:#FFFFFF;">${d.titulo}</div>
        <span style="font-size:11px; font-weight:700; color:${d.aprovada ? '#10B981' : '#F59E0B'}; white-space:nowrap;">
          ${d.aprovada ? '● EM EXECUÇÃO' : 'AGUARDANDO OK'}
        </span>
      </div>
      <p class="text-justify" style="font-size:12.5px; color:#94A3B8; margin:8px 0 14px;">${d.desc}</p>
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding-top:12px; border-top:1px solid rgba(148,163,184,0.12);">
        <div style="display:flex; gap:16px; font-size:12px;">
          <div><span style="color:#64748B;">Receita:</span> <strong class="tabular" style="color:#FFFFFF;">${fmtMoeda(d.impacto)}</strong></div>
          <div><span style="color:#64748B;">Lucro Líquido:</span> <strong class="tabular" style="color:#10B981;">+${fmtMoeda(d.lucro)}</strong></div>
        </div>
        <button type="button" class="${d.aprovada ? 'btn-emerald' : 'btn-cyber'}" style="padding:8px 14px; font-size:12px;" onclick="autorizarDecisao(${d.id})" ${d.aprovada ? 'disabled' : ''}>
          ${d.aprovada ? '✓ Missão Ativada' : 'Autorizar Ação'}
        </button>
      </div>
    </div>
  `).join('');
}

function renderTudo() {
  const p = perfis[segAtual];
  document.getElementById('header-empresa').innerText = p.empresa;
  renderDecisoes();

  document.getElementById('tabela-radar').innerHTML = p.radar.map(r => `
    <tr>
      <td style="font-weight:700; color:#FFFFFF;">${r.cliente}</td>
      <td style="color:#CBD5E1;">${r.escopo}</td>
      <td class="tabular" style="font-weight:700; color:#00A8E8;">${fmtMoeda(r.valor)}</td>
      <td><span style="background:rgba(245,158,11,0.15); color:#F59E0B; padding:4px 10px; border-radius:6px; font-size:11px; font-weight:700;">${r.tempo}</span></td>
      <td><button type="button" class="btn-cyber" style="padding:6px 12px; font-size:11.5px;" onclick="this.className='btn-emerald'; this.innerText='✓ Acionado'; this.disabled=true;">Acionar Agora</button></td>
    </tr>
  `).join('');

  document.getElementById('grid-equipe').innerHTML = p.equipe.map(e => `
    <div class="motor-item">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span style="font-weight:700; color:#FFFFFF; font-size:14px;">${e.nome}</span>
        <span class="tabular" style="font-weight:800; color:${e.cor}; font-size:15px;">${e.meta}%</span>
      </div>
      <div class="progress-track">
        <div class="progress-bar" style="width:${e.meta}%; background:${e.cor};"></div>
      </div>
      <div style="display:flex; justify-content:space-between; margin-top:12px; font-size:12px; color:#94A3B8;">
        <span>Incentivo Acumulado</span>
        <strong class="tabular" style="color:#10B981;">${fmtMoeda(e.bonus)}</strong>
      </div>
    </div>
  `).join('');
}

const containerGrafico = document.getElementById('apex-market-chart');
const canvasGraf = document.createElement('canvas');
containerGrafico.appendChild(canvasGraf);
const gCtx = canvasGraf.getContext('2d');

function desenharGraficoVivo() {
  const w = containerGrafico.clientWidth || 640;
  const h = 265;
  const dpr = window.devicePixelRatio || 1;
  canvasGraf.width = w * dpr;
  canvasGraf.height = h * dpr;
  canvasGraf.style.width = w + 'px';
  canvasGraf.style.height = h + 'px';
  gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  gCtx.clearRect(0, 0, w, h);

  const dados = seriesHorizonte[horizonteAtual];
  const bonusFat = horizonteAtual === '30d' ? (fatAtual - 92000) : Math.round((fatAtual - 92000) * 0.25);
  const valores = dados.vals.map((v, i) => i >= dados.vals.length - 2 ? v + bonusFat : v);
  const maxVal = Math.max(...valores, dados.meta) * 1.12;

  const padL = 58, padR = 24, padT = 26, padB = 34;
  const areaW = w - padL - padR;
  const areaH = h - padT - padB;

  gCtx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
  gCtx.lineWidth = 1;
  gCtx.fillStyle = '#94A3B8';
  gCtx.font = '11px Inter, sans-serif';
  for (let i = 0; i <= 4; i++) {
    const y = padT + (areaH / 4) * i;
    const valTick = Math.round((maxVal * (1 - i / 4)) / 1000);
    gCtx.beginPath(); gCtx.moveTo(padL, y); gCtx.lineTo(w - padR, y); gCtx.stroke();
    gCtx.fillText('R$ ' + valTick + 'k', 4, y + 4);
  }

  const yMeta = padT + areaH * (1 - dados.meta / maxVal);
  gCtx.save();
  gCtx.setLineDash(new Array(6, 6));
  gCtx.strokeStyle = '#10B981';
  gCtx.lineWidth = 1.6;
  gCtx.beginPath(); gCtx.moveTo(padL, yMeta); gCtx.lineTo(w - padR, yMeta); gCtx.stroke();
  gCtx.restore();
  gCtx.fillStyle = '#10B981';
  gCtx.font = '700 11px Inter, sans-serif';
  gCtx.fillText('Meta: ' + fmtMoeda(dados.meta), padL + 8, yMeta - 7);

  const pts = valores.map((v, idx) => {
    const x = padL + (areaW / (valores.length - 1)) * idx;
    const osc = idx === valores.length - 1 ? Math.sin(pulso) * 3 : 0;
    const y = padT + areaH * (1 - v / maxVal) + osc;
    return { x, y, val: v, label: dados.labels[idx] };
  });

  const grad = gCtx.createLinearGradient(0, padT, 0, h - padB);
  grad.addColorStop(0, 'rgba(0, 168, 232, 0.38)');
  grad.addColorStop(1, 'rgba(0, 168, 232, 0.01)');

  gCtx.beginPath();
  gCtx.moveTo(pts[0].x, h - padB);
  pts.forEach(p => gCtx.lineTo(p.x, p.y));
  gCtx.lineTo(pts[pts.length - 1].x, h - padB);
  gCtx.closePath();
  gCtx.fillStyle = grad;
  gCtx.fill();

  gCtx.beginPath();
  gCtx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    const xc = (pts[i].x + pts[i - 1].x) / 2;
    const yc = (pts[i].y + pts[i - 1].y) / 2;
    gCtx.quadraticCurveTo(pts[i - 1].x, pts[i - 1].y, xc, yc);
  }
  gCtx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
  gCtx.strokeStyle = '#00A8E8';
  gCtx.lineWidth = 3;
  gCtx.shadowColor = 'rgba(0, 168, 232, 0.7)';
  gCtx.shadowBlur = 12;
  gCtx.stroke();
  gCtx.shadowBlur = 0;

  pts.forEach((p, idx) => {
    const isLast = idx === pts.length - 1;
    if (isLast) {
      gCtx.beginPath();
      gCtx.arc(p.x, p.y, 7 + Math.sin(pulso * 2) * 2.5, 0, Math.PI * 2);
      gCtx.fillStyle = 'rgba(16, 185, 129, 0.32)';
      gCtx.fill();
    }
    gCtx.beginPath();
    gCtx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
    gCtx.fillStyle = isLast ? '#10B981' : '#00A8E8';
    gCtx.fill();
    gCtx.strokeStyle = '#050914';
    gCtx.lineWidth = 1.5;
    gCtx.stroke();

    gCtx.fillStyle = isLast ? '#10B981' : '#F8FAFC';
    gCtx.font = '700 11px Inter, sans-serif';
    gCtx.textAlign = 'center';
    gCtx.fillText('R$ ' + Math.round(p.val / 1000) + 'k', p.x, p.y - 11);

    gCtx.fillStyle = '#94A3B8';
    gCtx.font = '11px Inter, sans-serif';
    gCtx.fillText(p.label, p.x, h - 10);
  });
  gCtx.textAlign = 'left';

  pulso += 0.04;
  requestAnimationFrame(desenharGraficoVivo);
}

renderTudo();
desenharGraficoVivo();
