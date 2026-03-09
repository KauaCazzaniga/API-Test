// Função para mapear o payload de entrada para o formato do banco de dados
const mapOrderToDatabaseFormat = (inputData) => {
  // Pelo exemplo do desafio: "v10089015vdb-01" vira "v10089016vdb" (ou remove o sufixo).
  // Aqui, vamos separar pelo hífen para pegar apenas o ID principal.
  const rawOrderId = inputData.numeroPedido.split('-')[0];

  return {
    orderId: rawOrderId,
    value: inputData.valorTotal,
    creationDate: new Date(inputData.dataCriacao),
    items: inputData.items.map(item => ({
      productId: Number(item.idItem), // Converte string para número
      quantity: item.quantidadeItem,
      price: item.valorItem
    }))
  };
};

module.exports = { mapOrderToDatabaseFormat };
