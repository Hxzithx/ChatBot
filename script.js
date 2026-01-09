const messageInput = document.querySelector(".message-input");
const chatBody = document.querySelector(".chat-body");

//create message element with dynamic classes and returm it 
const createMessageElement = (content, classes) => {
    const div = document.createElement("div");
    div.classList.add("message",classes);
    div.innerHTML = content;
    return div;
}

//Handle outgoing messages 
const handleOutgoingMessages = (userMessage) => {
    //create display user message 
      const messageContent = `<div class="message-text">${userMessage}</div>`;
      const outgoingMessageDiv = createMessageElement(messageContent, "user-message")
      chatBody.appendChild(outgoingMessageDiv);
}
//Handle enter key press for sending messages 
messageInput.addEventListener("keydown",(e) => {
    const userMessage = e.target.value.trim();
    if(e.key === "Enter" && userMessage){
        handleOutgoingMessages(userMessage);
    }
});