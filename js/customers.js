let customers = [];

loadCustomers();

function loadCustomers() {
    fetch("data/customers.json")
        .then(r => r.json())
        .then(data => {
            customers = data;
            render();
        });
}

function saveCustomer() {
    const id = customerId.value || Date.now();

    const customer = {
        id: id,
        code: code.value.trim(),
        name: name.value.trim(),
        phone: phone.value.trim()
    };

    if (!customer.code || !customer.name) {
        alert("کد و نام مشتری الزامی است");
        return;
    }

    customers = customers.filter(c => c.id != id);
    customers.push(customer);

    fetch("handlers/SaveCustomer.ashx", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(customers)
    })
    .then(() => {
        clearForm();
        render();
    });
}

function render() {
    customerList.innerHTML = "";
    customers.forEach(c => {
        customerList.innerHTML += `
        <tr>
            <td>${c.code}</td>
            <td>${c.name}</td>
            <td>${c.phone}</td>
            <td>
                <button onclick="editCustomer(${c.id})">ویرایش</button>
            </td>
        </tr>`;
    });
}

function editCustomer(id) {
    const c = customers.find(x => x.id == id);
    customerId.value = c.id;
    code.value = c.code;
    name.value = c.name;
    phone.value = c.phone;
}

function clearForm() {
    customerId.value = "";
    code.value = "";
    name.value = "";
    phone.value = "";
}
