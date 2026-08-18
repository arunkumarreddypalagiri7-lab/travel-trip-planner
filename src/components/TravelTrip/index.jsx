//  Write your code here
import {useState} from 'react'
import './index.css'

const stepsList = [
  {stepId: 'YOUR_DETAILS', displayText: 'Your Details', stepNo: 1},
  {stepId: 'DATE_SELECTION', displayText: 'Date Selection', stepNo: 2},
  {stepId: 'GUESTS', displayText: 'Guests', stepNo: 3},
  {stepId: 'TRAVEL_ASSISTANCE', displayText: 'Travel Assistance', stepNo: 4},
  {stepId: 'CONFIRMATION', displayText: 'Confirmation', stepNo: 5},
]

const travelAssistanceOptions = [
  {value: 'Flight', label: 'Flight'},
  {value: 'Bus', label: 'Bus'},
  {value: 'Car', label: 'Car'},
  {value: 'Train', label: 'Train'},
]

const completedImgUrl =
  'https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png'

const TravelTrip = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [isBooked, setIsBooked] = useState(false)

  // Step 1: Your Details State
  const [name, setName] = useState('')
  const [startLocation, setStartLocation] = useState('')
  const [endLocation, setEndLocation] = useState('')
  const [nameError, setNameError] = useState('')
  const [startLocationError, setStartLocationError] = useState('')
  const [endLocationError, setEndLocationError] = useState('')

  // Step 2: Date Selection State
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [dateError, setDateError] = useState('')

  // Step 3: Guests State
  const [adults, setAdults] = useState(1)
  const [children, setChildren] = useState(0)
  const [infants, setInfants] = useState(0)

  // Step 4: Travel Assistance State
  const [isAssistanceNeeded, setIsAssistanceNeeded] = useState(false)
  const [assistanceType, setAssistanceType] = useState('Flight')

  // Validation Handlers
  const handleDetailsNext = e => {
    e.preventDefault()
    let isValid = true

    if (!name.trim()) {
      setNameError('Enter your name')
      isValid = false
    } else {
      setNameError('')
    }

    if (!startLocation.trim()) {
      setStartLocationError('Enter your start location')
      isValid = false
    } else {
      setStartLocationError('')
    }

    if (!endLocation.trim()) {
      setEndLocationError('Enter your end location')
      isValid = false
    } else {
      setEndLocationError('')
    }

    if (isValid) {
      setCurrentStepIndex(1)
    }
  }

  const handleDateNext = e => {
    e.preventDefault()
    if (!startDate) {
      setDateError('Select start date')
      return
    }
    if (!endDate) {
      setDateError('Select end date')
      return
    }
    if (new Date(endDate) < new Date(startDate)) {
      setDateError('The end date cannot be less than the start date')
      return
    }
    setDateError('')
    setCurrentStepIndex(2)
  }

  const handleGuestsNext = () => {
    setCurrentStepIndex(3)
  }

  const handleAssistanceNext = () => {
    setCurrentStepIndex(4)
  }

  const handleConfirm = () => {
    setIsBooked(true)
  }

  const handleCancelOrReset = () => {
    setName('')
    setStartLocation('')
    setEndLocation('')
    setNameError('')
    setStartLocationError('')
    setEndLocationError('')
    setStartDate('')
    setEndDate('')
    setDateError('')
    setAdults(1)
    setChildren(0)
    setInfants(0)
    setIsAssistanceNeeded(false)
    setAssistanceType('Flight')
    setCurrentStepIndex(0)
    setIsBooked(false)
  }

  // Sidebar Stepper Item
  const renderSidebarSteps = () => (
    <ul className="steps-list">
      {stepsList.map((step, idx) => {
        const isCompleted = isBooked || idx < currentStepIndex
        const isActive = !isBooked && idx === currentStepIndex

        return (
          <li key={step.stepId} className="step-item">
            {isCompleted ? (
              <img
                src={completedImgUrl}
                alt={step.displayText}
                className="step-icon-img"
              />
            ) : (
              <div
                className={`step-circle ${
                  isActive ? 'active-step-circle' : ''
                }`}
              >
                {step.stepNo}
              </div>
            )}
            <p
              className={`step-text ${isActive ? 'active-step-text' : ''} ${
                isCompleted ? 'completed-step-text' : ''
              }`}
            >
              {step.displayText}
            </p>
          </li>
        )
      })}
    </ul>
  )

  // Step 1 Form
  const renderYourDetailsForm = () => (
    <form className="step-form-card" onSubmit={handleDetailsNext}>
      <div className="input-group">
        <label className="input-label" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={e => {
            setName(e.target.value)
            if (e.target.value.trim()) setNameError('')
          }}
          className="form-input"
        />
        {nameError && <p className="error-msg">{nameError}</p>}
      </div>

      <div className="input-group">
        <label className="input-label" htmlFor="startLocation">
          Start Location
        </label>
        <input
          id="startLocation"
          type="text"
          placeholder="Enter Start Location"
          value={startLocation}
          onChange={e => {
            setStartLocation(e.target.value)
            if (e.target.value.trim()) setStartLocationError('')
          }}
          className="form-input"
        />
        {startLocationError && (
          <p className="error-msg">{startLocationError}</p>
        )}
      </div>

      <div className="input-group">
        <label className="input-label" htmlFor="endLocation">
          End Location
        </label>
        <input
          id="endLocation"
          type="text"
          placeholder="Enter End Location"
          value={endLocation}
          onChange={e => {
            setEndLocation(e.target.value)
            if (e.target.value.trim()) setEndLocationError('')
          }}
          className="form-input"
        />
        {endLocationError && <p className="error-msg">{endLocationError}</p>}
      </div>

      <div className="button-container right-aligned">
        <button type="submit" className="primary-btn">
          Next
        </button>
      </div>
    </form>
  )

  // Step 2 Form
  const renderDateSelectionForm = () => (
    <form className="step-form-card" onSubmit={handleDateNext}>
      <div className="input-group">
        <label className="input-label" htmlFor="startDate">
          Start Date
        </label>
        <input
          id="startDate"
          type="date"
          value={startDate}
          onChange={e => {
            setStartDate(e.target.value)
            setDateError('')
          }}
          className="form-input"
        />
        {dateError === 'Select start date' && (
          <p className="error-msg">{dateError}</p>
        )}
      </div>

      <div className="input-group">
        <label className="input-label" htmlFor="endDate">
          End Date
        </label>
        <input
          id="endDate"
          type="date"
          value={endDate}
          onChange={e => {
            setEndDate(e.target.value)
            setDateError('')
          }}
          className="form-input"
        />
        {dateError && dateError !== 'Select start date' && (
          <p className="error-msg">{dateError}</p>
        )}
      </div>

      <div className="button-container space-between">
        <button
          type="button"
          className="secondary-btn"
          onClick={() => setCurrentStepIndex(0)}
        >
          Previous
        </button>
        <button type="submit" className="primary-btn">
          Next
        </button>
      </div>
    </form>
  )

  // Step 3 Form
  const renderGuestsForm = () => (
    <div className="step-form-card">
      <div className="guest-row">
        <div>
          <p className="guest-title">Adults</p>
          <p className="guest-subtitle">Age 13 or above</p>
        </div>
        <div className="counter-controls">
          <button
            type="button"
            className="counter-btn"
            onClick={() => setAdults(prev => Math.max(1, prev - 1))}
          >
            -
          </button>
          <p className="counter-value">{adults}</p>
          <button
            type="button"
            className="counter-btn"
            onClick={() => setAdults(prev => prev + 1)}
          >
            +
          </button>
        </div>
      </div>

      <div className="guest-row">
        <div>
          <p className="guest-title">Children</p>
          <p className="guest-subtitle">Age 2-12</p>
        </div>
        <div className="counter-controls">
          <button
            type="button"
            className="counter-btn"
            onClick={() => setChildren(prev => Math.max(0, prev - 1))}
          >
            -
          </button>
          <p className="counter-value">{children}</p>
          <button
            type="button"
            className="counter-btn"
            onClick={() => setChildren(prev => prev + 1)}
          >
            +
          </button>
        </div>
      </div>

      <div className="guest-row">
        <div>
          <p className="guest-title">Infants</p>
          <p className="guest-subtitle">under 2</p>
        </div>
        <div className="counter-controls">
          <button
            type="button"
            className="counter-btn"
            onClick={() => setInfants(prev => Math.max(0, prev - 1))}
          >
            -
          </button>
          <p className="counter-value">{infants}</p>
          <button
            type="button"
            className="counter-btn"
            onClick={() => setInfants(prev => prev + 1)}
          >
            +
          </button>
        </div>
      </div>

      <div className="button-container space-between">
        <button
          type="button"
          className="secondary-btn"
          onClick={() => setCurrentStepIndex(1)}
        >
          Previous
        </button>
        <button
          type="button"
          className="primary-btn"
          onClick={handleGuestsNext}
        >
          Next
        </button>
      </div>
    </div>
  )

  // Step 4 Form
  const renderTravelAssistanceForm = () => (
    <div className="step-form-card">
      <div className="checkbox-container">
        <input
          id="assistanceCheckbox"
          type="checkbox"
          checked={isAssistanceNeeded}
          onChange={e => setIsAssistanceNeeded(e.target.checked)}
        />
        <label htmlFor="assistanceCheckbox" className="checkbox-label">
          Travel Assistance Needed
        </label>
      </div>

      {isAssistanceNeeded && (
        <div className="input-group assistance-select-group">
          <label className="input-label" htmlFor="travelAssistanceSelect">
            Travel Assistance
          </label>
          <select
            id="travelAssistanceSelect"
            className="form-input"
            value={assistanceType}
            onChange={e => setAssistanceType(e.target.value)}
          >
            {travelAssistanceOptions.map(opt => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="button-container space-between">
        <button
          type="button"
          className="secondary-btn"
          onClick={() => setCurrentStepIndex(2)}
        >
          Previous
        </button>
        <button
          type="button"
          className="primary-btn"
          onClick={handleAssistanceNext}
        >
          Next
        </button>
      </div>
    </div>
  )

  // Step 5 Form
  const renderConfirmationForm = () => (
    <div className="step-form-card">
      <div className="summary-list">
        <div className="summary-item">
          <p className="summary-label">Name:</p>
          <p className="summary-value">{name}</p>
        </div>
        <div className="summary-item">
          <p className="summary-label">Start Location:</p>
          <p className="summary-value">{startLocation}</p>
        </div>
        <div className="summary-item">
          <p className="summary-label">End Location:</p>
          <p className="summary-value">{endLocation}</p>
        </div>
        <div className="summary-item">
          <p className="summary-label">Start Date:</p>
          <p className="summary-value">{startDate}</p>
        </div>
        <div className="summary-item">
          <p className="summary-label">End Date:</p>
          <p className="summary-value">{endDate}</p>
        </div>
        <div className="summary-item">
          <p className="summary-label">Guests:</p>
          <p className="summary-value">{adults + children + infants}</p>
        </div>
        <div className="summary-item">
          <p className="summary-label">Travel Assistance:</p>
          <p className="summary-value">
            {isAssistanceNeeded ? assistanceType : 'None'}
          </p>
        </div>
      </div>

      <div className="button-container space-between">
        <button
          type="button"
          className="secondary-btn"
          onClick={handleCancelOrReset}
        >
          Cancel
        </button>
        <button type="button" className="primary-btn" onClick={handleConfirm}>
          Confirm
        </button>
      </div>
    </div>
  )

  // Step Success View
  const renderSuccessView = () => (
    <div className="step-form-card success-card">
      <img src={completedImgUrl} alt="success" className="success-icon" />
      <h1 className="success-heading">Awesome!</h1>
      <p className="success-desc">Your booking has been confirmed</p>
      <button
        type="button"
        className="primary-btn"
        onClick={handleCancelOrReset}
      >
        Book New Trip
      </button>
    </div>
  )

  const stepHeadings = [
    {title: 'Your Details', desc: 'Enter your name and location details'},
    {title: 'Date Selection', desc: 'Select your Start and End Date'},
    {title: 'Guests', desc: 'Select your guests'},
    {title: 'Travel Assistance', desc: 'Select your travel assistance'},
    {title: 'Confirmation', desc: 'Confirm your details'},
  ]

  return (
    <div className="app-container">
      <div className="trip-container">
        <div className="sidebar">
          <h1 className="app-title">Travel Trip</h1>
          {renderSidebarSteps()}
        </div>

        <div className="content-area">
          {!isBooked && (
            <div className="content-header">
              <h1 className="step-heading">
                {stepHeadings[currentStepIndex].title}
              </h1>
              <p className="step-subheading">
                {stepHeadings[currentStepIndex].desc}
              </p>
            </div>
          )}

          <div className="form-wrapper">
            {isBooked && renderSuccessView()}
            {!isBooked && currentStepIndex === 0 && renderYourDetailsForm()}
            {!isBooked && currentStepIndex === 1 && renderDateSelectionForm()}
            {!isBooked && currentStepIndex === 2 && renderGuestsForm()}
            {!isBooked &&
              currentStepIndex === 3 &&
              renderTravelAssistanceForm()}
            {!isBooked && currentStepIndex === 4 && renderConfirmationForm()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TravelTrip
