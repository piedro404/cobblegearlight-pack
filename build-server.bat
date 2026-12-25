@echo off
chcp 65001 >nul
title Cobble Gearlight - build server files
echo.
echo  === Cobble Gearlight: building the server files ===
echo.

set "INST="
if exist "%~dp0mods" set "INST=%~dp0."
if not defined INST for /d %%D in ("%APPDATA%\ModrinthApp\profiles\CobbleGearlight-*") do set "INST=%%D"
if not defined INST (
  echo  Could not find the CobbleGearlight instance in the Modrinth App.
  pause & exit /b 1
)
echo  Using: %INST%

set "OUT=%USERPROFILE%\Downloads\CobbleGearlight-server"
if exist "%OUT%" rmdir /s /q "%OUT%"
if exist "%OUT%.zip" del /q "%OUT%.zip"

robocopy "%INST%\mods"   "%OUT%\mods"   *.jar /NFL /NDL /NJH /NJS /NP >nul
robocopy "%INST%\config" "%OUT%\config" /E /NFL /NDL /NJH /NJS /NP >nul
robocopy "%INST%\kubejs" "%OUT%\kubejs" /E /NFL /NDL /NJH /NJS /NP >nul
robocopy "%INST%\moonlight-global-datapacks" "%OUT%\moonlight-global-datapacks" /E /NFL /NDL /NJH /NJS /NP >nul

rem --- client-only mods (the server will not start with them) ---
for %%F in (reactivemusic-neoforge Controlling-neoforge Searchables-neoforge defaultoptions-neoforge sodium-neoforge entityculling-neoforge iris-neoforge EuphoriaPatcher ContinuityNeoForge fancymenu_neoforge konkrete_neoforge melody_neoforge MouseTweaks-neoforge mousetweaks-x-accessories-fix BridgingMod bettersearch-neoforge CustomWindowTitle Ixeris JustEnoughResources chat_heads freecam ImmediatelyFast BadOptimizations entity_texture_features entity_model_features catchindicator MoreCobblemonTweaks) do (
  del /q "%OUT%\mods\%%F*" 2>nul
)
rem --- client-only files ---
if exist "%OUT%\kubejs\config\gearlight_teclas_v2.json" del /q "%OUT%\kubejs\config\gearlight_teclas_v2.json"
if exist "%OUT%\kubejs\server_scripts\zz_checagem_ids.js" del /q "%OUT%\kubejs\server_scripts\zz_checagem_ids.js"
if exist "%OUT%\config\fancymenu" rmdir /s /q "%OUT%\config\fancymenu"

echo  Zipping...
powershell -NoProfile -Command "Compress-Archive -Path '%OUT%\*' -DestinationPath '%OUT%.zip' -Force"

echo.
echo  Done! File: %OUT%.zip
echo  Extract it and upload mods, config, kubejs and moonlight-global-datapacks via FTP.
echo.
pause
