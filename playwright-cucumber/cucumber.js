// Configuración de Cucumber para la ejecución con Playwright.
// Genera automáticamente: reporte HTML, JSON y JUnit (este último lo lee Jenkins).
const common = {
  paths: ['features/**/*.feature'],
  require: ['src/support/**/*.js', 'src/steps/**/*.js'],
  format: [
    'progress-bar',
    'html:reports/cucumber-report.html',
    'json:reports/cucumber-report.json',
    'junit:reports/junit/cucumber-junit.xml',
  ],
  formatOptions: { snippetInterface: 'async-await' },
};

module.exports = {
  default: { ...common },
  // Perfil para Jenkins: sin barra de progreso animada y con 1 reintento ante fallos intermitentes del sitio.
  ci: {
    ...common,
    format: common.format.map((f) => (f === 'progress-bar' ? 'summary' : f)),
    retry: 1,
  },
};
