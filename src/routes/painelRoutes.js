import express from 'express';
import SenhaService from '../services/SenhaService.js';

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const aguardando = await SenhaService.buscarAguardando();
    const estatisticas = await SenhaService.obterEstatisticas();

    const senhasRecentes = await SenhaService.buscarTodas({
      status: { $in: ['chamada', 'atendida'] }
    });

    const ultimasChamadas = senhasRecentes
      .filter(s => s.status === 'chamada' || s.status === 'atendida')
      .sort((a, b) => {
        const dataA = a.dataChamada || a.dataAtendimento;
        const dataB = b.dataChamada || b.dataAtendimento;
        return dataB - dataA;
      })
      .slice(0, 5);

    res.render('painel', {
      title: 'Painel de Senhas - Consultório',
      aguardando,
      ultimasChamadas,
      estatisticas
    });
  } catch (error) {
    next(error);
  }
});

export default router;
