// Un navegador interno muy antiguo dejaría la pantalla en blanco sin explicar nada
if (!Array.prototype.at || !Object.hasOwn) document.getElementById('root').innerHTML = '<p style="font:16px/1.5 system-ui;padding:32px 24px">Este móvil tiene un navegador interno antiguo. Actualiza «Android System WebView» y «Chrome» en Play Store y vuelve a abrir la app.</p>'
