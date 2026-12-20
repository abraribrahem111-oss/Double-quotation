import { useEffect, useState } from 'react'

function OnboardingPage() {
  const [university, setUniversity] = useState('')
  const [country, setCountry] = useState('Egypt')
  const [universities, setUniversities] = useState({})

  useEffect(() => {
    fetch('/universities.json')
      .then((response) => response.json())
      .then((data) => setUniversities(data))
  }, [])

  const suggestions = universities[country] ?? []
  const notInList = university !== '' && !suggestions.includes(university)

  return (
    <main className="mx-auto max-w-lg px-5 py-12">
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
        list="university-list"
        placeholder="Type your university name"
        value={university}
        onChange={(e) => setUniversity(e.target.value)}
        className="mt-2 h-12 w-full rounded-lg border border-line bg-white px-3"
      />
      <datalist id="university-list">
        {suggestions.map((name) => (
          <option key={name} value={name} />
        ))}
      </datalist>
      {notInList && (
        <p className="mt-2 text-sm text-ink-soft">
          Not in the list? No problem, type the full name and we will use it.
        </p>
      )}
    </main>
  )
}

export default OnboardingPage