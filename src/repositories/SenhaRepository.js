import Senha from '../models/Senha.js';

class SenhaRepository {
  async criar(dados) {
    const senha = new Senha(dados);
    return await senha.save();
  }

  async buscarPorId(id) {
    return await Senha.findById(id)
      .populate('chamadaPor', 'nome email role')
      .populate('atendidaPor', 'nome email role');
  }

  async buscarPorNumero(numero) {
    return await Senha.findOne({ numero })
      .populate('chamadaPor', 'nome email role')
      .populate('atendidaPor', 'nome email role');
  }

  async buscarTodas(filtro = {}) {
    return await Senha.find(filtro)
      .populate('chamadaPor', 'nome email role')
      .populate('atendidaPor', 'nome email role')
      .sort({ dataCriacao: -1 });
  }

  async buscarAguardando(tipo = null) {
    const filtro = { status: 'aguardando' };
    if (tipo) {
      filtro.tipo = tipo;
    }
    return await Senha.find(filtro).sort({ dataCriacao: 1 });
  }

  async buscarProximaSenhaFila() {
    const prioritaria = await Senha.findOne({
      status: 'aguardando',
      tipo: 'urgencia'
    }).sort({ dataCriacao: 1 });

    if (prioritaria) return prioritaria;

    const normal = await Senha.findOne({
      status: 'aguardando',
      tipo: 'prioritaria'
    }).sort({ dataCriacao: 1 });

    if (normal) return normal;

    return await Senha.findOne({
      status: 'aguardando',
      tipo: 'normal'
    }).sort({ dataCriacao: 1 });
  }

  async atualizar(id, dados) {
    return await Senha.findByIdAndUpdate(
      id,
      { $set: dados },
      { new: true, runValidators: true }
    ).populate('chamadaPor', 'nome email role')
     .populate('atendidaPor', 'nome email role');
  }

  async deletar(id) {
    return await Senha.findByIdAndDelete(id);
  }

  async contarPorStatus(status) {
    return await Senha.countDocuments({ status });
  }

  async buscarPorData(dataInicio, dataFim) {
    return await Senha.find({
      dataCriacao: {
        $gte: dataInicio,
        $lte: dataFim
      }
    }).sort({ dataCriacao: -1 });
  }
}

export default new SenhaRepository();
