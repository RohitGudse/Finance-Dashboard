     let stocks = [
            { name: "AAPL", price: 180 },
            { name: "GOOGL", price: 135 },
            { name: "TSLA", price: 250 }
        ];

        const list = document.getElementById("stockList");
        const search = document.getElementById("search");

        const ctx = document.getElementById("stockChart");

        const chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: stocks.map(s => s.name),
                datasets: [{
                    label: "Stock Prices",
                    data: stocks.map(s => s.price),
                    fill: true,
                    tension: 0.4
                }]
            }
        });

        function renderStocks(data = stocks) {
            list.innerHTML = "";
            data.forEach((stock, index) => {
                const div = document.createElement("div");
                div.className = "stock-card";
                div.innerHTML = `
      <h3>${stock.name}</h3>
      <p>₹ ${stock.price}</p>
      <button onclick="removeStock(${index})">Remove</button>
    `;
                list.appendChild(div);
            });
        }

        function updateChart() {
            chart.data.labels = stocks.map(s => s.name);
            chart.data.datasets[0].data = stocks.map(s => s.price);
            chart.update();
        }

        function addStock() {
            const name = document.getElementById("stockName").value;
            const price = document.getElementById("stockPrice").value;
            if (!name || !price) return;

            stocks.push({ name, price });
            renderStocks();
            updateChart();
            closeModal();
        }

        function removeStock(index) {
            stocks.splice(index, 1);
            renderStocks();
            updateChart();
        }

        search.addEventListener("input", () => {
            const value = search.value.toLowerCase();
            renderStocks(stocks.filter(s => s.name.toLowerCase().includes(value)));
        });

        function openModal() {
            document.getElementById("modal").style.display = "flex";
        }

        function closeModal() {
            document.getElementById("modal").style.display = "none";
        }

        renderStocks();


        // ===========================
        let balance = 100000;
        let currentTrade = {};

        function trade(name, price, type) {
            currentTrade = { name, price, type };
            document.getElementById("tradeTitle").innerText =
                `${type} ${name} @ ₹${price}`;
            document.getElementById("tradeModal").style.display = "flex";
        }

        document.getElementById("tradeQty").addEventListener("input", e => {
            const total = e.target.value * currentTrade.price;
            document.getElementById("tradeTotal").innerText =
                "Total: ₹ " + total;
        });

        function confirmTrade() {
            const qty = document.getElementById("tradeQty").value;
            if (!qty) return;

            const total = qty * currentTrade.price;
            alert(`${currentTrade.type} Successful!\n₹${total}`);
            closeTrade();
        }

        function closeTrade() {
            document.getElementById("tradeModal").style.display = "none";
        }

