export const homeProfile = {
    summary: "20 · Mid Frequency Trading Intern @ IkiQuant Technologies · 8x Hackathon Winner · ICPC Regionalist · FOSS Enthusiast",
    bio: "I'm a 20-year-old computer engineering student at NMIMS MPSTME. I like to code and build projects. I'm experienced in App Development, Backend Development, Cybersecurity, and AI/ML. I am currently working as a Mid Frequency Trading Intern at IkiQuant Technologies. I love participating in hackathons, and have won 8 hackathons (yet). I occasionally indulge in competitive programming and am an ICPC regionalist. I'm a FOSS enthusiast, and I love building and contributing to open-source projects. I also enjoy finding bugs and security vulnerabilities in applications and websites.",
};

export const aboutProfile = {
    intro: "I'm Manan Gandhi, a computer engineering student at NMIMS MPSTME and a mid-frequency trading intern at IkiQuant Technologies. I research trading strategies for alpha and build systems for live execution, risk management, and market data. I'm certified in equity derivatives through NISM Series VIII. Outside trading, I build backend systems, data pipelines, and developer tools, contribute to open source, and report security vulnerabilities. I've won eight hackathons, qualified for the ICPC Amritapuri Regional Contest, and represented NMIMS MPSTME at DD Robocon in Delhi three years in a row. I also like tinkering with hardware and playing chess.",
    sections: [
        {
            title: "Trading systems",
            paragraphs: [
                "At IkiQuant Technologies, I research and develop trading strategies, looking for signals that could generate alpha and working out how to execute those strategies in live markets. I built the risk management system that monitors exposure during live trading. I reworked the execution and trade processing paths, reducing strategy execution latency by 15× across all strategies, and improved throughput in the market data and options Greeks pipelines by 3×.",
                "At Sykes and Ray Equities, I automated trading workflows using Python, OpenAlgo, and the Zerodha Kite API. I also automated post-market data processing, which cut traders’ manual effort on that workflow by 90%.",
                "While using OpenAlgo, I found a critical bug in its Zerodha connector and contributed a fix. The maintainer publicly recognized the contribution.",
            ],
        },
        {
            title: "Hackathons",
            paragraphs: [
                "I've won eight hackathons, and they're one of my favorite ways to spend a weekend. I enjoy throwing around ideas with a team, figuring out what we can actually build in the time we have, and getting it working well enough to put it in someone else's hands. The deadline forces me to make decisions quickly and spend time on the parts that make the demo work.",
                "At Mobile Architecture Lab 4 (MAL 4), my team took first place with a design for a clinic booking system. We documented our architecture decisions, worked through how to prevent double bookings, and built a mobile prototype to demonstrate the booking flow.",
                "We won first place at CodeForge 2026 with OpenQuant, a NIFTY options terminal we built in five hours. It let users explore option chains and backtest multi-leg strategies. At ReCode 2026, my team placed second in the Full Stack track with FormBar, a form builder that lets people answer questions directly in WhatsApp.",
                "Our team reached the Open Category semifinals at 100x Buildathon 2.0 with Adeon, a toolkit for developers that brings documentation generation and pull request analysis into one place. In Bengaluru, we got to show the product to developers and get feedback on how it could fit into their work.",
                "I also enjoy competitive programming and qualified for the ICPC Amritapuri Regional Contest.",
            ],
        },
        {
            title: "Certifications",
            paragraphs: [
                "NISM Series VIII – Equity Derivatives Certification (National Institute of Securities Markets)",
            ],
        },
        {
            title: "Things I've built",
            paragraphs: [
                "IntelliAnnounce helps traders follow Indian market disclosures in real time. It filters announcements for relevance, uses AI to condense the important ones into short summaries, and reads them aloud so traders can keep their eyes on their trading screens.",
                "More than 200 people have used Online IDE to practice coding. Learners can write Python, C, C++, or Java in the browser, run code against sample or custom inputs, and submit solutions for grading against hidden tests. Each run uses an isolated Docker container, and learners can get hints based on the code they've written.",
                "OpenQuant is a NIFTY options dashboard I worked on with my team. Users can compare calls and puts by strike, inspect Greeks and implied volatility, and use charts to spot changes in open interest and trading volume. The strategy lab lets them combine multiple option legs, see how the payoff changes with the underlying price, and backtest trades against historical data.",
                "FluxGate takes an app from a GitHub repository to a server you manage. After linking a repository, you can choose the branch and project directory to deploy. A GitHub webhook triggers a rebuild when code is pushed, and live logs and build failure alerts help you diagnose a deployment.",
                "My team and I created FormBar as a shared workspace for turning a draft into a published form. Teams can generate a draft with AI, manage access by role, and embed forms on their own websites. Respondents can answer questions through a WhatsApp conversation. It placed second at ACM MPSTME ReCode 2026.",
                "I built the app, website, and backend for Save Birds, an NGO that handles more than 30 bird rescue cases per day in Kandivali, Mumbai. The dashboard gives the team a place to monitor active rescues and follow cases through rehabilitation.",
                "MPSTME OnTrack gives students one place to keep their class schedules and details on their phones. It has more than 1,500 combined downloads across the App Store and Google Play.",
                "Campus clubs use MPSTME.pics to organize event photos into albums and choose which galleries to share publicly. The backend stores the images in S3 and uses Redis for caching.",
                "I published cloudflare_ai, a Dart package that gives Dart and Flutter developers a client for Cloudflare Workers AI. It provides interfaces for text generation, chat, summarization, translation, classification, and image generation.",
                "DockerSensei lets teams manage shared Docker containers with access based on their roles. The dashboard shows live logs and resource stats, and authorized users can start, stop, or restart containers. An audit log records who performed each action.",
            ],
        },
        {
            title: "Security disclosures",
            paragraphs: [
                "At Unstop, I reported a broken access control issue (IDOR) that exposed submissions across the platform’s hackathons, hiring challenges, and internships, including sensitive applicant information.",
                "At Matiks, I reported a privacy issue that allowed user email addresses to be enumerated.",
                "At IICPC, I reported an exposure that affected the entire Quantfest 2026 user database.",
            ],
        },
        {
            title: "Robotics",
            paragraphs: [
                "I represented NMIMS MPSTME at DD Robocon in Delhi in 2023, 2024, and 2025. I wrote software that ran on the robots, automated robot tasks, and worked on detecting and tracking objects. I also built physics simulations to model robot behavior and test ideas before trying them on hardware.",
            ],
        },
        {
            title: "Away from the keyboard",
            paragraphs: [
                "I like tinkering with hardware and playing on Chess.com and Matiks. Feel free to challenge me to a game.",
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
        company: "Sykes and Ray Equities",
        dates: "May 2025 — July 2025",
        details: [
            "Built an automated trading system using Python, OpenAlgo, and Zerodha APIs to execute strategies and manage orders programmatically.",
            "Contributed to OpenAlgo, fixing a critical bug in the Zerodha Websockets Module.",
            "Developed automation scripts to streamline traders' day-to-day workflows and end-of-day data processing, reducing manual effort and improving data reliability.",
        ],
    },
];
