const SUGGESTIONS = [
  'What is the NCD issuer onboarding process?',
  'How does investor KYC work for NRIs?',
  "What are Jiraaf's leave policies?",
  'Who do I contact for customer payment issues?',
]

export default function SuggestionChips({ onSelect }) {
  return (
    <div className="flex flex-wrap gap-2 justify-center mt-4">
      {SUGGESTIONS.map((text) => (
        <button
          key={text}
          onClick={() => onSelect(text)}
          className="px-4 py-2 rounded-full text-sm border-2 border-vault-gold text-vault-gold hover:bg-vault-gold hover:text-white transition-colors duration-150 font-medium"
        >
          {text}
        </button>
      ))}
    </div>
  )
}
