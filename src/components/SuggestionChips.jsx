const SUGGESTIONS = [
  'What are the KYC steps required before an investor can invest?',
  'What is an RA report and where does it appear on the platform?',
  'How many Privilege, Sick, and Casual leave days do employees get?',
  'Which public holidays are optional in 2025?',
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
