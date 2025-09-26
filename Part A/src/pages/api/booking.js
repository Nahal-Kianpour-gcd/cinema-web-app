/**
 * API route for handling cinema ticket bookings.
 * Accepts POST requests with movie, showtime, and mobile number.
 * Returns a confirmation message if data is valid, or an error if not.
 */

export default function handler(req, res) {
    if (req.method === 'POST') {
        const { movie, showtime, mobileNumber } = req.body;

        // Check if any required field is missing
        if (!movie || !showtime || !mobileNumber) {
            return res.status(400).json({ message: 'Missing booking details.' });
        }

        // Get today's date and format it as 'dd-mm-yyyy'
        const today = new Date();
        const formattedDate = today.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });

        // Generates the confirmation message using the provided details
        const confirmationMessage = `Your booking for ‘${movie}’ on ${formattedDate} at ${showtime} has been confirmed. A confirmation text has been sent to ${mobileNumber}.`;

        // Respond with the confirmation message
        return res.status(200).json({ message: confirmationMessage });
    } else {
        // Handle unsupported request methods
        res.setHeader('Allow', ['POST']);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}
