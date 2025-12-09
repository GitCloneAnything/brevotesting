const express = require("express")
const brevo = require('@getbrevo/brevo');

const app = express()
const dotenv = require('dotenv')
dotenv.config()

let apiInstance = new brevo.TransactionalEmailsApi();

let apiKey = apiInstance.authentications['apiKey'];
apiKey.apiKey = process.env.BREVO_API_KEY; // Store this in .env

let sendSmtpEmail = new brevo.SendSmtpEmail();

sendSmtpEmail.subject = "My Test Email";
sendSmtpEmail.htmlContent = "<html><body><h1>This works!</h1></body></html>";
sendSmtpEmail.sender = { "name": "My App", "email": "geetahunny@gmail.com" }; // Must match the email you verified!
sendSmtpEmail.to = [{ "email": "himanshu11199@gmail.com", "name": "Himanshu Sharma" }];

app.get("/", (req,res)=>{

  apiInstance.sendTransacEmail(sendSmtpEmail).then(function(data) {
  console.log('API called successfully. Returned data: ' + JSON.stringify(data));
  res.send('mail sent')
}, function(error) {
  console.error(error);
  res.send(error)
});
})

app.listen(process.env.PORT || 3000, ()=>{
    console.log("server started")
})