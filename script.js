    const PRODUCTS = [
      { id: 1, name: "Headphones", price: 79, cat: "Audio", e: "🎧" },
      { id: 2, name: "Smartwatch", price: 129, cat: "Wearables", e: "⌚" },
      { id: 3, name: "Sneakers", price: 64, cat: "Fashion", e: "👟" },
      { id: 4, name: "Backpack", price: 45, cat: "Fashion", e: "🎒" },
      { id: 5, name: "Speaker", price: 99, cat: "Audio", e: "🔊" },
      { id: 6, name: "Sunglasses", price: 35, cat: "Fashion", e: "🕶️" },
      { id: 7, name: "Camera", price: 349, cat: "Photo", e: "📷" },
      { id: 8, name: "Keyboard", price: 89, cat: "Computers", e: "⌨️" },
    ];
    const $ = id => document.getElementById(id);
    let cart = {}; // id -> qty
    let discount = 0;
    const money = n => "$" + n.toFixed(2);

    const cats = ["All", ...new Set(PRODUCTS.map(p => p.cat))];
    let activeCat = "All";
    $("cats").innerHTML = cats.map(c => `<button class="${c === "All" ? "on" : ""}" data-c="${c}">${c}</button>`).join("");

    function renderProducts() {
      const list = PRODUCTS.filter(p => activeCat === "All" || p.cat === activeCat);
      $("products").innerHTML = list.map((p, i) => `
        <div class="product" style="--d:${i * .05}s">
          <div class="emoji">${p.e}</div>
          <div class="pname">${p.name}</div>
          <div class="price">${money(p.price)}</div>
          <button class="add" data-id="${p.id}">Add to cart</button>
        </div>`).join("");
    }

    function renderCart() {
      const ids = Object.keys(cart).map(Number);
      const count = ids.reduce((s, id) => s + cart[id], 0);
      $("count").textContent = count;
      $("count").classList.remove("bump"); void $("count").offsetWidth; $("count").classList.add("bump");

      $("items").innerHTML = ids.map(id => {
        const p = PRODUCTS.find(x => x.id === id);
        return `<li data-id="${id}">
          <span class="e">${p.e}</span>
          <div class="n">${p.name}<small>${money(p.price)} each</small></div>
          <div class="qty"><button data-d="-1">−</button><span>${cart[id]}</span><button data-d="1">+</button></div>
        </li>`;
      }).join("");
      $("empty").style.display = ids.length ? "none" : "block";

      const sub = ids.reduce((s, id) => s + PRODUCTS.find(x => x.id === id).price * cart[id], 0);
      const discAmt = sub * discount;
      const tax = (sub - discAmt) * 0.08;
      $("sub").textContent = money(sub);
      $("disc").textContent = "-" + money(discAmt);
      $("tax").textContent = money(tax);
      $("total").textContent = money(sub - discAmt + tax);
      $("checkout").disabled = !ids.length;
    }

    $("cats").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      activeCat = b.dataset.c;
      $("cats").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
      renderProducts();
    });

    $("products").addEventListener("click", e => {
      const b = e.target.closest(".add"); if (!b) return;
      const id = +b.dataset.id;
      cart[id] = (cart[id] || 0) + 1;
      b.textContent = "Added ✓"; b.classList.add("done");
      setTimeout(() => { b.textContent = "Add to cart"; b.classList.remove("done"); }, 900);
      renderCart();
    });

    $("items").addEventListener("click", e => {
      const b = e.target.closest("button[data-d]"); if (!b) return;
      const li = b.closest("li"); const id = +li.dataset.id;
      cart[id] += +b.dataset.d;
      if (cart[id] <= 0) {
        delete cart[id];
        li.classList.add("out");
        setTimeout(renderCart, 250);
        return;
      }
      renderCart();
    });

    $("apply").addEventListener("click", () => {
      const code = $("code").value.trim().toUpperCase();
      if (code === "SAVE10") { discount = .1; $("msg").style.color = "var(--ok)"; $("msg").textContent = "10% discount applied!"; }
      else { discount = 0; $("msg").style.color = "#fb7185"; $("msg").textContent = "Invalid code."; }
      renderCart();
    });

    $("checkout").addEventListener("click", () => {
      $("msg").style.color = "var(--ok)";
      $("msg").textContent = "Order placed (demo) 🎉";
      cart = {}; discount = 0; $("code").value = "";
      renderCart();
    });

    renderProducts();
    renderCart();
  
