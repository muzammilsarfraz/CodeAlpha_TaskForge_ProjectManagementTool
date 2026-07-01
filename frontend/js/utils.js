function showToast(message, type = "success") {

    const toast = document.getElementById("toast");

    if (!toast) {
        alert(message);
        return;
    }

    toast.innerText = message;

    toast.className = `toast ${type} show`;

    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}