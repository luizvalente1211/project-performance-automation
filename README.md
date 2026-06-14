# 🚀 Testes de Performance — k6

Testes de performance para a API **Restful Booker** (`restful-booker.herokuapp.com`).

---

## 📁 Estrutura

```
k6-performance/
├── config/
│   ├── base.js        # URL base e credenciais
│   └── options.js     # Stages e thresholds — centralizados aqui
├── utils/
│   ├── auth.js        # Geração do token de autenticação
│   └── bookingFactory.js  # Geração de payload dinâmico
├── tests/
│   ├── getBookings.test.js         # GET /booking e GET /booking/{id}
│   ├── createBooking.test.js       # POST /booking
│   └── updateDeleteBooking.test.js # PUT + DELETE /booking/{id}
└── README.md
```

---

## ⚙️ Pré-requisitos

```bash
# Windows
choco install k6

# macOS
brew install k6

# Linux
sudo apt-get install k6
```

---

## ▶️ Como executar

```bash
k6 run tests/getBookings.test.js
k6 run tests/createBooking.test.js
k6 run tests/updateDeleteBooking.test.js
```

---

## 📊 Configuração de carga (`config/options.js`)

| Stage | Duração | VUs |
|-------|---------|-----|
| Ramp up | 30s | 0 → 5 |
| Carga estável | 1m | 5 |
| Ramp down | 30s | 5 → 0 |

**Thresholds:**
- `p(95)` de tempo de resposta abaixo de **2000ms**
- Taxa de falhas abaixo de **1%**

Para ajustar a carga, edite apenas o `config/options.js`.

---

## 👨‍💻 Autor

**Luiz Carlos Valente Bonfante** | Senior QA Engineer
