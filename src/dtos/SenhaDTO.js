export class CriarSenhaDTO {
  constructor({ tipo, nomePaciente, cpfPaciente, observacoes }) {
    this.tipo = tipo || 'normal';
    this.nomePaciente = nomePaciente;
    this.cpfPaciente = cpfPaciente;
    this.observacoes = observacoes;
  }

  validar() {
    const erros = [];

    if (!['normal', 'prioritaria', 'urgencia'].includes(this.tipo)) {
      erros.push('Tipo deve ser: normal, prioritaria ou urgencia');
    }

    if (!this.nomePaciente || this.nomePaciente.trim().length < 3) {
      erros.push('Nome do paciente deve ter no mínimo 3 caracteres');
    }

    if (!this.cpfPaciente || !this.cpfPaciente.match(/^\d{11}$/)) {
      erros.push('CPF deve conter exatamente 11 dígitos numéricos');
    }

    return erros;
  }
}

export class ChamarSenhaDTO {
  constructor({ guiche }) {
    this.guiche = guiche;
  }

  validar() {
    const erros = [];

    if (!this.guiche || this.guiche < 1) {
      erros.push('Guichê deve ser um número maior que 0');
    }

    return erros;
  }
}

export class AtualizarSenhaDTO {
  constructor({ status, observacoes }) {
    this.status = status;
    this.observacoes = observacoes;
  }

  validar() {
    const erros = [];

    if (this.status && !['aguardando', 'chamada', 'atendida', 'cancelada'].includes(this.status)) {
      erros.push('Status deve ser: aguardando, chamada, atendida ou cancelada');
    }

    return erros;
  }
}
