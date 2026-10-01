export function showNotification(message, type = "info", duration = 3000) {
    let container = document.getElementById("notificationContainer");

    if (!container) {
        container = document.createElement("div");
        container.id = "notificationContainer";
        container.setAttribute("aria-live", "polite");
        document.body.appendChild(container);
    }

    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.setAttribute("role", type === "error" ? "alert" : "status");

    const messageText = document.createElement("span");
    messageText.textContent = message;

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "notification-close";
    closeButton.setAttribute("aria-label", "Dismiss notification");
    closeButton.textContent = "x";

    notification.append(messageText, closeButton);
    container.appendChild(notification);

    const dismiss = () => {
        notification.classList.remove("notification-visible");
        notification.addEventListener("transitionend", () => notification.remove(), { once: true });
    };

    closeButton.addEventListener("click", dismiss);
    window.setTimeout(() => notification.classList.add("notification-visible"), 0);
    window.setTimeout(dismiss, duration);
}
