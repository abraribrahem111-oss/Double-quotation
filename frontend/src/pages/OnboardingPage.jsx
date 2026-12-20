import { useEffect, useState } from 'react'

const levels = [
  { id: 'beginner', title: 'Beginner', text: 'I am new to competitive programming.' },
  { id: 'intermediate', title: 'Intermediate', text: 'I can solve easy problems on my own.' },
  { id: 'advanced', title: 'Advanced', text: 'I know graphs and dynamic programming.' },
]
const modes = [
  { id: 'solo', title: 'Solo training', text: 'I want to train on my own.' },
  { id: 'team', title: 'Team training', text: 'I want to train with a team.' },
]
const icpcLanguages = ['C++', 'Java', 'Python', 'C', 'Kotlin']

const moreLanguages = [
  'Assembly', 'C#', 'D', 'Dart', 'Delphi', 'Elixir', 'Erlang', 'F#', 'Fortran',
  'Go', 'Haskell', 'JavaScript', 'Julia', 'Lua', 'MATLAB', 'OCaml', 'Pascal',
  'Perl', 'PHP', 'R', 'Ruby', 'Rust', 'Scala', 'Swift', 'TypeScript',
  'Visual Basic',
]
function OnboardingPage() {
  const [university, setUniversity] = useState('')
  const [country, setCountry] = useState('Egypt')
  const [universities, setUniversities] = useState({})
  const [year, setYear] = useState('')
    const [level, setLevel] = useState('')
      const [mode, setMode] = useState('')
        const [step, setStep] = useState(1)
          const [language, setLanguage] = useState('')
  const [hours, setHours] = useState('')
  const [codeforces, setCodeforces] = useState('')

  useEffect(() => {
    fetch('/universities.json')
      .then((response) => response.json())
      .then((data) => setUniversities(data))
  }, [])

  const suggestions = universities[country] ?? []
  const notInList = university !== '' && !suggestions.includes(university)
    const matches = suggestions
    .filter((name) => name.toLowerCase().includes(university.trim().toLowerCase()))
    .slice(0, 6)
  
  function handleContinue(e) {
    e.preventDefault()
        if (step < 4) {
      setStep(step + 1)
    }
  }

  return (
    <main className="mx-auto max-w-lg px-5 py-12">
              <form onSubmit={handleContinue}>
      {step === 1 && (
        <>
      <h1 className="text-3xl font-bold">Tell us about you</h1>
      <p className="mt-2 text-ink-soft">We use this to build your training plan.</p>

      <label htmlFor="country" className="mt-8 block font-semibold">
        Country
      </label>
      <select
        id="country"
        value={country}
        onChange={(e) => {
          setCountry(e.target.value)
          setUniversity('')
        }}
        className="mt-2 h-12 w-full rounded-lg border border-line bg-white px-3"
      >
        {Object.keys(universities).map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>

      <label htmlFor="university" className="mt-8 block font-semibold">
        University
      </label>
      <input
        id="university"
                required
                autoComplete="off"
        placeholder="Type your university name"
        value={university}
        onChange={(e) => setUniversity(e.target.value)}
        className="mt-2 h-12 w-full rounded-lg border border-line bg-white px-3"
      />
            {notInList && matches.length > 0 && (
        <ul className="mt-1 overflow-hidden rounded-lg border border-line bg-white">
          {matches.map((name) => (
            <li key={name}>
              <button
                type="button"
                onClick={() => setUniversity(name)}
                className="w-full px-3 py-3 text-left hover:bg-line/40"
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      )}
      {notInList && matches.length === 0 && (
        <p className="mt-2 text-sm text-ink-soft">
          Not in the list? No problem, type the full name and we will use it.
        </p>
      )}
            <label htmlFor="year" className="mt-8 block font-semibold">
        Academic year
      </label>
      <select
        id="year"
                required
        value={year}
        onChange={(e) => setYear(e.target.value)}
        className="mt-2 h-12 w-full rounded-lg border border-line bg-white px-3"
      >
        <option value="">Choose your year</option>
        <option value="1">Year 1</option>
        <option value="2">Year 2</option>
        <option value="3">Year 3</option>
        <option value="4">Year 4</option>
        <option value="5">Year 5</option>
        <option value="graduate">Graduate</option>
      </select>
              </>
      )}

      {step === 2 && (
            <fieldset className="mt-8">
        <legend className="font-semibold">Your level</legend>
        {levels.map((item) => (
          <label
            key={item.id}
            className={`mt-3 flex cursor-pointer gap-3 rounded-lg border bg-white p-4 ${
              level === item.id ? 'border-contest ring-2 ring-contest/20' : 'border-line'
            }`}
          >
            <input
              type="radio"
                            required
              name="level"
              value={item.id}
              checked={level === item.id}
              onChange={(e) => setLevel(e.target.value)}
            />
            <span>
              <span className="block font-semibold">{item.title}</span>
              <span className="text-sm text-ink-soft">{item.text}</span>
            </span>
          </label>
        ))}
      </fieldset>
            )}

      {step === 3 && (
        <>
            <fieldset className="mt-8">
        <legend className="font-semibold">How do you want to train?</legend>
        {modes.map((item) => (
          <label
            key={item.id}
            className={`mt-3 flex cursor-pointer gap-3 rounded-lg border bg-white p-4 ${
              mode === item.id ? 'border-contest ring-2 ring-contest/20' : 'border-line'
            }`}
          >
            <input
              type="radio"
                            required
              name="mode"
              value={item.id}
              checked={mode === item.id}
              onChange={(e) => setMode(e.target.value)}
            />
            <span>
              <span className="block font-semibold">{item.title}</span>
              <span className="text-sm text-ink-soft">{item.text}</span>
            </span>
          </label>
        ))}
      </fieldset>
      <p className="mt-3 text-sm text-ink-soft">
        You can switch later and keep your progress.
      </p>
              </>
      )}

      {step === 4 && (
        <>
          <h1 className="text-3xl font-bold">Your training details</h1>

          <label htmlFor="language" className="mt-8 block font-semibold">
            Preferred programming language
          </label>
          <select
            id="language"
            required
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="mt-2 h-12 w-full rounded-lg border border-line bg-white px-3"
          >
            <option value="">Choose a language</option>
                        <optgroup label="Most used in ICPC">
              {icpcLanguages.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </optgroup>
            <optgroup label="More languages">
              {moreLanguages.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </optgroup>
            <option value="Other">Other</option>
          </select>

          <label htmlFor="hours" className="mt-8 block font-semibold">
            Training hours per week
          </label>
          <input
            id="hours"
            type="number"
            min="1"
            max="60"
            required
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            className="mt-2 h-12 w-full rounded-lg border border-line bg-white px-3"
          />

          <label htmlFor="codeforces" className="mt-8 block font-semibold">
            Codeforces username (optional)
          </label>
          <input
          id="codeforces"
            autoComplete="off"
            value={codeforces}
            onChange={(e) => setCodeforces(e.target.value)}
            className="mt-2 h-12 w-full rounded-lg border border-line bg-white px-3"
          />
                    <p className="mt-2 text-sm text-ink-soft">
            Your public name on codeforces.com. Leave it empty if you do not have an account.
          </p>
        </>
      )}

      <div className="mt-8 flex gap-3">
        {step > 1 && (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="h-12 flex-1 rounded-lg border border-line bg-white font-semibold"
          >
            Back
          </button>
        )}
        {step < 5 && (
          <button
            type="submit"
            className="h-12 flex-1 rounded-lg bg-contest font-semibold text-white"
          >
             Continue
           </button>
          )}
      </div>
      </form>
    </main>
  )
}

export default OnboardingPage