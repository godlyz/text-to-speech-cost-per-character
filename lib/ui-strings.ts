// Every word the site's own code writes for a visitor, by key. Pages pass
// uiStringsFor(language) into client tools as props; client code never reads site-config.
export type UiStrings = Record<string, string>;

const en: UiStrings = {
  // chrome
  "chrome.menu": "Menu",
  "chrome.skip": "Skip to content",
  "chrome.account": "Account",
  // cost tool: labels
  "tool.label": "Text to speech cost calculator",
  "tool.script": "Your script",
  "tool.script.hint": "Plain text. Nothing is uploaded; the count and the estimate run in this page.",
  "tool.chars": "characters",
  "tool.repeats": "Times per month",
  "tool.more": "More options",
  "tool.free": "Free characters per month",
  "tool.free.0": "None",
  "tool.free.10000": "10 thousand",
  "tool.free.100000": "100 thousand",
  "tool.free.500000": "500 thousand",
  "tool.free.1000000": "1 million",
  "tool.free.4000000": "4 million",
  "tool.free.5000000": "5 million",
  "tool.run": "Estimate the cost",
  "tool.notReady": "Paste your script to count it",
  "tool.error": "Paste plain text to count it",
  "tool.reset": "Clear",
  "tool.undo": "Undo sample",
  "home.closing.action": "Estimate my script's cost",
  "tool.result.perMonth": "Per month",
  "tool.result.oneRun": "One run",
  "contact.aside.title": "What to include",
  // cost tool: result
  "tool.result.title": "Estimated monthly cost by service",
  "tool.result.summary": "{chars} characters, {total} a month before any free allowance.",
  "tool.result.free": "After the {free} free characters: {paid} characters billed.",
  "tool.result.empty": "Your estimate appears here as soon as the script is counted.",
  "tool.result.cheapest": "Cheapest",
  "tool.result.afterFree": "Free within the allowance",
  "tool.result.perMillion": "per 1M characters",
  "tool.result.checked": "List prices checked {date}.",
  "tool.result.source": "Official price page",
  "tool.sample": "Sample",
  "tool.sample.label": "A short narration ({n} characters) read 30 times a month",
  "tool.sample.try": "Try this sample",
  "tool.sample.note": "Sample text, not your work. Undo puts your own script back.",
  "tool.result.service": "Service",
  "tool.result.voice": "Voice",
  "tool.result.month": "One month",
  "tool.result.result": "Result",
  // contact
  "contact.subject": "What is it about?",
  "contact.subject.hint": "Choose the closest match.",
  "contact.message": "Your message",
  "contact.message.hint": "Tell us what happened and what you expected.",
  "contact.email": "Email for the reply",
  "contact.email.hint": "Only used to answer this message.",
  "contact.send": "Send the message",
  "contact.sending": "Sending…",
  "contact.ok": "Your message is stored. We reply to the email you gave.",
  "contact.rate": "Too many messages from this network in the last hour. Try again later.",
  "contact.invalid": "The message was not stored. Check the email address and the message, then send again.",
  "contact.fail": "The message was not stored. Check your connection and send again.",
  "contact.s1": "A price that looks wrong",
  "contact.s2": "A service or voice type to add",
  "contact.s3": "Something on the page broke",
  "contact.s4": "Anything else",
  "contact.tools.title": "Check your script's cost now",
  "contact.tools.body": "Paste your text into the calculator and read the estimate for every service in one place.",
  // home sections whose title code writes
  "home.sample.title": "What a finished estimate looks like",
};

export function uiStringsFor(language: string): UiStrings {
  return language && language.toLowerCase().startsWith("en") ? en : en;
}
