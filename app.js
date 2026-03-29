// Estrutura das perguntas da ficha de anamnese capilar
const questions = [
  { id: "nome", label: "Nome completo", text: "Olá! Sou sua assistente virtual da Empoderada Capilar. Para começarmos, qual é o seu nome completo?", section: "Identificação" },
  { id: "data_nasc", label: "Data de nascimento", text: "Muito prazer! Qual é a sua data de nascimento?", section: "Identificação" },
  { id: "contato", label: "Contatos (telefone/e-mail)", text: "Como posso entrar em contato com você? (Deixe seu WhatsApp ou E-mail)", section: "Identificação" },
  { id: "queixa_principal", label: "Queixa principal capilar", text: "Qual é a sua principal queixa em relação aos seus cabelos ou couro cabeludo atualmente?", section: "Queixa principal" },
  { id: "outras_areas", label: "Alterações em outras áreas", text: "Você percebe essa alteração em outras áreas do corpo além da cabeça? Se sim, quais?", section: "Queixa principal" },
  { id: "tempo_problema", label: "Tempo de início do problema", text: "Há quanto tempo você vem notando esse problema?", section: "Queixa principal" },
  { id: "evolucao_problema", label: "Evolução do problema", text: "Você diria que o problema está piorando, melhorando ou estável?", section: "Queixa principal" },
  { id: "mudanca_cabelo", label: "Mudanças percebidas no cabelo", text: "Você notou alguma mudança na textura dos fios? (Ex: mais finos, quebradiços, ressecados)", section: "Queixa principal" },
  { id: "sintomas_couro", label: "Sintomas no couro cabeludo", text: "Sente algum incômodo no couro cabeludo? (Coceira, descamação, caspa, feridas, excesso de oleosidade...)", section: "Queixa principal" },
  { id: "crises_anteriores", label: "Crises anteriores", text: "Você já passou por isso outras vezes no passado?", section: "Queixa principal" },
  { id: "doencas_recentes", label: "Doenças/cirurgias recentes", text: "Passou por alguma doença importante, internação ou cirurgia recentemente?", section: "Histórico pessoal" },
  { id: "doenca_atual", label: "Doença atual", text: "Você tem algum diagnóstico de saúde que faz acompanhamento no momento?", section: "Histórico pessoal" },
  { id: "endocrino", label: "Alterações endócrinas", text: "Tem algum problema na tireoide ou alteração hormonal?", section: "Histórico pessoal" },
  { id: "cardiaco", label: "Histórico cardíaco", text: "Tem problemas no coração ou usa marcapasso? Toma medicações?", section: "Histórico pessoal" },
  { id: "lavagem", label: "Hábito de lavagem", text: "Como é a sua rotina de lavagem? Quantas vezes por semana?", section: "Hábitos capilares" },
  { id: "cosmeticos_uso", label: "Cosméticos em uso", text: "Quais produtinhos você costuma usar no seu dia a dia? (Shampoo, máscara, leave-in)", section: "Hábitos capilares" },
  { id: "mudancas_mes", label: "Mudanças recentes", text: "Nos últimos meses, houve alguma mudança brusca de peso, dietas restritivas ou estresse/crise emocional forte?", section: "Histórico pessoal" },
  { id: "alergias", label: "Alergias a cosméticos", text: "Possui alergia conhecida a algum cosmético ou medicamento?", section: "Histórico pessoal" },
  { id: "filhos", label: "Filhos / Gestação", text: "Você tem filhos? Faz muito tempo desde a última gestação?", section: "Histórico pessoal" },
  { id: "gravidez_problema", label: "Influência da gravidez", text: "Achou que a gestação piorou ou influenciou essa queda/problema atual?", section: "Histórico pessoal" },
  { id: "menstrual", label: "Alterações menstruais", text: "Tem alguma alteração no ciclo menstrual, como SOP (Síndrome do Ovário Policístico)?", section: "Histórico pessoal" },
  { id: "hist_familiar_problema", label: "Histórico familiar do problema", text: "Alguém na sua família já passou por isso que você está passando agora?", section: "Histórico familiar" },
  { id: "hist_familiar_calvicie", label: "Histórico familiar de calvície", text: "Existem casos de calvície (alopecia) na sua família? De qual lado e em quem?", section: "Histórico familiar" },
  { id: "quimica", label: "Químicas realizadas", text: "Você costuma fazer muita química no cabelo? (Progressiva, coloração, descoloração, relaxamento)", section: "Cuidados com os cabelos" },
  { id: "acessorios", label: "Acessórios e hábitos mecânicos", text: "Você tem o costume de prender muito forte, usar mega hair, tranças apertadas, chapinha ou babyliss com frequência?", section: "Cuidados com os cabelos" },
  { id: "observacoes", label: "Observações complementares", text: "Para finalizar, há algo a mais que você sinta necessidade de me contar para eu te ajudar melhor?", section: "Observações complementares" }
];

const elements = {
  chatWindow: document.getElementById("chatWindow"),
  userInput: document.getElementById("userInput"),
  sendBtn: document.getElementById("sendBtn"),
  restartBtn: document.getElementById("restartBtn"),
  skipBtn: document.getElementById("skipBtn"),
  generatePdfBtn: document.getElementById("generatePdfBtn"),
  stepIndicator: document.getElementById("stepIndicator"),
  stepPercent: document.getElementById("stepPercent"),
  progressBar: document.getElementById("progressBar"),
  chatStatus: document.getElementById("chatStatus")
};

let currentIndex = 0;
const answers = {};

function scrollToBottom() {
  setTimeout(() => {
    elements.chatWindow.scrollTop = elements.chatWindow.scrollHeight;
  }, 50);
}

function addBubble(text, sender = "bot") {
  const div = document.createElement("div");
  div.className = "bubble " + sender;
  div.textContent = text;
  elements.chatWindow.appendChild(div);
  scrollToBottom();
}

function updateProgress() {
  const total = questions.length;
  const step = Math.min(currentIndex, total);
  
  if (total === 0) return;
  
  const pct = Math.round((step / total) * 100);
  elements.stepIndicator.textContent = "Etapa " + step + " de " + total;
  elements.stepPercent.textContent = pct + "%";
  elements.progressBar.style.width = pct + "%";
}

function askCurrentQuestion() {
  if (currentIndex >= questions.length) {
    elements.chatStatus.textContent = "Anamnese concluída.";
    elements.chatStatus.style.color = "var(--color-primary)";
    updateProgress();
    addBubble("Prontinho! Muito obrigada por compartilhar isso comigo. Você já pode clicar em 'Gerar PDF' ali embaixo para baixar sua ficha preenchida.", "bot");
    
    // Anima o botão de gerar PDF
    elements.generatePdfBtn.disabled = false;
    elements.generatePdfBtn.classList.add("btn-accent");
    elements.userInput.disabled = true;
    elements.sendBtn.disabled = true;
    elements.skipBtn.disabled = true;
    return;
  }

  const q = questions[currentIndex];
  updateProgress();
  elements.chatStatus.textContent = "Aguardando resposta...";
  addBubble(q.text, "bot");
}

function handleUserAnswer(message) {
  const q = questions[currentIndex];
  answers[q.id] = message;
  addBubble(message, "user");

  currentIndex += 1;
  elements.chatStatus.textContent = "Processando...";
  
  setTimeout(() => {
    askCurrentQuestion();
    elements.userInput.focus();
  }, 600);
}

function sendMessage() {
  const text = elements.userInput.value.trim();
  if (!text) return;
  if (currentIndex >= questions.length) return;
  
  handleUserAnswer(text);
  elements.userInput.value = "";
}

function skipQuestion() {
  if (currentIndex >= questions.length) return;
  const q = questions[currentIndex];
  answers[q.id] = "(Sem resposta)";
  
  addBubble("Pular pergunta", "user");
  
  currentIndex += 1;
  setTimeout(askCurrentQuestion, 400);
}

function restart() {
  currentIndex = 0;
  Object.keys(answers).forEach(k => delete answers[k]);
  
  elements.chatWindow.innerHTML = "";
  elements.userInput.disabled = false;
  elements.sendBtn.disabled = false;
  elements.skipBtn.disabled = false;
  
  elements.generatePdfBtn.disabled = true;
  elements.generatePdfBtn.classList.remove("btn-accent");
  
  elements.chatStatus.textContent = "Iniciada a sessão de anamnese.";
  elements.chatStatus.style.color = "var(--color-text-muted)";
  
  updateProgress();
  
  setTimeout(() => {
    askCurrentQuestion();
    elements.userInput.focus();
  }, 400);
}

// Lógica de Geração do PDF com layout ajustado 
async function generatePdf() {
  if (!window.jspdf) {
    alert("Biblioteca jsPDF ainda não carregou, aguarde alguns segundos e tente novamente.");
    return;
  }
  
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const primaryColor = [0, 229, 255]; // Cor Accent
  const titleColor = [20, 22, 33];
  
  const lineHeight = 6;
  let y = 20;

  function addLine(text, type = 'normal') {
    if (y > 280) {
      doc.addPage();
      y = 20;
    }
    
    if (type === 'title') {
      doc.setFont("helvetica", "bold");
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.setFontSize(16);
    } else if (type === 'subtitle') {
      doc.setFont("helvetica", "bold");
      doc.setTextColor(titleColor[0], titleColor[1], titleColor[2]);
      doc.setFontSize(12);
      y += 2; // Espaço extra
    } else if (type === 'label') {
      doc.setFont("helvetica", "bold");
      doc.setTextColor(50, 50, 50);
      doc.setFontSize(10);
    } else {
      doc.setFont("helvetica", "normal");
      doc.setTextColor(80, 80, 80);
      doc.setFontSize(10);
    }

    const lines = doc.splitTextToSize(text, 170);
    doc.text(lines, 20, y);
    y += lines.length * lineHeight;
  }

  // Cabeçalho PDF
  addLine("FICHA DE ANAMNESE CAPILAR", 'title');
  addLine("App Empoderada", 'normal');
  y += 5;
  
  // Data de Geração
  const today = new Date().toLocaleDateString('pt-BR');
  addLine("Data da consulta: " + today, 'normal');
  y += 10;

  // Agrupa as respostas pelas seções
  const sections = {};
  questions.forEach(q => {
    if (!sections[q.section]) sections[q.section] = [];
    sections[q.section].push(q);
  });

  Object.keys(sections).forEach(sectionName => {
    addLine(sectionName.toUpperCase(), 'subtitle');
    sections[sectionName].forEach(q => {
      const label = q.label;
      const value = answers[q.id] || "(Sem resposta)";
      addLine(label + ":", 'label');
      addLine(value, 'normal');
      y += 1; // Respiro sutil
    });
    y += 5; // Respiro entre seções
  });

  // Espaço final para Laudo e Observações do Profissional
  if (y > 230) {
    doc.addPage();
    y = 20;
  }
  
  addLine("USO PROFISSIONAL (LAUDO E CONDUTA):", 'subtitle');
  y += 3;
  addLine("Diagnóstico / Alterações observadas:", 'label');
  y += 10;
  addLine("________________________________________________________________________", 'normal');
  y += 10;
  addLine("________________________________________________________________________", 'normal');
  y += 8;
  addLine("Protocolo a ser seguido:", 'label');
  y += 10;
  addLine("________________________________________________________________________", 'normal');
  y += 10;
  addLine("________________________________________________________________________", 'normal');
  
  const fileName = answers['nome'] ? answers['nome'].replace(/\s+/g, '_') : "Empoderada";
  doc.save("Anamnese-" + fileName + ".pdf");
}

// Setup de Eventos
elements.sendBtn.addEventListener("click", sendMessage);
elements.userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    sendMessage();
  }
});

elements.restartBtn.addEventListener("click", () => {
  if (confirm("Você quer mesmo reiniciar a sessão? Todas as respostas atuais serão perdidas.")) {
    restart();
  }
});

elements.skipBtn.addEventListener("click", skipQuestion);
elements.generatePdfBtn.addEventListener("click", generatePdf);

// Init
window.addEventListener("load", restart);
