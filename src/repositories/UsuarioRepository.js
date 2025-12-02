import Usuario from '../models/Usuario.js';

class UsuarioRepository {
  async criar(dados) {
    const usuario = new Usuario(dados);
    return await usuario.save();
  }

  async buscarPorId(id) {
    return await Usuario.findById(id);
  }

  async buscarPorEmail(email) {
    return await Usuario.findOne({ email }).select('+senha');
  }

  async buscarTodos(filtro = {}) {
    return await Usuario.find(filtro).sort({ createdAt: -1 });
  }

  async atualizar(id, dados) {
    return await Usuario.findByIdAndUpdate(
      id,
      { $set: dados },
      { new: true, runValidators: true }
    );
  }

  async deletar(id) {
    return await Usuario.findByIdAndDelete(id);
  }

  async contarPorEmail(email) {
    return await Usuario.countDocuments({ email });
  }

  async existePorId(id) {
    return await Usuario.exists({ _id: id });
  }
}

export default new UsuarioRepository();
