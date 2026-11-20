export const homeProfile = {
    summary: "20 · Mid Frequency Trading Intern @ IkiQuant Technologies · 8x Hackathon Winner · ICPC Regionalist · FOSS Enthusiast",
    bio: "I'm a 20-year-old computer engineering student at NMIMS MPSTME. I like to code and build projects. I'm experienced in App Development, Backend Development, Cybersecurity, and AI/ML. I am currently working as a Mid Frequency Trading Intern at IkiQuant Technologies. I love participating in hackathons, and have won 8 hackathons (yet). I occasionally indulge in competitive programming and am an ICPC regionalist. I'm a FOSS enthusiast, and I love building and contributing to open-source projects. I also enjoy finding bugs and security vulnerabilities in applications and websites.",
};

export const aboutProfile = {
    intro: "I'm Manan Gandhi, a computer engineering student at NMIMS MPSTME. I work on backend systems, data pipelines, and developer tools. I like building things people can use and making them easier to run, monitor, and improve.",
    sections: [
        {
            title: "Trading systems",
            paragraphs: [
                "At IkiQuant Technologies, I built a risk management system that monitors exposure during live trading. I reworked the execution and trade processing paths, reducing strategy execution latency by 15× across all strategies. I also improved throughput in the market data and options Greeks pipelines by 3×.",
                "At Sykes & Rays Equities, I automated trading workflows using Python, OpenAlgo, and the Zerodha Kite API. I also automated post-market data processing, which cut traders’ manual effort on that workflow by 90%.",
            ],
        },
        {
            title: "Things I've built",
            paragraphs: [
                "I built IntelliAnnounce so traders can hear important market announcements without watching another screen. It filters disclosures, summarizes them, and reads them aloud. I also built a coding platform used by more than 200 people. It runs submissions in isolated Docker containers and supports Python, C, C++, and Java.",
                "FluxGate is a tool I built for deploying apps to your own servers. A push to GitHub can rebuild and deploy an app automatically, with live logs and separate environments for different branches.",
            ],
        },
        {
            title: "Open source and hackathons",
            paragraphs: [
                "While using OpenAlgo, I ran into a critical bug in its Zerodha connector and contributed a fix. The maintainer publicly recognized the contribution. I also enjoy testing software for security issues and have responsibly disclosed high-severity vulnerabilities in production systems.",
                "I've won eight hackathons. One of those projects, OpenQuant, won first place at CodeForge 2026. It helps people explore NIFTY options and test strategies against historical data. I also do competitive programming and qualified for the ICPC Amritapuri Regional Contest.",
            ],
        },
        {
            title: "Away from the keyboard",
            paragraphs: [
                "I like tinkering with hardware, taking part in robotics competitions, and playing on Chess.com and Matiks. Feel free to challenge me to a game.",
            ],
        },
    ],
};

export const workExperience = [
    {
        id: "ikiquant",
        role: "Mid Frequency Trading Intern",
        company: "IkiQuant Technologies",
        dates: "March 2026 — Present",
        details: [],
    },
    {
        id: "sykes-rays",
        role: "Software Development Intern",
        company: "Sykes & Rays Equities",
        dates: "May 2025 — July 2025",
        details: [
            "Built an automated trading system using Python, OpenAlgo, and Zerodha APIs to execute strategies and manage orders programmatically.",
            "Contributed to OpenAlgo, fixing a critical bug in the Zerodha Websockets Module.",
            "Developed automation scripts to streamline traders' day-to-day workflows and end-of-day data processing, reducing manual effort and improving data reliability.",
        ],
    },
];
