// config/options.js
// Configurações de carga e critérios de aprovação centralizados.
// Todos os testes importam daqui — muda em um lugar, reflete em todos.

export const options = {
  stages: [
    { duration: '30s', target: 5 },  // ramp up
    { duration: '1m',  target: 5 },  // carga estável
    { duration: '30s', target: 0 },  // ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<2000'], // 95% das requisições abaixo de 2s
    http_req_failed:   ['rate<0.01'],  // menos de 1% de falhas
  },
};
