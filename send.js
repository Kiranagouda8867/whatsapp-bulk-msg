const { initWhatsApp, getClient } = require('./client');
const { MessageMedia } = require('whatsapp-web.js');

// delay function
const delay = (ms) => new Promise(res => setTimeout(res, ms));

initWhatsApp(async () => {

    const client = getClient();
    const numbers = require('./numbers.json');

    // 📸 Poster (image)
    const poster = MessageMedia.fromFilePath('./media/poster.jpg');

    // 📄 Brochure (PDF)
    const brochure = MessageMedia.fromFilePath('./media/brochure.pdf');
    //brochure caption
    const brochureCaption = `For more details please find the brochure below.`;
    // first message (text)
    const firstMessage = `Greetings from IEEE SIT SB !!

Thank you for being a part of IdEEEas 2k25, hope you had a lot of fun!!

We’re back with IdEEEas 2k26 ⚡ — an exciting robotics experience filled with innovation and competition. 🤖🔥  

We’d love to have you join us again!  

Looking forward to your participation! 🎉  

Warm regards,  
Team IEEE SIT SB`;
    // 📝 Your full message
    const message = `Greetings from IEEE Student Branch, Siddaganga Institute of Technology!

🚀 *IdEEEas 2k26 – ROBOTICS 🤖*
Where innovation meets adrenaline… and ideas turn into action! ⚡

Step into an arena where technology meets competition and creativity powers every move.
IdEEEas 2k26 brings you an electrifying robotics experience designed to challenge your skills, strategy, and engineering excellence.

🔹 *Events Line-Up:*

🏎️ Robo Race – Speed meets control  
🛤️ LFR – Precision and accuracy challenge  
⚽ Robo Soccer – Strategy where bots shoot the ball  
⚡ Fast & Furious – Ultimate speed test  

📅 *Date:* 30th April 2026  
⏰ *Time:* 9:00 AM onwards  
📍 *Venue:* SIT Stadium  

📞 *Contact:*  
📱 Prajwal R – 9449659544  
📱 Rithesh Lal R R – 6364557621  

💰 *Registration:*  
₹200 per team | ₹50 per individual  

👉 Register now:  
https://ideeeas-2k26.vercel.app  

✨ This isn’t just an event — it’s a battleground of innovation.  
🔥 *Build. Battle. Dominate*  

Best regards,  
IEEE SIT SB`;

    for (let number of numbers) {
        const chatId = number + "@c.us";

        try {
            console.log("📤 Sending to:", number);

            // ✅ Check if number exists on WhatsApp
            const isRegistered = await client.isRegisteredUser(chatId);

            if (!isRegistered) {
                console.log(`❌ Not on WhatsApp: ${number}`);
                continue;
            }
            //send message
             await client.sendMessage(chatId, firstMessage);

            console.log(`📸 First message sent to ${number}`);

            await delay(5000);
            // ✅ Send poster + message
            await client.sendMessage(chatId, poster, {
                caption: message
            });

            console.log(`📸 Poster sent to ${number}`);

            await delay(7000);

            // ✅ Send brochure
            await client.sendMessage(chatId, brochure);

            console.log(`📄 Brochure sent to ${number}`);

            await delay(10000);

        } catch (err) {
            console.log(`❌ Failed for ${number}`, err.message);
        }
    }

    console.log("🎉 All messages sent!");
});