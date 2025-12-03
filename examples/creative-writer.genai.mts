// Minimal Planner → Writer → Evaluator example
declare const env: any
declare function script(conf: any): void
declare function cancel(msg?: string): void
declare function runPrompt(fn: (helpers: any) => any, opts?: any): Promise<any>

script({
  title: "Creative Writing Assistant — Minimal",
  description: "Simple Planner → Writer → Evaluator example producing tweet-sized outputs",
})

const topic = env.vars.topic || cancel("Topic is required: --vars topic='...'")

env.output.heading(2, 'Creative Writer — Minimal Flow')

// Planner: produce a one-line title and 1-3 short headings (tweet-sized)
// The planner returns plain text; we parse it into a structured plan object.
const planner = async () => {
  try {
    // Require an exact machine-friendly block between markers
    const res: any = await runPrompt((_) => {
      _.$`You are a planner. For the topic: ${topic}, emit a machine-friendly plan enclosed between the markers EXACTLY as shown below (no extra text outside the markers):

===PLAN===
Title: <one-line title>
Headings:
- Heading 1
- Heading 2
- Heading 3
===END===

Keep headings short (3-6 words). Output only the block between markers.`
    }, { temperature: 0.4 })
    const text = res?.text || ''
    // extract the marker block
    const m = text.match(/===PLAN===[\s\S]*?===END===/i)
    const block = m ? m[0] : text
    env.output.heading(4, 'Planner Output')
    env.output.fence('plan', block)
    // strict parse of block
    const titleMatch = block.match(/Title:\s*(.*)/i)
    const headingMatches = Array.from(block.matchAll(/^-\s*(.*)/gm)).map(a => a[1].trim())
    const title = titleMatch ? titleMatch[1].trim() : `${topic} — Quick Plan`
    const headings = headingMatches.length ? headingMatches.slice(0,3) : ['Hook','Point','Closing']
    return { title, headings }
  } catch (e) {
    const fallbackText = `===PLAN===\nTitle: ${topic} — Quick Plan\nHeadings:\n- Hook\n- Point\n- Closing\n===END===`
    env.output.heading(4, 'Planner Output (fallback)')
    env.output.fence('plan', fallbackText)
    return { title: `${topic} — Quick Plan`, headings: ['Hook', 'Point', 'Closing'] }
  }
}

// Writer: produce a tweet-sized content (<= 280 chars)
const writer = async (plan: { title: string, headings: string[] }) => {
  const planSummary = `${plan.title}\n${(plan.headings || []).map((h,i)=>`${i+1}. ${h}`).join('\n')}`
  try {
    const res: any = await runPrompt((_) => {
      _.$`You are a content creator. Follow this plan exactly. Produce a short piece (<=280 chars) that includes the Title as the first line, then for each heading produce a one-line sentence that expands that heading. Keep the whole output concise and tweet-like.\n\nPlan:\n${planSummary}`
    }, { temperature: 0.9 })
    const txt = res?.text?.trim() || ''
    env.output.heading(4, 'Writer Output')
    env.output.fence('content', txt)
    return txt
  } catch (e) {
    // fallback: produce structured short content matching plan
    const parts = [plan.title, ...plan.headings.map(h => `${h}: ${topic} — quick note.`)]
    const fb = parts.join('\n')
    env.output.heading(4, 'Writer Output (fallback)')
    env.output.fence('content', fb)
    return fb
  }
}

// Evaluator: score 0-10 and one-line suggestion
const evaluator = async (candidate: string, plan: { title: string, headings: string[] }) => {
  // The evaluator checks that the candidate includes the title on the first line and contains one sentence per heading.
  try {
    const res: any = await runPrompt((_) => {
      _.$`You are an evaluator. Check that the content follows this plan exactly. Return plain text:\nOverall: <0-10>\nSuggestion: <one-line>.\nIf pieces are missing, penalize the score and mention what's missing.\n\nPlan Title: ${plan.title}\nPlan Headings:\n${plan.headings.map(h=>`- ${h}`).join('\n')}\n\nContent:\n${candidate}`
    }, { temperature: 0.2 })
    const txt = res?.text?.trim() || ''
    env.output.heading(4, 'Evaluator Output')
    env.output.fence('evaluation', txt)
    return txt
  } catch (e) {
    // simple local check fallback
    const lines = (candidate || '').split(/\r?\n/).map(l=>l.trim()).filter(Boolean)
    const hasTitle = lines[0] && lines[0].toLowerCase().includes(plan.title.split(' ')[0].toLowerCase())
    const headingsFound = plan.headings.reduce((acc, h) => acc + (lines.some(l => l.toLowerCase().includes(h.toLowerCase().split(' ')[0])) ? 1 : 0), 0)
    const score = Math.round((0.5*(hasTitle?1:0) + 0.5*(headingsFound/plan.headings.length)) * 10)
    const suggestion = hasTitle && headingsFound === plan.headings.length ? 'Good format' : 'Ensure title on first line and include a short sentence for each heading.'
    const fallback = `Overall: ${score}\nSuggestion: ${suggestion}`
    env.output.heading(4, 'Evaluator Output (fallback)')
    env.output.fence('evaluation', fallback)
    return fallback
  }
}

// Run the simplified flow
const planObj = await planner()
const content = await writer(planObj)
await evaluator(content, planObj)

