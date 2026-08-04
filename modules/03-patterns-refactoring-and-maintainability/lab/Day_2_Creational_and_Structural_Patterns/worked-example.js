function createNotificationGateway(config) {
  if (config.mode === "test") return new RecordingNotifier();
  if (config.mode === "disabled") return new NullNotifier();
  return new HttpNotifier(config.endpoint, config.token);
}
