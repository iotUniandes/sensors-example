chmod 700 /etc/mosquitto/passwd
chown mosquitto:mosquitto /etc/mosquitto/passwd
mosquitto_passwd -U /etc/mosquitto/passwd
# Send SIGHUP to mosquitto to reload the configuration
kill -1 1