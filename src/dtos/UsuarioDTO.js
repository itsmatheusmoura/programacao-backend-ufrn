export class CriarUsuarioDTO {
  constructor({ nome, email, senha, role }) {
    this.nome = nome;
    this.email = email;
    this.senha = senha;
    this.role = role;
  }

  validar() {
    const erros = [];

    if (!this.nome || this.nome.trim().length < 3) {
      erros.push('Nome deve ter no mínimo 3 caracteres');
    }

    if (!this.email || !this.email.match(/^\S+@\S+\.\S+$/)) {
      erros.push('Email inválido');
    }

    if (!this.senha || this.senha.length < 6) {
      erros.push('Senha deve ter no mínimo 6 caracteres');
    }

    if (this.role && !['admin', 'atendente', 'medico'].includes(this.role)) {
      erros.push('Role deve ser: admin, atendente ou medico');
    }

    return erros;
  }
}

export class AtualizarUsuarioDTO {
  constructor({ nome, email, role, ativo }) {
    this.nome = nome;
    this.email = email;
    this.role = role;
    this.ativo = ativo;
  }

  validar() {
    const erros = [];

    if (this.nome && this.nome.trim().length < 3) {
      erros.push('Nome deve ter no mínimo 3 caracteres');
    }

    if (this.email && !this.email.match(/^\S+@\S+\.\S+$/)) {
      erros.push('Email inválido');
    }

    if (this.role && !['admin', 'atendente', 'medico'].includes(this.role)) {
      erros.push('Role deve ser: admin, atendente ou medico');
    }

    if (this.ativo !== undefined && typeof this.ativo !== 'boolean') {
      erros.push('Ativo deve ser um valor booleano');
    }

    return erros;
  }
}

export class LoginDTO {
  constructor({ email, senha }) {
    this.email = email;
    this.senha = senha;
  }

  validar() {
    const erros = [];

    if (!this.email || !this.email.match(/^\S+@\S+\.\S+$/)) {
      erros.push('Email inválido');
    }

    if (!this.senha) {
      erros.push('Senha é obrigatória');
    }

    return erros;
  }
}
