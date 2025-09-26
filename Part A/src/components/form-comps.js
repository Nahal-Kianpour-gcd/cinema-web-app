    import { useState } from 'react'; // Importing the useState hook from React for state management.

    export function CinemaForm() {
    // State initialization for form inputs with defaults and booking confirmation message.
    const [selectedMovie, setSelectedMovie] = useState(''); // Holds the current selected movie.
    const [selectedShowtime, setSelectedShowtime] = useState(''); // Holds the current selected showtime.
    const [mobileNumber, setMobileNumber] = useState(''); // Holds the user's mobile number input.
    const [bookingConfirmation, setBookingConfirmation] = useState(''); // Holds the message after form submission.
    const [error, setError] = useState(''); // Holds error messages related to form validation.


    // Handles changes to the movie selection dropdown.
    const handleMovieChange = (event) => {
    setSelectedMovie(event.target.value);
    setSelectedShowtime(''); // Reset showtime when movie changes to ensure accurate selection.
    };

    // Handles changes to the showtime selection dropdown.
    const handleShowtimeChange = (event) => {
    setSelectedShowtime(event.target.value);
    };

    // Handles updates to the mobile number input field.
    const handleMobileNumberChange = (event) => {
    setMobileNumber(event.target.value);
    };

    // Processes form submission with validation and sets the confirmation or error message.// Inside CinemaForm component
    const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedMovie || !selectedShowtime || !mobileNumber) {
    setError('Please complete all fields to book your tickets.');
    setBookingConfirmation('');
    } else if (!/^\d{10}$/.test(mobileNumber)) {
    setError('Please enter a valid 10-digit mobile number.');
    setBookingConfirmation('');
    } else {
    setError('');
    // Send data to the backend via POST request
    const response = await fetch('/api/booking', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            movie: selectedMovie,
            showtime: selectedShowtime,
            mobileNumber: mobileNumber
        })
    });
    if (response.ok) {
        const data = await response.json();
        setBookingConfirmation(data.message);
    } else {
        setError('Failed to book the ticket. Please try again.');
        console.error('Failed to fetch:', response.statusText); // Logs more detailed info about the failure
    }
    }
    }

    // Renders the form with structured input fields and dynamic feedback based on form submission.
    return (
    <div className="container mt-5">
        <h1 className="form-heading"> Cinema Ticket Booking Form</h1>  {/* Heading to describe the form's purpose */}
        <form onSubmit={handleSubmit} className="border p-4 rounded shadow bg-white">
            <div className="mb-3">
                <label className="form-label">
                    Movie:
                    <select value={selectedMovie} onChange={handleMovieChange} className="form-select mt-2">
                        <option value="">Select a movie</option>
                        <option value="Batman">Batman</option>
                        <option value="Spider-Man">Spider-Man</option>
                        <option value="Avengers">Avengers</option>
                    </select>
                </label>
            </div>

            <div className="mb-3">
                <label className="form-label">
                    Showtime:
                    <select value={selectedShowtime} onChange={handleShowtimeChange} disabled={!selectedMovie} className="form-select mt-2">
                        <option value="">Select a showtime</option>
                        {/* Showtimes for Batman */
                            selectedMovie === "Batman" && (
                            <>
                                <option value="12:00">12:00</option>
                                <option value="15:00">15:00</option>
                                <option value="18:00">18:00</option>
                            </>
                        )}
                        {/* Showtimes for Batman */
                            selectedMovie === "Spider-Man" && (
                            <>
                                <option value="13:00">13:00</option>
                                <option value="16:00">16:00</option>
                                <option value="19:00">19:00</option>
                            </>
                        )}
                        {/* Showtimes for Avengers */}
                        {selectedMovie === "Avengers" && (
                                <>
                                <option value="14:00">14:00</option>
                                <option value="17:00">17:00</option>
                                <option value="20:00">20:00</option>
                                </>
                            )}
                            </select>
                        </label>
                        </div>

            <div className="mb-3">
                <label className="form-label">
                    Mobile Number:
                    <input type="tel" value={mobileNumber} onChange={handleMobileNumberChange} className="form-control mt-2" />
                </label>
            </div>

            <button type="submit" className="btn btn-danger">Book Tickets</button>
    {/* Error and confirmation messages displayed below the button */}
    {error && <p className="text-danger mt-3">{error}</p>}
            {bookingConfirmation && <p className="text-success mt-3">{bookingConfirmation}</p>}
        </form>
    </div>
    );
    }