const Order = require('../models/Order');
const { mapOrderToDatabaseFormat } = require('../utils/dataMapper');

const orderController = {
  // [POST] Criar um novo pedido (Obrigatório)
  createOrder: async (req, res) => {
    try {
      // 1. Recebe e transforma os dados
      const mappedData = mapOrderToDatabaseFormat(req.body);

      // 2. Verifica se o pedido já existe para evitar duplicatas
      const existingOrder = await Order.findOne({ orderId: mappedData.orderId });
      if (existingOrder) {
        return res.status(409).json({ error: "Um pedido com este orderId já existe." });
      }

      // 3. Salva no banco de dados
      const newOrder = new Order(mappedData);
      await newOrder.save();

      // 4. Retorna status 201 (Created)
      return res.status(201).json({ message: "Pedido criado com sucesso!", data: newOrder });

    } catch (error) {
      return res.status(500).json({ error: "Erro interno ao criar pedido.", details: error.message });
    }
  },

  // [GET] Obter pedido por número (Obrigatório)
  getOrderById: async (req, res) => {
    try {
      const { id } = req.params;
      // Busca no banco excluindo campos internos do mongo como __v e _id
      const order = await Order.findOne({ orderId: id }).select('-_id -__v');

      if (!order) {
        return res.status(404).json({ error: "Pedido não encontrado." });
      }

      return res.status(200).json(order);

    } catch (error) {
      return res.status(500).json({ error: "Erro interno ao buscar o pedido." });
    }
  },

  // [GET] Listar todos os pedidos (Opcional)
  listAllOrders: async (req, res) => {
    try {
      const orders = await Order.find().select('-_id -__v');
      return res.status(200).json(orders);
    } catch (error) {
      return res.status(500).json({ error: "Erro ao listar pedidos." });
    }
  },

  // [PUT] Atualizar um pedido (Opcional)
  updateOrder: async (req, res) => {
    try {
      const { id } = req.params;
      const mappedData = mapOrderToDatabaseFormat(req.body);

      // Atualiza e retorna o documento novo (new: true)
      const updatedOrder = await Order.findOneAndUpdate(
        { orderId: id },
        mappedData,
        { new: true, runValidators: true }
      ).select('-_id -__v');

      if (!updatedOrder) {
        return res.status(404).json({ error: "Pedido não encontrado para atualização." });
      }

      return res.status(200).json({ message: "Pedido atualizado!", data: updatedOrder });

    } catch (error) {
      return res.status(500).json({ error: "Erro ao atualizar o pedido." });
    }
  },

  // [DELETE] Deletar um pedido (Opcional)
  deleteOrder: async (req, res) => {
    try {
      const { id } = req.params;
      const deletedOrder = await Order.findOneAndDelete({ orderId: id });

      if (!deletedOrder) {
        return res.status(404).json({ error: "Pedido não encontrado para exclusão." });
      }

      // 204 (No Content) é padrão para deleções bem-sucedidas, mas 200 com mensagem também é comum.
      return res.status(200).json({ message: `Pedido ${id} deletado com sucesso.` });

    } catch (error) {
      return res.status(500).json({ error: "Erro ao deletar o pedido." });
    }
  }
};

module.exports = orderController;
