let userInput = document.querySelector("#prompt");
let container = document.querySelector(".container");
let btn = document.querySelector("#btn");

let userMessage = null;
let API_KEY = "YOUR_API_KEY_HERE";  // 🔑 अपनी API Key डालो
let Api_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${"AIzaSyAmLaVZEPkABOVtwxbro8kFvthgjVAXrKE"}`;

// ✅ Function to create a chat box
function createChatBox(html, className) {
    let div = document.createElement("div");
    div.classList.add(className);
    div.innerHTML = html;
    return div;
}

// ✅ Show AI loading bubble
function showloading() {
    let html = `
      <div class="img">
        <img src="https://png.pngtree.com/png-vector/20220802/ourmid/pngtree-3d-rpa-cute-robot-cartoon-sky-blue-gradients-color-chatbot-png-image_6093532.png" 
             alt="AI Avatar" width="50px">
      </div>
      <p class="text"></p>
      <img class="loading" 
           src="https://cdn.pixabay.com/animation/2022/07/29/03/42/03-42-05-37_512.gif" 
           alt="loading" height="50">
    `;

    let aiChatBox = createChatBox(html, "ai-chat-box");
    document.querySelector(".chat-container").appendChild(aiChatBox);

    return aiChatBox;
}

// ✅ Call Gemini API
async function getApiResponse(aiBox, userMessage) {
    let textElements = aiBox.querySelector(".text");

    try {
        let response = await fetch(Api_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                contents: [
                    {
                        role: "user",
                        parts: [{ text: userMessage }]
                    }
                ]
            }),
        });

        let data = await response.json();

        // Loader हटाओ
        aiBox.querySelector(".loading")?.remove();

        // Safe response निकालो
        let aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ कोई response नहीं मिला";
        textElements.textContent = aiText;

    } catch (error) {
        console.error(error);
        aiBox.querySelector(".loading")?.remove();
        textElements.textContent = "⚠️ Error fetching response!";
    }
}

// ✅ When user clicks button
btn.addEventListener("click", () => {
    userMessage = userInput.value.trim();

    if (!userMessage) {
        // अगर input खाली है तो बस container show करो और return कर दो
        container.style.display = "flex";
        return;
    }

    container.style.display = "none";

    // create user chat bubble
    let html = `
      <div class="img">
        <img src="https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211467.png" 
             alt="User Avatar" width="50px">
      </div>
      <p class="text"></p>
    `;

    let userChatBox = createChatBox(html, "user-chat-box");
    userChatBox.querySelector(".text").textContent = userMessage;
    document.querySelector(".chat-container").appendChild(userChatBox);

    // clear input
    userInput.value = "";

    // show AI loader and call API
    setTimeout(() => {
        let aiBox = showloading();
        getApiResponse(aiBox, userMessage);
    }, 500);
});
