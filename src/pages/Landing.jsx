export default function Landing() {
    return (
        <div className="page">

            {/* HERO SECTION */}
            <h1>PharmaScout</h1>
            <p>
                AI-Powered Innovation Intelligence Platform for Pharmaceutical
                Research & Drug Repurposing
            </p>

            <p style={{ maxWidth: "720px", marginTop: "20px" }}>
                PharmaScout leverages a multi-agent AI architecture to accelerate
                drug repurposing, clinical pipeline analysis, patent intelligence,
                and market research — compressing months of manual effort into hours.
            </p>

            <a
                href="https://pharmascoutgit-musxgrpvnxes34fsc3gymd.streamlit.app/"
                target="_blank"
                rel="noopener noreferrer"
            >
                <button className="primary-btn" style={{ marginTop: "30px" }}>
                    🚀 Launch Live AI Demo
                </button>
            </a>

            {/* VALUE PROPOSITION */}
            <div style={{ marginTop: "100px" }}>
                <h2>Why PharmaScout?</h2>
                <p>
                    Pharmaceutical research teams struggle with fragmented data across
                    clinical trials, patents, trade intelligence, and market reports.
                    PharmaScout unifies these insights using orchestrated AI agents to
                    enable faster, data-backed decision-making.
                </p>
            </div>

            {/* WORKFLOW VISUAL */}
            <div className="workflow-section">
                <h2 className="workflow-title">Multi-Agent AI Orchestration</h2>

                <p style={{ maxWidth: "680px", margin: "0 auto 40px" }}>
                    A central Master Agent intelligently decomposes complex research
                    queries and assigns them to specialized agents operating in parallel.
                </p>

                <div className="workflow-container">

                    <div className="agent-circle master-circle">
                        🧠<br />Master Agent
                    </div>

                    <div className="agent-circle agent-1">
                        🧪<br />Clinical
                    </div>

                    <div className="agent-circle agent-2">
                        📄<br />Patent
                    </div>

                    <div className="agent-circle agent-3">
                        📊<br />Market
                    </div>

                    <div className="agent-circle agent-4">
                        🌍<br />EXIM
                    </div>

                    <div className="agent-circle agent-5">
                        📚<br />Literature
                    </div>

                </div>
            </div>

            {/* CORE CAPABILITIES */}
            <div style={{ marginTop: "100px" }}>
                <h2>Core Capabilities</h2>

                <div className="icon-grid">

                    <div className="icon-card">
                        <span>💊</span>
                        Drug Repurposing Intelligence
                    </div>

                    <div className="icon-card">
                        <span>🧪</span>
                        Clinical Trial Pipeline Analysis
                    </div>

                    <div className="icon-card">
                        <span>📄</span>
                        Patent & Freedom-to-Operate Insights
                    </div>

                    <div className="icon-card">
                        <span>📊</span>
                        Market & Trade Intelligence
                    </div>

                    <div className="icon-card">
                        <span>📑</span>
                        Automated Reports & Dashboards
                    </div>

                    <div className="icon-card">
                        <span>🧬</span>
                        AI-Driven Research Synthesis
                    </div>

                </div>
            </div>

            {/* HOW IT WORKS */}
            <div style={{ marginTop: "100px" }}>
                <h2>How It Works</h2>

                <ol style={{ marginTop: "30px", lineHeight: "2", color: "#AAB0C5" }}>
                    <li>Researcher submits a strategic pharma query</li>
                    <li>  Master Agent decomposes the query into specialized tasks</li>
                    <li>AI agents analyze clinical, patent, market & trade data</li>
                    <li>Insights are synthesized into unified intelligence</li>
                    <li>Actionable reports are generated for decision-makers</li>
                </ol>
            </div>

            {/* IMPACT SECTION */}
            <div style={{ marginTop: "100px" }}>
                <h2>Impact</h2>
                <p>
                    PharmaScout empowers pharmaceutical teams to reduce research
                    timelines, minimize manual effort, and uncover high-value
                    repurposing opportunities with confidence and speed.
                </p>
            </div>

            {/* FINAL CTA */}
            <div style={{ marginTop: "100px", textAlign: "center" }}>
                <p>
                    Built for EY Techathon 6.0 — demonstrating the future of
                    AI-driven pharmaceutical intelligence platforms.
                </p>

                <a
                    href="https://pharmascoutgit-musxgrpvnxes34fsc3gymd.streamlit.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <button className="primary-btn" style={{ marginTop: "20px" }}>
                        🔍 Explore Live Demo
                    </button>
                </a>
            </div>

        </div>
    );
}
