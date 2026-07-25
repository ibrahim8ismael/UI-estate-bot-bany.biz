import { render, screen } from '@testing-library/react'
import { PropertyForm } from './property-form'

describe('PropertyForm', () => {
  const mockAction = jest.fn().mockResolvedValue({})

  it('renders all form fields correctly', () => {
    render(
      <PropertyForm 
        action={mockAction}
        submitLabel="Create Property"
        title="Add New Property"
        description="Fill in the details below"
      />
    )
    
    expect(screen.getByText('Add New Property')).toBeInTheDocument()
    expect(screen.getByText(/fill in the details below/i)).toBeInTheDocument()
    
    expect(screen.getByLabelText(/title/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/property type/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/listing type/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/status/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/city/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/price/i)).toBeInTheDocument()
    
    expect(screen.getByRole('button', { name: /create property/i })).toBeInTheDocument()
  })

  it('renders with initial property data', () => {
    const mockProperty = {
      id: '123',
      title: 'Test Villa',
      property_type: 'Villa',
      listing_type: 'Sale',
      status: 'Active',
      city: 'Cairo',
      governorate: 'Cairo Governorate',
      district: 'Zamalek',
      address: '123 Test St',
      price: 5000000,
      currency: 'EGP',
      bedrooms: 4,
      bathrooms: 3,
      area_m2: 250,
      payment_method: 'Cash',
      reference_code: 'REF-123',
      description: 'Beautiful test villa'
    } as any

    render(
      <PropertyForm 
        action={mockAction}
        property={mockProperty}
        submitLabel="Update Property"
        title="Edit Property"
        description="Update the details below"
      />
    )
    
    expect(screen.getByDisplayValue('Test Villa')).toBeInTheDocument()
    expect(screen.getByDisplayValue('Villa')).toBeInTheDocument()
    expect(screen.getByDisplayValue('Cairo')).toBeInTheDocument()
    expect(screen.getByDisplayValue('5000000')).toBeInTheDocument()
    expect(screen.getByDisplayValue('REF-123')).toBeInTheDocument()
  })
})
