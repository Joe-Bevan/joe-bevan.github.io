var g_isDarkmode = false;
var darkmodeStylesheet = null;

function toggleDarkMode(event) 
{
    event.preventDefault();

    g_isDarkmode = !g_isDarkmode

    // Swap the sun/moon icon & add or remove darkmode stylesheet overrides
    const link = event.currentTarget;
    if (g_isDarkmode)
    {
        link.className = "icon solid fa-sun"

        darkmodeStylesheet = document.createElement("link");
        darkmodeStylesheet.rel = "stylesheet";
        darkmodeStylesheet.href = "assets/css/darkmode.css";
        document.head.appendChild(darkmodeStylesheet);
    }
    else
    {
        link.className = "icon solid fa-moon"

        if (darkmodeStylesheet)
        {
            darkmodeStylesheet.remove();
        }
    }
}