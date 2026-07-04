module.exports = {
  apps: [
    {
      name: "sayenx",
      script: "server.js",
      env: { NODE_ENV: "production", PORT: 3000, HOSTNAME: "0.0.0.0" },
    },
  ],
};
