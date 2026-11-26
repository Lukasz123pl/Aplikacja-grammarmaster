const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

exports.sendWelcomeEmail = async (email, username, token) => {
    const verificationLink = `http://localhost:8080/api/auth/verify?token=${token}`;

    const mailOptions = {
        from: '"GrammarMaster" <rafluc935@gmail.com>',
        to: email,
        subject: "Aktywuj swoje konto w GrammarMaster",
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px; line-height: 1.6;">
                <h1 style="color: #4a3aff; text-align: center;">Witaj ${username}!</h1>
                <p>Dziękujemy za dołączenie do <strong>GrammarMaster</strong>. Twoje konto zostało utworzone, ale wymaga aktywacji.</p>
                
                <div style="text-align: center; margin: 30px 0;">
                    <a href="${verificationLink}" 
                       style="background-color: #4a3aff; color: white; padding: 15px 25px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">
                       AKTYWUJ MOJE KONTO
                    </a>
                </div>

                <div style="background-color: #fdf9e9; padding: 15px; border-radius: 8px; text-align: center; margin: 20px 0;">
                    <p style="margin: 0; font-weight: bold;">Twoja nazwa użytkownika: ${username}</p>
                </div>

                <p style="font-size: 0.9rem; color: #666;">
                    Jeśli powyższy przycisk nie działa, skopiuj i wklej ten link do przeglądarki:<br>
                    <span style="color: #4a3aff; word-break: break-all;">${verificationLink}</span>
                </p>
                
                <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
                <p style="text-align: center; color: #888; font-size: 0.8rem;">© 2025 GrammarMaster - Twoja droga do biegłości językowej</p>
            </div>
        `,
    };

    return transporter.sendMail(mailOptions);
};