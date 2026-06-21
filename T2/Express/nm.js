var nm = require("nodemailer");

var trans = nm.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: "bharadlax@gmail.com",
        pass: "tvzh ajcx kddn gucb"
    }
});

var mailoptions = {
    from: "bharadlax@gmail.com",
    to: "fuddis23@gmail.com,bharadlax@gmail.com",
    subject: "nodemailer Example",
    text: "Testing mail",
    html: "<h1> Successful Testing </h1> <h3> Thank you </h3>",
    attachments: [
        {
            filename: "download1.png",
            path: "./download1.png"
        }
    ]
};

trans.sendMail(mailoptions, (e, d) => {
    if (e) {
        console.log(e);
    } else {
        console.log(d);
    }
})