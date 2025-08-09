export function formatarPrecoEmReais(valor:number) {
  // valor vem como número inteiro: 4567
  const numero = valor / 100; // converte para reais: 45.67

  return numero.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}