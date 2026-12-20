import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import SkillBalloons from '../components/SkillBalloons.jsx'

const inputClass =
  'mt-1.5 block h-12 w-full rounded-lg border bg-white px-3.5 text-base outline-none focus:border-contest focus:ring-3 focus:ring-contest/20'

function validate(values, isRegister) {
  const errors = {}
  if (isRegister && values.fullName.trim().length < 3) {
    errors.fullName = 'Enter your full name.'
  }
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email, like name@example.com.'
  }
  if (!values.password) {
    errors.password = 'Enter your password.'
  } else if (isRegister && values.password.length < 8) {
    errors.password = 'Use at least 8 characters.'
  }
  if (isRegister && values.confirm !== values.password) {
    errors.confirm = 'The two passwords do not match.'
  }
  return errors
}

function Field({ label, name, error, children, ...inputProps }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-semibold">
        {label}
      </label>
      <div className="relative">
        <input
          id={name}
          name={name}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`${inputClass} ${error ? 'border-danger' : 'border-line'} ${children ? 'pr-12' : ''}`}
          {...inputProps}
        />
        {children}
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

function Tab({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex h-11 flex-1 items-center justify-center rounded-md text-sm font-semibold focus-visible:outline-2 focus-visible:outline-contest ${
          isActive ? 'bg-white text-ink shadow-sm' : 'text-ink-soft hover:text-ink'
        }`
      }
    >
      {children}
    </NavLink>
  )
}

function AuthPage({ mode }) {
  const isRegister = mode === 'register'
    const navigate = useNavigate()
  const [values, setValues] = useState({ fullName: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setNotice('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validate(values, isRegister)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      setNotice('')
      event.currentTarget.elements[firstInvalid].focus()
      return
    }
        if (isRegister) {
      navigate('/onboarding')
      return
    }
    // TODO: call Supabase Auth here (signUp / signInWithPassword).
    setNotice('Your details look right, but accounts are not connected yet. Nothing was saved.')
  }

  const field = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: handleChange,
  })

  return (
    <div className="min-h-svh lg:grid lg:grid-cols-2">
      <aside className="hidden flex-col justify-between gap-10 bg-ink p-12 text-white lg:flex">
        <p className="text-lg font-extrabold">ICPC HUB SUPERS</p>
        <div className="mx-auto w-full max-w-lg">
          <SkillBalloons />
        </div>
        <p className="max-w-md text-3xl leading-tight font-bold text-balance">
          See what you know, what to learn next, and who to team up with.
        </p>
      </aside>

      <main className="flex min-h-svh items-center justify-center px-5 py-10">
        <div className="w-full max-w-md">
          <Link to="/login" className="font-extrabold text-contest lg:hidden">
            ICPC HUB SUPERS
          </Link>
          <h1 className="mt-6 text-3xl font-bold lg:mt-0">
            {isRegister ? 'Create your account' : 'Welcome back'}
          </h1>
          <p className="mt-2 text-ink-soft">
            {isRegister
              ? 'Train solo or with a team. You can switch later and keep your progress.'
              : 'Log in to continue your training.'}
          </p>

          <nav aria-label="Account" className="mt-8 flex gap-1 rounded-lg bg-line/45 p-1">
            <Tab to="/login">Log in</Tab>
            <Tab to="/register">Register</Tab>
          </nav>

          <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-5">
            {isRegister && (
              <Field label="Full name" autoComplete="name" dir="auto" {...field('fullName')} />
            )}
            <Field label="Email" type="email" autoComplete="email" {...field('email')} />
            <Field
              label="Password"
              type={showPassword ? 'text' : 'password'}
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              {...field('password')}
            >
              <button
                type="button"
                onClick={() => setShowPassword((shown) => !shown)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-lg text-ink-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-contest"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </Field>
            {isRegister && (
              <Field
                label="Confirm password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                {...field('confirm')}
              />
            )}

            <button
              type="submit"
              className="h-12 w-full rounded-lg bg-contest font-semibold text-white hover:bg-contest-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-contest"
            >
              {isRegister ? 'Create account' : 'Log in'}
            </button>
            <p role="status" className={notice ? 'rounded-lg bg-balloon-yellow/25 p-3 text-sm' : ''}>
              {notice}
            </p>
          </form>
        </div>
      </main>
    </div>
  )
}

export default AuthPage
