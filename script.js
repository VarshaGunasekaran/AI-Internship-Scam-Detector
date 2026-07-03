function analyzeOffer() {

    let text = document.getElementById("offer").value.toLowerCase();

    let score = 0;

    // Suspicious keywords
    const words = [
        "registration fee",
        "pay",
        "payment",
        "urgent",
        "confirm now",
        "limited seats",
        "guaranteed",
        "processing fee",
        "upi",
        "deposit",
        "whatsapp",
        "telegram",
        "send money",
        "click here"
    ];

    words.forEach(word => {
        if (text.includes(word)) {
            score++;
        }
    });

    // Trusted websites
    const trustedDomains = [
        "microsoft.com",
        "google.com",
        "amazon.jobs",
        "linkedin.com",
        "internshala.com",
        "naukri.com",
        "indeed.com",
        "tcs.com",
        "infosys.com",
        "wipro.com",
        "accenture.com",
        "zoho.com"
    ];

    // Detect links
    const linkPattern = /(https?:\/\/[^\s]+|www\.[^\s]+)/i;

    if (linkPattern.test(text)) {

        let trusted = false;

        trustedDomains.forEach(domain => {
            if (text.includes(domain)) {
                trusted = true;
            }
        });

        // Unknown website
        if (!trusted) {
            score++;
        }

        // URL shorteners are highly suspicious
        if (
            text.includes("bit.ly") ||
            text.includes("tinyurl") ||
            text.includes("cutt.ly") ||
            text.includes("t.me") ||
            text.includes("wa.me")
        ) {
            score += 2;
        }
    }

    let result = document.getElementById("result");

    if (score >= 3) {
        result.innerHTML = `
        <h2 style="color:red;">Risk Level : HIGH</h2>
        <p><b>Classification:</b> Fraudulent</p>
        <p><b>Recommendation:</b> Do NOT proceed. Verify the company before applying.</p>
        `;
    }
    else if (score >= 1) {
        result.innerHTML = `
        <h2 style="color:orange;">Risk Level : MEDIUM</h2>
        <p><b>Classification:</b> Suspicious</p>
        <p><b>Recommendation:</b> Verify company details before applying.</p>
        `;
    }
    else {
        result.innerHTML = `
        <h2 style="color:green;">Risk Level : LOW</h2>
        <p><b>Classification:</b> Genuine</p>
        <p><b>Recommendation:</b> No suspicious indicators detected.</p>
        `;
    }
}