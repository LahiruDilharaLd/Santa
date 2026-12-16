/*=============== SHORT LINK HELPERS ===============*/
function buildShareUrl() {
    const nameVal = document.getElementById("shareName").value.trim() || "Santa";
    const msgVal = document.getElementById("shareMessage").value.trim() ||
        "Wishing you a Merry Christmas and a Happy New Year!";

    const baseUrl = window.location.origin + window.location.pathname;
    return `${baseUrl}?name=${encodeURIComponent(nameVal)}&msg=${encodeURIComponent(msgVal)}`;
}

// is.gd: free, no API key. Falls back to the long URL if it fails or is slow.
async function shortenUrl(longUrl) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    try {
        const res = await fetch(
            "https://is.gd/create.php?format=json&url=" + encodeURIComponent(longUrl),
            { signal: ctrl.signal }
        );
        const data = await res.json();
        if (data && data.shorturl) return data.shorturl;
    } catch (err) {
        console.log("Shorten failed, using long link:", err);
    } finally {
        clearTimeout(timer);
    }
    return longUrl;
}

/*=============== SEND VIA WHATSAPP ===============*/
sendBtn.onclick = async () => {
    // Open the tab first so iOS Safari / popup blockers don't block it
    const win = window.open("", "_blank");

    const originalText = sendBtn.textContent;
    sendBtn.textContent = "Please wait...";
    sendBtn.disabled = true;

    const link = await shortenUrl(buildShareUrl());
    const waUrl = "https://wa.me/?text=" +
        encodeURIComponent(`🎄 Merry Christmas!\n\nOpen your card:\n${link}`);

    if (win) win.location.href = waUrl;
    else window.location.href = waUrl;

    sendBtn.textContent = originalText;
    sendBtn.disabled = false;
    modal.classList.remove("active");
    document.body.style.overflow = "";
};

/*=============== COPY LINK ===============*/
copyBtn.onclick = async () => {
    const originalText = copyBtn.textContent;
    copyBtn.textContent = "Please wait...";
    copyBtn.disabled = true;

    const link = await shortenUrl(buildShareUrl());

    try {
        await navigator.clipboard.writeText(link);
        copyBtn.textContent = "Copied 🎄";
    } catch (err) {
        prompt("Copy this link:", link); // fallback for old browsers
        copyBtn.textContent = originalText;
    }

    setTimeout(() => {
        copyBtn.textContent = "Copy Link";
        copyBtn.disabled = false;
    }, 1500);
};
