const QUESTIONS = [
  {
    id: "age_range", type: "single",                       // id matches the database column; single = pick one
    text: "How old are you?",
    options: [
      { value: "under_18", label: "Under 18" },
      { value: "18-24", label: "18 to 24" },
      { value: "25-34", label: "25 to 34" },
      { value: "35-44", label: "35 to 44" },
      { value: "45+", label: "45 or older" }
    ]
  },

    {
    id: "minor_problems", type: "text",
    text: "And you're investing already, cool! What problems have you run into on your investing journey?",
    hint: "Please don't write your name or contact details.",   // a reminder shown under the question
    maxLength: 2000, required: false,
    onlyIf: { id: "age_range", equals: "under_18" }             // shown only to under-18s
  },

  {
    id: "holds_stocks", type: "single",
    text: "Do you currently hold any stocks?",
    options: [
      { value: "yes", label: "Yes, I do" },
      { value: "no", label: "No, I don't" }
    ]
  },
  {
    id: "not_holding_reason", type: "text",                // text = a free-typing box
    text: "What would you say is the main reason you do not hold stocks yet?",
    maxLength: 1000, required: false,                      // maxLength matches the database; false = can skip
    onlyIf: { id: "holds_stocks", equals: "no" }           // onlyIf = show this only when that earlier answer matches
  },
  {
    id: "investing_duration", type: "single",
    text: "How long have you been investing in stocks?",
    onlyIf: { id: "holds_stocks", equals: "yes" },
    options: [
      { value: "under_6m", label: "Less than 6 months" },
      { value: "6m_2y", label: "6 months to 2 years" },
      { value: "2_5y", label: "2 to 5 years" },
      { value: "5y_plus", label: "More than 5 years" }
    ]
  },
  {
    id: "news_clarity", type: "single",
    text: "How easy is it for you to understand the financial news you read?",
    onlyIf: { id: "holds_stocks", equals: "yes" },
    options: [
      { value: "very_easy", label: "Very easy" },
      { value: "fairly_easy", label: "Fairly easy" },
      { value: "neutral", label: "Neither easy nor hard" },
      { value: "fairly_hard", label: "Fairly hard" },
      { value: "very_hard", label: "Very hard" },
      { value: "dont_read", label: "I don't really read financial news" }
    ]
  },
  {
    id: "news_understanding", type: "scale",               // scale = numbered buttons 1 to 5
    text: "How well do you understand what financial news means for your own investments?",
    lowLabel: "Not at all", highLabel: "Completely",        // words shown at the two ends of the scale
    onlyIf: { id: "holds_stocks", equals: "yes" }
  },
  {
    id: "held_off_6m", type: "single",
    text: "In the past 6 months, did you hold off on buying, selling or changing your view because you weren't sure what some news meant?",
    onlyIf: { id: "holds_stocks", equals: "yes" },
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" }
    ]
  },
  {
    id: "sense_making", type: "multi",                     // multi = pick any number
    text: "When you come across news you don't fully understand, what do you usually do?",
    hint: "Pick all that apply.",                          // small helper line under the question
    onlyIf: { id: "holds_stocks", equals: "yes" },
    exclusive: "dont_check_news",                          // picking this option clears all the others
    otherValue: "other", otherField: "sense_making_other", otherMax: 300, // if "other" is ticked, show a small text box
    options: [
      { value: "multiple_sources", label: "Check several news sources" },
      { value: "ask_experienced", label: "Ask someone more experienced" },
      { value: "ai_tools", label: "Use an AI tools like ChatGPT or Claude" },
      { value: "watch_price", label: "Watch how the price reacts" },
      { value: "dont_check_news", label: "I usually don't check the news" },
      { value: "other", label: "Something else" }
    ]
  },
  {
    id: "tools_used", type: "multi",
    text: "If any, which of these do you use to follow stock news?",
    hint: "Pick all that apply.",
    onlyIf: { id: "holds_stocks", equals: "yes" },
    exclusive: "none",
    options: [
      { value: "news_sites", label: "News websites (for example Nairametrics or BusinessDay)" },
      { value: "broker_app", label: "My broker or investing app" },
      { value: "social_groups", label: "Telegram or WhatsApp groups" },
      { value: "social_media", label: "X (Twitter) or other social media" },
      { value: "ai_tools", label: "ChatGPT or another AI tool" },
      { value: "ngx_tools", label: "A Nigerian stock research tool" },
      { value: "none", label: "None of these" }
    ]
  },
  {
    id: "reviews_fundamentals", type: "single",
    text: "Before buying a stock, do you look at the company's financial results, like its balance sheet or cash flow statement?",
    onlyIf: { id: "holds_stocks", equals: "yes" },
    options: [
      { value: "confident", label: "Yes, and I'm confident reading them" },
      { value: "unsure", label: "Yes, but I'm not sure I read them correctly" },
      { value: "no", label: "No, I don't" }
    ]
  },
  {
    id: "jargon_confidence", type: "scale",
    text: "How confident are you with terms like profit after tax, P/E Ratio, EBITDA or dividend yield?",
    lowLabel: "Not confident", highLabel: "Very confident",
    onlyIf: { id: "holds_stocks", equals: "yes" }
  },
  {
    id: "confusing_story", type: "text",
    text: "Optional: tell us about one time a piece of news confused you.",
    maxLength: 2000, required: false,
    onlyIf: { id: "holds_stocks", equals: "yes" }
  },
];

const WOULD_USE_OPTIONS = [                    // the big question's answers; the values match the database's allowed codes
  { value: "definitely", label: "Definitely" },
  { value: "probably", label: "Probably" },
  { value: "not_sure", label: "Not sure" },
  { value: "probably_not", label: "Probably not" },
  { value: "no", label: "No" }
];