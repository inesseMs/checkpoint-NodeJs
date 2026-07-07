const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({

  service: 'gmail',
  auth: {
    user: '', 
    pass: '' 
  },
  tls: {
    rejectUnauthorized: false
  }
});


transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log('Erreur:', error);
  } else {
    console.log('✅ Email envoyé avec succès !');
    console.log('Info:', info.response);
  }
});