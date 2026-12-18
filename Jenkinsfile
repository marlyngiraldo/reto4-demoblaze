// =============================================================================
// Reto 4 - Automatización E2E Demoblaze
// Pipeline declarativo: un stage por herramienta (Playwright y Cypress).
// Funciona en agentes Linux/macOS (sh) y Windows (bat).
//
// Plugins de Jenkins requeridos:
//   - Pipeline, Git
//   - NodeJS Plugin  (configurar en "Global Tool Configuration" una instalación llamada "NodeJS-22")
//   - JUnit Plugin
//   - HTML Publisher Plugin
// =============================================================================

// Ejecuta un comando con sh (Linux/macOS) o bat (Windows).
// Se llama 'ejecutar' para no chocar con pasos internos de Jenkins.
def ejecutar(String comando) {
    if (isUnix()) { sh comando } else { bat comando }
}

pipeline {
    agent any

    tools {
        nodejs 'NodeJS-22'
    }

    parameters {
        booleanParam(name: 'HEADLESS', defaultValue: true, description: 'Ejecutar navegadores en modo headless')
        string(name: 'BASE_URL', defaultValue: 'https://www.demoblaze.com', description: 'URL del sitio bajo prueba')
    }

    environment {
        BASE_URL = "${params.BASE_URL}"
        HEADLESS = "${params.HEADLESS}"
        CI       = 'true'
    }

    options {
        timestamps()
        timeout(time: 45, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '15'))
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        // ---------------------------------------------------------------------
        // STAGE 1 (obligatorio): Herramienta 1 - Playwright + Cucumber
        // Escenarios: @registro, @login
        // ---------------------------------------------------------------------
        stage('Playwright - Registro y Login') {
            steps {
                dir('playwright-cucumber') {
                    script {
                        ejecutar('npm ci')
                        ejecutar('npx playwright install chromium')
                    }
                    // catchError: si falla, marca el stage en rojo pero deja correr el stage de Cypress
                    catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                        script { ejecutar('npm run test:ci') }
                    }
                }
            }
            post {
                always {
                    junit allowEmptyResults: true, testResults: 'playwright-cucumber/reports/junit/*.xml'
                    archiveArtifacts allowEmptyArchive: true, artifacts: 'playwright-cucumber/reports/**/*'
                    publishHTML(target: [
                        reportName : 'Reporte Playwright',
                        reportDir  : 'playwright-cucumber/reports',
                        reportFiles: 'cucumber-report.html',
                        keepAll    : true,
                        alwaysLinkToLastBuild: true,
                        allowMissing: true
                    ])
                }
            }
        }

        // ---------------------------------------------------------------------
        // STAGE 2 (obligatorio): Herramienta 2 - Cypress + Cucumber
        // Escenarios: @carrito, @compra
        // ---------------------------------------------------------------------
        stage('Cypress - Carrito y Compra') {
            steps {
                dir('cypress-cucumber') {
                    script {
                        ejecutar('npm ci')
                        ejecutar('npx cypress verify')
                    }
                    catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                        script { ejecutar('npm run test:ci') }
                    }
                }
            }
            post {
                always {
                    junit allowEmptyResults: true, testResults: 'cypress-cucumber/reports/junit/*.xml'
                    archiveArtifacts allowEmptyArchive: true, artifacts: 'cypress-cucumber/reports/**/*'
                    publishHTML(target: [
                        reportName : 'Reporte Cypress',
                        reportDir  : 'cypress-cucumber/reports',
                        reportFiles: 'cucumber-report.html',
                        keepAll    : true,
                        alwaysLinkToLastBuild: true,
                        allowMissing: true
                    ])
                }
            }
        }
    }

    post {
        success { echo 'Todos los escenarios BDD pasaron en Playwright y Cypress.' }
        failure { echo 'Hay escenarios fallidos. Revisar reportes HTML y screenshots en los artefactos del build.' }
    }
}
