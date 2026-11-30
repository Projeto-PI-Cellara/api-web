const alertMessage = (type, message) => {
  const alertMessageCard = document.querySelector(".alert_message");
  const iconErrorMessage = "<i class='ph-bold ph-warning-circle'></i>";
  const iconCheckMessage = "<i class='ph-bold ph-check'></i>";

  alertMessageCard.style.display = "block";
  alertMessageCard.classList.remove("success");
  alertMessageCard.classList.remove("error");

  if (type === "error") {
    alertMessageCard.classList.add(`${type}`);
    alertMessageCard.innerHTML = `${iconErrorMessage} ${message}`;
  } else {
    alertMessageCard.classList.add(`${type}`);
    alertMessageCard.innerHTML = `${iconCheckMessage} ${message}`;
  }
  setTimeout(() => {
    alertMessageCard.style.display = "none";
  }, 2000);
};