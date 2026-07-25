import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { LoginForm } from './login-form'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

// Mock the next/navigation and next-auth modules
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}))

jest.mock('next-auth/react', () => ({
  signIn: jest.fn(),
}))

describe('LoginForm', () => {
  const mockPush = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useRouter as jest.Mock).mockReturnValue({ push: mockPush })
  })

  it('renders correctly', () => {
    render(<LoginForm />)
    
    expect(screen.getByText('Sign in', { selector: 'div[data-slot="card-title"]' })).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
  })

  it('handles successful submission', async () => {
    ;(signIn as jest.Mock).mockResolvedValueOnce({ error: null })
    
    render(<LoginForm />)
    
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'admin@example.com' } })
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' } })
    
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))
    
    expect(signIn).toHaveBeenCalledWith('credentials', {
      email: 'admin@example.com',
      password: 'password123',
      redirect: false,
    })
    
    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/properties')
    })
  })

  it('displays error on failed submission', async () => {
    ;(signIn as jest.Mock).mockResolvedValueOnce({ error: 'Invalid credentials' })
    
    render(<LoginForm />)
    
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'admin@example.com' } })
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'wrongpassword' } })
    
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))
    
    await waitFor(() => {
      expect(screen.getByText('Invalid email or password.')).toBeInTheDocument()
    })
    
    expect(mockPush).not.toHaveBeenCalled()
  })
})
