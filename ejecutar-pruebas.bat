@echo off
title Reto 4 - Pruebas Demoblaze (Playwright + Cypress)
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo [ERROR] Node.js no esta instalado.
  echo Descargalo de https://nodejs.org  ^(version LTS^), instalalo y vuelve a ejecutar este archivo.
  pause
  exit /b 1
)
echo Node encontrado:
node -v

echo.
echo ==========================================================
echo  HERRAMIENTA 1: PLAYWRIGHT + CUCUMBER  (Registro y Login)
echo ==========================================================
cd playwright-cucumber
call npm install
if errorlevel 1 goto :error_npm
call npx playwright install chromium
if errorlevel 1 goto :error_npm
call npm test
set PW_RESULT=%ERRORLEVEL%
cd ..

echo.
echo ==========================================================
echo  HERRAMIENTA 2: CYPRESS + CUCUMBER  (Carrito y Compra)
echo ==========================================================
cd cypress-cucumber
call npm install
if errorlevel 1 goto :error_npm
call npm test
set CY_RESULT=%ERRORLEVEL%
cd ..

echo.
echo ==========================================================
echo  RESULTADO
echo ==========================================================
if "%PW_RESULT%"=="0" (echo  Playwright: PASO) else (echo  Playwright: FALLO - revisa el reporte y los screenshots)
if "%CY_RESULT%"=="0" (echo  Cypress:    PASO) else (echo  Cypress:    FALLO - revisa el reporte y los screenshots)
echo.
echo Abriendo reportes HTML...
if exist "playwright-cucumber\reports\cucumber-report.html" start "" "playwright-cucumber\reports\cucumber-report.html"
if exist "cypress-cucumber\reports\cucumber-report.html" start "" "cypress-cucumber\reports\cucumber-report.html"
echo.
pause
exit /b 0

:error_npm
echo.
echo [ERROR] Fallo la instalacion de dependencias.
echo Si estas en una red corporativa, puede ser el proxy. Prueba desde otra red o pide la configuracion de proxy de npm.
pause
exit /b 1
