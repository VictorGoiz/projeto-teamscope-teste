const express = require('express');
const cors = require('cors');
const sessionConfig = require('./config/session');
const app = express();

// adicionando configuraçoes basicas da app
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: true, credentials: true }));
app.use(sessionConfig);

// Rotas
app.use('/login', require('./routes/login'));
app.use('/adcFun', require('./routes/adcFun-route'));
app.use('/alterarCargo', require('./routes/alterarCargo-route'));
app.use('/atualizarMetricasEquipe', require('./routes/atualizarMetricasEquipe-route'));
app.use('/atualizarMetricasFuncionario', require('./routes/atualizarMetricasFuncionario-route'));
app.use('/avaliacoesEmpresa', require('./routes/avaliacoesEmpresa-route'));
app.use('/colaboradores', require('./routes/colaboradores-route'));
app.use('/create-teamf', require('./routes/create-teamf-route'));
app.use('/dadosColaborador', require('./routes/dadosColaborador-route'));
app.use('/deletarColab', require('./routes/deletarColab-route'));
app.use('/deletarEquipe', require('./routes/deletarEquipe-route'));
app.use('/detalhesRelatorio', require('./routes/detalhesRelatorio-route'));
app.use('/empresa', require('./routes/empresa-route'));
app.use('/gerarRelatorio', require('./routes/gerarRelatorio-route'));
app.use('/ia', require('./routes/ia-route'));
app.use('/listarEquipes', require('./routes/listarEquipes-route'));
app.use('/listarEquipesRank', require('./routes/listarEquipesRank-route'));
app.use('/listarFuncionarios', require('./routes/listarFuncionarios-route'));
app.use('/listarinfoGeral', require('./routes/listarInfoGeral-route'));
app.use('/metricasEquipe', require('./routes/metricasEquipe-route'));
app.use('/metricasFuncionario', require('./routes/metricasFuncionario-route'))
app.use('/metricasFuncionarioNotas', require('./routes/metricasFuncionarioNotas-route'));
app.use('/relatoriosFuncionario', require('./routes/relatoriosFuncionario-route'));
app.use('/salvarAvaliacao', require('./routes/salvarAvaliacao-route'));
app.use('/tarefasColaborador', require('./routes/tarefasColaborador-route'));
app.use('/tarefasSemana', require('./routes/tarefasSemana-route'));
app.use('/top5Equipe', require('./routes/top5Equipe-route'));


// exportando o modulo para ficar visivel no projeto geral
module.exports = app;
