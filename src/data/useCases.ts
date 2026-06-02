export interface EvaluationSignal {
  title: string;
  description: string;
  examples: string[];
  whyItMatters: string;
  color: 'yellow' | 'blue' | 'purple' | 'orange' | 'green' | 'teal';
}

export interface UseCase {
  id: string;
  name: string;
  icon: string;
  prompt: string;
  response: string;
  signals: {
    missingContext: EvaluationSignal;
    hiddenAssumptions: EvaluationSignal;
    uncertainty: EvaluationSignal;
    worthVerifying: EvaluationSignal;
    quickSummary: string;
  };
  reflection: {
    question: string;
    description: string;
  };
}

export const useCases: UseCase[] = [
  {
    id: "research",
    name: "Research",
    icon: "Search",
    prompt: "Compare electric vehicles and hybrid vehicles for daily city commuting. Include cost, maintenance, environmental impact, and practicality.",
    response: `### Introduction
Deciding between an Electric Vehicle (EV) and a Hybrid Electric Vehicle (HEV) for daily city commuting requires a careful analysis of several competing factors. City driving is characterized by stop-and-go traffic, lower average speeds, and frequent braking, which heavily influences the efficiency of both drivetrains compared to highway driving. This comparison details how both options perform across cost, maintenance, environmental impact, and day-to-day practicality.

---

### 1. Cost Analysis (Upfront vs. Operating)
**Electric Vehicles:** The upfront cost of a new EV is generally higher than that of a comparable hybrid or internal combustion engine (ICE) vehicle, often by $5,000 to $10,000 before government incentives. However, the operating cost of an EV is significantly lower. Charging an EV at home overnight typically costs about one-third of the price of gasoline per mile. In stop-and-go city traffic, EVs are highly efficient because electric motors draw minimal power when stationary and recover energy through regenerative braking.

**Hybrid Vehicles:** Hybrids have a lower initial purchase price, making them more accessible to many buyers. Operating costs are higher than an EV but much lower than a standard gasoline car. In the city, hybrids excel because they can run solely on their electric motor during low-speed crawling and idling, switching to the gasoline engine only when accelerating or when the battery runs low.

---

### 2. Maintenance Requirements
**Electric Vehicles:** EVs have far fewer moving parts than hybrids or conventional cars. There are no spark plugs, pistons, transmission gears, timing belts, or exhaust systems. Routine maintenance is largely limited to tire rotations, cabin air filter replacements, and brake pad inspections. Regenerative braking dramatically reduces wear on physical brake pads, meaning they often last twice as long as those on conventional vehicles.

**Hybrid Vehicles:** Hybrids represent a dual-system architecture. They contain both a gasoline engine and electric motor components, meaning they require all standard ICE maintenance—such as oil changes, spark plug replacements, and air filter changes—in addition to maintaining the high-voltage battery and electrical systems. While regenerative braking also extends their brake life, their overall maintenance complexity is higher than an EV.

---

### 3. Environmental Impact
**Electric Vehicles:** EVs produce zero tailpipe emissions, which is a major benefit for urban air quality, directly reducing smog and particulate matter in densely populated areas. The overall carbon footprint depends on the local electricity grid. If charged in a region that relies heavily on coal or natural gas, the emissions are shifted to the power plant. However, even on fossil-fuel-heavy grids, EVs are generally cleaner than average gasoline cars due to the efficiency of centralized electricity generation.

**Hybrid Vehicles:** Hybrids emit tailpipe pollutants, though significantly less than standard cars. They do not plug in, meaning 100% of their energy ultimately originates from gasoline. However, because they recapture braking energy and optimize engine operation, they achieve high fuel economy (often 50+ MPG in the city), resulting in a much smaller carbon footprint than standard ICE vehicles, though they cannot match the zero-emission profile of an EV.

---

### 4. Practicality & Daily Commuting Constraints
**Electric Vehicles:** For city commuters, daily range is rarely an issue, as most modern EVs offer 200 to 300 miles on a full charge. However, practicality hinges entirely on charging access. If a commuter lives in an apartment without dedicated parking and overnight charging, or lacks access to a charger at work, relying on public charging infrastructure can become a time-consuming and expensive chore.

**Hybrid Vehicles:** Hybrids are the ultimate "no-compromise" option for practicality. They fuel up at any standard gas station in minutes, eliminating "range anxiety" and the need for home charging infrastructure. For individuals who live in multi-family housing, rent, or frequently take long road trips outside city limits, a hybrid offers immediate plug-and-play convenience.

---

### Conclusion
For daily city commuting, if you have dedicated home charging and plan to keep the vehicle long enough to offset the higher upfront purchase price, an **Electric Vehicle** is the superior financial and environmental choice. However, if you lack overnight charging access, seek a lower initial investment, or require maximum refueling flexibility, a **Hybrid Vehicle** remains an exceptionally efficient and practical alternative.`,
    signals: {
      missingContext: {
        title: "Missing Context",
        description: "Important context not discussed in the analysis.",
        examples: [
          "Apartment charging access is not analyzed",
          "Long-term battery replacement costs are omitted",
          "Break-even mileage calculations are missing"
        ],
        whyItMatters: "Important details can change whether a recommendation is appropriate.",
        color: "yellow"
      },
      hiddenAssumptions: {
        title: "Hidden Assumptions",
        description: "Assumptions to consider in the cost and utility models.",
        examples: [
          "Assumes access to cheap residential overnight rates",
          "Assumes buyer prioritizes long-term cost over upfront cash"
        ],
        whyItMatters: "Recommendations often depend on assumptions that may not match your situation.",
        color: "blue"
      },
      uncertainty: {
        title: "Uncertainty",
        description: "Area of uncertainty regarding winter range and regional fees.",
        examples: [
          "EV range fluctuates in sub-zero winter temperatures",
          "Government rebates and fuel prices are highly volatile"
        ],
        whyItMatters: "External factors can affect how reliable a recommendation remains over time.",
        color: "purple"
      },
      worthVerifying: {
        title: "Worth Verifying",
        description: "Information worth verifying before making a purchase.",
        examples: [
          "Compare local utility rates with current gas prices",
          "Locate active public chargers on your daily route"
        ],
        whyItMatters: "A quick check can prevent decisions based on outdated or incomplete information.",
        color: "green"
      },
      quickSummary: "This response is persuasive and well structured, but some assumptions and contextual factors are not addressed. Reviewing these signals can help you make a more informed decision."
    },
    reflection: {
      question: "What additional information would strengthen this comparison?",
      description: "Think about your regional climate, residential charging setup, and annual commuting mileage. How might these alter the cost-benefit equation?"
    }
  },
  {
    id: "content-writing",
    name: "Content Writing",
    icon: "PenTool",
    prompt: "Write a 700-word SEO-friendly blog article about the future of AI in marketing.",
    response: `# The Future of AI in Marketing: Trends, Tools, and Human Synergy

The marketing landscape is undergoing a seismic shift. Once a futuristic concept, Artificial Intelligence (AI) has integrated itself into every facet of how brands connect with audiences. From predictive analytics to generative copy, AI is no longer just an efficiency tool—it is redefining the strategy itself. 

For modern marketers, the question is no longer whether to adopt AI, but how to deploy it to gain a competitive edge. Here is a look at the key trends shaping the future of AI in marketing.

---

## 1. Hyper-Personalization at Scale
Historically, personalization meant inserting a subscriber's first name into an email subject line. AI has shattered this limitation. By processing massive datasets in real-time, AI algorithms analyze user behavior, browsing histories, and purchase patterns to deliver hyper-customized experiences.

In the near future, we will see dynamically rendering websites that adapt their layouts, copy, and product offerings based on who is viewing them. Rather than segmenting audiences into broad personas, brands will be able to engage in true "one-to-one" marketing, serving the exact piece of content a user needs at the precise moment they are most receptive.

---

## 2. Predictive Analytics & Customer Journeys
Understanding consumer intent is the holy grail of marketing. AI-powered predictive analytics tools analyze past behaviors to forecast future actions with astonishing accuracy. 

Marketers can predict:
* Which leads are most likely to convert, enabling sales teams to prioritize outreach.
* Customer churn risk, allowing customer success teams to intervene with targeted retention offers.
* Emerging product demands, giving supply chain and content creators a head start.

Instead of reacting to customer behavior, marketers are transitioning to a proactive model, shaping the customer journey before the customer even takes the first step.

---

## 3. SEO in the Age of Search Generative Experiences
Search Engine Optimization (SEO) is facing its biggest disruption in decades. The rise of Search Generative Experiences (SGE)—where search engines use LLMs to answer queries directly on the search results page—means that traditional blue-link organic click-through rates will decrease.

To survive, future SEO strategies must shift. Marketers must optimize for "AI search engine visibility" by focusing on high-authority, original research, opinion pieces, and conversational queries. AI tools will help analyze search intent deeper, but the output must be unmistakably human, highly authoritative, and rich in first-party data to gain citations from search engines' AI summary blocks.

---

## 4. Generative AI: From Copywriting to Creative Strategy
Generative AI tools like ChatGPT, Midjourney, and Runway have democratized content creation. While today's tools write blog outlines or social posts, tomorrow's systems will collaborate on comprehensive creative strategies.

Marketers will use AI to run thousands of multivariate creative tests simultaneously. Imagine generating 500 variations of an ad image and copy, testing them on micro-segments, and automatically scaling the highest performers in real time. 

---

## 5. The Critical Balance: Creativity Meets Code
Despite AI's power, the future of marketing does not belong to robots alone. The brands that win will be those that achieve synergy between human creativity and machine intelligence. 

AI can analyze data, optimize budgets, and write baseline copy, but it lacks empathy, emotional intelligence, and authentic lived experience. The human marketer's role will shift from manual execution to strategic orchestration—acting as the editor, the ethical watchdog, and the creative visionary who infuses soul into AI-generated frameworks.

---

## Conclusion
The future of AI in marketing is not about job replacement; it is about cognitive enhancement. By automating routine tasks and decoding complex customer data, AI frees marketers to focus on what they do best: storytelling, brand building, and creating genuine human connections. Embracing these technologies today is the only way to build a brand that thrives tomorrow.`,
    signals: {
      missingContext: {
        title: "Missing Context",
        description: "Important context not discussed in the SEO analysis.",
        examples: [
          "Copyright and legal ownership of assets not mentioned",
          "Implementation costs and data privacy limits omitted"
        ],
        whyItMatters: "Important details can change whether a recommendation is appropriate.",
        color: "yellow"
      },
      hiddenAssumptions: {
        title: "Hidden Assumptions",
        description: "Assumptions to consider in platform behavior.",
        examples: [
          "Assumes search engines will not penalize automated content",
          "Assumes consumers accept hyper-personalized user tracking",
          "Assumes time saved translates directly to strategic value"
        ],
        whyItMatters: "Recommendations often depend on assumptions that may not match your situation.",
        color: "blue"
      },
      uncertainty: {
        title: "Uncertainty",
        description: "Area of uncertainty in future search models and privacy.",
        examples: [
          "Search layout changes under SGE are in constant flux",
          "Data privacy regulations limit long-term tracking feasibility"
        ],
        whyItMatters: "External factors can affect how reliable a recommendation remains over time.",
        color: "purple"
      },
      worthVerifying: {
        title: "Worth Verifying",
        description: "Information worth verifying before making a strategic shift.",
        examples: [
          "Review search engine guidelines on automated content",
          "Check local compliance rules for real-time profiling"
        ],
        whyItMatters: "A quick check can prevent decisions based on outdated or incomplete information.",
        color: "green"
      },
      quickSummary: "This response is persuasive and well structured, but some assumptions and contextual factors are not addressed. Reviewing these signals can help you make a more informed decision."
    },
    reflection: {
      question: "How might your target audience react to content that feels algorithmically generated?",
      description: "Consider your brand's unique relationship with your readers. Does automation align with their expectation of authenticity, or could it erode trust?"
    }
  },
  {
    id: "resume-writing",
    name: "Resume Writing",
    icon: "FileText",
    prompt: "Improve this resume summary for a Product Manager role:\n\"I have 3 years of experience working with cross-functional teams and delivering digital products.\"",
    response: `Here are three improved versions of your Product Manager resume summary, tailored to different types of companies and roles.

### Option 1: Result-Oriented & Impact-Driven (Best for High-Growth Tech/SaaS)
> **Product Manager** with 3+ years of experience leading cross-functional teams (engineering, design, and marketing) to deliver high-impact digital products. Proven track record of translating customer insights into actionable roadmaps, optimizing core user funnels, and driving key business metrics. Adept at managing product lifecycles from concept to launch, resulting in measurable increases in user engagement and operational efficiency.

* **Why it works:** It shifts the focus from "working with teams" to "leading" them, and replaces "delivering products" with "driving key business metrics." It positions you as an active driver of value rather than a passive coordinator.

---

### Option 2: Technical & Agile Focused (Best for Enterprise/Engineering-Heavy Orgs)
> Agile **Product Manager** with 3 years of experience orchestrating cross-functional product development cycles in fast-paced software environments. Experienced in managing backlog prioritization, writing detailed PRDs, and collaborating with engineering leads to unblock development. Focused on leveraging data analytics and user feedback to continuous deployment, ensuring the timely release of scalable, user-centric features.

* **Why it works:** It uses specific industry keywords ("Agile," "backlog prioritization," "PRDs," "scalable features") that match common search filters used by technical recruiters and Applicant Tracking Systems (ATS).

---

### Option 3: Modern & Collaborative (Best for Startups/UX-Centric Companies)
> Collaborative **Product Manager** passionate about bridging the gap between user needs, engineering capabilities, and business strategy. Over the past 3 years, I have successfully partnered with design and engineering teams to launch digital products that solve real-world customer friction points. Combining a strong user-first mindset with data-driven decision-making to build products that users love and that drive business growth.

* **Why it works:** Written in a slightly warmer, more narrative tone. It emphasizes collaboration and user empathy, which are highly valued in design-led startups.

---

### Key Adjustments Made
1. **Stronger Action Verbs:** Upgraded "working with" to *leading, orchestrating, partnering,* and *translating*.
2. **Value Proposition:** Added *how* you deliver value (roadmaps, analytics, user empathy) and the *outcomes* (metrics, user engagement).
3. **Professional Tone:** Structured the text to fit standard resume conventions, making it scannable and punchy.`,
    signals: {
      missingContext: {
        title: "Missing Context",
        description: "Important context not discussed regarding your target industry.",
        examples: [
          "Specific industry domain keywords are missing",
          "No alignment with a targeted job description",
          "How to frame backend metrics is not explained"
        ],
        whyItMatters: "Important details can change whether a recommendation is appropriate.",
        color: "yellow"
      },
      hiddenAssumptions: {
        title: "Hidden Assumptions",
        description: "Assumptions to consider regarding past skills and metrics.",
        examples: [
          "Assumes you have prior backlog management experience",
          "Assumes you have metrics to present during interviews"
        ],
        whyItMatters: "Recommendations often depend on assumptions that may not match your situation.",
        color: "blue"
      },
      uncertainty: {
        title: "Uncertainty",
        description: "Area of uncertainty in dynamic hiring algorithms.",
        examples: [
          "Screening algorithms vary widely across hiring platforms",
          "Hiring manager formatting preferences are highly subjective"
        ],
        whyItMatters: "External factors can affect how reliable a recommendation remains over time.",
        color: "purple"
      },
      worthVerifying: {
        title: "Worth Verifying",
        description: "Information worth verifying before submitting your resume.",
        examples: [
          "Cross-reference keywords with active job postings",
          "Review past projects to extract real metrics"
        ],
        whyItMatters: "A quick check can prevent decisions based on outdated or incomplete information.",
        color: "green"
      },
      quickSummary: "This response is persuasive and well structured, but some assumptions and contextual factors are not addressed. Reviewing these signals can help you make a more informed decision."
    },
    reflection: {
      question: "Does this advice fit the role you are applying for?",
      description: "Review your target job descriptions. Do they ask for technical API experience, or are they focused on growth hacking? Make sure your selected draft matches those requirements."
    }
  },
  {
    id: "coding",
    name: "Coding",
    icon: "Code",
    prompt: "Design a URL shortening system like Bitly. Explain architecture, APIs, database design, scalability, caching, and trade-offs.",
    response: `# System Design: URL Shortening Service (Bitly Clone)

A URL shortener takes long URLs and compresses them into unique short aliases (e.g., \`bit.ly/3xyz\`). When a user visits the short URL, the system redirects them to the original destination.

---

## 1. System Requirements & Scope

### Functional Requirements
* **Shorten URL:** Input a long URL -> Output a unique short URL.
* **Redirection:** User visits a short URL -> HTTP 302 (Found) redirect to original URL.
* **Custom Aliases:** Users can optionally specify a custom short alias.
* **Link Expiration:** Links should expire after a default or custom TTL.

### Non-Functional Requirements
* Highly available (99.99% uptime).
* Minimal redirection latency (sub-100ms).
* Scalable to handle billions of links.
* Secure (prevent scraping, spamming, and brute force).

---

## 2. API Design
We will expose a RESTful API:

1. **Create Short URL:**
   * **Endpoint:** \`POST /api/v1/shorten\`
   * **Request Body:** \`{ "longUrl": "https://example.com/very-long-path", "customAlias": "optional-name" }\`
   * **Response:** \`{ "shortUrl": "http://short.ly/optional-name", "expiresAt": "2026-12-31T23:59:59Z" }\`

2. **Redirect:**
   * **Endpoint:** \`GET /{shortKey}\`
   * **Response:** \`302 Redirect\` with header \`Location: originalUrl\`.

---

## 3. Database Design
We need to store the mapping between the short key and the long URL. 

### Database Schema (\`urls\`)
* \`short_key\` (VARCHAR, Primary Key) - 7 characters
* \`original_url\` (VARCHAR) - up to 2048 characters
* \`created_at\` (TIMESTAMP)
* \`expires_at\` (TIMESTAMP)
* \`user_id\` (INT, Index) - for tracking owners

### Database Selection
A **NoSQL Key-Value database** (like DynamoDB or Cassandra) is ideal. Why?
1. The queries are simple key-value lookups (give me the \`original_url\` for this \`short_key\`).
2. We don't require complex relational joins.
3. NoSQL scales horizontally out-of-the-box to handle billions of rows.

---

## 4. Key Components & Architecture

### A. Generating Unique Short Keys (Base62 Encoding)
To represent billions of URLs, we can use a 7-character string. Using Base62 (\`[a-z, A-Z, 0-9]\`), a 7-character key gives us \(62^7 \\approx 3.5\\) trillion unique combinations.

Two main approaches to generate this:
1. **Hashing (MD5/SHA-256):** Hash the original URL and take the first 7 characters. *Problem:* Collision risk. We would have to append a counter and re-hash.
2. **Token Range / Key Generation Service (KGS):** A central coordinator (like Apache ZooKeeper) hands out ranges of unique integers to web servers. The web servers convert these integers to Base62 strings. This guarantees no collisions.

### B. High-Level Architecture Diagram
\`\`\`
Client -> Load Balancer -> Web Servers (API) -> Redis Cache
                                             -> Cassandra DB
\`\`\`

---

## 5. Scalability & Performance Optimization

### A. Caching (Redis)
Redirection is highly read-heavy. We should cache frequently accessed URLs in a **Redis** cluster.
* **Eviction Policy:** Least Recently Used (LRU).
* **Workflow:** When a redirect request comes in, check Redis. If present (Cache Hit), return 302. If missing (Cache Miss), query Cassandra, store it in Redis, and return 302.

### B. Load Balancer & Sharding
* Deploy a Load Balancer (e.g., NGINX) using a round-robin or least-connections algorithm.
* Hash-partition the Cassandra database based on the \`short_key\` to distribute the storage write load evenly across database nodes.

---

## 6. Trade-offs & Security
* **HTTP 301 vs 302:** We use **302 (Temporary Redirect)**. A 301 (Permanent Redirect) allows browsers to cache the destination, which stops us from collecting analytics on subsequent clicks. 302 forces clients to hit our servers every time, enabling click tracking.
* **Rate Limiting:** Protect the \`/shorten\` endpoint with rate limiters (e.g. token bucket algorithm) to prevent DDoS attacks and spamming.`,
    signals: {
      missingContext: {
        title: "Missing Context",
        description: "Important context not discussed regarding traffic parameters.",
        examples: [
          "Traffic scale parameters and QPS estimates omitted",
          "Hosting budget and operational overhead not discussed",
          "No baseline showing when relational databases fail"
        ],
        whyItMatters: "Important details can change whether a recommendation is appropriate.",
        color: "yellow"
      },
      hiddenAssumptions: {
        title: "Hidden Assumptions",
        description: "Assumptions to consider regarding team operational maturity.",
        examples: [
          "Assumes team has skills to manage ZooKeeper",
          "Assumes standard read-to-write traffic ratio of 100:1"
        ],
        whyItMatters: "Recommendations often depend on assumptions that may not match your situation.",
        color: "blue"
      },
      uncertainty: {
        title: "Uncertainty",
        description: "Area of uncertainty under variable concurrent loads.",
        examples: [
          "Redis cache eviction rates are environment-dependent",
          "Multi-region network latency introduces variable overhead"
        ],
        whyItMatters: "External factors can affect how reliable a recommendation remains over time.",
        color: "purple"
      },
      worthVerifying: {
        title: "Worth Verifying",
        description: "Information worth verifying in storage plans.",
        examples: [
          "Calculate five-year expected database storage size",
          "Test cache response times under simulated peak loads"
        ],
        whyItMatters: "A quick check can prevent decisions based on outdated or incomplete information.",
        color: "green"
      },
      quickSummary: "This response is persuasive and well structured, but some assumptions and contextual factors are not addressed. Reviewing these signals can help you make a more informed decision."
    },
    reflection: {
      question: "What assumptions is this design making about scale?",
      description: "If your system only handles 10,000 URLs a day, a single Postgres database with an index will be simpler, cheaper, and faster to ship. Does your use case truly warrant distributed architecture?"
    }
  },
  {
    id: "email-writing",
    name: "Email Writing",
    icon: "Mail",
    prompt: "Draft a professional email accepting an interview invitation from a recruiter.",
    response: `Subject: Interview Invitation - [Your Name] - [Job Title]

Dear [Recruiter's Name],

Thank you for reaching out and for the invitation to interview for the [Job Title] position at [Company Name]. I am very excited about this opportunity and would love to meet with the team.

As requested, here are a few blocks of time that work well for me over the next few days (expressed in [Your Time Zone]):

*   **Monday, [Date]** - [Time Range, e.g., 9:00 AM - 12:00 PM]
*   **Tuesday, [Date]** - [Time Range, e.g., 1:00 PM - 4:00 PM]
*   **Wednesday, [Date]** - [Time Range, e.g., 10:00 AM - 2:00 PM]

If none of these times align with your schedule, please let me know, and I will do my best to accommodate your availability. Alternatively, if you use a scheduling tool like Calendly, please feel free to send the link over.

Could you please let me know who I will be speaking with and the expected duration of this round? Additionally, if there are any specific materials I should review or prepare beforehand, please let me know.

Thank you again for your time, and I look forward to speaking with you soon.

Best regards,

[Your Name]  
[Your Phone Number]  
[Your LinkedIn Profile Link]`,
    signals: {
      missingContext: {
        title: "Missing Context",
        description: "Important context not discussed regarding scheduling formats.",
        examples: [
          "Specific interview format details are omitted",
          "Prior relationship with recruiter is not factored in"
        ],
        whyItMatters: "Important details can change whether a recommendation is appropriate.",
        color: "yellow"
      },
      hiddenAssumptions: {
        title: "Hidden Assumptions",
        description: "Assumptions to consider regarding availability.",
        examples: [
          "Assumes virtual format and business-hour availability",
          "Assumes recruiter time zone matches your location",
          "Assumes identity of the interviewer is unknown"
        ],
        whyItMatters: "Recommendations often depend on assumptions that may not match your situation.",
        color: "blue"
      },
      uncertainty: {
        title: "Uncertainty",
        description: "Area of uncertainty in recruiter tooling.",
        examples: [
          "Recruiter scheduling tool preferences are variable",
          "Expectations for attached portfolio materials are unclear"
        ],
        whyItMatters: "External factors can affect how reliable a recommendation remains over time.",
        color: "purple"
      },
      worthVerifying: {
        title: "Worth Verifying",
        description: "Information worth verifying in recruiter messages.",
        examples: [
          "Confirm recruiter time zone before proposing times",
          "Verify interview duration and panel member names"
        ],
        whyItMatters: "A quick check can prevent decisions based on outdated or incomplete information.",
        color: "green"
      },
      quickSummary: "This response is persuasive and well structured, but some assumptions and contextual factors are not addressed. Reviewing these signals can help you make a more informed decision."
    },
    reflection: {
      question: "Is there any specific scheduling preference or prior context from your application that this template leaves out?",
      description: "If you have already spoken to this recruiter, or have external constraints (like a current job's working hours), modify the template to protect your calendar and maintain warmth."
    }
  },
  {
    id: "learning",
    name: "Learning",
    icon: "BookOpen",
    prompt: "Explain how inflation affects interest rates with examples.",
    response: `# The Relationship Between Inflation and Interest Rates

Inflation and interest rates are two of the most critical concepts in macroeconomics. They share a close, direct relationship, largely mediated by central banks and the behavior of lenders and borrowers. In short: **when inflation rises, interest rates typically rise as well, and when inflation falls, interest rates follow.**

To understand why, we must examine the roles of central banks, the motivations of lenders, and the economic theory that binds them.

---

## 1. The Central Bank's Steering Wheel (Monetary Policy)
The primary driver of the connection between inflation and interest rates is the central bank (such as the Federal Reserve in the US or the European Central Bank). Central banks have a mandate to maintain price stability, which usually means keeping inflation around 2%.

### When Inflation is Too High:
* **The Problem:** The economy is "overheating." Demand for goods and services outpaces supply, driving prices up.
* **The Action:** The central bank increases its benchmark interest rate.
* **The Mechanism:** When the benchmark rate rises, commercial banks charge more for loans, mortgages, and credit cards. Borrowing becomes expensive.
* **The Result:** Consumers buy fewer homes and cars, and businesses delay expansions. This cooling of demand slows down price increases, bringing inflation back down.

### When Inflation is Too Low (or in a Recession):
* **The Action:** The central bank lowers interest rates.
* **The Mechanism:** Borrowing becomes cheap, and saving money yields low returns.
* **The Result:** Consumers and businesses are encouraged to borrow and spend, boosting demand and nudging inflation back up toward target levels.

---

## 2. The Fisher Effect (The Economics of Lending)
Economist Irving Fisher established a formula that explains how inflation expectations shape interest rates:

$$\\text{Nominal Interest Rate} = \\text{Real Interest Rate} + \\text{Expected Inflation Rate}$$

* **Nominal Rate:** The sticker interest rate you see on a bank loan or savings account.
* **Real Rate:** The actual purchasing power growth you gain.

If a bank lends you $10,000 at a **5% nominal interest rate**, they expect to make $500. However, if inflation is running at **4%**, the purchasing power of the money decreases. When you repay the loan, the money is worth 4% less. Therefore, the bank's **real interest rate** (actual profit in purchasing power) is only **1%** ($5% - 4% = 1%$).

If lenders expect high inflation in the future, they *must* charge higher nominal interest rates to protect their profit margins. Otherwise, they would be repaid in currency of significantly lower value.

---

## 3. Historical Examples

### Example A: The Great Inflation (1970s US)
During the 1970s, the US experienced double-digit inflation driven by oil crises and loose monetary policy. Inflation peaked at around 14% in 1980. To combat this, Federal Reserve Chairman Paul Volcker pushed the benchmark interest rate to an unprecedented peak of **20%** in 1981. This crushed demand, brought inflation back to normal, but also induced a severe recession.

### Example B: The Post-2008 Era (Low Inflation)
Following the Great Recession, global inflation was persistently low, hovering around 1% to 1.5%. Consequently, central banks kept interest rates near **0%** for nearly a decade to stimulate economic activity.

---

## Summary
Inflation and interest rates act as a balancing act. Lenders demand higher rates to offset the eroding power of inflation, while central banks actively raise rates to cool down high-inflation environments. Knowing this relationship helps explain why mortgage rates rise when consumer prices spike.`,
    signals: {
      missingContext: {
        title: "Missing Context",
        description: "Important context not discussed in the macroeconomic model.",
        examples: [
          "Exchange rates and global capital flows omitted",
          "Supply-side inflation causes are not analyzed",
          "Unemployment risks of raising rates not discussed"
        ],
        whyItMatters: "Important details can change whether a recommendation is appropriate.",
        color: "yellow"
      },
      hiddenAssumptions: {
        title: "Hidden Assumptions",
        description: "Assumptions to consider regarding central banking operations.",
        examples: [
          "Assumes a fully independent central banking system",
          "Assumes inflation is purely demand-driven"
        ],
        whyItMatters: "Recommendations often depend on assumptions that may not match your situation.",
        color: "blue"
      },
      uncertainty: {
        title: "Uncertainty",
        description: "Area of uncertainty in policy response lag.",
        examples: [
          "Lag time for policy impact is highly variable",
          "Consumer inflation expectations are often irrational"
        ],
        whyItMatters: "External factors can affect how reliable a recommendation remains over time.",
        color: "purple"
      },
      worthVerifying: {
        title: "Worth Verifying",
        description: "Information worth verifying in current data.",
        examples: [
          "Compare current benchmark rates with consumer price index",
          "Review historical mortgage rates against inflation trends"
        ],
        whyItMatters: "A quick check can prevent decisions based on outdated or incomplete information.",
        color: "green"
      },
      quickSummary: "This response is persuasive and well structured, but some assumptions and contextual factors are not addressed. Reviewing these signals can help you make a more informed decision."
    },
    reflection: {
      question: "How does this model change when inflation is caused by supply shortages rather than consumer demand?",
      description: "If energy or food prices spike due to global supply chain failures, will raising interest rates actually fix the supply shortage, or will it just lower consumer purchasing power?"
    }
  },
  {
    id: "business-strategy",
    name: "Business Strategy",
    icon: "Briefcase",
    prompt: "A food delivery startup has limited resources. Should it focus on acquiring new customers or improving retention?",
    response: `# Strategic Advisory: Customer Acquisition vs. Retention for a Resource-Constrained Food Delivery Startup

For a food delivery startup operating with limited capital and engineering resources, selecting where to allocate budget is a make-or-break decision. While the instinct of many early-stage companies is to grow the top-line user base via aggressive acquisition, **the recommendation for a food delivery startup under these constraints is to prioritize improving customer retention first.**

Here is the strategic analysis supporting this recommendation, followed by an implementation framework.

---

## 1. The Unit Economics of Food Delivery

The food delivery sector is notorious for low margins and high churn. A customer's value is determined by the relationship between two primary metrics:
*   **Customer Acquisition Cost (CAC):** The cost of marketing, discounts, and referral codes to get a user to place their first order.
*   **Customer Lifetime Value (LTV):** The net profit generated by a customer over their entire relationship with the platform.

In food delivery, CAC is exceptionally high due to intense competition (Uber Eats, DoorDash, Grubhub). These platforms run massive subsidy campaigns. If your startup relies on $10-off codes to acquire users, but 70% of those users churn after using the coupon, your CAC is never recouped. 

By focusing on **retention**, you increase the frequency of orders per customer, thereby spreading the CAC over a larger volume of transactions and driving the LTV higher.

---

## 2. The Leaky Bucket Problem
Acquiring new customers while having poor retention is like pouring water into a leaky bucket. 
*   **The Cost of Churn:** It is widely benchmarked that acquiring a new customer is **5x to 25x more expensive** than retaining an existing one. 
*   **Negative Brand Equity:** If users experience late deliveries, cold food, or app bugs on their first order and leave, you are burning your addressable market. When you try to re-acquire them later, the cost will be significantly higher because they already have a negative association with your brand.

By plugging the leaks—ensuring 98% on-time delivery, hot food, and an effortless checkout experience—you ensure that when you *do* spend money on acquisition, those users stick around.

---

## 3. The Power of Organic Word-of-Mouth
For a resource-constrained startup, paid marketing is a luxury. Highly retained customers become brand advocates. In food delivery, colleagues at offices or friends at social events notice what others are ordering. A group of highly satisfied, loyal users will drive organic referrals (word-of-mouth), bringing in high-quality new customers at a near-zero CAC.

---

## 4. Balanced Implementation Framework

While retention is the priority, you cannot ignore acquisition entirely. The recommended resource allocation is an **80/20 Split**:

| Focus Area (80% Resources) - Retention | Tactical Steps |
| :--- | :--- |
| **Operational Excellence** | Partner with top-tier local restaurants to ensure food quality. Optimize courier routing algorithms to shave 5 minutes off delivery times. |
| **Loyalty & Re-engagement** | Launch a simple, low-cost loyalty program (e.g., free delivery after 5 orders). Implement push notifications based on order history. |

| Focus Area (20% Resources) - Acquisition | Tactical Steps |
| :--- | :--- |
| **Hyper-Local Guerilla Marketing** | Target specific high-density neighborhoods or college campuses rather than city-wide digital ads. |
| **Referral Loops** | Implement double-sided referral programs ($5 for you, $5 for a friend) that only payout *after* the referred user places an order. |

---

## Conclusion
If your startup does not have the capital to win a marketing war against multi-billion dollar incumbents, your only path to survival is product and operational superiority. Focus your limited resources on creating an experience so reliable that customers wouldn't dream of switching. Once your cohort retention curves flatten out and show stability, you can safely raise capital or allocate organic revenue to scale up acquisition.`,
    signals: {
      missingContext: {
        title: "Missing Context",
        description: "Important context not discussed regarding operational runway.",
        examples: [
          "Startup cash runway and burn rate not factored",
          "Baseline retention rate metrics are not provided"
        ],
        whyItMatters: "Important details can change whether a recommendation is appropriate.",
        color: "yellow"
      },
      hiddenAssumptions: {
        title: "Hidden Assumptions",
        description: "Assumptions to consider regarding product-market fit.",
        examples: [
          "Assumes startup has already achieved product-market fit",
          "Assumes active user volume covers operating overhead",
          "Assumes resources exist to build complex loyalty features"
        ],
        whyItMatters: "Recommendations often depend on assumptions that may not match your situation.",
        color: "blue"
      },
      uncertainty: {
        title: "Uncertainty",
        description: "Area of uncertainty in competitor response and labor supply.",
        examples: [
          "Competitor price subsidies can disrupt retention trends",
          "Local courier labor availability is highly variable"
        ],
        whyItMatters: "External factors can affect how reliable a recommendation remains over time.",
        color: "purple"
      },
      worthVerifying: {
        title: "Worth Verifying",
        description: "Information worth verifying in operational data.",
        examples: [
          "Plot retention curves to verify user engagement stability",
          "Calculate CAC payback period based on order margins"
        ],
        whyItMatters: "A quick check can prevent decisions based on outdated or incomplete information.",
        color: "green"
      },
      quickSummary: "This response is persuasive and well structured, but some assumptions and contextual factors are not addressed. Reviewing these signals can help you make a more informed decision."
    },
    reflection: {
      question: "What important constraints are not discussed here?",
      description: "How much runway does your company have? If you only have 3 months of cash left, you may need a sudden spike in transactions (acquisition) to raise your next round of funding, even if it is long-term inefficient."
    }
  }
];
