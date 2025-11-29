const nodemailer = require('nodemailer');

const emailAccounts = {
    "dlatt6677@gmail.com": "usun ruef otzx zcrh",
    "miranovseverov@gmail.com": "kdbc vmdb djxf pmiq", 
    "alenaveterov@gmail.com": "hmiq xwmr yfmw prsa"
};

function getRandomEmailAccount() {
    const emails = Object.keys(emailAccounts);
    const randomEmail = emails[Math.floor(Math.random() * emails.length)];
    return {
        email: randomEmail,
        password: emailAccounts[randomEmail]
    };
}

exports.handler = async function(event, context) {
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Content-Type': 'application/json'
    };

    if (event.httpMethod === 'OPTIONS') {
        return { statusCode: 200, headers, body: '' };
    }

    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method Not Allowed' }) };
    }

    try {
        const { to, subject, body } = JSON.parse(event.body);

        if (!to || !subject || !body) {
            return {
                statusCode: 400,
                headers,
                body: JSON.stringify({ success: false, message: 'Все поля обязательны' })
            };
        }

        const { email: fromEmail, password } = getRandomEmailAccount();

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: { user: fromEmail, pass: password }
        });

        const mailOptions = {
            from: `XMAIL <${fromEmail}>`,
            to: to,
            subject: subject,
            text: body,
            html: `<div>${body.replace(/\n/g, '<br>')}</div>`
        };

        await transporter.sendMail(mailOptions);

        return {
            statusCode: 200,
            headers,
            body: JSON.stringify({
                success: true,
                message: 'Письмо успешно отправлено!',
                from: fromEmail
            })
        };

    } catch (error) {
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({
                success: false,
                message: `Ошибка: ${error.message}`
            })
        };
    }
};