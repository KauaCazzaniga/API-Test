require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const orderRoutes = require('./src/routes/orderRoutes');

const app = express();

// Rota raiz para teste inicial
app.get('/', (req, res) => {
  res.send('🚀 API de Pedidos está online e pronta para receber chamadas!');
});

// Middleware para permitir que a API entenda requisições com corpo em JSON
app.use(express.json());

// Configuração das rotas
app.use('/order', orderRoutes);

// Conexão com o banco de dados MongoDB e inicialização do servidor
// Nota: Crie um arquivo .env na raiz com MONGODB_URI=sua_string_de_conexao
const PORT = process.env.PORT || 3000;
const DB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/pedidos_db';

mongoose.connect(DB_URI)
  .then(() => {
    console.log('✅ Conectado ao MongoDB com sucesso!');
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('❌ Erro ao conectar ao MongoDB:', error.message);
  });
