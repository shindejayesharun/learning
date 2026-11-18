
import smtplib
from email.message import EmailMessage

SMTP_HOST = "187.77.180.220"
SMTP_PORT = 2530
SMTP_USER = "server180220"
SMTP_PASSWORD = "passmtp180220"

FROM_EMAIL = "test@nextlevelvitamin.com"
TO_EMAIL = "shindejayesharun@gmail.com"  # Change this

SSL = None

msg = EmailMessage()
msg["From"] = FROM_EMAIL
msg["To"] = TO_EMAIL
msg["message-id"] = "shindejayesharun-01@nextlevelvitamin.com"
msg["Subject"] = "PowerMTA Test Email"
msg.set_content("Hello, this is a test email from PowerMTA.")

try:
    with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=30) as smtp:
        smtp.ehlo()

        print("SMTP connected")
        print("STARTTLS:", smtp.has_extn("starttls"))

        if not smtp.has_extn("auth"):
            print("AUTH unavailable without TLS.")
            print("Skipping login; no password transmitted.")
        else:
            smtp.login(SMTP_USER, SMTP_PASSWORD)

        smtp.send_message(msg)
        print("Email accepted by PowerMTA.")

except Exception as e:
    print("SMTP Error:", e)
