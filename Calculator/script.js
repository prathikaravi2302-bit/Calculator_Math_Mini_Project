// TAB SWITCHING
function openTab(tabId) {
    document.querySelectorAll(".tab-content").forEach(tab => {
        tab.classList.remove("active");
    });
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    document.getElementById(tabId).classList.add("active");
    event.target.classList.add("active");
}

// GAUSS SEIDEL
function gaussSeidel() {
    let a1 = parseFloat(a1.value);
    let b1 = parseFloat(b1.value);
    let c1 = parseFloat(c1.value);
    let a2 = parseFloat(a2.value);
    let b2 = parseFloat(b2.value);
    let c2 = parseFloat(c2.value);
    let iterations = parseInt(iterations.value);

    let x = 0, y = 0;

    for (let i = 0; i < iterations; i++) {
        x = (c1 - b1 * y) / a1;
        y = (c2 - a2 * x) / b2;
    }

    gsResult.innerHTML = `x = ${x.toFixed(4)}, y = ${y.toFixed(4)}`;
}

// TRAPEZOIDAL
function trapezoidal() {
    let a = parseFloat(lower.value);
    let b = parseFloat(upper.value);
    let n = parseInt(n.value);

    let h = (b - a) / n;
    let sum = a*a + b*b;

    for (let i = 1; i < n; i++) {
        let x = a + i * h;
        sum += 2 * x * x;
    }

    let result = (h / 2) * sum;
    trapResult.innerHTML = `Integral ≈ ${result.toFixed(4)}`;
}

// ADAMS
function adams() {
    let x = parseFloat(x0.value);
    let y = parseFloat(y0.value);
    let h = parseFloat(h.value);
    let steps = parseInt(steps.value);

    function f(x, y) {
        return x + y;
    }

    let y1 = y + h * f(x, y);
    let x1 = x + h;

    for (let i = 1; i < steps; i++) {
        let yp = y1 + h * (3*f(x1,y1) - f(x,y)) / 2;
        let yc = y1 + h * (f(x1,y1) + f(x1+h, yp)) / 2;

        x = x1;
        y = y1;
        x1 += h;
        y1 = yc;
    }

    adamsResult.innerHTML = `y ≈ ${y1.toFixed(4)}`;
}