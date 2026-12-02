// Configuração dinâmica do Expo: usa tudo do app.json e, só na publicação web
// (GitHub Pages), define o caminho base, já que o site fica em /<nome-do-repo>.
module.exports = ({ config }) => ({
  ...config,
  experiments: {
    ...config.experiments,
    ...(process.env.EXPO_WEB_BASE_URL ? { baseUrl: process.env.EXPO_WEB_BASE_URL } : {}),
  },
});
