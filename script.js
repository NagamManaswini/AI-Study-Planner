function generatePlan() {
    const data = {
        name: document.getElementById("name").value,
        subject: document.getElementById("subject1").value,
        credits: document.getElementById("credits1").value,
        confidence: document.getElementById("confidence1").value,
        weekday: document.getElementById("weekday").value,
        weekend: document.getElementById("weekend").value
    };

    fetch("http://127.0.0.1:5000/generate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(result => {
        document.getElementById("output").innerHTML =
            `<h3>Study Plan</h3><p>${result.plan}</p>`;
    });
}
