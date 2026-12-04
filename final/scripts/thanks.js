const params = new URLSearchParams(window.location.search);
const message = document.querySelector("#thanks-message");
const submission = document.querySelector("#submission");

const fields = [
    { label: "Dish name", key: "dishName" },
    { label: "Region", key: "region" },
    { label: "Category", key: "category" },
    { label: "Main ingredients", key: "ingredients" },
    { label: "Description", key: "description" },
    { label: "Your name", key: "yourName" },
    { label: "Email address", key: "email" }
];
if(window.location.search === ""){
    message.textContent = "No suggestion has been submitted yet. Use the Submit page to suggest a dish.";
} else{
    message.textContent = `Thank you, ${params.get("yourName")}! Here is what you sent us.`;
    fields.forEach((field) => {
        const term = document.createElement("dt");
        const detail = document.createElement("dd");
        term.textContent = field.label;
        detail.textContent = params.get(field.key) || "Not provided";
        submission.append(term, detail);
    });
}