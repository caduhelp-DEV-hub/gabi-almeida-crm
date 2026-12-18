import type { AppUser, Cliente, Agendamento, BloqueioAgenda, ListaEsperaItem, InventoryItem, Servico, Cobranca, PlanoTratamento, PlanoTratamentoItem, PlanoTratamentoSessao, WhatsappInstance, WhatsappBotSettings, WhatsappChat, WhatsappMessage } from './types';
import { dataLocalISO } from './utils';

/**
 * Colunas de `users` que o frontend pode ler.
 * Nunca use select('*') nessa tabela: ela contem `password_hash`.
 * Mantenha em sincronia com mapUserToFrontend abaixo.
 */
export const USER_PUBLIC_COLUMNS =
  'id, name, username, role, status, specialty, phone, avatar, commission_rate, permissions, created_at';

/**
 * Colunas leves de `clientes`, para a listagem.
 *
 * Fora daqui ficam de proposito: foto_antes, foto_depois, fotos_evolucao,
 * documents e financials. Essas cinco guardam imagens/arquivos em base64 e
 * respondiam por ~99% do trafego: carregar a lista completa baixava 2,4 MB em
 * 3,6s, sendo 2,2 MB so de imagem que a tela de lista nem mostra.
 * Elas sao buscadas sob demanda com CLIENTE_DETALHE_COLUMNS.
 */
export const CLIENTE_LIST_COLUMNS =
  'id, nome, avatar, foto_detalhes, ultima_visita, tier, since, total_gasto, qtde_procedimentos, ' +
  'data_ultima_foto, status, alergias, medicacoes, procedimentos_anteriores, notas_evolucao, ' +
  'historico, telefone, cpf, created_at, pronome';

/** Campos pesados de um cliente, carregados so quando o prontuario e aberto. */
export const CLIENTE_DETALHE_COLUMNS =
  'id, foto_antes, foto_depois, fotos_evolucao, documents, financials';

export const mapUserToFrontend = (u: any): AppUser => ({
  id: u.id,
  name: u.name,
  username: u.username,
  role: u.role,
  status: u.status,
  specialty: u.specialty,
  phone: u.phone,
  avatar: u.avatar,
  commissionRate: u.commission_rate,
  permissions: u.permissions
});

export const mapUserToBackend = (u: Partial<AppUser>): Record<string, unknown> => {
  const res: Record<string, unknown> = {};
  if (u.id !== undefined) res.id = u.id;
  if (u.name !== undefined) res.name = u.name;
  if (u.username !== undefined) res.username = u.username;
  if (u.role !== undefined) res.role = u.role;
  if (u.status !== undefined) res.status = u.status;
  if (u.specialty !== undefined) res.specialty = u.specialty;
  if (u.phone !== undefined) res.phone = u.phone;
  if (u.avatar !== undefined) res.avatar = u.avatar;
  if (u.commissionRate !== undefined) res.commission_rate = u.commissionRate;
  if (u.permissions !== undefined) res.permissions = u.permissions;
  return res;
};

export const mapClienteToFrontend = (c: any): Cliente => ({
  id: c.id,
  nome: c.nome || c.name,
  avatar: c.avatar,
  fotoDetalhes: c.foto_detalhes,
  ultimaVisita: c.ultima_visita,
  tier: c.tier,
  since: c.since,
  totalGasto: Number(c.total_gasto || 0),
  qtdeProcedimentos: Number(c.qtde_procedimentos || 0),
  dataUltimaFoto: c.data_ultima_foto,
  status: c.status,
  alergias: c.alergias,
  medicacoes: c.medicacoes,
  procedimentosAnteriores: c.procedimentos_anteriores,
  notasEvolucao: c.notas_evolucao,
  fotoAntes: c.foto_antes,
  fotoDepois: c.foto_depois,
  fotosEvolucao: c.fotos_evolucao || [],
  historico: c.historico || [],
  telefone: c.telefone,
  cpf: c.cpf,
  pronome: c.pronome
});

export const mapClienteToBackend = (c: Partial<Cliente>): Record<string, unknown> => {
  const res: Record<string, unknown> = {};
  if (c.id !== undefined) res.id = c.id;
  if (c.nome !== undefined) res.nome = c.nome;
  if (c.avatar !== undefined) res.avatar = c.avatar;
  if (c.fotoDetalhes !== undefined) res.foto_detalhes = c.fotoDetalhes;
  if (c.ultimaVisita !== undefined) res.ultima_visita = c.ultimaVisita;
  if (c.tier !== undefined) res.tier = c.tier;
  if (c.since !== undefined) res.since = c.since;
  if (c.totalGasto !== undefined) res.total_gasto = c.totalGasto;
  if (c.qtdeProcedimentos !== undefined) res.qtde_procedimentos = c.qtdeProcedimentos;
  if (c.dataUltimaFoto !== undefined) res.data_ultima_foto = c.dataUltimaFoto;
  if (c.status !== undefined) res.status = c.status;
  if (c.alergias !== undefined) res.alergias = c.alergias;
  if (c.medicacoes !== undefined) res.medicacoes = c.medicacoes;
  if (c.procedimentosAnteriores !== undefined) res.procedimentos_anteriores = c.procedimentosAnteriores;
  if (c.notasEvolucao !== undefined) res.notas_evolucao = c.notasEvolucao;
  if (c.fotoAntes !== undefined) res.foto_antes = c.fotoAntes;
  if (c.fotoDepois !== undefined) res.foto_depois = c.fotoDepois;
  if (c.fotosEvolucao !== undefined) res.fotos_evolucao = c.fotosEvolucao;
  if (c.historico !== undefined) res.historico = c.historico;
  if (c.telefone !== undefined) res.telefone = c.telefone;
  if (c.cpf !== undefined) res.cpf = c.cpf;
  if (c.pronome !== undefined) res.pronome = c.pronome;
  return res;
};

export const mapAgendamentoToFrontend = (a: any): Agendamento => ({
  id: a.id,
  clienteId: a.cliente_id,
  hora: a.hora,
  clienteNome: a.clientes?.nome || a.cliente_nome,
  clienteAvatar: a.clientes?.avatar || a.cliente_avatar,
  procedimento: a.procedimento,
  status: a.status,
  profissional: a.profissional,
  categoria: a.categoria,
  notas: a.notas,
  data: a.data || dataLocalISO(),
  valor: a.valor !== undefined && a.valor !== null ? Number(a.valor) : undefined,
  origem: a.origem
});

export const mapAgendamentoToBackend = (a: Partial<Agendamento>): Record<string, unknown> => {
  const res: Record<string, unknown> = {};
  if (a.id !== undefined) res.id = a.id;
  if (a.clienteId !== undefined) res.cliente_id = a.clienteId;
  if (a.hora !== undefined) res.hora = a.hora;
  if (a.clienteNome !== undefined) res.cliente_nome = a.clienteNome;
  if (a.clienteAvatar !== undefined) res.cliente_avatar = a.clienteAvatar;
  if (a.procedimento !== undefined) res.procedimento = a.procedimento;
  if (a.status !== undefined) res.status = a.status;
  if (a.profissional !== undefined) res.profissional = a.profissional;
  if (a.categoria !== undefined) res.categoria = a.categoria;
  if (a.notas !== undefined) res.notas = a.notas;
  if (a.data !== undefined) res.data = a.data;
  if (a.valor !== undefined) res.valor = a.valor;
  if (a.origem !== undefined) res.origem = a.origem;
  return res;
};

export const mapBloqueioToFrontend = (b: any): BloqueioAgenda => ({
  id: b.id,
  profissional: b.profissional,
  data: b.data,
  horaInicio: b.hora_inicio,
  horaFim: b.hora_fim,
  diaInteiro: !!b.dia_inteiro,
  descricao: b.descricao
});

export const mapBloqueioToBackend = (b: Partial<BloqueioAgenda>): Record<string, unknown> => {
  const res: Record<string, unknown> = {};
  if (b.id !== undefined) res.id = b.id;
  if (b.profissional !== undefined) res.profissional = b.profissional;
  if (b.data !== undefined) res.data = b.data;
  if (b.horaInicio !== undefined) res.hora_inicio = b.horaInicio;
  if (b.horaFim !== undefined) res.hora_fim = b.horaFim;
  if (b.diaInteiro !== undefined) res.dia_inteiro = b.diaInteiro;
  if (b.descricao !== undefined) res.descricao = b.descricao;
  return res;
};

export const mapListaEsperaToFrontend = (l: any): ListaEsperaItem => ({
  id: l.id,
  clienteNome: l.cliente_nome,
  telefone: l.telefone,
  procedimentoDesejado: l.procedimento_desejado,
  profissionalPreferido: l.profissional_preferido,
  observacoes: l.observacoes,
  status: l.status,
  criadoEm: l.criado_em
});

export const mapListaEsperaToBackend = (l: Partial<ListaEsperaItem>): Record<string, unknown> => {
  const res: Record<string, unknown> = {};
  if (l.id !== undefined) res.id = l.id;
  if (l.clienteNome !== undefined) res.cliente_nome = l.clienteNome;
  if (l.telefone !== undefined) res.telefone = l.telefone;
  if (l.procedimentoDesejado !== undefined) res.procedimento_desejado = l.procedimentoDesejado;
  if (l.profissionalPreferido !== undefined) res.profissional_preferido = l.profissionalPreferido;
  if (l.observacoes !== undefined) res.observacoes = l.observacoes;
  if (l.status !== undefined) res.status = l.status;
  return res;
};

export const mapInventoryToFrontend = (i: any): InventoryItem => ({
  id: i.id,
  name: i.name,
  quantity: Number(i.quantity || 0),
  minQuantity: Number(i.min_quantity || 0),
  unit: i.unit,
  type: i.tipo_produto,
  salePrice: i.preco_venda ? Number(i.preco_venda) : undefined,
  costPrice: i.preco_custo ? Number(i.preco_custo) : undefined
});

export const mapInventoryToBackend = (i: Partial<InventoryItem>): Record<string, unknown> => {
  const res: Record<string, unknown> = {};
  if (i.id !== undefined) res.id = i.id;
  if (i.name !== undefined) res.name = i.name;
  if (i.quantity !== undefined) res.quantity = i.quantity;
  if (i.minQuantity !== undefined) res.min_quantity = i.minQuantity;
  if (i.unit !== undefined) res.unit = i.unit;
  if (i.type !== undefined) res.tipo_produto = i.type;
  if (i.salePrice !== undefined) res.preco_venda = i.salePrice;
  if (i.costPrice !== undefined) res.preco_custo = i.costPrice;
  return res;
};

export const mapCobrancaToFrontend = (c: any): Cobranca => ({
  id: c.id,
  data: c.data,
  descricao: c.descricao,
  categoria: c.categoria,
  status: c.status,
  valor: Number(c.valor || 0)
});

export const mapCobrancaToBackend = (c: Partial<Cobranca>): Record<string, unknown> => {
  const res: Record<string, unknown> = {};
  if (c.id !== undefined) res.id = c.id;
  if (c.data !== undefined) res.data = c.data;
  if (c.descricao !== undefined) res.descricao = c.descricao;
  if (c.categoria !== undefined) res.categoria = c.categoria;
  if (c.status !== undefined) res.status = c.status;
  if (c.valor !== undefined) res.valor = c.valor;
  return res;
};

export const mapServicoToFrontend = (s: any): Servico => ({
  id: s.id,
  nome: s.nome,
  preco: Number(s.preco || 0),
  duracao: s.duracao,
  categoria: s.categoria
});

export const mapServicoToBackend = (s: Partial<Servico>): Record<string, unknown> => {
  const res: Record<string, unknown> = {};
  if (s.id !== undefined) res.id = s.id;
  if (s.nome !== undefined) res.nome = s.nome;
  if (s.preco !== undefined) res.preco = s.preco;
  if (s.duracao !== undefined) res.duracao = s.duracao;
  if (s.categoria !== undefined) res.categoria = s.categoria;
  return res;
};

export const mapPlanoTratamentoToFrontend = (p: any): PlanoTratamento => ({
  id: p.id,
  clienteId: p.cliente_id,
  clienteNome: p.clientes?.nome,
  titulo: p.titulo,
  status: p.status,
  valorTotal: Number(p.valor_total || 0),
  descontoTotal: Number(p.desconto_total || 0),
  validadeOrcamento: p.validade_orcamento,
  observacoes: p.observacoes,
  aprovadoEm: p.aprovado_em,
  iniciadoEm: p.iniciado_em,
  concluidoEm: p.concluido_em,
  canceladoEm: p.cancelado_em,
  criadoEm: p.criado_em,
  itens: (p.planos_tratamento_itens || []).map(mapPlanoTratamentoItemToFrontend)
});

export const mapPlanoTratamentoToBackend = (p: Partial<PlanoTratamento>): Record<string, unknown> => {
  const res: Record<string, unknown> = {};
  if (p.id !== undefined) res.id = p.id;
  if (p.clienteId !== undefined) res.cliente_id = p.clienteId;
  if (p.titulo !== undefined) res.titulo = p.titulo;
  if (p.status !== undefined) res.status = p.status;
  if (p.valorTotal !== undefined) res.valor_total = p.valorTotal;
  if (p.descontoTotal !== undefined) res.desconto_total = p.descontoTotal;
  // Coluna date no banco: string vazia (input de data deixado em branco) e
  // invalida para o Postgres ("invalid input syntax for type date"). NULL
  // representa corretamente "sem validade definida".
  if (p.validadeOrcamento !== undefined) res.validade_orcamento = p.validadeOrcamento || null;
  if (p.observacoes !== undefined) res.observacoes = p.observacoes;
  if (p.aprovadoEm !== undefined) res.aprovado_em = p.aprovadoEm;
  if (p.iniciadoEm !== undefined) res.iniciado_em = p.iniciadoEm;
  if (p.concluidoEm !== undefined) res.concluido_em = p.concluidoEm;
  if (p.canceladoEm !== undefined) res.cancelado_em = p.canceladoEm;
  return res;
};

export const mapPlanoTratamentoItemToFrontend = (i: any): PlanoTratamentoItem => ({
  id: i.id,
  planoId: i.plano_id,
  servicoId: i.servico_id,
  servicoNome: i.servico_nome,
  precoUnitario: Number(i.preco_unitario || 0),
  quantidade: Number(i.quantidade || 0),
  desconto: Number(i.desconto || 0),
  subtotal: Number(i.subtotal || 0),
  status: i.status,
  ordem: Number(i.ordem || 0),
  concluidoEm: i.concluido_em
});

export const mapPlanoTratamentoItemToBackend = (i: Partial<PlanoTratamentoItem>): Record<string, unknown> => {
  const res: Record<string, unknown> = {};
  if (i.id !== undefined) res.id = i.id;
  if (i.planoId !== undefined) res.plano_id = i.planoId;
  if (i.servicoId !== undefined) res.servico_id = i.servicoId;
  if (i.servicoNome !== undefined) res.servico_nome = i.servicoNome;
  if (i.precoUnitario !== undefined) res.preco_unitario = i.precoUnitario;
  if (i.quantidade !== undefined) res.quantidade = i.quantidade;
  if (i.desconto !== undefined) res.desconto = i.desconto;
  if (i.subtotal !== undefined) res.subtotal = i.subtotal;
  if (i.status !== undefined) res.status = i.status;
  if (i.ordem !== undefined) res.ordem = i.ordem;
  if (i.concluidoEm !== undefined) res.concluido_em = i.concluidoEm;
  return res;
};

export const mapPlanoTratamentoSessaoToFrontend = (s: any): PlanoTratamentoSessao => ({
  id: s.id,
  itemId: s.item_id,
  planoId: s.plano_id,
  clienteId: s.cliente_id,
  numeroSessao: Number(s.numero_sessao || 0),
  dataSessao: s.data_sessao,
  descricao: s.descricao,
  fotos: s.fotos || [],
  realizadoPor: s.realizado_por,
  criadoEm: s.criado_em,
  assinaturaUrl: s.assinatura_url,
  assinaturaAceiteEm: s.assinatura_aceite_em,
  assinaturaTermo: s.assinatura_termo,
  assinaturaDispensadaMotivo: s.assinatura_dispensada_motivo
});

export const mapPlanoTratamentoSessaoToBackend = (s: Partial<PlanoTratamentoSessao>): Record<string, unknown> => {
  const res: Record<string, unknown> = {};
  if (s.id !== undefined) res.id = s.id;
  if (s.itemId !== undefined) res.item_id = s.itemId;
  if (s.planoId !== undefined) res.plano_id = s.planoId;
  if (s.clienteId !== undefined) res.cliente_id = s.clienteId;
  if (s.numeroSessao !== undefined) res.numero_sessao = s.numeroSessao;
  if (s.dataSessao !== undefined) res.data_sessao = s.dataSessao;
  if (s.descricao !== undefined) res.descricao = s.descricao;
  if (s.fotos !== undefined) res.fotos = s.fotos;
  if (s.realizadoPor !== undefined) res.realizado_por = s.realizadoPor;
  if (s.assinaturaUrl !== undefined) res.assinatura_url = s.assinaturaUrl;
  if (s.assinaturaAceiteEm !== undefined) res.assinatura_aceite_em = s.assinaturaAceiteEm;
  if (s.assinaturaTermo !== undefined) res.assinatura_termo = s.assinaturaTermo;
  if (s.assinaturaDispensadaMotivo !== undefined) res.assinatura_dispensada_motivo = s.assinaturaDispensadaMotivo;
  return res;
};

export const mapWhatsappInstanceToFrontend = (i: any): WhatsappInstance => ({
  id: i.id,
  nome: i.nome,
  instanceName: i.instance_name,
  numero: i.numero,
  status: i.status,
  conectadoEm: i.conectado_em,
  ultimoStatusEm: i.ultimo_status_em
});

export const mapWhatsappChatToFrontend = (c: any): WhatsappChat => ({
  id: c.id,
  contactId: c.contact_id,
  telefone: c.whatsapp_contacts?.telefone || '',
  nome: c.whatsapp_contacts?.nome || '',
  mode: c.mode as 'BOT' | 'HUMAN',
  status: c.status,
  lastMessageAt: c.last_message_at
});

export const mapWhatsappMessageToFrontend = (m: any): WhatsappMessage => ({
  id: m.id,
  conversationId: m.conversation_id,
  direction: m.direction as 'INBOUND' | 'OUTBOUND',
  content: m.content,
  createdAt: m.criado_em
});

export const WHATSAPP_SETTINGS_DEFAULTS: WhatsappBotSettings = {
  botAtivo: false,
  mensagemBoasVindas: 'Olá! 👋 Sou a assistente virtual do Gabi Almeida Studio.',
  mensagemForaHorario: 'Olá! 💕 Recebemos sua mensagem. No momento estamos fora do nosso horário de atendimento. Assim que estivermos disponíveis, continuaremos seu atendimento.',
  horarioAtendimento: {
    dom: { abre: '09:00', fecha: '18:00', ativo: false },
    seg: { abre: '09:00', fecha: '19:00', ativo: true },
    ter: { abre: '09:00', fecha: '19:00', ativo: true },
    qua: { abre: '09:00', fecha: '19:00', ativo: true },
    qui: { abre: '09:00', fecha: '19:00', ativo: true },
    sex: { abre: '09:00', fecha: '19:00', ativo: true },
    sab: { abre: '09:00', fecha: '14:00', ativo: true }
  },
  profissionalPadrao: 'Gabriela Almeida',
  lembreteHorario: '10:00',
  mensagemLembrete: 'Olá! 💕 Passando para lembrar do seu horário amanhã ([data]) às [hora] - [procedimento]. Pode confirmar, reagendar ou cancelar respondendo aqui mesmo!',
  confirmacaoPrazoHoras: 3,
  avisoFinalAntecedenciaHoras: 3,
  avisoFinalPrazoMinutos: 30,
  mensagemAvisoFinal: 'Olá! ⚠️ Seu horário é hoje às [hora] ([procedimento]) e está chegando a hora! Se eu não tiver resposta sua em até [prazo] minutos, vou precisar cancelar automaticamente pra liberar o horário pra outra pessoa. Pode confirmar, reagendar ou cancelar respondendo aqui!',
  mensagemCancelamentoAutomatico: 'Como não tive resposta a tempo, cancelei seu horário de hoje às [hora] ([procedimento]) pra liberar pra outras pessoas. Se quiser remarcar, é só me chamar! 💕',
  mensagemListaEspera: 'Olá! 🌹 Abriu um horário em [data] às [hora] para [procedimento]. Se ainda tiver interesse, responde aqui que eu confirmo pra você!',
  tempoAtivacaoAutomaticaHoras: 24,
  digitacaoMinSegundos: 2.5,
  digitacaoMaxSegundos: 7,
  mensagemSemHorario: 'Infelizmente não temos horário disponível [quando] 😕',
  pausaAposRespostaHumanaMin: 120,
  fluxoExpiraMinutos: 180,
  resgateAtivo: true,
  resgateMinutos: 5,
  resgateMaxPorCliente: 1,
  resgateIntervaloDias: 7,
  mensagensFluxo: {},
  catalogoMensagens: [],
  pixChave: '',
  mensagemPix: 'Claro! 💕 Vou te mandar nossa chave Pix na próxima mensagem, sozinha, pra você copiar fácil. Depois de pagar, é só me avisar aqui com o comprovante. 😊',
  mensagemResgate: 'Oi! 😊 Vi que você estava escolhendo seu horário ([procedimento]). Posso te ajudar a concluir? É só responder abaixo ou digitar *menu* para recomeçar.'
};

export const mapWhatsappSettingsRowsToFrontend = (rows: { chave: string; valor: any }[]): WhatsappBotSettings => {
  const map: Record<string, any> = Object.fromEntries(rows.map(r => [r.chave, r.valor]));
  return {
    botAtivo: map['bot_ativo'] ?? WHATSAPP_SETTINGS_DEFAULTS.botAtivo,
    mensagemBoasVindas: map['mensagem_boas_vindas'] ?? WHATSAPP_SETTINGS_DEFAULTS.mensagemBoasVindas,
    mensagemForaHorario: map['mensagem_fora_horario'] ?? WHATSAPP_SETTINGS_DEFAULTS.mensagemForaHorario,
    horarioAtendimento: map['horario_atendimento'] ?? WHATSAPP_SETTINGS_DEFAULTS.horarioAtendimento,
    profissionalPadrao: map['profissional_padrao'] ?? WHATSAPP_SETTINGS_DEFAULTS.profissionalPadrao,
    lembreteHorario: map['lembrete_horario'] ?? WHATSAPP_SETTINGS_DEFAULTS.lembreteHorario,
    mensagemLembrete: map['mensagem_lembrete'] ?? WHATSAPP_SETTINGS_DEFAULTS.mensagemLembrete,
    confirmacaoPrazoHoras: map['confirmacao_prazo_horas'] ?? WHATSAPP_SETTINGS_DEFAULTS.confirmacaoPrazoHoras,
    avisoFinalAntecedenciaHoras: map['aviso_final_antecedencia_horas'] ?? WHATSAPP_SETTINGS_DEFAULTS.avisoFinalAntecedenciaHoras,
    avisoFinalPrazoMinutos: map['aviso_final_prazo_minutos'] ?? WHATSAPP_SETTINGS_DEFAULTS.avisoFinalPrazoMinutos,
    mensagemAvisoFinal: map['mensagem_aviso_final'] ?? WHATSAPP_SETTINGS_DEFAULTS.mensagemAvisoFinal,
    mensagemCancelamentoAutomatico: map['mensagem_cancelamento_automatico'] ?? WHATSAPP_SETTINGS_DEFAULTS.mensagemCancelamentoAutomatico,
    mensagemListaEspera: map['mensagem_lista_espera'] ?? WHATSAPP_SETTINGS_DEFAULTS.mensagemListaEspera,
    tempoAtivacaoAutomaticaHoras: map['tempo_ativacao_automatica_horas'] ?? WHATSAPP_SETTINGS_DEFAULTS.tempoAtivacaoAutomaticaHoras,
    digitacaoMinSegundos: map['digitacao_min_segundos'] ?? WHATSAPP_SETTINGS_DEFAULTS.digitacaoMinSegundos,
    digitacaoMaxSegundos: map['digitacao_max_segundos'] ?? WHATSAPP_SETTINGS_DEFAULTS.digitacaoMaxSegundos,
    mensagemSemHorario: map['mensagem_sem_horario'] ?? WHATSAPP_SETTINGS_DEFAULTS.mensagemSemHorario,
    pausaAposRespostaHumanaMin: map['pausa_apos_resposta_humana_min'] ?? WHATSAPP_SETTINGS_DEFAULTS.pausaAposRespostaHumanaMin,
    fluxoExpiraMinutos: map['fluxo_expira_minutos'] ?? WHATSAPP_SETTINGS_DEFAULTS.fluxoExpiraMinutos,
    resgateAtivo: map['resgate_ativo'] ?? WHATSAPP_SETTINGS_DEFAULTS.resgateAtivo,
    resgateMinutos: map['resgate_minutos'] ?? WHATSAPP_SETTINGS_DEFAULTS.resgateMinutos,
    resgateMaxPorCliente: map['resgate_max_por_cliente'] ?? WHATSAPP_SETTINGS_DEFAULTS.resgateMaxPorCliente,
    resgateIntervaloDias: map['resgate_intervalo_dias'] ?? WHATSAPP_SETTINGS_DEFAULTS.resgateIntervaloDias,
    mensagemResgate: map['mensagem_resgate'] ?? WHATSAPP_SETTINGS_DEFAULTS.mensagemResgate,
    mensagensFluxo: map['mensagens_fluxo'] ?? WHATSAPP_SETTINGS_DEFAULTS.mensagensFluxo,
    catalogoMensagens: Array.isArray(map['mensagens_catalogo']) ? map['mensagens_catalogo'] : WHATSAPP_SETTINGS_DEFAULTS.catalogoMensagens,
    pixChave: map['pix_chave'] ?? WHATSAPP_SETTINGS_DEFAULTS.pixChave,
    mensagemPix: map['mensagem_pix'] ?? WHATSAPP_SETTINGS_DEFAULTS.mensagemPix
  };
};

export const mapWhatsappSettingsToRows = (s: WhatsappBotSettings): { chave: string; valor: any }[] => ([
  { chave: 'bot_ativo', valor: s.botAtivo },
  { chave: 'mensagem_boas_vindas', valor: s.mensagemBoasVindas },
  { chave: 'mensagem_fora_horario', valor: s.mensagemForaHorario },
  { chave: 'horario_atendimento', valor: s.horarioAtendimento },
  { chave: 'profissional_padrao', valor: s.profissionalPadrao },
  { chave: 'lembrete_horario', valor: s.lembreteHorario },
  { chave: 'mensagem_lembrete', valor: s.mensagemLembrete },
  { chave: 'confirmacao_prazo_horas', valor: s.confirmacaoPrazoHoras },
  { chave: 'aviso_final_antecedencia_horas', valor: s.avisoFinalAntecedenciaHoras },
  { chave: 'aviso_final_prazo_minutos', valor: s.avisoFinalPrazoMinutos },
  { chave: 'mensagem_aviso_final', valor: s.mensagemAvisoFinal },
  { chave: 'mensagem_cancelamento_automatico', valor: s.mensagemCancelamentoAutomatico },
  { chave: 'mensagem_lista_espera', valor: s.mensagemListaEspera },
  { chave: 'tempo_ativacao_automatica_horas', valor: s.tempoAtivacaoAutomaticaHoras },
  { chave: 'digitacao_min_segundos', valor: s.digitacaoMinSegundos },
  { chave: 'digitacao_max_segundos', valor: s.digitacaoMaxSegundos },
  { chave: 'mensagem_sem_horario', valor: s.mensagemSemHorario },
  { chave: 'pausa_apos_resposta_humana_min', valor: s.pausaAposRespostaHumanaMin },
  { chave: 'fluxo_expira_minutos', valor: s.fluxoExpiraMinutos },
  { chave: 'resgate_ativo', valor: s.resgateAtivo },
  { chave: 'resgate_minutos', valor: s.resgateMinutos },
  { chave: 'resgate_max_por_cliente', valor: s.resgateMaxPorCliente },
  { chave: 'resgate_intervalo_dias', valor: s.resgateIntervaloDias },
  { chave: 'mensagem_resgate', valor: s.mensagemResgate },
  { chave: 'mensagens_fluxo', valor: s.mensagensFluxo },
  { chave: 'pix_chave', valor: s.pixChave },
  { chave: 'mensagem_pix', valor: s.mensagemPix }
]);

export const getAppointmentColorClass = (status: string, notas: string = ''): string => {
  if (notas.includes('[CONFLITO]')) {
    return 'bg-red-600 border-red-800 text-white-pure animate-pulse shadow-md';
  }
  switch (status) {
    case 'Finalizado':
      return 'bg-emerald-50/90 border-emerald-500 text-emerald-800 hover:bg-emerald-100/90';
    case 'Em Atendimento':
      return 'bg-cyan-50/90 border-cyan-500 text-cyan-800 hover:bg-cyan-100/90';
    case 'Confirmado':
      return 'bg-amber-50/90 border-amber-500 text-amber-800 hover:bg-amber-100/90';
    case 'Cancelado':
      return 'bg-rose-50/90 border-rose-500 text-rose-800 hover:bg-rose-100/90';
    case 'Pendente':
    default:
      return 'bg-slate-50/90 border-slate-400 text-slate-700 hover:bg-slate-100/90';
  }
};
