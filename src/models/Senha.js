import mongoose from 'mongoose';

const senhaSchema = new mongoose.Schema({
  numero: {
    type: String,
    required: true,
    unique: true
  },
  tipo: {
    type: String,
    enum: ['normal', 'prioritaria', 'urgencia'],
    default: 'normal',
    required: true
  },
  status: {
    type: String,
    enum: ['aguardando', 'chamada', 'atendida', 'cancelada'],
    default: 'aguardando',
    required: true
  },
  nomePaciente: {
    type: String,
    required: [true, 'Nome do paciente é obrigatório'],
    trim: true
  },
  cpfPaciente: {
    type: String,
    required: [true, 'CPF do paciente é obrigatório'],
    trim: true,
    match: [/^\d{11}$/, 'CPF deve conter 11 dígitos']
  },
  guiche: {
    type: Number,
    min: 1
  },
  dataCriacao: {
    type: Date,
    default: Date.now
  },
  dataChamada: {
    type: Date
  },
  dataAtendimento: {
    type: Date
  },
  chamadaPor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario'
  },
  atendidaPor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario'
  },
  observacoes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

senhaSchema.index({ numero: 1 });
senhaSchema.index({ status: 1, dataCriacao: 1 });

senhaSchema.pre('save', async function(next) {
  if (!this.isNew) {
    return next();
  }

  try {
    const hoje = new Date();
    const prefixo = this.tipo === 'prioritaria' ? 'P' : this.tipo === 'urgencia' ? 'U' : 'N';
    const dataString = `${hoje.getDate().toString().padStart(2, '0')}${(hoje.getMonth() + 1).toString().padStart(2, '0')}`;

    const ultimaSenha = await this.constructor.findOne({
      numero: new RegExp(`^${prefixo}${dataString}`)
    }).sort({ numero: -1 });

    let sequencial = 1;
    if (ultimaSenha) {
      const ultimoSequencial = parseInt(ultimaSenha.numero.slice(-3));
      sequencial = ultimoSequencial + 1;
    }

    this.numero = `${prefixo}${dataString}${sequencial.toString().padStart(3, '0')}`;
    next();
  } catch (error) {
    next(error);
  }
});

const Senha = mongoose.model('Senha', senhaSchema);

export default Senha;
